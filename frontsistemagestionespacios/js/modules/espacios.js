/* =========================================================
   Archivo: espacios.js
   Descripción: Gestión de espacios.
   ========================================================= */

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

document.addEventListener("DOMContentLoaded", iniciarEspacios);

const ESPACIOS_POR_PAGINA = 25;
const CATEGORIAS_ESPACIO = REGLAS_CAMPOS.espacio.cat_espacio.valores;

let espacios = [];
let espaciosFiltrados = [];

let edificios = [];
let plantas = [];
let facultades = [];

let paginaActual = 1;
let espacioPendienteEliminar = null;
let modalEspacios = null;

/* =========================================================
   USUARIO Y PERMISOS
========================================================= */

const usuarioSesion = JSON.parse(
    sessionStorage.getItem("sgeu_usuario") || "{}"
);
const idUsuario = Number(usuarioSesion.id_usuario);
const idGrupo = Number(usuarioSesion.id_grupo);

function esAdmin() {
    return idGrupo === 1;
}

function esGestor() {
    return idGrupo === 2;
}

function puedeEditarEspacio(espacio) {
    if (esAdmin()) return true;

    return esGestor() &&
        Number(espacio.id_gestor) === idUsuario;
}

function obtenerEdificiosGestionados() {
    if (esAdmin()) {
        return edificios;
    }

    if (!esGestor() || !idUsuario) {
        return [];
    }

    return edificios.filter(edificio => {
        const gestores = Array.isArray(edificio.gestores)
            ? edificio.gestores
            : [];

        return gestores.some(gestor =>
            Number(gestor.id_usuario) === idUsuario &&
            String(gestor.anho_acad_edificio) ===
            String(edificio.anho_acad_edificio)
        );
    });
}


/* =========================================================
   INICIALIZACIÓN
========================================================= */

async function iniciarEspacios() {
    configurarModal();
    configurarEventos();
    configurarValidacionesCampos();

    document.addEventListener("langChanged", () => {
        prepararSelectores();
        aplicarFiltros();

        // Actualiza los mensajes de validación que sigan visibles.
        [
            validarNombreEspacio,
            validarSuperficieEspacio,
            validarInventarioEspacio,
            validarCapacidadEspacio,
            validarEdificioEspacio,
            validarPlantaEspacio,
            validarCategoriaEspacio
        ].forEach((validar, indice) => {
            const inputs = [
                document.getElementById("spaces-name"),
                document.getElementById("spaces-surface"),
                document.getElementById("spaces-inventory"),
                document.getElementById("spaces-capacity"),
                document.getElementById("spaces-building"),
                document.getElementById("spaces-floor"),
                document.getElementById("spaces-category")
            ];

            if (inputs[indice]?.classList.contains("is-invalid")) {
                validar();
            }
        });
    });

    cargarDatosIniciales();
}

function configurarModal() {
    if (window.SGEU?.crearModal) {
        modalEspacios = window.SGEU.crearModal({
            modal: document.getElementById("spaces-modal"),
            botonesCerrar: document.getElementById("spaces-modal").querySelectorAll(
                "[data-modal-close]"
            )
        });
    }
}

function configurarEventos() {

    document.getElementById("spaces-new-button").addEventListener(
        "click",
        abrirModalNuevo
    );

    document.getElementById("spaces-form").addEventListener(
        "submit",
        guardarEspacio
    );

    document.getElementById("spaces-search").addEventListener(
        "input",
        aplicarFiltros
    );

    document.getElementById("spaces-filter-toggle").addEventListener(
        "click",
        alternarFiltros
    );

    document.getElementById("spaces-filter-apply").addEventListener(
        "click",
        () => {
            aplicarFiltros();

            document.getElementById("spaces-filter-panel").hidden = true;
            document.getElementById("spaces-filter-toggle").setAttribute(
                "aria-expanded",
                "false"
            );
        }
    );

    document.getElementById("spaces-filter-reset").addEventListener(
        "click",
        limpiarFiltros
    );

    document.getElementById("spaces-building-filter").addEventListener(
        "change",
        actualizarFiltroPlantas
    );

    document.getElementById("spaces-building").addEventListener(
        "change",
        () => {
            actualizarPlantasFormulario();
            validarEdificioEspacio();
        }
    );

    document.getElementById("spaces-floor").addEventListener(
        "change",
        () => {
            actualizarAnhoAcademico();
            validarPlantaEspacio();
        }
    );

    document.getElementById("spaces-feedback-confirm").addEventListener(
        "click",
        eliminarEspacio
    );

    document.getElementById("spaces-feedback-cancel").addEventListener(
        "click",
        cerrarModalConfirmacion
    );

    document.getElementById("spaces-table-body").addEventListener(
        "click",
        gestionarAccionesTabla
    );

    document.getElementById("spaces-pagination").addEventListener(
        "click",
        cambiarPagina
    );
}


