/****************************************************************/
/* Archivo: plantas.js                                          */
/* Descripción: Gestión de plantas.                             */
/* Tecnología: JavaScript nativo (ES11).                        */
/****************************************************************/

import { consultarAPI } from "../api/api.js";
import { traducir } from "../i18n/i18n.js";

import {
    validarCampoTexto,
    limpiarErroresCampos,
    mostrarErrorCampo
} from "../common/form-errors.js";

import {
    REGLAS_CAMPOS,
    registrarValidacion
} from "../common/validation.js";

document.addEventListener("DOMContentLoaded", iniciarPlantas);

const PLANTAS_POR_PAGINA = 25;

let plantas = [];
let plantasFiltradas = [];
let edificios = [];

let paginaActual = 1;
let modoFormulario = "ADD";

let plantasModal = null;
let confirmacionModal = null;

let plantaPendienteEliminar = null;

/* =========================================================
   USUARIO Y PERMISOS
========================================================= */

const usuarioSesion = JSON.parse(
    sessionStorage.getItem("sgeu_usuario") || "{}"
);

const idGrupoUsuario = Number(usuarioSesion.id_grupo);

let idEdificiosAsignados = Array.isArray(usuarioSesion.idEdificiosAsignados)
    ? usuarioSesion.idEdificiosAsignados.map(Number)
    : [];

function esAdmin() {
    return idGrupoUsuario === 1;
}

function esGestor() {
    return idGrupoUsuario === 2;
}

function puedeGestionarPlanta(planta) {
    return esAdmin()
        || (esGestor() && Array.isArray(idEdificiosAsignados) && idEdificiosAsignados.includes(Number(planta.id_edificio)));
}

/* =========================================================
   INICIALIZACIÓN
========================================================= */

function iniciarPlantas() {
    const tabla = document.getElementById("plants-table-body");

    if (!tabla) return;

    configurarModales();
    configurarEventos();

    cargarPlantas();

    document.addEventListener("langChanged", () => {
        actualizarFiltros();
        renderizarPlantas();
    });
}

/* =========================================================
   MODALES
========================================================= */

function configurarModales() {
    const modalFormulario = document.getElementById(
        "plants-modal"
    );

    const modalConfirmacion = document.getElementById(
        "plants-feedback-modal"
    );

    if (!window.SGEU?.crearModal) {
        console.error("No se ha cargado correctamente modal.js");
        return;
    }

    if (modalFormulario) {
        plantasModal = window.SGEU.crearModal({
            modal: modalFormulario,
            botonesCerrar: [
                ...modalFormulario.querySelectorAll("[data-modal-close]")
            ]
        });
    }

    if (modalConfirmacion) {
        confirmacionModal = window.SGEU.crearModal({
            modal: modalConfirmacion,
            botonesCerrar: [
                document.getElementById("plants-feedback-cancel"),
                modalConfirmacion.querySelector(
                    ".plants-feedback-overlay"
                )
            ]
        });
    }
}

/* =========================================================
   EVENTOS
========================================================= */

function configurarEventos() {
    const botonNuevo = document.getElementById(
        "plants-new-button"
    );

    const formulario = document.getElementById(
        "plants-form"
    );

    const buscador = document.getElementById(
        "plants-search"
    );

    const filtroEdificio = document.getElementById(
        "plants-building-filter"
    );

    const filtroAnho = document.getElementById(
        "plants-year-filter"
    );

    const paginacion = document.getElementById(
        "plants-pagination"
    );

    const tabla = document.getElementById(
        "plants-table-body"
    );

    const botonConfirmar = document.getElementById(
        "plants-feedback-confirm"
    );

    const botonFiltros = document.getElementById(
        "plants-filter-toggle"
    );

    const panelFiltros = document.getElementById(
        "plants-filter-panel"
    );

    const botonAplicarFiltros = document.getElementById(
        "plants-filter-apply"
    );

    const botonLimpiarFiltros = document.getElementById(
        "plants-filter-reset"
    );

    const selectorEdificio = document.getElementById(
        "plants-building"
    );

    botonNuevo?.addEventListener(
        "click",
        abrirFormularioNuevo
    );

    formulario?.addEventListener(
        "submit",
        guardarPlanta
    );

    buscador?.addEventListener(
        "input",
        aplicarFiltros
    );

    selectorEdificio?.addEventListener(
        "change",
        actualizarAyudaEdificio
    );

    botonFiltros?.addEventListener("click", () => {
        const abierto =
            botonFiltros.getAttribute("aria-expanded") === "true";

        botonFiltros.setAttribute(
            "aria-expanded",
            String(!abierto)
        );

        if (panelFiltros) {
            panelFiltros.hidden = abierto;
        }
    });

    botonAplicarFiltros?.addEventListener("click", () => {
        aplicarFiltros();

        if (panelFiltros) {
            panelFiltros.hidden = true;
        }

        botonFiltros?.setAttribute(
            "aria-expanded",
            "false"
        );
    });

    botonLimpiarFiltros?.addEventListener("click", () => {
        if (filtroEdificio) filtroEdificio.value = "";
        if (filtroAnho) filtroAnho.value = "";
        if (buscador) buscador.value = "";

        aplicarFiltros();

        if (panelFiltros) {
            panelFiltros.hidden = true;
        }

        botonFiltros?.setAttribute(
            "aria-expanded",
            "false"
        );
    });

    paginacion?.addEventListener(
        "click",
        cambiarPagina
    );

    tabla?.addEventListener(
        "click",
        gestionarAccionesTabla
    );

    botonConfirmar?.addEventListener(
        "click",
        eliminarPlanta
    );

    configurarValidacionesCampos();
}

