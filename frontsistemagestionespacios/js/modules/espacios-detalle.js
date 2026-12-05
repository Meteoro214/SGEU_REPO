import { consultarAPI } from "../api/api.js";
import { traducir } from "../i18n/i18n.js";
import {
    mostrarErrorCampo,
    ocultarErrorCampo,
    limpiarErroresCampos,
    validarCampoTexto
} from "../common/form-errors.js";
import {
    REGLAS_CAMPOS,
    registrarValidacion,
} from "../common/validation.js";

document.addEventListener("DOMContentLoaded", inicializar);

const CATEGORIAS_ESPACIO = REGLAS_CAMPOS.espacio.cat_espacio.valores;


const usuarioSesion = JSON.parse(
    sessionStorage.getItem("sgeu_usuario") || "{}"
);

let espacioActual = null;

let edificios = [];
let plantas = [];
let facultades = [];
let tiposOcupante = [];

let ocupaciones = [];
let indiceOcupacionEditando = null;
let ocupacionPendienteEliminar = null;

// Estado de búsqueda y filtros de ocupantes
let filtroTextoOcupantes = "";
let filtroTipoOcupantes = "";
let contenidoVacioOcupaciones = null;


function esAdmin() {
    return Number(usuarioSesion.id_grupo) === 1;
}

function esGestor() {
    return Number(usuarioSesion.id_grupo) === 2;
}

function puedeEditarEspacio() {
    if (!espacioActual || !usuarioSesion) return false;

    if (esAdmin()) return true;

    return (
        esGestor() &&
        Number(espacioActual.id_gestor) ===
        Number(usuarioSesion.id_usuario)
    );
}

function obtenerIdEspacioURL() {
    return new URLSearchParams(window.location.search)
        .get("id_espacio");
}

function traducirTipoOcupante(tipo) {
    if (!tipo) return "—";

    const clave = `espacios.detail.occupantTypes.${tipo
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "")
        .toLowerCase()}`;

    const traduccion = traducir(clave);

    return traduccion && traduccion !== clave
        ? traduccion
        : tipo;
}

function normalizarLista(respuesta) {
    if (!respuesta || !respuesta.ok || !respuesta.resource) {
        return [];
    }

    return Array.isArray(respuesta.resource)
        ? respuesta.resource
        : [respuesta.resource];
}

function establecerTexto(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor ?? "—";
    }
}

function establecerValor(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.value = valor ?? "";
    }
}

function mostrarMensaje(id, mensaje, error = false) {
    const elemento = document.getElementById(id);

    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = !mensaje;
    elemento.classList.toggle("error", error);
}

function mostrarErrorSuperficiePlanta(params = {}) {
    const input = document.getElementById("space-detail-edit-surface");

    mostrarErrorCampo(
        input,
        traducir("espacios.validation.surfacePlantExceeded", {
            superficieResultante: params.superficieResultante,
            superficieUsable: params.superficieUsable
        })
    );
}

function validarCampoObligatorio(input, clave) {
    if (!input) return true;

    if (!input.value.trim()) {
        return mostrarErrorCampo(input, traducir(clave));
    }

    ocultarErrorCampo(input);
    return true;
}

async function cargarTodosLosRegistros(entidad) {
    const registros = [];
    const tamanoPagina = 25;
    let empieza = 0;
    let total = null;

    while (total === null || empieza < total) {
        const respuesta = await consultarAPI(entidad, "SEARCH", {
            empieza,
            filaspagina: tamanoPagina
        });

        if (!respuesta?.ok) {
            throw new Error(
                respuesta?.message ||
                traducir("espacios.detail.loadCatalogError")
            );
        }

        const pagina = normalizarLista(respuesta);
        registros.push(...pagina);

        if (typeof respuesta.total === "number") {
            total = respuesta.total;
        } else {
            total = registros.length;
        }

        if (pagina.length === 0 || pagina.length < tamanoPagina) {
            break;
        }

        empieza += tamanoPagina;
    }

    return registros;
}

async function cargarCatalogos() {
    const [
        listaEdificios,
        listaPlantas,
        listaFacultades,
        respuestaTipos
    ] = await Promise.all([
        cargarTodosLosRegistros("edificio"),
        cargarTodosLosRegistros("planta"),
        cargarTodosLosRegistros("facultad"),
        consultarAPI("espacio", "SEARCH_TIPOS_OCUPANTE", {})
    ]);

    edificios = listaEdificios;
    plantas = listaPlantas;
    facultades = listaFacultades;

    if (!respuestaTipos?.ok) {
        throw new Error(
            respuestaTipos?.message ||
            traducir("espacios.detail.occupantTypesLoadError")
        );
    }

    tiposOcupante = normalizarLista(respuestaTipos)
        .map(item => item.tipo_ocupante)
        .filter(Boolean);
}