/* =========================================================
   CARGA DE DATOS
========================================================= */

async function cargarDatosIniciales() {
    mostrarEstadoCarga();

    try {
        const resultados = await Promise.all([
            cargarTodosLosRegistros("edificio"),
            cargarTodosLosRegistros("planta"),
            cargarTodosLosRegistros("facultad"),
            cargarTodosLosRegistros("espacio")
        ]);

        edificios = resultados[0];
        plantas = resultados[1];
        facultades = resultados[2];
        espacios = resultados[3];

        prepararSelectores();
        aplicarFiltros();

    } catch (error) {

        mostrarMensaje(
            traducir("espacios.errors.load"),
            "error"
        );

        mostrarEstadoVacio();
    }
}

async function cargarTodosLosRegistros(entidad) {
    const registros = [];
    let empieza = 0;
    let total = null;

    while (total === null || registros.length < total) {
        const respuesta = await consultarAPI(
            entidad,
            "SEARCH",
            {
                empieza,
                filaspagina: ESPACIOS_POR_PAGINA
            }
        );

        if (!respuesta || respuesta.ok === false) {
            throw new Error(
                respuesta?.message || `Error al consultar ${entidad}.`
            );
        }

        const filas = Array.isArray(respuesta.resource)
            ? respuesta.resource
            : [];

        registros.push(...filas);

        total = Number(respuesta.total ?? registros.length);

        if (filas.length < ESPACIOS_POR_PAGINA) {
            break;
        }

        empieza += ESPACIOS_POR_PAGINA;
    }

    return registros;
}


/* =========================================================
   SELECTORES
========================================================= */

function prepararSelectores() {
    rellenarSelect(
        document.getElementById("spaces-building-filter"),
        edificios,
        "id_edificio",
        "nom_edificio",
        traducir("espacios.filter.allBuildings")
    );

    const edificiosDisponibles = obtenerEdificiosGestionados();

    rellenarSelect(
        document.getElementById("spaces-building"),
        edificiosDisponibles,
        "id_edificio",
        "nom_edificio",
        traducir("espacios.form.selectBuilding")
    );

    rellenarSelect(
        document.getElementById("spaces-faculty"),
        facultades,
        "id_facultad",
        "nom_facultad",
        traducir("espacios.form.noFaculty")
    );

    // Si el gestor no tiene edificios asignados,
    // el selector queda vacío y deshabilitado.
    document.getElementById("spaces-building").disabled = edificiosDisponibles.length === 0;

    const categorias = CATEGORIAS_ESPACIO.map(categoria => ({
        valor: categoria,
        nombre: traducir("espacios.detail.categories." + categoria)
    }));

    rellenarSelect(
        document.getElementById("spaces-category-filter"),
        categorias,
        "valor",
        "nombre",
        traducir("espacios.filter.allCategories")
    );

    rellenarSelect(
        document.getElementById("spaces-category"),
        categorias,
        "valor",
        "nombre",
        traducir("espacios.form.selectCategory")
    );

    prepararFiltroAnios();
}

function rellenarSelect(
    select,
    registros,
    campoValor,
    campoTexto,
    textoInicial
) {
    if (!select) return;

    const valorAnterior = select.value;

    select.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = textoInicial;

    select.appendChild(opcionInicial);

    registros.forEach(registro => {
        const opcion = document.createElement("option");

        opcion.value = registro[campoValor];
        opcion.textContent = registro[campoTexto];

        select.appendChild(opcion);
    });

    if (
        Array.from(select.options).some(
            opcion => opcion.value === valorAnterior
        )
    ) {
        select.value = valorAnterior;
    }
}

function prepararFiltroAnios() {
    const anios = [
        ...new Set(
            espacios
                .map(espacio => espacio.anho_acad_espacio)
                .filter(Boolean)
        )
    ].sort();

    const select = document.getElementById("spaces-year-filter");

    if (!select) return;

    const valorActual = select.value;

    select.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = traducir("espacios.filter.allYears");

    select.appendChild(opcionInicial);

    anios.forEach(anio => {
        const opcion = document.createElement("option");
        opcion.value = anio;
        opcion.textContent = anio;

        select.appendChild(opcion);
    });

    select.value = valorActual;
}


/* =========================================================
   EDIFICIOS Y PLANTAS
========================================================= */