/* =========================================================
   CONSULTA DE PLANTAS Y EDIFICIOS
========================================================= */

async function cargarPlantas() {
    const tabla = document.getElementById(
        "plants-table-body"
    );

    mostrarEstadoCarga(tabla);

    try {
        edificios = await cargarTodosLosEdificios();

        actualizarEdificioAsignadoDesdeEdificios();

        plantas = await cargarTodosLosRegistros(
            "planta",
            "PLANTAS_LOAD_ERROR"
        );

        actualizarFiltros();
        aplicarFiltros();

        mostrarMensaje("");
    } catch (error) {
        console.error("Error al cargar plantas:", error);

        mostrarMensaje(
            traducir("plantas.errors.load"),
            "error"
        );

        if (tabla) tabla.innerHTML = "";
    }
}

async function cargarTodosLosEdificios() {
    return cargarTodosLosRegistros(
        "edificio",
        "EDIFICIOS_LOAD_ERROR"
    );
}

async function cargarTodosLosRegistros(
    entidad,
    codigoError
) {
    const resultados = [];

    let empieza = 0;
    let total = 0;

    do {
        const respuesta = await consultarAPI(
            entidad,
            "SEARCH",
            {
                empieza,
                filaspagina: PLANTAS_POR_PAGINA
            }
        );

        if (!respuesta || respuesta.ok === false) {
            throw new Error(
                respuesta?.code || codigoError
            );
        }

        const registros = Array.isArray(respuesta.resource)
            ? respuesta.resource
            : [];

        resultados.push(...registros);

        total = Number(respuesta.total) || 0;

        empieza += PLANTAS_POR_PAGINA;

        if (
            registros.length === 0 ||
            registros.length < PLANTAS_POR_PAGINA
        ) {
            break;
        }

    } while (empieza < total);

    return resultados;
}

/* =========================================================
   EDIFICIO ASIGNADO AL GESTOR
========================================================= */

function actualizarEdificioAsignadoDesdeEdificios() {
    if (!esGestor()) return;

    const idUsuario = Number(usuarioSesion.id_usuario);

    const edificiosAsignados = edificios
        .filter(edificio =>
            Array.isArray(edificio.gestores) &&
            edificio.gestores.some(gestor =>
                Number(gestor.id_usuario) === idUsuario
            )
        )
        .map(edificio => Number(edificio.id_edificio));

    idEdificiosAsignados = edificiosAsignados
        ? edificiosAsignados
        : null;

    usuarioSesion.idEdificiosAsignados = idEdificiosAsignados;

    sessionStorage.setItem(
        "sgeu_usuario",
        JSON.stringify(usuarioSesion)
    );
}

/* =========================================================
   FILTROS
========================================================= */

function actualizarFiltros() {
    actualizarFiltroEdificios();
    actualizarFiltroAnhos();
}

function actualizarFiltroEdificios() {
    const filtro = document.getElementById(
        "plants-building-filter"
    );

    if (!filtro) return;

    const valorAnterior = filtro.value;

    filtro.innerHTML = `
        <option value="">
            ${escaparHTML(traducir("plantas.filter.allBuildings"))}
        </option>

        ${edificios.map(edificio => `
            <option value="${escaparHTML(edificio.id_edificio)}">
                ${escaparHTML(edificio.nom_edificio)}
            </option>
        `).join("")}
    `;

    if (
        edificios.some(edificio =>
            String(edificio.id_edificio) === valorAnterior
        )
    ) {
        filtro.value = valorAnterior;
    }
}

