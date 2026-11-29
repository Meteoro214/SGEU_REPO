import { consultarAPI } from "../api/api.js";
import { traducir } from "../i18n/i18n.js";

import {
    validarCampoTexto,
    mostrarErrorCampo,
    limpiarErroresCampos
} from "../common/form-errors.js";

import {
    REGLAS_CAMPOS,
    registrarValidacion
} from "../common/validation.js";

document.addEventListener("DOMContentLoaded", iniciarDetallePlanta);

let plantaActual = null;
let edificioActual = null;
let claveErrorActual = null;
let espaciosActuales = [];

const usuarioSesion = JSON.parse(
    sessionStorage.getItem("sgeu_usuario") || "{}"
);

const idGrupoUsuario = Number(usuarioSesion.id_grupo);
let idEdificiosAsignados = Array.isArray(usuarioSesion.idEdificiosAsignados)
    ? usuarioSesion.idEdificiosAsignados
        .map(Number)
        .filter(id => Number.isInteger(id) && id > 0)
    : [];

/* =========================================================
   PERMISOS
========================================================= */

function esAdmin() {
    return idGrupoUsuario === 1;
}

function esGestor() {
    return idGrupoUsuario === 2;
}

function puedeEditarPlanta(planta) {
    if (!planta) return false;
    if (esAdmin()) return true;

    if (esGestor()) {
        return Array.isArray(idEdificiosAsignados) &&
            idEdificiosAsignados.includes(Number(planta.id_edificio));
    }

    return false;
}

/* =========================================================
   INICIALIZACIÓN
========================================================= */

function iniciarDetallePlanta() {
    const contenido = document.getElementById(
        "plant-detail-content"
    );

    if (!contenido) return;

    configurarEventos();
    configurarValidacionesDetalle();

    document.addEventListener("langChanged", () => {
        if (claveErrorActual) {
            mostrarError(claveErrorActual);
        }

        renderizarEspaciosAsociados(espaciosActuales);
    });

    cargarDetallePlanta();
}

/* =========================================================
   EVENTOS
========================================================= */

function configurarEventos() {
    document.getElementById("plant-detail-back")
        ?.addEventListener("click", evento => {
            evento.preventDefault();
            window.location.href = "plantas.html";
        });

    document.getElementById("plant-detail-edit")
        ?.addEventListener("click", abrirEdicion);

    document.getElementById("plant-detail-edit-cancel")
        ?.addEventListener("click", cancelarEdicion);

    document.getElementById("plant-detail-edit-form")
        ?.addEventListener("submit", guardarEdicion);
}

/* =========================================================
   VALIDACIONES
========================================================= */

function configurarValidacionesDetalle() {
    registrarValidacion(
        document.getElementById("plant-detail-edit-name"),
        validarNombreDetalle
    );

    registrarValidacion(
        document.getElementById("plant-detail-edit-year"),
        validarAnhoDetalle
    );

    registrarValidacion(
        document.getElementById("plant-detail-edit-total-surface"),
        validarSuperficieTotal
    );

    registrarValidacion(
        document.getElementById("plant-detail-edit-usable-surface"),
        validarSuperficieUtil
    );
}

function validarNombreDetalle() {
    const input = document.getElementById(
        "plant-detail-edit-name"
    );

    return validarCampoTexto(
        input,
        REGLAS_CAMPOS.planta.nom_planta,
        {
            min_size: traducir("plantas.validation.nameMinSize"),
            max_size: traducir("plantas.validation.nameMaxSize"),
            format: traducir("plantas.validation.nameFormat")
        }
    );
}