function actualizarPlantasFormulario() {
    const idEdificio = Number(
        document.getElementById("spaces-building").value
    );

    const selectPlanta = document.getElementById("spaces-floor");

    if (!selectPlanta) return;

    const valorAnterior = selectPlanta.value;

    selectPlanta.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = traducir("espacios.form.selectFloor");

    selectPlanta.appendChild(opcionInicial);

    if (!idEdificio) {
        selectPlanta.disabled = true;
        limpiarErrorCampo(selectPlanta);

        actualizarAnhoAcademico();
        actualizarGestoresFormulario();

        return;
    }

    const plantasEdificio = plantas.filter(
        planta => Number(planta.id_edificio) === idEdificio
    );

    plantasEdificio.forEach(planta => {
        const opcion = document.createElement("option");

        opcion.value = planta.id_planta;
        opcion.textContent = planta.nom_planta
            ? `${planta.id_planta} - ${planta.nom_planta}`
            : planta.id_planta;

        selectPlanta.appendChild(opcion);
    });

    selectPlanta.disabled = plantasEdificio.length === 0;

    // Conserva la planta solo si sigue perteneciendo al edificio.
    if (
        plantasEdificio.some(
            planta => String(planta.id_planta) === String(valorAnterior)
        )
    ) {
        selectPlanta.value = valorAnterior;
    } else {
        selectPlanta.value = "";
    }

    limpiarErrorCampo(selectPlanta);

    actualizarAnhoAcademico();
    actualizarGestoresFormulario();
}

function actualizarAnhoAcademico() {
    const idEdificio = Number(
        document.getElementById("spaces-building").value
    );

    const idPlanta = Number(
        document.getElementById("spaces-floor").value
    );

    const planta = plantas.find(item =>
        Number(item.id_edificio) === idEdificio &&
        Number(item.id_planta) === idPlanta
    );

    const inputAnio = document.getElementById("spaces-academic-year");

    if (!inputAnio) return;

    inputAnio.value = planta?.anho_acad_planta || "";

    limpiarErrorCampo(inputAnio);
}

function actualizarGestoresFormulario() {
    const select = document.getElementById("spaces-manager");

    if (!select) return;

    const valorActual = select.value;

    select.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = traducir("espacios.form.noManager");

    select.appendChild(opcionInicial);

    const idEdificio = Number(
        document.getElementById("spaces-building").value
    );

    const edificio = edificios.find(
        item => Number(item.id_edificio) === idEdificio
    );

    const gestoresEdificio = Array.isArray(edificio?.gestores)
        ? edificio.gestores
        : [];

    gestoresEdificio.forEach(gestor => {
        const idGestor = gestor.id_usuario;

        if (!idGestor) return;

        const opcion = document.createElement("option");

        opcion.value = idGestor;

        opcion.textContent =
            gestor.nom_usuario ||
            gestor.nombre_usuario ||
            gestor.nombre ||
            `Gestor ${idGestor}`;

        select.appendChild(opcion);
    });

    const gestorSigueDisponible = Array.from(select.options)
        .some(opcion => opcion.value === String(valorActual));

    select.value = gestorSigueDisponible ? valorActual : "";

    // El gestor no puede cambiar el responsable del espacio.
    select.disabled = !esAdmin();
}


/* =========================================================
   FILTROS
========================================================= */

function alternarFiltros() {
    const panel = document.getElementById("spaces-filter-panel");
    const boton = document.getElementById("spaces-filter-toggle");

    if (!panel || !boton) return;

    const estaAbierto = !panel.hidden;

    panel.hidden = estaAbierto;

    boton.setAttribute(
        "aria-expanded",
        String(!estaAbierto)
    );
}

function actualizarFiltroPlantas() {
    const idEdificio = Number(
        document.getElementById("spaces-building-filter").value
    );

    const select = document.getElementById("spaces-floor-filter");

    if (!select) return;

    select.innerHTML = "";

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = traducir("espacios.filter.allFloors");

    select.appendChild(opcionInicial);

    if (!idEdificio) {
        select.disabled = true;
        aplicarFiltros();
        return;
    }

    const plantasEdificio = plantas.filter(
        planta => Number(planta.id_edificio) === idEdificio
    );

    plantasEdificio.forEach(planta => {
        const opcion = document.createElement("option");

        opcion.value = planta.id_planta;
        opcion.textContent = planta.nom_planta
            ? `${planta.id_planta} - ${planta.nom_planta}`
            : planta.id_planta;

        select.appendChild(opcion);
    });

    select.disabled = plantasEdificio.length === 0;

    aplicarFiltros();
}

function limpiarFiltros() {
    document.getElementById("spaces-search").value = "";
    document.getElementById("spaces-building-filter").value = "";

    document.getElementById("spaces-floor-filter").innerHTML = "";

    const opcionPlanta = document.createElement("option");
    opcionPlanta.value = "";
    opcionPlanta.textContent = traducir("espacios.filter.allFloors");

    document.getElementById("spaces-floor-filter").appendChild(opcionPlanta);
    document.getElementById("spaces-floor-filter").disabled = true;

    document.getElementById("spaces-category-filter").value = "";
    document.getElementById("spaces-year-filter").value = "";

    aplicarFiltros();
}