function actualizarFiltroAnhos() {
    const filtro = document.getElementById(
        "plants-year-filter"
    );

    if (!filtro) return;

    const valorAnterior = filtro.value;

    const anhos = [
        ...new Set(
            plantas
                .map(planta => planta.anho_acad_planta)
                .filter(Boolean)
        )
    ].sort().reverse();

    filtro.innerHTML = `
        <option value="">
            ${escaparHTML(traducir("edificios.filter.allYears"))}
        </option>

        ${anhos.map(anho => `
            <option value="${escaparHTML(anho)}">
                ${escaparHTML(anho)}
            </option>
        `).join("")}
    `;

    if (anhos.includes(valorAnterior)) {
        filtro.value = valorAnterior;
    }
}

/* =========================================================
   BÚSQUEDA Y FILTRADO
========================================================= */

function aplicarFiltros() {
    const buscador = document.getElementById(
        "plants-search"
    );

    const filtroEdificio = document.getElementById(
        "plants-building-filter"
    );

    const filtroAnho = document.getElementById(
        "plants-year-filter"
    );

    const texto = normalizarTexto(
        buscador?.value || ""
    );

    const edificioSeleccionado =
        filtroEdificio?.value || "";

    const anhoSeleccionado =
        filtroAnho?.value || "";

    plantasFiltradas = plantas.filter(planta => {
        const nombre = normalizarTexto(
            planta.nom_planta || ""
        );

        const nombreEdificio = normalizarTexto(
            obtenerNombreEdificio(planta)
        );

        const coincideTexto =
            nombre.includes(texto) ||
            nombreEdificio.includes(texto);

        const coincideEdificio =
            !edificioSeleccionado ||
            Number(planta.id_edificio) ===
            Number(edificioSeleccionado);

        const coincideAnho =
            !anhoSeleccionado ||
            planta.anho_acad_planta === anhoSeleccionado;

        return (
            coincideTexto &&
            coincideEdificio &&
            coincideAnho
        );
    });

    paginaActual = 1;

    renderizarPlantas();
}

function normalizarTexto(texto) {
    return String(texto)
        .toLocaleLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function obtenerNombreEdificio(planta) {
    if (planta.nom_edificio) {
        return planta.nom_edificio;
    }

    const edificio = edificios.find(elemento =>
        Number(elemento.id_edificio) ===
        Number(planta.id_edificio)
    );

    return edificio?.nom_edificio || "";
}

/* =========================================================
   VALIDACIÓN DE CAMPOS
========================================================= */

function configurarValidacionesCampos() {
    registrarValidacion(
        document.getElementById("plants-name"),
        validarNombrePlanta
    );

    registrarValidacion(
        document.getElementById("plants-academic-year"),
        validarAnhoAcademico
    );

    registrarValidacion(
        document.getElementById("plants-total-surface"),
        validarSuperficieTotal
    );

    registrarValidacion(
        document.getElementById("plants-usable-surface"),
        validarSuperficieUtil
    );
}

function validarCampoObligatorio(input, claveError) {
    if (!input) return false;

    if (!input.value.trim()) {
        mostrarErrorCampo(
            input,
            traducir(claveError)
        );

        return false;
    }

    return true;
}

function validarNombrePlanta() {
    const input = document.getElementById("plants-name");

    if (!validarCampoObligatorio(
        input,
        "plantas.validation.nameRequired"
    )) {
        return false;
    }

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.planta.nombre_planta,
        {
            min_size: traducir(
                "plantas.validation.nameMinSize"
            ),
            max_size: traducir(
                "plantas.validation.nameMaxSize"
            ),
            format: traducir(
                "plantas.validation.nameFormat"
            )
        }
    );
}