async function cargarEspacio() {
    const idEspacio = obtenerIdEspacioURL();

    if (!idEspacio || Number(idEspacio) <= 0) {
        throw new Error(traducir("espacios.detail.invalidId"));
    }

    const respuesta = await consultarAPI("espacio", "SEARCH", {
        id_espacio: idEspacio,
        empieza: 0,
        filaspagina: 25
    });

    if (!respuesta?.ok) {
        throw new Error(
            respuesta?.message ||
            traducir("espacios.detail.loadError")
        );
    }

    const registros = normalizarLista(respuesta);

    espacioActual = registros.find(
        espacio => Number(espacio.id_espacio) === Number(idEspacio)
    );

    if (!espacioActual) {
        throw new Error(traducir("espacios.detail.notFound"));
    }

    ocupaciones = Array.isArray(espacioActual.ocupaciones)
        ? espacioActual.ocupaciones.map(item => ({
            tipo_ocupante: item.tipo_ocupante,
            hrs_ocupacion: item.hrs_ocupacion,
            num_dias_ocupacion: item.num_dias_ocupacion
        }))
        : [];
}

function obtenerEdificio(id) {
    return edificios.find(
        edificio => Number(edificio.id_edificio) === Number(id)
    );
}

function obtenerPlanta(idEdificio, idPlanta) {
    return plantas.find(planta =>
        Number(planta.id_edificio) === Number(idEdificio) &&
        Number(planta.id_planta) === Number(idPlanta)
    );
}

function obtenerNombreGestor(idGestor, edificio) {
    if (!idGestor || !edificio) {
        return traducir("espacios.detail.unassigned");
    }

    const gestores = Array.isArray(edificio.gestores)
        ? edificio.gestores
        : [];

    const gestor = gestores.find(
        item => Number(item.id_usuario) === Number(idGestor)
    );

    if (!gestor) {
        return traducir("espacios.detail.assignedManager");
    }

    return (
        gestor.nom_usuario ||
        gestor.nombre_usuario ||
        gestor.nombre ||
        traducir("espacios.detail.assignedManager")
    );
}

function obtenerNombreFacultad(idFacultad) {
    if (!idFacultad) {
        return traducir("espacios.detail.unassigned");
    }

    const facultad = facultades.find(
        item => Number(item.id_facultad) === Number(idFacultad)
    );

    return facultad?.nom_facultad ||
        traducir("espacios.detail.unassigned");
}

function renderizarDetalle() {
    const espacio = espacioActual;

    const edificio = obtenerEdificio(espacio.id_edificio);
    const planta = obtenerPlanta(
        espacio.id_edificio,
        espacio.id_planta
    );

    establecerTexto("space-detail-name", espacio.nom_espacio);
    establecerTexto("space-detail-breadcrumb", espacio.nom_espacio);
    establecerTexto("space-detail-id", espacio.id_espacio);
    establecerTexto("space-detail-name-value", espacio.nom_espacio);
    establecerTexto("space-detail-category", traducir("espacios.detail.categories." + espacio.cat_espacio));
    establecerTexto("space-detail-surface", espacio.superf_espacio);
    establecerTexto("space-detail-inventory", espacio.num_invent_espacio);
    establecerTexto("space-detail-capacity", espacio.num_ocupantes_max);
    establecerTexto("space-detail-academic-year", espacio.anho_acad_espacio);

    establecerTexto(
        "space-detail-faculty",
        obtenerNombreFacultad(espacio.id_facultad)
    );

    establecerTexto(
        "space-detail-manager",
        obtenerNombreGestor(espacio.id_gestor, edificio)
    );

    establecerTexto(
        "space-detail-building",
        edificio?.nom_edificio || "—"
    );

    establecerTexto("space-detail-building-id", espacio.id_edificio);

    establecerTexto(
        "space-detail-floor",
        planta?.nom_planta || "—"
    );

    establecerTexto("space-detail-floor-id", espacio.id_planta);
    establecerTexto("space-detail-map-name", espacio.nom_espacio);
    establecerTexto("space-detail-map-id", espacio.id_espacio);

    const tieneFacultad = espacio.id_facultad !== null &&
        espacio.id_facultad !== undefined &&
        espacio.id_facultad !== "";

    const nodoFacultad = document.getElementById("space-detail-faculty-node");
    const conectorFacultad = document.getElementById("space-detail-faculty-connector");

    if (nodoFacultad && conectorFacultad) {
        nodoFacultad.hidden = !tieneFacultad;
        conectorFacultad.hidden = !tieneFacultad;
    }

    if (tieneFacultad) {
        establecerTexto(
            "space-detail-faculty-map-name",
            obtenerNombreFacultad(espacio.id_facultad)
        );

        establecerTexto(
            "space-detail-faculty-map-id",
            espacio.id_facultad
        );
    }

    const botonEditar = document.getElementById("space-detail-edit");

    if (botonEditar) {
        botonEditar.hidden = !puedeEditarEspacio();
    }

    renderizarOcupaciones();
}