function aplicarFiltros() {
    const busqueda = normalizarTexto(
        document.getElementById("spaces-search").value || ""
    );

    const idEdificio =
        document.getElementById("spaces-building-filter").value || "";

    const idPlanta =
        document.getElementById("spaces-floor-filter").value || "";

    const categoria =
        document.getElementById("spaces-category-filter").value || "";

    const anio =
        document.getElementById("spaces-year-filter").value || "";

    espaciosFiltrados = espacios.filter(espacio => {
        const nombreEdificio = obtenerNombreEdificio(espacio);
        const nombrePlanta = obtenerNombrePlanta(espacio);

        const textoBusqueda = normalizarTexto([
            espacio.id_espacio,
            espacio.id_edificio,
            espacio.id_planta,
            espacio.nom_espacio,
            nombreEdificio,
            nombrePlanta,
            espacio.cat_espacio,
            espacio.anho_acad_espacio
        ].join(" "));

        const coincideBusqueda =
            !busqueda || textoBusqueda.includes(busqueda);

        const coincideEdificio =
            !idEdificio ||
            Number(espacio.id_edificio) === Number(idEdificio);

        const coincidePlanta =
            !idPlanta ||
            (
                Number(espacio.id_planta) === Number(idPlanta) &&
                Number(espacio.id_edificio) === Number(idEdificio)
            );

        const coincideCategoria =
            !categoria || espacio.cat_espacio === categoria;

        const coincideAnio =
            !anio || espacio.anho_acad_espacio === anio;

        return coincideBusqueda &&
            coincideEdificio &&
            coincidePlanta &&
            coincideCategoria &&
            coincideAnio;
    });

    paginaActual = 1;

    renderizarEspacios();
}


/* =========================================================
   NOMBRES DE EDIFICIOS Y PLANTAS
========================================================= */

function obtenerNombreEdificio(espacio) {
    if (espacio.nom_edificio) {
        return espacio.nom_edificio;
    }

    const edificio = edificios.find(
        item => Number(item.id_edificio) === Number(espacio.id_edificio)
    );

    return edificio?.nom_edificio || "";
}

function obtenerNombrePlanta(espacio) {
    if (espacio.nom_planta) {
        return espacio.nom_planta;
    }

    const planta = plantas.find(item =>
        Number(item.id_edificio) === Number(espacio.id_edificio) &&
        Number(item.id_planta) === Number(espacio.id_planta)
    );

    return planta?.nom_planta || "";
}


/* =========================================================
   TABLA
========================================================= */

function renderizarEspacios() {
    const inicio = (paginaActual - 1) * ESPACIOS_POR_PAGINA;

    const espaciosPagina = espaciosFiltrados.slice(
        inicio,
        inicio + ESPACIOS_POR_PAGINA
    );

    let total = espaciosFiltrados.length;
    const clave = total === 1
        ? "espacios.countOne"
        : "espacios.countMany";

    document.getElementById("spaces-count").textContent = traducir(clave).replace("{count}", total);

    if (total === 0) {
        document.getElementById("spaces-table-body").innerHTML = "";

        mostrarEstadoVacio();
        renderizarPaginacion();

        return;
    }

    document.getElementById("spaces-empty").hidden = true;

    document.getElementById("spaces-table-body").innerHTML =
        espaciosPagina.map(crearFilaEspacio).join("");

    if (typeof window.renderIcons === "function") {
        window.renderIcons();
    }

    renderizarPaginacion();
}

function crearFilaEspacio(espacio) {
    const nombreEdificio = escaparHTML(
        obtenerNombreEdificio(espacio) || "-"
    );

    const nombrePlanta = escaparHTML(
        obtenerNombrePlanta(espacio) || "-"
    );

    const puedeGestionar = puedeEditarEspacio(espacio);

    return `
        <tr>
            <td>${escaparHTML(espacio.id_espacio)}</td>
            <td>${escaparHTML(espacio.id_edificio)}</td>
            <td>${escaparHTML(espacio.id_planta)}</td>
            <td>${escaparHTML(espacio.nom_espacio)}</td>
            <td>${nombreEdificio}</td>
            <td>${nombrePlanta}</td>
            <td>${traducir("espacios.detail.categories." + espacio.cat_espacio)}</td>
            <td>${escaparHTML(espacio.anho_acad_espacio)}</td>

            <td>
                <div class="table-actions">

                    <button
                        type="button"
                        class="table-action-button"
                        data-action="view"
                        data-id="${escaparHTML(espacio.id_espacio)}"
                        aria-label="${traducir("common.viewDetails")}">
                        <span data-icon="eye" aria-hidden="true"></span>
                    </button>

                    ${puedeGestionar ? `
                        <button
                            type="button"
                            class="table-action-button"
                            data-action="edit"
                            data-id="${escaparHTML(espacio.id_espacio)}"
                            aria-label="${traducir("common.edit")}">
                            <span data-icon="edit" aria-hidden="true"></span>
                        </button>

                        <button
                            type="button"
                            class="table-action-button"
                            data-action="delete"
                            data-id="${escaparHTML(espacio.id_espacio)}"
                            aria-label="${traducir("common.delete")}">
                            <span data-icon="trash" aria-hidden="true"></span>
                        </button>
                    ` : ""}

                </div>
            </td>
        </tr>
    `;
}