function validarAnhoAcademico() {
    const input = document.getElementById(
        "plants-academic-year"
    );

    if (!validarCampoObligatorio(
        input,
        "plantas.validation.academicYearRequired"
    )) {
        return false;
    }

    const valido = validarCampoTexto(
        input,
        REGLAS_CAMPOS.planta.anho_academico_planta,
        {
            min_size: traducir(
                "plantas.validation.academicYearFormat"
            ),
            max_size: traducir(
                "plantas.validation.academicYearFormat"
            ),
            format: traducir(
                "plantas.validation.academicYearFormat"
            )
        }
    );

    if (!valido || !input) return false;

    const coincidencia = input.value.trim().match(
        /^(\d{4})-(\d{4})$/
    );

    if (!coincidencia) return false;

    const anhoInicio = Number(coincidencia[1]);
    const anhoFin = Number(coincidencia[2]);
    const anhoActual = new Date().getFullYear();
    if (anhoInicio < anhoActual) {
        mostrarErrorCampo(
            input,
            traducir(
                "plantas.validation.academicYearMin"
            )
        );

        return false;
    }

    if (anhoFin !== anhoInicio + 1) {
        mostrarErrorCampo(
            input,
            traducir(
                "plantas.validation.academicYearConsecutive"
            )
        );

        return false;
    }

    return true;
}

function validarSuperficieTotal() {
    const input = document.getElementById(
        "plants-total-surface"
    );

    if (!validarCampoObligatorio(
        input,
        "plantas.validation.totalSurfaceRequired"
    )) {
        return false;
    }

    const valido = validarCampoTexto(
        input,
        REGLAS_CAMPOS.planta.superficie_total,
        {
            min_size: traducir(
                "plantas.validation.surfaceMin"
            ),
            max_size: traducir(
                "plantas.validation.surfaceMax"
            ),
            format: traducir(
                "plantas.validation.surfaceFormat"
            )
        }
    );

    if (!valido || !input) return false;

    const valor = Number(input.value);

    if (!Number.isFinite(valor) || valor <= 0) {
        mostrarErrorCampo(
            input,
            traducir(
                "plantas.validation.surfaceMin"
            )
        );

        return false;
    }

    return validarRelacionSuperficies();
}

function validarSuperficieUtil() {
    const input = document.getElementById(
        "plants-usable-surface"
    );

    if (!validarCampoObligatorio(
        input,
        "plantas.validation.usableSurfaceRequired"
    )) {
        return false;
    }

    const valido = validarCampoTexto(
        input,
        REGLAS_CAMPOS.planta.superficie_usable,
        {
            min_size: traducir(
                "plantas.validation.surfaceMin"
            ),
            max_size: traducir(
                "plantas.validation.surfaceMax"
            ),
            format: traducir(
                "plantas.validation.surfaceFormat"
            )
        }
    );

    if (!valido || !input) return false;

    const valor = Number(input.value);

    if (!Number.isFinite(valor) || valor <= 0) {
        mostrarErrorCampo(
            input,
            traducir(
                "plantas.validation.surfaceMin"
            )
        );

        return false;
    }

    return validarRelacionSuperficies();
}

function validarRelacionSuperficies() {
    const inputTotal = document.getElementById(
        "plants-total-surface"
    );

    const inputUtil = document.getElementById(
        "plants-usable-surface"
    );

    if (
        !inputTotal?.value ||
        !inputUtil?.value
    ) {
        return true;
    }

    const total = Number(inputTotal.value);
    const util = Number(inputUtil.value);

    if (util > total) {
        mostrarErrorCampo(
            inputUtil,
            traducir(
                "plantas.validation.usableGreaterThanTotal"
            )
        );

        return false;
    }

    return true;
}

function validarFormularioPlanta() {
    const nombreValido = validarNombrePlanta();
    const anhoValido = validarAnhoAcademico();
    const totalValido = validarSuperficieTotal();
    const utilValido = validarSuperficieUtil();

    return (
        nombreValido &&
        anhoValido &&
        totalValido &&
        utilValido &&
        validarRelacionSuperficies()
    );
}

function limpiarErroresFormularioPlanta() {
    const formulario = document.getElementById(
        "plants-form"
    );

    limpiarErroresCampos(formulario);
}

/* =========================================================
   SELECTOR DE EDIFICIOS
========================================================= */

function renderizarSelectorEdificios(
    idEdificioSeleccionado = null,
    bloquear = false
) {
    const selector = document.getElementById(
        "plants-building"
    );

    if (!selector) return;

    let edificiosDisponibles = edificios;

    if (esGestor()) {
        edificiosDisponibles = edificios.filter(edificio =>
            idEdificiosAsignados.includes(Number(edificio.id_edificio))
        );
    }

    selector.innerHTML = `
        <option value="">
            ${escaparHTML(traducir("plantas.form.selectBuilding"))}
        </option>

        ${edificiosDisponibles.map(edificio => `
            <option value="${escaparHTML(edificio.id_edificio)}">
                ${escaparHTML(edificio.nom_edificio)}
                (${escaparHTML(edificio.anho_acad_edificio)})
            </option>
        `).join("")}
    `;

    if (idEdificioSeleccionado !== null) {
        selector.value = String(idEdificioSeleccionado);
    }

    selector.disabled = bloquear;

    actualizarAyudaEdificio();
}