function rellenarSelect(id, registros, campoId, campoNombre, textoInicial) {
    const select = document.getElementById(id);

    if (!select) return;

    select.replaceChildren();

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = textoInicial;

    select.appendChild(opcionInicial);

    registros.forEach(registro => {
        const opcion = document.createElement("option");

        opcion.value = registro[campoId];
        opcion.textContent = registro[campoNombre];

        select.appendChild(opcion);
    });
}

function actualizarPlantasFormulario(idPlantaSeleccionada = null) {
    const idEdificio = document.getElementById("space-detail-edit-building")?.value;

    const plantasEdificio = plantas.filter(
        planta => Number(planta.id_edificio) === Number(idEdificio)
    );

    rellenarSelect(
        "space-detail-edit-floor",
        plantasEdificio,
        "id_planta",
        "nom_planta",
        traducir("espacios.detail.selectFloor")
    );

    if (idPlantaSeleccionada !== null) {
        establecerValor("space-detail-edit-floor", idPlantaSeleccionada);
    }

    actualizarAnhoAcademico();
}

function actualizarAnhoAcademico() {
    const idEdificio = document.getElementById("space-detail-edit-building")?.value;
    const idPlanta = document.getElementById("space-detail-edit-floor")?.value;

    const planta = obtenerPlanta(idEdificio, idPlanta);

    establecerValor(
        "space-detail-edit-year",
        planta?.anho_acad_planta || ""
    );
}

function actualizarGestoresFormulario(idGestorSeleccionado = null) {
    const idEdificio = document.getElementById("space-detail-edit-building")?.value;
    const edificio = obtenerEdificio(idEdificio);

    const gestores = Array.isArray(edificio?.gestores)
        ? edificio.gestores
        : [];

    const gestoresNormalizados = gestores.map(gestor => ({
        id_usuario: gestor.id_usuario,
        nombre:
            gestor.nom_usuario ||
            gestor.nombre_usuario ||
            gestor.nombre ||
            `${traducir("espacios.detail.manager")} ${gestor.id_usuario}`
    }));

    const select = document.getElementById("space-detail-edit-manager");

    if (!select) return;

    rellenarSelect(
        "space-detail-edit-manager",
        gestoresNormalizados,
        "id_usuario",
        "nombre",
        traducir("espacios.detail.unassigned")
    );

    establecerValor(
        "space-detail-edit-manager",
        idGestorSeleccionado ?? ""
    );
}

function rellenarFormularioEdicion() {
    const espacio = espacioActual;

    limpiarErroresCampos(document.getElementById("space-detail-edit-form"));

    establecerValor("space-detail-edit-id", espacio.id_espacio);
    establecerTexto("space-detail-edit-id-display", espacio.id_espacio);

    establecerValor("space-detail-edit-name", espacio.nom_espacio);
    establecerValor("space-detail-edit-surface", espacio.superf_espacio);
    establecerValor("space-detail-edit-inventory", espacio.num_invent_espacio);
    establecerValor("space-detail-edit-capacity", espacio.num_ocupantes_max);

    rellenarSelectCategoriasEdicion(espacio.cat_espacio);

    rellenarSelect(
        "space-detail-edit-building",
        edificios,
        "id_edificio",
        "nom_edificio",
        traducir("espacios.detail.selectBuilding")
    );

    rellenarSelect(
        "space-detail-edit-faculty",
        facultades,
        "id_facultad",
        "nom_facultad",
        traducir("espacios.detail.unassigned")
    );

    establecerValor("space-detail-edit-building", espacio.id_edificio);

    actualizarPlantasFormulario(espacio.id_planta);
    actualizarGestoresFormulario(espacio.id_gestor);

    establecerValor(
        "space-detail-edit-faculty",
        espacio.id_facultad ?? ""
    );

    const gestorSelect = document.getElementById("space-detail-edit-manager");

    if (gestorSelect) {
        gestorSelect.disabled = !esAdmin();
    }
}

/* =========================================================
VALIDACIONES DEL FORMULARIO DE EDICIÓN DEL ESPACIO
========================================================= */