function renderizarPaginacion() {
    const totalPaginas = Math.ceil(
        espaciosFiltrados.length / ESPACIOS_POR_PAGINA
    );

    const contenedor = document.getElementById("spaces-pagination");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (totalPaginas <= 1) return;

    contenedor.appendChild(
        crearBotonPagina("‹", paginaActual - 1, paginaActual === 1)
    );

    for (let pagina = 1; pagina <= totalPaginas; pagina++) {
        const boton = crearBotonPagina(pagina, pagina, false);

        if (pagina === paginaActual) {
            boton.classList.add("active");
            boton.setAttribute("aria-current", "page");
        }

        contenedor.appendChild(boton);
    }

    contenedor.appendChild(
        crearBotonPagina(
            "›",
            paginaActual + 1,
            paginaActual === totalPaginas
        )
    );
}

function crearBotonPagina(texto, pagina, deshabilitado) {
    const boton = document.createElement("button");

    boton.type = "button";
    boton.textContent = texto;
    boton.dataset.page = pagina;
    boton.disabled = deshabilitado;

    return boton;
}

function cambiarPagina(evento) {
    const boton = evento.target.closest("[data-page]");

    if (!boton || boton.disabled) return;

    paginaActual = Number(boton.dataset.page);

    renderizarEspacios();
}


/* =========================================================
   ACCIONES DE LA TABLA
========================================================= */

function gestionarAccionesTabla(evento) {
    const boton = evento.target.closest("[data-action]");

    if (!boton) return;

    const idEspacio = Number(boton.dataset.id);

    const espacio = espacios.find(
        item => Number(item.id_espacio) === idEspacio
    );

    if (!espacio) return;

    const accion = boton.dataset.action;

    if (accion === "view") {
        window.location.href =
            `espacios-detalle.html?id_espacio=${encodeURIComponent(idEspacio)}`;

        return;
    }

    if (!puedeEditarEspacio(espacio)) {
        mostrarMensaje(
            traducir("espacios.errors.noPermissionEdit"),
            "error"
        );

        return;
    }

    switch (accion) {
        case "edit":
            abrirModalEdicion(espacio);
            break;

        case "delete":
            abrirModalConfirmacion(espacio);
            break;
    }
}


/* =========================================================
   MODAL DE ESPACIO
========================================================= */

function abrirModalNuevo() {
    document.getElementById("spaces-form").reset();

    limpiarErroresCampos(document.getElementById("spaces-form"));
    limpiarMensajeFormulario();

    document.getElementById("spaces-id").value = "";
    document.getElementById("spaces-id-display").value = "";
    document.getElementById("spaces-id-group").hidden = true;

    document.getElementById("spaces-modal-title").textContent =
        traducir("espacios.modal.newTitle");

    document.getElementById("spaces-modal-description").textContent =
        traducir("espacios.modal.newDescription");

    document.getElementById("spaces-floor").innerHTML = `
        <option value="">
            ${traducir("espacios.form.selectFloor")
        }
        </option>
    `;

    document.getElementById("spaces-floor").disabled = true;
    document.getElementById("spaces-academic-year").value = "";

    actualizarGestoresFormulario();

    abrirModal();
}

function abrirModalEdicion(espacio) {
    if (!puedeEditarEspacio(espacio)) return;

    document.getElementById("spaces-form").reset();

    limpiarErroresCampos(document.getElementById("spaces-form"));
    limpiarMensajeFormulario();

    document.getElementById("spaces-id").value = espacio.id_espacio;
    document.getElementById("spaces-id-display").value = espacio.id_espacio;
    document.getElementById("spaces-id-group").hidden = false;

    document.getElementById("spaces-modal-title").textContent =
        traducir("espacios.modal.editTitle");

    document.getElementById("spaces-modal-description").textContent =
        traducir("espacios.modal.editDescription");

    document.getElementById("spaces-building").value = espacio.id_edificio;

    actualizarPlantasFormulario();

    document.getElementById("spaces-floor").value = espacio.id_planta;

    document.getElementById("spaces-name").value = espacio.nom_espacio || "";
    document.getElementById("spaces-category").value = espacio.cat_espacio || "";

    document.getElementById("spaces-academic-year").value =
        espacio.anho_acad_espacio || "";

    document.getElementById("spaces-surface").value =
        espacio.superf_espacio ?? "";

    document.getElementById("spaces-inventory").value =
        espacio.num_invent_espacio || "";

    document.getElementById("spaces-capacity").value =
        espacio.num_ocupantes_max ?? "";

    document.getElementById("spaces-faculty").value =
        espacio.id_facultad ?? "";

    actualizarGestoresFormulario();

    document.getElementById("spaces-manager").value =
        espacio.id_gestor ?? "";

    document.getElementById("spaces-manager").disabled = !esAdmin();

    abrirModal();
}