function actualizarAyudaEdificio() {
    const selector = document.getElementById(
        "plants-building"
    );

    if (!selector) return;

    const edificio = edificios.find(elemento =>
        Number(elemento.id_edificio) ===
        Number(selector.value)
    );

    const inputAnho = document.getElementById(
        "plants-academic-year"
    );

    const ayuda = document.getElementById(
        "plants-academic-year-help"
    );

    if (ayuda && edificio) {
        ayuda.textContent = traducir(
            "plantas.form.buildingAcademicYear"
        ).replace(
            "{year}",
            edificio.anho_acad_edificio
        );
    } else if (ayuda) {
        traducir("plantas.form.academicYearHelp")
    }

    // En el alta se completa automáticamente el año académico.
    if (
        inputAnho &&
        edificio &&
        modoFormulario === "ADD"
    ) {
        inputAnho.value = edificio.anho_acad_edificio || "";
    }
}

/* =========================================================
   RENDERIZADO DE TABLA
========================================================= */

function renderizarPlantas() {
    const tabla = document.getElementById(
        "plants-table-body"
    );

    const contador = document.getElementById(
        "plants-count"
    );

    const estadoVacio = document.getElementById(
        "plants-empty"
    );

    if (!tabla) return;

    const total = plantasFiltradas.length;

    const totalPaginas = Math.ceil(
        total / PLANTAS_POR_PAGINA
    );

    const inicio =
        (paginaActual - 1) * PLANTAS_POR_PAGINA;

    const registros = plantasFiltradas.slice(
        inicio,
        inicio + PLANTAS_POR_PAGINA
    );

    tabla.innerHTML = registros.map(planta => {
        const puedeGestionar =
            puedeGestionarPlanta(planta);

        return `
            <tr>
                <td>
                    ${escaparHTML(planta.id_edificio)}
                </td>

                <td>
                    ${escaparHTML(planta.id_planta)}
                </td>

                <td>
                    ${escaparHTML(obtenerNombreEdificio(planta))}
                </td>

                <td>
                    ${escaparHTML(planta.nom_planta)}
                </td>

                <td>
                    ${escaparHTML(planta.anho_acad_planta)}
                </td>

                <td>
                    <div class="table-actions">

                        <button
                            type="button"
                            class="table-action-button"
                            data-action="view"
                            data-building-id="${escaparHTML(planta.id_edificio)}"
                            data-plant-id="${escaparHTML(planta.id_planta)}"
                            aria-label="Ver detalles">
                            <span data-icon="eye" aria-hidden="true"></span>
                        </button>

                        ${puedeGestionar ? `
                            <button
                                type="button"
                                class="table-action-button"
                                data-action="edit"
                                data-building-id="${escaparHTML(planta.id_edificio)}"
                                data-plant-id="${escaparHTML(planta.id_planta)}"
                                aria-label="${escaparHTML(traducir("plantas.actions.edit"))}">
                                <span data-icon="edit" aria-hidden="true"></span>
                            </button>

                            <button
                                type="button"
                                class="table-action-button"
                                data-action="delete"
                                data-building-id="${escaparHTML(planta.id_edificio)}"
                                data-plant-id="${escaparHTML(planta.id_planta)}"
                                aria-label="${escaparHTML(traducir("plantas.actions.delete"))}">
                                <span data-icon="trash" aria-hidden="true"></span>
                            </button>
                        ` : ""}

                    </div>
                </td>
            </tr>
        `;
    }).join("");

    if (contador) {
        const clave = total === 1
            ? "plantas.countOne"
            : "plantas.countMany";

        contador.textContent = traducir(clave).replace(
            "{count}",
            total
        );
    }

    if (estadoVacio) {
        estadoVacio.hidden = total > 0;
    }

    renderizarPaginacion(totalPaginas);

    if (typeof window.renderIcons === "function") {
        window.renderIcons();
    }
}

/* =========================================================
   PAGINACIÓN
========================================================= */