function validarNombreEspacio() {
    const input = document.getElementById("space-detail-edit-name");
    if (!input) return true;

    ocultarErrorCampo(input);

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

function validarSuperficie() {
    const input = document.getElementById("space-detail-edit-surface");
    if (!input) return true;

    ocultarErrorCampo(input);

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

function validarInventario() {
    const input = document.getElementById("space-detail-edit-inventory");
    if (!input) return true;

    ocultarErrorCampo(input);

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

function validarCapacidad() {
    const input = document.getElementById("space-detail-edit-capacity");
    if (!input) return true;

    ocultarErrorCampo(input);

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

function validarEdificio() {
    const input = document.getElementById("space-detail-edit-building");
    if (!input) return true;
    ocultarErrorCampo(input);

    if (!validarCampoObligatorio(
        input,
        "espacios.validation.buildingRequired"
    )) {
        return false;
    }

    if (!obtenerEdificio(input.value)) {
        return mostrarErrorCampo(input, traducir("espacios.validation.buildingInvalid"));
    }

    ocultarErrorCampo(input);
    return true;
}

function validarPlanta() {
    const input = document.getElementById("space-detail-edit-floor");
    if (!input) return true;

    if (!input.value) {
        return mostrarErrorCampo(input, traducir("espacios.validation.floorRequired"));
    }

    if (!obtenerPlanta(
        document.getElementById("space-detail-edit-building")?.value,
        input.value
    )) {
        return mostrarErrorCampo(input, traducir("espacios.validation.floorBuildingMismatch"));
    }

    ocultarErrorCampo(input);
    return true;
}

function validarCategoria() {
    const input = document.getElementById("space-detail-edit-category");
    if (!input) return true;
    ocultarErrorCampo(input);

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

    return true;
}

function validarAnhoAcademico() {
    const input = document.getElementById("space-detail-edit-year");
    if (!input) return true;
    ocultarErrorCampo(input);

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

    if (!valido) return false;

    const coincidencia = input.value.trim().match(
        /^(\d{4})-(\d{4})$/
    );

    if (!coincidencia) {
        mostrarErrorCampo(
            input,
            traducir("plantas.validation.academicYearFormat")
        );
        return false;
    }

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

function validarFormularioEdicion() {
    const resultados = {
        nombre: validarNombreEspacio(),
        superficie: validarSuperficie(),
        inventario: validarInventario(),
        capacidad: validarCapacidad(),
        categoria: validarCategoria(),
        anho: validarAnhoAcademico(),
        edificio: validarEdificio(),
        planta: validarPlanta()
    };


    return Object.values(resultados).every(resultado => resultado === true);
}

function configurarValidacionesEdicion() {
    registrarValidacion(document.getElementById("space-detail-edit-name"), validarNombreEspacio);
    registrarValidacion(document.getElementById("space-detail-edit-surface"), validarSuperficie);
    registrarValidacion(document.getElementById("space-detail-edit-inventory"), validarInventario);
    registrarValidacion(document.getElementById("space-detail-edit-capacity"), validarCapacidad);
    registrarValidacion(document.getElementById("space-detail-edit-building"), validarEdificio);
    registrarValidacion(document.getElementById("space-detail-edit-floor"), validarPlanta);
    registrarValidacion(document.getElementById("space-detail-edit-category"), validarCategoria);
    registrarValidacion(document.getElementById("space-detail-edit-year"), validarAnhoAcademico);
}

function abrirFormularioEdicion() {
    if (!puedeEditarEspacio()) return;

    rellenarFormularioEdicion();

    document.getElementById("space-detail-content").hidden = true;
    document.getElementById("space-detail-edit-section").hidden = false;

    mostrarMensaje("space-detail-edit-message", "");
}

function cerrarFormularioEdicion() {
    document.getElementById("space-detail-edit-section").hidden = true;
    document.getElementById("space-detail-content").hidden = false;

    limpiarErroresCampos(document.getElementById("space-detail-edit-form"));
    mostrarMensaje("space-detail-edit-message", "");
}

async function guardarEdicionEspacio(evento) {
    evento.preventDefault();

    if (!puedeEditarEspacio()) {
        mostrarMensaje(
            "space-detail-edit-message",
            "No tienes permisos para editar este espacio.",
            true
        );
        return;
    }

    mostrarMensaje("space-detail-edit-message", "");

    if (!validarFormularioEdicion()) {
        return;
    }

    const idEdificio = document.getElementById("space-detail-edit-building").value;
    const idPlanta = document.getElementById("space-detail-edit-floor").value;

    const datos = {
        id_espacio: espacioActual.id_espacio,
        nom_espacio: document.getElementById("space-detail-edit-name").value.trim(),
        superf_espacio: document.getElementById("space-detail-edit-surface").value,
        num_invent_espacio: document.getElementById("space-detail-edit-inventory").value.trim(),
        num_ocupantes_max: document.getElementById("space-detail-edit-capacity").value,
        cat_espacio: document.getElementById("space-detail-edit-category").value,
        anho_acad_espacio: document.getElementById("space-detail-edit-year").value,
        id_edificio: idEdificio,
        id_planta: idPlanta,
        id_facultad: document.getElementById("space-detail-edit-faculty").value || null,
        id_gestor: document.getElementById("space-detail-edit-manager").value || null,
        ocupaciones: JSON.stringify(ocupaciones)
    };

    const boton = document.getElementById("space-detail-edit-save");

    if (boton) boton.disabled = true;

    try {
        const respuesta = await consultarAPI("espacio", "EDIT", datos);

        if (respuesta?.code === "PLANT_USABLE_SURFACE_EXCEEDED") {
            mostrarErrorSuperficiePlanta(respuesta.params);
            return;
        }

        if (!respuesta?.ok) {
            throw new Error(
                respuesta?.message ||
                traducir("espacios.detail.saveError")
            );
        }

        await cargarEspacio();

        renderizarDetalle();
        cerrarFormularioEdicion();

    } catch (error) {
        mostrarMensaje(
            "space-detail-edit-message",
            error.message || traducir("espacios.detail.saveError"),
            true
        );
    } finally {
        if (boton) boton.disabled = false;
    }
}

/* =========================================================
GUARDAR OCUPACIONES EN EL SERVIDOR
========================================================= */

async function guardarOcupacionesServidor(listaOcupaciones) {
    const espacio = espacioActual;

    const datos = {
        id_espacio: espacio.id_espacio,
        nom_espacio: espacio.nom_espacio,
        superf_espacio: espacio.superf_espacio,
        num_invent_espacio: espacio.num_invent_espacio,
        num_ocupantes_max: espacio.num_ocupantes_max,
        cat_espacio: espacio.cat_espacio,
        anho_acad_espacio: espacio.anho_acad_espacio,
        id_edificio: espacio.id_edificio,
        id_planta: espacio.id_planta,
        id_facultad: espacio.id_facultad ?? null,
        id_gestor: espacio.id_gestor ?? null,
        ocupaciones: JSON.stringify(listaOcupaciones)
    };

    const respuesta = await consultarAPI("espacio", "EDIT", datos);

    if (!respuesta?.ok || respuesta.code !== "QUERY_OK") {
        throw new Error(
            respuesta?.message ||
            traducir("espacios.detail.saveOccupanciesError")
        );
    }

    await cargarEspacio();
    renderizarOcupaciones();
}

function normalizarTextoFiltro(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function obtenerOcupacionesFiltradas() {
    const texto = normalizarTextoFiltro(filtroTextoOcupantes);

    return ocupaciones
        .map((ocupacion, indiceOriginal) => ({
            ...ocupacion,
            indiceOriginal
        }))
        .filter(ocupacion => {
            const coincideTexto = [
                traducirTipoOcupante(ocupacion.tipo_ocupante),
                ocupacion.tipo_ocupante,
                ocupacion.hrs_ocupacion,
                ocupacion.num_dias_ocupacion
            ].some(valor =>
                normalizarTextoFiltro(valor).includes(texto)
            );

            const coincideTipo =
                !filtroTipoOcupantes ||
                ocupacion.tipo_ocupante === filtroTipoOcupantes;

            return coincideTexto && coincideTipo;
        });
}

function renderizarOcupaciones() {
    const cuerpo = document.getElementById(
        "space-detail-occupants-table-body"
    );

    const vacio = document.getElementById(
        "space-detail-occupants-empty"
    );

    const contenedor = document.getElementById(
        "space-detail-occupants-table-container"
    );

    if (!cuerpo) return;

    cuerpo.replaceChildren();

    const puedeGestionar = puedeEditarEspacio();

    const cabeceraAcciones = document.getElementById(
        "space-detail-occupants-actions-heading"
    );

    if (cabeceraAcciones) {
        cabeceraAcciones.hidden = !puedeGestionar;
    }

    const botonAnadir = document.getElementById(
        "space-detail-occupants-add"
    );

    if (botonAnadir) {
        botonAnadir.hidden = !puedeGestionar;
    }

    const ocupacionesFiltradas = obtenerOcupacionesFiltradas();

    // Actualizar contador
    const contador = document.getElementById(
        "space-detail-occupants-count"
    );

    if (contador) {
        contador.textContent =
            `${ocupacionesFiltradas.length} / ${ocupaciones.length}`;
    }

    // Gestionar el estado vacío
    if (vacio) {
        const hayOcupaciones = ocupaciones.length > 0;
        const hayResultados = ocupacionesFiltradas.length > 0;

        vacio.hidden = hayResultados;

        if (!hayOcupaciones) {
            vacio.innerHTML = `
            <div class="space-detail-empty-icon">
                <span data-icon="users" aria-hidden="true"></span>
            </div>
            <h3>${traducir("espacios.detail.noOccupantsTitle")}</h3>
            <p>${traducir("espacios.detail.noOccupantsDescription")}</p>
        `;
        } else if (!hayResultados) {
            vacio.innerHTML = `
            <p>${traducir("espacios.detail.occupantsNoResults")}</p>
        `;
        }
    }

    if (contenedor) {
        contenedor.hidden = ocupacionesFiltradas.length === 0;
    }

    // Crear filas
    ocupacionesFiltradas.forEach(ocupacion => {
        const indiceOriginal = ocupacion.indiceOriginal;
        const fila = document.createElement("tr");

        const valores = [
            traducirTipoOcupante(ocupacion.tipo_ocupante),
            ocupacion.hrs_ocupacion,
            ocupacion.num_dias_ocupacion
        ];

        valores.forEach((valor, indiceColumna) => {
            const celda = document.createElement("td");
            celda.textContent = valor ?? "—";

            if (indiceColumna === 0) {
                celda.classList.add("column-user");
            }

            fila.appendChild(celda);
        });

        if (puedeGestionar) {
            const celdaAcciones = document.createElement("td");
            celdaAcciones.classList.add("table-actions");

            const botonEditar = document.createElement("button");
            botonEditar.type = "button";
            botonEditar.classList.add("table-action-button");
            botonEditar.title = traducir(
                "espacios.detail.editOccupancy"
            );
            botonEditar.setAttribute(
                "aria-label",
                traducir("espacios.detail.editOccupancy")
            );
            botonEditar.innerHTML =
                '<span data-icon="edit" aria-hidden="true"></span>';

            botonEditar.addEventListener("click", () => {
                abrirFormularioOcupacion(indiceOriginal);
            });

            const botonEliminar = document.createElement("button");
            botonEliminar.type = "button";
            botonEliminar.classList.add("table-action-button");
            botonEliminar.dataset.action = "delete";
            botonEliminar.title = traducir(
                "espacios.detail.deleteOccupancy"
            );
            botonEliminar.setAttribute(
                "aria-label",
                traducir("espacios.detail.deleteOccupancy")
            );
            botonEliminar.innerHTML =
                '<span data-icon="trash" aria-hidden="true"></span>';

            botonEliminar.addEventListener("click", () => {
                abrirModalConfirmacionOcupacion(indiceOriginal);
            });

            celdaAcciones.append(botonEditar, botonEliminar);
            fila.appendChild(celdaAcciones);
        }

        cuerpo.appendChild(fila);
    });

    if (typeof window.renderIcons === "function") {
        window.renderIcons();
    }
}

function rellenarFiltroTiposOcupantes() {
    const select = document.getElementById(
        "space-detail-type-filter"
    );

    if (!select) return;

    const valorActual = select.value;

    select.replaceChildren();

    const opcionTodos = document.createElement("option");
    opcionTodos.value = "";
    opcionTodos.textContent = traducir(
        "espacios.detail.allOccupantType"
    );

    select.appendChild(opcionTodos);

    tiposOcupante.forEach(tipo => {
        const opcion = document.createElement("option");
        opcion.value = tipo;
        opcion.textContent = traducirTipoOcupante(tipo);

        select.appendChild(opcion);
    });

    select.value = tiposOcupante.includes(valorActual)
        ? valorActual
        : "";
}

/* =========================================================
VALIDACIONES DE OCUPACIONES
========================================================= */

const REGLAS = {
    horas: { min: 0, max: 8, regex: /^\d+(\.\d{1,2})?$/ },
    dias: { min: 0, max: 7, regex: /^\d+$/ }
};

function validarTipoOcupante() {
    const input = document.getElementById("space-detail-occupant-type");
    if (!input) return true;

    if (!input.value) {
        return mostrarErrorCampo(input, traducir("espacios.detail.occupantTypeRequired"));
    }

    if (!tiposOcupante.includes(input.value)) {
        return mostrarErrorCampo(input, traducir("espacios.detail.invalidOccupantType"));
    }

    ocultarErrorCampo(input);
    return true;
}

function validarHorasOcupacion() {
    const input = document.getElementById("space-detail-occupant-hours");
    if (!input) return true;

    const valor = input.value.trim();

    if (!valor) {
        return mostrarErrorCampo(input, traducir("espacios.detail.occupancyHoursRequired"));
    }

    if (!REGLAS.horas.regex.test(valor)) {
        return mostrarErrorCampo(input, traducir("espacios.detail.invalidOccupancyHours"));
    }

    const numero = Number(valor);

    if (numero < REGLAS.horas.min || numero > REGLAS.horas.max) {
        return mostrarErrorCampo(input, traducir("espacios.detail.invalidOccupancyHours"));
    }

    ocultarErrorCampo(input)

    return true;
}

function validarDiasOcupacion() {
    const input = document.getElementById("space-detail-occupant-days");
    if (!input) return true;

    const valor = input.value.trim();

    if (!valor) {
        return mostrarErrorCampo(input, traducir("espacios.detail.occupancyDaysRequired"));
    }

    if (!REGLAS.dias.regex.test(valor)) {
        return mostrarErrorCampo(input, traducir("espacios.detail.invalidOccupancyDays"));
    }

    const numero = Number(valor);

    if (numero < REGLAS.dias.min || numero > REGLAS.dias.max) {
        return mostrarErrorCampo(input, traducir("espacios.detail.invalidOccupancyDays"));
    }

    ocultarErrorCampo(input)

    return true;
}

function validarFormularioOcupacion() {
    return [
        validarTipoOcupante(),
        validarHorasOcupacion(),
        validarDiasOcupacion()
    ].every(Boolean);
}

function configurarValidacionesOcupacion() {
    registrarValidacion(
        document.getElementById("space-detail-occupant-type"),
        validarTipoOcupante
    );

    registrarValidacion(
        document.getElementById("space-detail-occupant-hours"),
        validarHorasOcupacion
    );

    registrarValidacion(
        document.getElementById("space-detail-occupant-days"),
        validarDiasOcupacion
    );
}

function abrirFormularioOcupacion(indice = null) {
    if (!puedeEditarEspacio()) return;

    indiceOcupacionEditando = indice;

    const formulario = document.getElementById("space-detail-occupants-form");

    if (!formulario) return;

    formulario.reset();
    limpiarErroresCampos(formulario);

    rellenarSelect(
        "space-detail-occupant-type",
        tiposOcupante.map(tipo => ({
            tipo_ocupante: tipo,
            tipo_ocupante_traducido: traducirTipoOcupante(tipo)
        })),
        "tipo_ocupante",
        "tipo_ocupante_traducido",
        traducir("espacios.detail.selectOccupantType")
    );

    if (indice !== null) {
        const ocupacion = ocupaciones[indice];

        establecerValor(
            "space-detail-occupant-type",
            ocupacion.tipo_ocupante
        );

        establecerValor(
            "space-detail-occupant-hours",
            ocupacion.hrs_ocupacion
        );

        establecerValor(
            "space-detail-occupant-days",
            ocupacion.num_dias_ocupacion
        );

        establecerValor("space-detail-occupant-id", indice);
    } else {
        establecerValor("space-detail-occupant-id", "");
    }

    document.getElementById("space-detail-occupants-form-section").hidden = false;

    mostrarMensaje("space-detail-occupants-form-message", "");
}

function cerrarFormularioOcupacion() {
    document.getElementById("space-detail-occupants-form-section").hidden = true;

    limpiarErroresCampos(document.getElementById("space-detail-occupants-form"));
    mostrarMensaje("space-detail-occupants-form-message", "");

    indiceOcupacionEditando = null;
}

async function guardarOcupacion(evento) {
    evento.preventDefault();

    if (!puedeEditarEspacio()) return;

    mostrarMensaje("space-detail-occupants-form-message", "");

    if (!validarFormularioOcupacion()) {
        return;
    }

    const tipo = document.getElementById("space-detail-occupant-type").value;
    const horas = document.getElementById("space-detail-occupant-hours").value;
    const dias = document.getElementById("space-detail-occupant-days").value;

    const capacidadMaxima = Number(espacioActual.num_ocupantes_max);

    if (
        indiceOcupacionEditando === null &&
        ocupaciones.length >= capacidadMaxima
    ) {
        mostrarMensaje(
            "space-detail-occupants-form-message",
            traducir("espacios.detail.capacityExceeded", {
                capacity: capacidadMaxima
            }),
            true
        );
        return;
    }

    const nuevaOcupacion = {
        tipo_ocupante: tipo,
        hrs_ocupacion: horas,
        num_dias_ocupacion: dias
    };

    const ocupacionesAnteriores = [...ocupaciones];
    const nuevasOcupaciones = [...ocupaciones];

    if (indiceOcupacionEditando !== null) {
        nuevasOcupaciones[indiceOcupacionEditando] = nuevaOcupacion;
    } else {
        nuevasOcupaciones.push(nuevaOcupacion);
    }

    const botonGuardar = document.getElementById("space-detail-occupants-save");

    if (botonGuardar) botonGuardar.disabled = true;

    try {
        await guardarOcupacionesServidor(nuevasOcupaciones);
        cerrarFormularioOcupacion();

    } catch (error) {
        ocupaciones = ocupacionesAnteriores;
        renderizarOcupaciones();

        mostrarMensaje(
            "space-detail-occupants-form-message",
            error.message || traducir("espacios.detail.saveOccupancyError"),
            true
        );

    } finally {
        if (botonGuardar) botonGuardar.disabled = false;
    }
}

function abrirModalConfirmacionOcupacion(indice) {
    ocupacionPendienteEliminar = indice;

    document.getElementById("space-detail-feedback-text").textContent =
        traducir("espacios.detail.deleteOccupancyConfirm");

    document.getElementById("space-detail-feedback-modal").hidden = false;
}

function cerrarModalConfirmacionOcupacion() {
    document.getElementById("space-detail-feedback-modal").hidden = true;
    ocupacionPendienteEliminar = null;
}

async function eliminarOcupacion() {
    if (ocupacionPendienteEliminar === null) return;
    if (!puedeEditarEspacio()) {
        cerrarModalConfirmacionOcupacion();
        return;
    }

    const indice = ocupacionPendienteEliminar;

    const ocupacionesAnteriores = [...ocupaciones];
    const nuevasOcupaciones = [...ocupaciones];

    nuevasOcupaciones.splice(indice, 1);

    const boton = document.getElementById("space-detail-feedback-confirm");

    if (boton) boton.disabled = true;

    try {
        await guardarOcupacionesServidor(nuevasOcupaciones);
        cerrarModalConfirmacionOcupacion();

    } catch (error) {
        ocupaciones = ocupacionesAnteriores;
        renderizarOcupaciones();

        cerrarModalConfirmacionOcupacion();

        mostrarMensaje(
            "space-detail-occupants-message",
            error.message || traducir("espacios.detail.deleteOccupancyError"),
            true
        );

    } finally {
        if (boton) boton.disabled = false;
    }
}

function configurarEventos() {
    document.getElementById("space-detail-edit")?.addEventListener(
        "click",
        abrirFormularioEdicion
    );

    document.getElementById("space-detail-edit-cancel")?.addEventListener(
        "click",
        cerrarFormularioEdicion
    );

    document.getElementById("space-detail-edit-form")?.addEventListener(
        "submit",
        guardarEdicionEspacio
    );

    document.getElementById("space-detail-edit-building")?.addEventListener("change", () => {
        actualizarPlantasFormulario();
        actualizarGestoresFormulario();

        validarEdificio();
        validarPlanta();
        validarAnhoAcademico();
    });

    document.getElementById("space-detail-edit-floor")?.addEventListener("change", () => {
        actualizarAnhoAcademico();

        validarPlanta();
        validarAnhoAcademico();
    });

    document.getElementById("space-detail-occupants-add")?.addEventListener(
        "click",
        () => abrirFormularioOcupacion()
    );

    document.getElementById("space-detail-occupants-form")?.addEventListener(
        "submit",
        guardarOcupacion
    );

    document.getElementById("space-detail-occupants-cancel")?.addEventListener(
        "click",
        cerrarFormularioOcupacion
    );

    document.getElementById("space-detail-feedback-confirm")?.addEventListener(
        "click",
        eliminarOcupacion
    );

    document.getElementById("space-detail-feedback-cancel")?.addEventListener(
        "click",
        cerrarModalConfirmacionOcupacion
    );

    // Buscador de ocupantes
    document.getElementById("space-detail-occupants-search")
        ?.addEventListener("input", evento => {
            filtroTextoOcupantes = evento.target.value;
            renderizarOcupaciones();
        });

    // Abrir y cerrar filtros
    document.getElementById("space-detail-filter-toggle")
        ?.addEventListener("click", evento => {
            const boton = evento.currentTarget;
            const panel = document.getElementById(
                "space-detail-filter-panel"
            );

            if (!panel) return;

            const estaAbierto = boton.getAttribute("aria-expanded") === "true";
            const abrir = !estaAbierto;

            panel.hidden = !abrir;
            boton.setAttribute("aria-expanded", String(abrir));
        });

    // Seleccionar tipo de ocupante
    document.getElementById("space-detail-type-filter")
        ?.addEventListener("change", evento => {
            filtroTipoOcupantes = evento.target.value;
            renderizarOcupaciones();
        });

    // Aplicar filtros y cerrar panel
    document.getElementById("space-detail-filter-apply")
        ?.addEventListener("click", () => {
            const panel = document.getElementById(
                "space-detail-filter-panel"
            );

            const boton = document.getElementById(
                "space-detail-filter-toggle"
            );

            if (panel) {
                panel.hidden = true;
            }

            if (boton) {
                boton.setAttribute("aria-expanded", "false");
            }

            renderizarOcupaciones();
        });

    // Restablecer filtros y búsqueda
    document.getElementById("space-detail-filter-reset")
        ?.addEventListener("click", () => {
            filtroTextoOcupantes = "";
            filtroTipoOcupantes = "";

            const buscador = document.getElementById(
                "space-detail-occupants-search"
            );

            const select = document.getElementById(
                "space-detail-type-filter"
            );

            if (buscador) buscador.value = "";
            if (select) select.value = "";

            renderizarOcupaciones();
        });

}

async function inicializar() {
    configurarEventos();
    configurarValidacionesEdicion();
    configurarValidacionesOcupacion();

    try {
        await cargarCatalogos();
        await cargarEspacio();

        rellenarFiltroTiposOcupantes();
        renderizarDetalle();

        document.getElementById("space-detail-message").hidden = true;
        document.getElementById("space-detail-content").hidden = false;

    } catch (error) {
        mostrarMensaje(
            "space-detail-message",
            error.message || traducir("espacios.detail.loadDetailError"),
            true
        );
    }
}

function traducirCategoriaEspacio(categoria) {
    if (!categoria) return "";

    const clave = `espacios.detail.categories.${categoria}`;
    const texto = traducir(clave);

    return texto && texto !== clave ? texto : categoria;
}

function rellenarSelectCategoriasEdicion(valorSeleccionado = null) {
    const select = document.getElementById("space-detail-edit-category");
    if (!select) return;

    const valorActual = valorSeleccionado ?? select.value;
    select.replaceChildren();

    const opcionVacia = document.createElement("option");
    opcionVacia.value = "";
    opcionVacia.textContent = traducir("espacios.form.selectCategory");
    select.appendChild(opcionVacia);

    CATEGORIAS_ESPACIO.forEach(categoria => {
        const opcion = document.createElement("option");
        opcion.value = categoria;
        opcion.textContent = traducirCategoriaEspacio(categoria);
        select.appendChild(opcion);
    });

    if (
        valorActual &&
        Array.from(select.options).some(opt => opt.value === String(valorActual))
    ) {
        select.value = String(valorActual);
    } else {
        select.value = "";
    }
}