function abrirModal() {
    if (modalEspacios?.abrir) {
        modalEspacios.abrir();
        return;
    }

    document.getElementById("spaces-modal").hidden = false;
}

function cerrarModal() {
    if (modalEspacios?.cerrar) {
        modalEspacios.cerrar();
        return;
    }

    document.getElementById("spaces-modal").hidden = true;
}


/* =========================================================
   VALIDACIÓN DE CAMPOS
========================================================= */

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

function configurarValidacionesCampos() {
    registrarValidacion(
        document.getElementById("spaces-name"),
        validarNombreEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-surface"),
        validarSuperficieEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-inventory"),
        validarInventarioEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-capacity"),
        validarCapacidadEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-building"),
        validarEdificioEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-floor"),
        validarPlantaEspacio
    );

    registrarValidacion(
        document.getElementById("spaces-category"),
        validarCategoriaEspacio
    );
}

/*
 * Limpia únicamente el error visual del campo indicado.
 * No elimina los errores de los demás campos del formulario.
 */
function limpiarErrorCampo(input) {
    if (!input) return;

    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");

    const contenedor = input.closest(".form-group, .form-field, .mb-3") ||
        input.parentElement;

    if (!contenedor) return;

    const mensajes = contenedor.querySelectorAll(
        ".invalid-feedback, .field-error, .error-message"
    );

    mensajes.forEach(mensaje => {
        mensaje.textContent = "";
        mensaje.hidden = true;
    });
}

function validarNombreEspacio() {
    const input = document.getElementById("spaces-name");
    limpiarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.nameRequired"
    )) {
        return false;
    }

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.espacio.nom_espacio,
        {
            min_size: traducir(
                "espacios.validation.nameMinSize"
            ),
            max_size: traducir(
                "espacios.validation.nameMaxSize"
            ),
            format: traducir(
                "espacios.validation.nameFormat"
            )
        }
    );
}

function validarInventarioEspacio() {
    const input = document.getElementById("spaces-inventory");
    limpiarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.inventoryRequired"
    )) {
        return false;
    }

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.espacio.num_invent_espacio,
        {
            min_size: traducir(
                "espacios.validation.inventoryMinSize"
            ),
            max_size: traducir(
                "espacios.validation.inventoryMaxSize"
            ),
            format: traducir(
                "espacios.validation.inventoryFormat"
            )
        }
    );
}

function validarSuperficieEspacio() {
    const input = document.getElementById("spaces-surface");
    limpiarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.surfaceRequired"
    )) {
        return false;
    }

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.espacio.superf_espacio,
        {
            min_size: traducir(
                "espacios.validation.surfaceMin"
            ),
            max_size: traducir(
                "espacios.validation.surfaceMax"
            ),
            format: traducir(
                "espacios.validation.surfaceFormat"
            )
        }
    );
}

function validarCapacidadEspacio() {
    const input = document.getElementById("spaces-capacity");
    limpiarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.capacityRequired"
    )) {
        return false;
    }

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.espacio.num_ocupantes_max,
        {
            min_size: traducir(
                "espacios.validation.capacityMin"
            ),
            max_size: traducir(
                "espacios.validation.capacityMax"
            ),
            format: traducir(
                "espacios.validation.capacityFormat"
            )
        }
    );
}