function renderizarPaginacion(totalPaginas) {
    const contenedor = document.getElementById(
        "plants-pagination"
    );

    if (!contenedor) return;

    if (totalPaginas <= 1) {
        contenedor.innerHTML = "";
        return;
    }

    let html = `
        <button
            type="button"
            data-page="${paginaActual - 1}"
            ${paginaActual === 1 ? "disabled" : ""}
            aria-label="${escaparHTML(traducir("common.previous"))}">
            ${escaparHTML(traducir("common.previous"))}
        </button>
    `;

    for (
        let pagina = 1;
        pagina <= totalPaginas;
        pagina++
    ) {
        html += `
            <button
                type="button"
                data-page="${pagina}"
                class="${pagina === paginaActual ? "active" : ""}"
                ${pagina === paginaActual
                ? 'aria-current="page"'
                : ""}>
                ${pagina}
            </button>
        `;
    }

    html += `
        <button
            type="button"
            data-page="${paginaActual + 1}"
            ${paginaActual === totalPaginas ? "disabled" : ""}
            aria-label="${escaparHTML(traducir("common.next"))}">
            ${escaparHTML(traducir("common.next"))}
        </button>
    `;

    contenedor.innerHTML = html;
}

function cambiarPagina(evento) {
    const boton = evento.target.closest("[data-page]");

    if (!boton || boton.disabled) return;

    const pagina = Number(boton.dataset.page);

    const totalPaginas = Math.ceil(
        plantasFiltradas.length / PLANTAS_POR_PAGINA
    );

    if (pagina < 1 || pagina > totalPaginas) return;

    paginaActual = pagina;

    renderizarPlantas();
}

/* =========================================================
   ALTA
========================================================= */

function abrirFormularioNuevo() {
    modoFormulario = "ADD";
    if (esGestor() && idEdificiosAsignados.length === 0) {
        mostrarMensajeFormulario(
            traducir("plantas.errors.noAssignedBuilding")
        );
        return;
    }
    const formulario = document.getElementById("plants-form");

    formulario?.reset();
    establecerValor("plants-id", "");
    establecerValor("plants-original-building", "");
    establecerValor("plants-id-display", "");

    mostrarGrupoIdentificador(false);

    const edificioPreseleccionado = esGestor() && idEdificiosAsignados.length === 1
        ? idEdificiosAsignados[0]
        : null;
    renderizarSelectorEdificios(edificioPreseleccionado, false);

    limpiarErroresFormularioPlanta();
    limpiarMensajeFormulario();

    cambiarTituloModal(
        traducir("plantas.modal.newTitle"),
        traducir("plantas.modal.newDescription")
    );

    const botonGuardar = document.getElementById("plants-save-button");
    if (botonGuardar) {
        botonGuardar.disabled = false;
    }

    plantasModal?.abrir();
}

/* =========================================================
   EDICIÓN
========================================================= */

function abrirFormularioEdicion(planta) {

    modoFormulario = "EDIT";

    establecerValor(
        "plants-id",
        planta.id_planta
    );

    establecerValor(
        "plants-id-display",
        planta.id_planta
    );

    establecerValor(
        "plants-original-building",
        planta.id_edificio
    );

    establecerValor(
        "plants-name",
        planta.nom_planta
    );

    establecerValor(
        "plants-academic-year",
        planta.anho_acad_planta
    );

    establecerValor(
        "plants-total-surface",
        planta.superf_total
    );

    establecerValor(
        "plants-usable-surface",
        planta.superf_usable
    );

    mostrarGrupoIdentificador(true);

    renderizarSelectorEdificios(
        Number(planta.id_edificio),
        true
    );

    limpiarErroresFormularioPlanta();
    limpiarMensajeFormulario();

    cambiarTituloModal(
        traducir("plantas.modal.editTitle"),
        traducir("plantas.modal.editDescription")
    );

    const botonGuardar = document.getElementById(
        "plants-save-button"
    );

    if (botonGuardar) {
        botonGuardar.disabled = false;
    }

    plantasModal?.abrir();
}

function mostrarGrupoIdentificador(mostrar) {
    const input = document.getElementById(
        "plants-id-display"
    );

    if (!input) return;

    const grupo = input.closest(".plants-form-group") ||
        input.parentElement;

    if (grupo) {
        grupo.hidden = !mostrar;
    }
}

/* =========================================================
   GUARDAR PLANTA
========================================================= */