function validarAnhoDetalle() {
    const input = document.getElementById(
        "plant-detail-edit-year"
    );

    const regla = REGLAS_CAMPOS.planta.anho_acad_planta;

    const validoFormato = validarCampoTexto(
        input,
        regla,
        {
            min_size: traducir("plantas.validation.academicYearFormat"),
            max_size: traducir("plantas.validation.academicYearFormat"),
            format: traducir("plantas.validation.academicYearFormat")
        }
    );

    if (!validoFormato || !input) return false;

    const coincidencia = input.value.trim().match(/^(\d{4})-(\d{4})$/);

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
            traducir("plantas.validation.academicYearMin")
        );
        return false;
    }

    if (anhoFin !== anhoInicio + 1) {
        mostrarErrorCampo(
            input,
            traducir("plantas.validation.academicYearConsecutive")
        );
        return false;
    }

    if (
        edificioActual?.anho_acad_edificio &&
        input.value.trim() !== edificioActual.anho_acad_edificio
    ) {
        mostrarErrorCampo(
            input,
            traducir("plantas.validation.academicYearBuilding")
        );
        return false;
    }

    return true;
}

function validarSuperficieTotal() {
    const input = document.getElementById(
        "plant-detail-edit-total-surface"
    );

    return validarSuperficie(input);
}

function validarSuperficieUtil() {
    const input = document.getElementById(
        "plant-detail-edit-usable-surface"
    );

    return validarSuperficie(input);
}

function validarSuperficie(input) {
    if (!input) return false;

    const valorTexto = input.value.trim();
    const valor = Number(valorTexto);

    if (
        valorTexto === "" ||
        !Number.isFinite(valor) ||
        valor <= 0
    ) {
        mostrarErrorCampo(
            input,
            traducir("plantas.validation.surfacePositive")
        );
        return false;
    }

    if (valor > 99999.99) {
        mostrarErrorCampo(
            input,
            traducir("plantas.validation.surfaceMax")
        );
        return false;
    }

    return true;
}

function validarRelacionSuperficies() {
    const inputTotal = document.getElementById(
        "plant-detail-edit-total-surface"
    );

    const inputUtil = document.getElementById(
        "plant-detail-edit-usable-surface"
    );

    const total = Number(inputTotal?.value);
    const util = Number(inputUtil?.value);

    if (
        !Number.isFinite(total) ||
        !Number.isFinite(util) ||
        util > total
    ) {
        mostrarErrorCampo(
            inputUtil,
            traducir("plantas.validation.usableSurfaceMax")
        );
        return false;
    }

    return true;
}