function validarEdificioEspacio() {
    const input = document.getElementById("spaces-building");
    limpiarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.buildingRequired"
    )) {
        return false;
    }

    const edificioValido = edificios.some(
        edificio =>
            String(edificio.id_edificio) === String(input.value)
    );

    if (!edificioValido) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.buildingInvalid")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarPlantaEspacio() {
    const input = document.getElementById("spaces-floor");
    const idEdificio = document.getElementById("spaces-building").value;
    const idPlanta = input?.value;

    if (!idPlanta) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.floorRequired")
        );
    }

    const plantaValida = plantas.some(item =>
        String(item.id_edificio) === String(idEdificio) &&
        String(item.id_planta) === String(idPlanta)
    );

    if (!plantaValida) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.floorBuildingMismatch")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarCategoriaEspacio() {
    const input = document.getElementById("spaces-category");

    if (!input?.value) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.categoryRequired")
        );
    }

    if (!CATEGORIAS_ESPACIO.includes(input.value)) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.categoryInvalid")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarAnhoAcademico() {
    const input = document.getElementById("spaces-academic-year");
    const valor = input?.value?.trim() ?? "";

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.academicYearRequired"
    )) {
        return false;
    }

    const valido = validarCampoTexto(
        input,
        REGLAS_CAMPOS.espacio.anho_acad_espacio,
        {
            min_size: traducir(
                "espacios.validation.academicYearFormat"
            ),
            max_size: traducir(
                "espacios.validation.academicYearFormat"
            ),
            format: traducir(
                "espacios.validation.academicYearFormat"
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

    const idEdificio = document.getElementById("spaces-building").value;
    const idPlanta = document.getElementById("spaces-floor").value;

    const planta = plantas.find(item =>
        String(item.id_edificio) === String(idEdificio) &&
        String(item.id_planta) === String(idPlanta)
    );

    if (
        !planta ||
        String(planta.anho_acad_planta) !== valor
    ) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.academicYearMismatch")
        );
    }

    const edificio = edificios.find(
        item => String(item.id_edificio) === String(idEdificio)
    );

    if (
        edificio?.anho_acad_edificio &&
        String(edificio.anho_acad_edificio) !== valor
    ) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.academicYearMismatch")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarFacultadEspacio() {
    const input = document.getElementById("spaces-faculty");
    const valor = input?.value;

    // La facultad es opcional.
    if (!valor) {
        limpiarErrorCampo(input);
        return true;
    }

    const facultadValida = facultades.some(
        facultad => String(facultad.id_facultad) === String(valor)
    );

    if (!facultadValida) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.facultyInvalid")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarGestorEspacio() {
    const input = document.getElementById("spaces-manager");
    const valor = input?.value;

    // El responsable es opcional.
    if (!valor || !esAdmin()) {
        limpiarErrorCampo(input);
        return true;
    }

    const idEdificio = document.getElementById("spaces-building").value;

    const edificio = edificios.find(
        item => String(item.id_edificio) === String(idEdificio)
    );

    const gestores = Array.isArray(edificio?.gestores)
        ? edificio.gestores
        : [];

    const gestorValido = gestores.some(
        gestor => String(gestor.id_usuario) === String(valor)
    );

    if (!gestorValido) {
        return mostrarErrorCampo(input,
            traducir("espacios.validation.managerInvalid")
        );
    }

    limpiarErrorCampo(input);
    return true;
}

function validarFormulario() {
    const resultados = [
        validarNombreEspacio(),
        validarSuperficieEspacio(),
        validarInventarioEspacio(),
        validarCapacidadEspacio(),
        validarEdificioEspacio(),
        validarPlantaEspacio(),
        validarCategoriaEspacio(),
        validarAnhoAcademico(),
        validarFacultadEspacio(),
        validarGestorEspacio()
    ];

    return resultados.every(Boolean);
}


/* =========================================================
   CREAR Y EDITAR
========================================================= */

async function guardarEspacio(evento) {
    evento.preventDefault();

    if (!validarFormulario()) return;

    const idEspacio = document.getElementById("spaces-id").value;
    const esEdicion = Boolean(idEspacio);

    const espacioOriginal = esEdicion
        ? espacios.find(
            item => Number(item.id_espacio) === Number(idEspacio)
        )
        : null;

    if (
        esEdicion &&
        (!espacioOriginal || !puedeEditarEspacio(espacioOriginal))
    ) {
        mostrarMensajeFormulario(
            traducir("espacios.errors.noPermissionEdit")
        );

        return;
    }

    const ocupaciones = esEdicion
        ? (espacioOriginal.ocupaciones || [])
        : [];

    const datos = {
        nom_espacio: document.getElementById("spaces-name").value.trim(),

        superf_espacio: document.getElementById("spaces-surface").value.trim(),

        num_invent_espacio:
            document.getElementById("spaces-inventory").value.trim(),

        num_ocupantes_max:
            document.getElementById("spaces-capacity").value.trim(),

        cat_espacio:
            document.getElementById("spaces-category").value,

        anho_acad_espacio:
            document.getElementById("spaces-academic-year").value,

        id_edificio:
            document.getElementById("spaces-building").value,

        id_planta:
            document.getElementById("spaces-floor").value,

        id_facultad:
            document.getElementById("spaces-faculty").value || null,

        id_gestor: esAdmin()
            ? (document.getElementById("spaces-manager").value || null)
            : (esEdicion
                ? (espacioOriginal?.id_gestor ?? null)
                : idUsuario),

        ocupaciones: JSON.stringify(ocupaciones)
    };

    if (esEdicion) {
        datos.id_espacio = idEspacio;
    }

    const accion = esEdicion ? "EDIT" : "ADD";
    const botonGuardar = document.getElementById("spaces-save-button");

    if (botonGuardar) botonGuardar.disabled = true;

    try {
        const respuesta = await consultarAPI(
            "espacio",
            accion,
            datos
        );
        
        // Error específico: la superficie acumulada supera la superficie útil.
        if (respuesta?.code === "PLANT_USABLE_SURFACE_EXCEEDED") {
            limpiarMensajeFormulario();
            mostrarErrorSuperficiePlanta(respuesta.params);
            return;
        }

        // Resto de errores.
        if (
            !respuesta ||
            respuesta.ok === false ||
            respuesta.code !== "QUERY_OK"
        ) {
            throw new Error(
                respuesta?.message ||
                traducir("espacios.errors.save")
            );
        }

        cerrarModal();

        mostrarMensaje(
            traducir(
                esEdicion
                    ? "espacios.messages.updated"
                    : "espacios.messages.created"
            ),
            "success"
        );

        await cargarDatosIniciales();

    } catch (error) {

        mostrarMensajeFormulario(
            error.message ||
            traducir("espacios.errors.save")
        );

    } finally {
        if (botonGuardar) botonGuardar.disabled = false;
    }
}