async function guardarPlanta(evento) {
    evento.preventDefault();

    if (!validarFormularioPlanta()) return;

    const valorIdEdificio = obtenerValor("plants-building");

    if (!valorIdEdificio) {
        mostrarMensajeFormulario(
            traducir("plantas.validation.buildingRequired")
        );

        return;
    }

    const idEdificio = Number(valorIdEdificio);

    if (!Number.isInteger(idEdificio) || idEdificio <= 0) {
        mostrarMensajeFormulario(
            traducir("plantas.errors.invalidBuilding")
        );

        return;
    }

    const idPlanta = obtenerValor("plants-id");

    // Comprobación adicional de permisos.
    if (modoFormulario === "ADD") {
        if (esGestor() && !idEdificiosAsignados.includes(idEdificio)) {
            mostrarMensajeFormulario(traducir("plantas.errors.noPermissionCreate"));
            return;
        }
        if (
            !edificios.some(edificio =>
                Number(edificio.id_edificio) === idEdificio
            )
        ) {
            mostrarMensajeFormulario(
                traducir("plantas.errors.invalidBuilding")
            );

            return;
        }
    }

    if (modoFormulario === "EDIT") {
        const idEdificioOriginal = Number(
            obtenerValor("plants-original-building")
        );

        if (idEdificio !== idEdificioOriginal) {
            mostrarMensajeFormulario(
                traducir("plantas.errors.buildingCannotChange")
            );

            return;
        }
    }

    const edificio = edificios.find(elemento =>
        Number(elemento.id_edificio) === idEdificio
    );

    if (!edificio) {
        mostrarMensajeFormulario(
            traducir("plantas.errors.invalidBuilding")
        );

        return;
    }

    const nombre = obtenerValor("plants-name").trim();
    const anho = obtenerValor("plants-academic-year").trim();

    const superficieTotal = Number(
        obtenerValor("plants-total-surface")
    );

    const superficieUtil = Number(
        obtenerValor("plants-usable-surface")
    );

    if (
        !nombre ||
        !Number.isFinite(superficieTotal) ||
        !Number.isFinite(superficieUtil) ||
        superficieTotal <= 0 ||
        superficieUtil <= 0 ||
        superficieUtil > superficieTotal
    ) {
        mostrarMensajeFormulario(
            traducir("plantas.errors.invalidData")
        );

        return;
    }

    if (anho !== edificio.anho_acad_edificio) {
        mostrarMensajeFormulario(
            traducir("plantas.errors.academicYearMismatch")
        );

        return;
    }

    const accion = modoFormulario;

    const parametros = {
        id_edificio: idEdificio,
        nom_planta: nombre,
        superf_total: superficieTotal,
        superf_usable: superficieUtil,
        anho_acad_planta: anho
    };

    // El backend genera id_planta durante el alta.
    // En edición se envía la clave compuesta completa.
    if (accion === "EDIT") {
        parametros.id_planta = Number(idPlanta);
    }

    const botonGuardar = document.getElementById(
        "plants-save-button"
    );

    if (botonGuardar) {
        botonGuardar.disabled = true;
    }

    try {
        const respuesta = await consultarAPI(
            "planta",
            accion,
            parametros
        );

        if (
            !respuesta ||
            respuesta.ok === false ||
            respuesta.code !== "QUERY_OK"
        ) {
            throw new Error(
                respuesta?.code || "PLANTA_SAVE_ERROR"
            );
        }

        plantasModal?.cerrar();

        await cargarPlantas();

        mostrarMensaje(
            traducir(
                accion === "ADD"
                    ? "plantas.messages.created"
                    : "plantas.messages.updated"
            ),
            "success"
        );

    } catch (error) {
        console.error("Error al guardar planta:", error);

        mostrarMensajeFormulario(
            traducir("plantas.errors.save")
        );

    } finally {
        if (botonGuardar) {
            botonGuardar.disabled = false;
        }
    }
}

/* =========================================================
   ACCIONES DE LA TABLA
========================================================= */

function gestionarAccionesTabla(evento) {
    const boton = evento.target.closest("[data-action]");

    if (!boton) return;

    const accion = boton.dataset.action;

    const idEdificio = boton.dataset.buildingId;
    const idPlanta = boton.dataset.plantId;

    const planta = buscarPlanta(
        idEdificio,
        idPlanta
    );

    if (!planta) return;

    switch (accion) {
        case "view":
            window.location.href = `plantas-detalle.html?id_edificio=${encodeURIComponent(idEdificio)}&id_planta=${encodeURIComponent(idPlanta)}`;
            break;
        case "edit":
            abrirFormularioEdicion(planta);
            break;

        case "delete":
            confirmarEliminarPlanta(planta);
            break;
    }
}