function validarFormularioDetalle() {
    const nombreValido = validarNombreDetalle();
    const anhoValido = validarAnhoDetalle();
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

/* =========================================================
   CARGA DE LA PLANTA
========================================================= */

async function cargarDetallePlanta() {
    const parametrosURL = new URLSearchParams(
        window.location.search
    );

    const idEdificio = parametrosURL.get("id_edificio");
    const idPlanta = parametrosURL.get("id_planta");

    if (
        !idEdificio ||
        !/^\d+$/.test(idEdificio) ||
        Number(idEdificio) <= 0 ||
        !idPlanta ||
        !/^\d+$/.test(idPlanta) ||
        Number(idPlanta) <= 0
    ) {
        mostrarError("plantas.detail.invalidId");
        return;
    }

    try {
        const respuesta = await consultarAPI(
            "planta",
            "SEARCH",
            {
                id_edificio: idEdificio,
                id_planta: idPlanta,
                empieza: 0,
                filaspagina: 25
            }
        );

        if (!respuesta || respuesta.ok === false) {
            throw new Error(
                respuesta?.code || "PLANTA_LOAD_ERROR"
            );
        }

        const planta = obtenerPlanta(
            respuesta,
            idEdificio,
            idPlanta
        );

        if (!planta) {
            mostrarError("plantas.errors.load");
            return;
        }

        plantaActual = planta;

        // Se consulta el edificio para obtener también su año académico.
        await cargarEdificio(planta.id_edificio);

        renderizarDetallePlanta(planta);

        await cargarEspaciosPlanta(
            planta.id_edificio,
            planta.id_planta
        );

    } catch (error) {
        console.error(
            "Error al cargar el detalle de la planta:",
            error
        );

        const mensaje = error.message === "ACCESO_DENEGADO_KO"
            ? "plantas.errors.noPermissionView"
            : "plantas.errors.load";

        mostrarError(mensaje);
    }
}

async function cargarEdificio(idEdificio) {
    const respuesta = await consultarAPI(
        "edificio",
        "SEARCH",
        {
            id_edificio: idEdificio,
            empieza: 0,
            filaspagina: 25
        }
    );

    if (!respuesta || respuesta.ok === false) {
        throw new Error(
            respuesta?.code || "EDIFICIO_LOAD_ERROR"
        );
    }

    edificioActual = obtenerRegistroPorId(
        respuesta,
        "id_edificio",
        idEdificio
    );

    if (!edificioActual) {
        throw new Error("EDIFICIO_LOAD_ERROR");
    }
    actualizarEdificiosAsignadosDesdeEdificio(edificioActual);
}

function actualizarEdificiosAsignadosDesdeEdificio(edificio) {
    if (!esGestor() || !edificio || !Array.isArray(edificio.gestores)) {
        return;
    }

    const idUsuario = Number(usuarioSesion.id_usuario);
    const idEdificio = Number(edificio.id_edificio);
    const asignado = edificio.gestores.some(
        gestor => Number(gestor.id_usuario) === idUsuario
    );

    const setIds = new Set(idEdificiosAsignados);
    if (asignado && Number.isInteger(idEdificio) && idEdificio > 0) {
        setIds.add(idEdificio);
    } else {
        setIds.delete(idEdificio);
    }

    idEdificiosAsignados = Array.from(setIds);
    usuarioSesion.idEdificiosAsignados = idEdificiosAsignados;

    sessionStorage.setItem(
        "sgeu_usuario",
        JSON.stringify(usuarioSesion)
    );
}

/* =========================================================
   CARGA DE ESPACIOS ASOCIADOS
========================================================= */

async function cargarEspaciosPlanta(idEdificio, idPlanta) {
    const contenedor = document.getElementById(
        "plant-detail-spaces-list"
    );

    const estadoVacio = document.getElementById(
        "plant-detail-spaces-empty"
    );

    if (!contenedor || !estadoVacio) return;

    contenedor.innerHTML = "";
    estadoVacio.hidden = true;

    try {
        const espacios = [];
        const filasPorPagina = 25;
        let empieza = 0;
        let hayMasResultados = true;

        while (hayMasResultados) {
            const respuesta = await consultarAPI(
                "espacio",
                "SEARCH",
                {
                    id_edificio: idEdificio,
                    id_planta: idPlanta,
                    empieza,
                    filaspagina: filasPorPagina
                }
            );

            if (!respuesta || respuesta.ok === false) {
                throw new Error(
                    respuesta?.code || "ESPACIOS_LOAD_ERROR"
                );
            }

            if (respuesta.code === "RECORDSET_VACIO") {
                break;
            }

            const lote = Array.isArray(respuesta.resource)
                ? respuesta.resource
                : respuesta.resource
                    ? [respuesta.resource]
                    : [];

            espacios.push(...lote);

            empieza += lote.length;
            hayMasResultados = lote.length === filasPorPagina;
        }

        espaciosActuales = espacios;
        renderizarEspaciosAsociados(espaciosActuales);

    } catch (error) {
        console.error(
            "Error al cargar los espacios de la planta:",
            error
        );

        contenedor.innerHTML = "";

        const mensaje = document.createElement("p");
        mensaje.className = "plant-detail-message is-error";
        mensaje.textContent = traducir("plantas.detail.SpacesLoadError");

        contenedor.appendChild(mensaje);
    }
}

/* =========================================================
   RENDERIZADO DE ESPACIOS ASOCIADOS
========================================================= */

function renderizarEspaciosAsociados(espacios) {
    const contenedor = document.getElementById(
        "plant-detail-spaces-list"
    );

    const estadoVacio = document.getElementById(
        "plant-detail-spaces-empty"
    );

    if (!contenedor || !estadoVacio) return;

    contenedor.innerHTML = "";

    if (!Array.isArray(espacios) || espacios.length === 0) {
        estadoVacio.hidden = false;
        return;
    }

    estadoVacio.hidden = true;

    espacios.forEach(espacio => {
        const tarjeta = document.createElement("a");

        tarjeta.className = "plant-detail-space-card";

        tarjeta.href =
            `espacios-detalle.html?id_espacio=${encodeURIComponent(espacio.id_espacio)}`;

        tarjeta.setAttribute(
            "aria-label",
            `${espacio.nom_espacio}, ID ${espacio.id_espacio}`
        );

        const cabecera = document.createElement("div");
        cabecera.className = "plant-detail-space-card-header";

        const icono = document.createElement("span");
        icono.setAttribute("data-icon", "space");
        icono.setAttribute("aria-hidden", "true");

        const identificador = document.createElement("span");
        identificador.className = "plant-detail-space-card-id";
        identificador.textContent = `ID: ${espacio.id_espacio}`;

        cabecera.append(icono, identificador);

        const nombre = document.createElement("h3");
        nombre.textContent = espacio.nom_espacio || "—";

        const categoria = document.createElement("p");
        categoria.className = "plant-detail-space-card-category";
        categoria.textContent = `Categoría: ${espacio.cat_espacio || "—"}`;

        const datos = document.createElement("div");
        datos.className = "plant-detail-space-card-data";

        datos.append(
            crearDatoEspacio(
                traducir("plantas.form.surface"),
                formatearSuperficie(espacio.superf_espacio)
            ),
            crearDatoEspacio(
                traducir("espacios.detail.maxCapacity"),
                espacio.num_ocupantes_max ?? "—"
            )
        );

        const pie = document.createElement("div");
        pie.className = "plant-detail-space-card-footer";

        const texto = document.createElement("span");
        texto.textContent = traducir("common.viewDetails");

        const flecha = document.createElement("span");
        flecha.setAttribute("data-icon", "arrow");
        flecha.setAttribute("aria-hidden", "true");

        pie.append(texto, flecha);

        tarjeta.append(
            cabecera,
            nombre,
            categoria,
            datos,
            pie
        );

        contenedor.appendChild(tarjeta);
    });

    if (typeof window.renderIcons === "function") {
        window.renderIcons(contenedor);
    }
}

function crearDatoEspacio(etiqueta, valor) {
    const elemento = document.createElement("div");
    elemento.className = "plant-detail-space-card-data-item";

    const titulo = document.createElement("span");
    titulo.textContent = etiqueta;

    const dato = document.createElement("strong");
    dato.textContent = valor ?? "—";

    elemento.append(titulo, dato);

    return elemento;
}

/* =========================================================
   EDICIÓN DE LA PLANTA
========================================================= */

function abrirEdicion() {
    if (
        !plantaActual ||
        !puedeEditarPlanta(plantaActual)
    ) {
        return;
    }

    const formulario = document.getElementById(
        "plant-detail-edit-form"
    );

    limpiarErroresCampos(formulario);

    establecerValorFormulario(
        "plant-detail-edit-building-id",
        plantaActual.id_edificio
    );

    establecerValorFormulario(
        "plant-detail-edit-plant-id",
        plantaActual.id_planta
    );

    establecerValorFormulario(
        "plant-detail-edit-id-display",
        plantaActual.id_planta
    );

    establecerValorFormulario(
        "plant-detail-edit-building",
        plantaActual.nom_edificio || edificioActual?.nom_edificio
    );

    establecerValorFormulario(
        "plant-detail-edit-name",
        plantaActual.nom_planta
    );

    establecerValorFormulario(
        "plant-detail-edit-year",
        plantaActual.anho_acad_planta
    );

    establecerValorFormulario(
        "plant-detail-edit-total-surface",
        plantaActual.superf_total
    );

    establecerValorFormulario(
        "plant-detail-edit-usable-surface",
        plantaActual.superf_usable
    );

    const mensaje = document.getElementById(
        "plant-detail-edit-message"
    );

    if (mensaje) {
        mensaje.hidden = true;
        mensaje.textContent = "";
        mensaje.classList.remove("is-error");
    }

    document.getElementById(
        "plant-detail-content"
    ).hidden = true;

    document.getElementById(
        "plant-detail-edit-section"
    ).hidden = false;
}

function cancelarEdicion() {
    const formulario = document.getElementById(
        "plant-detail-edit-form"
    );

    limpiarErroresCampos(formulario);

    document.getElementById(
        "plant-detail-edit-section"
    ).hidden = true;

    document.getElementById(
        "plant-detail-content"
    ).hidden = false;
}

/* =========================================================
   GUARDAR CAMBIOS
========================================================= */

async function guardarEdicion(evento) {
    evento.preventDefault();

    if (
        !plantaActual ||
        !puedeEditarPlanta(plantaActual)
    ) {
        return;
    }

    const formulario = document.getElementById(
        "plant-detail-edit-form"
    );

    const mensaje = document.getElementById(
        "plant-detail-edit-message"
    );

    const botonGuardar = document.getElementById(
        "plant-detail-edit-save"
    );

    const idEdificio = document.getElementById(
        "plant-detail-edit-building-id"
    ).value;

    const idPlanta = document.getElementById(
        "plant-detail-edit-plant-id"
    ).value;

    const nombre = document.getElementById(
        "plant-detail-edit-name"
    ).value.trim();

    const anho = document.getElementById(
        "plant-detail-edit-year"
    ).value.trim();

    const superficieTotal = document.getElementById(
        "plant-detail-edit-total-surface"
    ).value.trim();

    const superficieUtil = document.getElementById(
        "plant-detail-edit-usable-surface"
    ).value.trim();

    if (mensaje) {
        mensaje.hidden = true;
        mensaje.textContent = "";
        mensaje.classList.remove("is-error");
    }

    if (!validarFormularioDetalle()) return;

    // Evita que se altere la clave compuesta desde el formulario.
    if (
        Number(idEdificio) !== Number(plantaActual.id_edificio) ||
        Number(idPlanta) !== Number(plantaActual.id_planta)
    ) {
        mostrarErrorEdicion("plantas.errors.save");
        return;
    }

    // El año académico de la planta debe coincidir con el del edificio.
    if (
        edificioActual?.anho_acad_edificio &&
        anho !== edificioActual.anho_acad_edificio
    ) {
        mostrarErrorCampo(
            document.getElementById("plant-detail-edit-year"),
            traducir("plantas.validation.academicYearBuilding")
        );
        return;
    }

    botonGuardar.disabled = true;

    try {
        const respuesta = await consultarAPI(
            "planta",
            "EDIT",
            {
                id_edificio: idEdificio,
                id_planta: idPlanta,
                nom_planta: nombre,
                anho_acad_planta: anho,
                superf_total: superficieTotal,
                superf_usable: superficieUtil
            }
        );

        if (
            !respuesta ||
            respuesta.ok === false ||
            respuesta.code !== "QUERY_OK"
        ) {
            throw new Error(
                respuesta?.code || "PLANTA_EDIT_ERROR"
            );
        }

        plantaActual.nom_planta = nombre;
        plantaActual.anho_acad_planta = anho;
        plantaActual.superf_total = superficieTotal;
        plantaActual.superf_usable = superficieUtil;

        limpiarErroresCampos(formulario);

        renderizarDetallePlanta(plantaActual);

        document.getElementById(
            "plant-detail-edit-section"
        ).hidden = true;

        document.getElementById(
            "plant-detail-content"
        ).hidden = false;

    } catch (error) {
        console.error(
            "Error al editar la planta:",
            error
        );

        const clave = error.message === "ACCESO_DENEGADO_KO"
            ? "plantas.errors.noPermissionEdit"
            : "plantas.errors.save";

        mostrarErrorEdicion(clave);

    } finally {
        botonGuardar.disabled = false;
    }
}

/* =========================================================
   NORMALIZACIÓN DE RESPUESTAS
========================================================= */

function obtenerPlanta(respuesta, idEdificio, idPlanta) {
    if (!respuesta || respuesta.code === "RECORDSET_VACIO") {
        return null;
    }

    const recurso = respuesta.resource;

    if (Array.isArray(recurso)) {
        return recurso.find(planta =>
            Number(planta.id_edificio) === Number(idEdificio) &&
            Number(planta.id_planta) === Number(idPlanta)
        ) || null;
    }

    if (
        recurso &&
        typeof recurso === "object" &&
        Number(recurso.id_edificio) === Number(idEdificio) &&
        Number(recurso.id_planta) === Number(idPlanta)
    ) {
        return recurso;
    }

    return null;
}

function obtenerRegistroPorId(respuesta, campoId, id) {
    if (!respuesta || respuesta.code === "RECORDSET_VACIO") {
        return null;
    }

    const recurso = respuesta.resource;

    if (Array.isArray(recurso)) {
        return recurso.find(
            registro => Number(registro[campoId]) === Number(id)
        ) || null;
    }

    if (
        recurso &&
        typeof recurso === "object" &&
        Number(recurso[campoId]) === Number(id)
    ) {
        return recurso;
    }

    return null;
}

/* =========================================================
   RENDERIZADO
========================================================= */

function renderizarDetallePlanta(planta) {
    const nombre = planta.nom_planta || "—";
    const idPlanta = planta.id_planta ?? "—";

    const nombreEdificio =
        planta.nom_edificio ||
        edificioActual?.nom_edificio ||
        "—";

    const anho = planta.anho_acad_planta || "—";

    const superficieTotal = formatearSuperficie(
        planta.superf_total
    );

    const superficieUtil = formatearSuperficie(
        planta.superf_usable
    );

    establecerTexto("plant-detail-name", nombre);
    establecerTexto("plant-detail-breadcrumb", nombre);

    establecerTexto("plant-detail-id", idPlanta);
    establecerTexto("plant-detail-name-value", nombre);
    establecerTexto("plant-detail-building", nombreEdificio);
    establecerTexto("plant-detail-academic-year", anho);
    establecerTexto("plant-detail-total-surface", superficieTotal);
    establecerTexto("plant-detail-usable-surface", superficieUtil);
    establecerTexto("plant-detail-map-building-id", planta.id_edificio);
    establecerTexto("plant-detail-map-plant-id", planta.id_planta);


    // Mapa conceptual: edificio -> planta.
    establecerTexto(
        "plant-detail-map-building",
        nombreEdificio
    );

    establecerTexto(
        "plant-detail-map-plant",
        nombre
    );

    const botonEditar = document.getElementById(
        "plant-detail-edit"
    );

    if (botonEditar) {
        botonEditar.hidden = !puedeEditarPlanta(planta);
    }

    const contenido = document.getElementById(
        "plant-detail-content"
    );

    if (contenido) {
        contenido.hidden = false;
    }

    const mensaje = document.getElementById(
        "plant-detail-message"
    );

    if (mensaje) {
        mensaje.hidden = true;
        mensaje.textContent = "";
        mensaje.classList.remove("is-error");
    }

    if (typeof window.renderIcons === "function") {
        window.renderIcons();
    }
}

function formatearSuperficie(valor) {
    if (valor === null || valor === undefined || valor === "") {
        return "—";
    }

    const numero = Number(valor);

    if (!Number.isFinite(numero)) {
        return "—";
    }

    return `${numero.toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })} m²`;
}

/* =========================================================
   ERRORES
========================================================= */

function mostrarError(clave) {
    claveErrorActual = clave;

    const contenido = document.getElementById(
        "plant-detail-content"
    );

    const formulario = document.getElementById(
        "plant-detail-edit-section"
    );

    const mensajeElemento = document.getElementById(
        "plant-detail-message"
    );

    if (contenido) contenido.hidden = true;
    if (formulario) formulario.hidden = true;

    establecerTexto(
        "plant-detail-name",
        traducir("plantas.errors.load")
    );

    establecerTexto("plant-detail-breadcrumb", "—");

    const botonEditar = document.getElementById(
        "plant-detail-edit"
    );

    if (botonEditar) {
        botonEditar.hidden = true;
    }

    if (mensajeElemento) {
        mensajeElemento.textContent = traducir(clave);
        mensajeElemento.hidden = false;
        mensajeElemento.classList.add("is-error");
    }
}

function mostrarErrorEdicion(clave) {
    const mensaje = document.getElementById(
        "plant-detail-edit-message"
    );

    if (!mensaje) return;

    mensaje.textContent = traducir(clave);
    mensaje.classList.add("is-error");
    mensaje.hidden = false;
}

/* =========================================================
   UTILIDADES
========================================================= */

function establecerTexto(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor ?? "—";
    }
}

function establecerValorFormulario(id, valor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.value = valor ?? "";
    }
}