/* =========================================================
   ELIMINAR
========================================================= */

function abrirModalConfirmacion(espacio) {
    espacioPendienteEliminar = espacio;

    document.getElementById("spaces-feedback-text").textContent =
        traducir("espacios.confirmations.deleteMessage");

    document.getElementById("spaces-feedback-modal").hidden = false;
}

function cerrarModalConfirmacion() {
    document.getElementById("spaces-feedback-modal").hidden = true;
    espacioPendienteEliminar = null;
}

async function eliminarEspacio() {
    if (!espacioPendienteEliminar) return;

    const espacio = espacioPendienteEliminar;

    if (!puedeEditarEspacio(espacio)) {
        cerrarModalConfirmacion();
        return;
    }

    const boton = document.getElementById("spaces-feedback-confirm");
    boton.disabled = true;

    try {
        const respuesta = await consultarAPI(
            "espacio",
            "DELETE",
            {
                id_espacio: espacio.id_espacio
            }
        );

        if (
            !respuesta ||
            respuesta.ok === false ||
            respuesta.code !== "QUERY_OK"
        ) {
            throw new Error(
                respuesta?.message ||
                traducir("espacios.errors.delete")
            );
        }

        cerrarModalConfirmacion();

        mostrarMensaje(
            traducir("espacios.messages.deleted"),
            "success"
        );

        await cargarDatosIniciales();

    } catch (error) {

        cerrarModalConfirmacion();

        mostrarMensaje(
            error.message ||
            traducir("espacios.errors.delete"),
            "error"
        );

    } finally {
        boton.disabled = false;
    }
}


/* =========================================================
   MENSAJES Y ESTADOS
========================================================= */

function mostrarErrorSuperficiePlanta(params = {}) {
    const input = document.getElementById("spaces-surface");

    return mostrarErrorCampo(
        input,
        traducir("espacios.validation.surfacePlantExceeded", {
            superficieResultante: params.superficieResultante,
            superficieUsable: params.superficieUsable
        })
    );
}

function mostrarEstadoCarga() {
    const traduccion = traducir("espacios.messages.loading");

    document.getElementById("spaces-empty").hidden = true;

    document.getElementById("spaces-table-body").innerHTML = `
        <tr>
            <td colspan="9" class="table-loading">
                 ${traduccion}
            </td>
        </tr>
    `;
}

function mostrarEstadoVacio() {
    document.getElementById("spaces-empty").hidden = false;
    document.getElementById("spaces-table-body").innerHTML = "";
}

function mostrarMensaje(mensaje, tipo = "info") {
    const elemento = document.getElementById("spaces-message");

    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = false;

    elemento.classList.remove(
        "message-success",
        "message-error",
        "message-info"
    );

    elemento.classList.add(`message-${tipo}`);

    if (tipo === "success") {
        setTimeout(() => {
            elemento.hidden = true;
        }, 4000);
    }
}

function mostrarMensajeFormulario(mensaje) {
    const elemento = document.getElementById("spaces-modal-message");

    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = false;
}

function limpiarMensajeFormulario() {
    const elemento = document.getElementById("spaces-modal-message");

    if (!elemento) return;

    elemento.textContent = "";
    elemento.hidden = true;
}


/* =========================================================
   UTILIDADES
========================================================= */

function normalizarTexto(texto) {
    return String(texto ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entidades[caracter];
    });
}