function buscarPlanta(idEdificio, idPlanta) {
    return plantas.find(planta =>
        Number(planta.id_edificio) === Number(idEdificio) &&
        Number(planta.id_planta) === Number(idPlanta)
    );
}

/* =========================================================
   ELIMINACIÓN
========================================================= */

function confirmarEliminarPlanta(planta) {

    plantaPendienteEliminar = {
        id_edificio: Number(planta.id_edificio),
        id_planta: Number(planta.id_planta)
    };

    const mensaje = document.getElementById(
        "plants-feedback-text"
    );

    if (mensaje) {
        mensaje.textContent = traducir(
            "plantas.confirmations.deleteMessage"
        ).replace(
            "{name}",
            planta.nom_planta
        );
    }

    const botonConfirmar = document.getElementById(
        "plants-feedback-confirm"
    );

    if (botonConfirmar) {
        botonConfirmar.disabled = false;
    }

    confirmacionModal?.abrir();
}

async function eliminarPlanta() {

    const planta = buscarPlanta(
        plantaPendienteEliminar.id_edificio,
        plantaPendienteEliminar.id_planta
    );

    if (!planta || !puedeGestionarPlanta(planta)) {
        plantaPendienteEliminar = null;
        confirmacionModal?.cerrar();

        return;
    }

    const boton = document.getElementById(
        "plants-feedback-confirm"
    );

    if (boton) {
        boton.disabled = true;
    }

    try {
        const respuesta = await consultarAPI(
            "planta",
            "DELETE",
            {
                id_edificio: plantaPendienteEliminar.id_edificio,
                id_planta: plantaPendienteEliminar.id_planta
            }
        );

        if (
            !respuesta ||
            respuesta.ok === false ||
            respuesta.code !== "QUERY_OK"
        ) {
            throw new Error(
                respuesta?.code || "PLANTA_DELETE_ERROR"
            );
        }

        confirmacionModal?.cerrar();

        plantaPendienteEliminar = null;

        await cargarPlantas();

        mostrarMensaje(
            traducir("plantas.messages.deleted"),
            "success"
        );

    } catch (error) {
        console.error("Error al eliminar planta:", error);

        const mensaje = document.getElementById(
            "plants-feedback-text"
        );

        if (mensaje) {
            mensaje.textContent = traducir(
                "plantas.errors.deleteRelatedSpaces"
            );
        }

    } finally {
        if (boton) {
            boton.disabled = false;
        }
    }
}

/* =========================================================
   TÍTULOS Y MENSAJES
========================================================= */

function cambiarTituloModal(titulo, descripcion) {
    const elementoTitulo = document.getElementById(
        "plants-modal-title"
    );

    const elementoDescripcion = document.getElementById(
        "plants-modal-description"
    );

    if (elementoTitulo) {
        elementoTitulo.textContent = titulo;
    }

    if (elementoDescripcion) {
        elementoDescripcion.textContent = descripcion;
    }
}

function mostrarMensajeFormulario(mensaje) {
    const elemento = document.getElementById(
        "plants-modal-message"
    );

    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = false;
}

function limpiarMensajeFormulario() {
    const elemento = document.getElementById(
        "plants-modal-message"
    );

    if (!elemento) return;

    elemento.textContent = "";
    elemento.hidden = true;
}

function mostrarMensaje(mensaje, tipo = "") {
    const elemento = document.getElementById(
        "plants-message"
    );

    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = !mensaje;

    elemento.classList.remove(
        "is-error",
        "is-success"
    );

    if (tipo === "error") {
        elemento.classList.add("is-error");
    }

    if (tipo === "success") {
        elemento.classList.add("is-success");
    }
}

/* =========================================================
   UTILIDADES
========================================================= */

function establecerValor(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.value = valor ?? "";
    }
}

function obtenerValor(id) {
    return document.getElementById(id)?.value || "";
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(
        /[&<>"']/g,
        caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[caracter]
    );
}

function mostrarEstadoCarga(tabla) {
    if (!tabla) return;

    tabla.innerHTML = `
        <tr>
            <td colspan="5">
                ${escaparHTML(traducir("common.loading"))}
            </td>
        </tr>
    `;
}