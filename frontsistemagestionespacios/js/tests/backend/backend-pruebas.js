/****************************************************************/
/* Archivo: backend-pruebas.js                                     */
/* Descripción: Pruebas declarativas de comunicación backend.   */
/****************************************************************/

/*
 * Cada entidad define un array con el formato:
 *
 * <entidad>_backend_tests:
 * { accion, descripcion, overrides, esperado }
 */

// =====================================================================================
// usuario
// =====================================================================================
let usuario_backend_tests = Array(
    // Añadir usuario
    { accion: 'ADD', descripcion: 'ADD con todos los campos obligatorios', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD sin nombre de usuario', overrides: { nom_usuario: '' }, esperado: 'nom_usuario_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin apellidos de usuario', overrides: { apell_usuario: '' }, esperado: 'apell_usuario_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin email de usuario', overrides: { email: '' }, esperado: 'email_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin contraseña', overrides: { pass: '' }, esperado: 'pass_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin dni', overrides: { dni: '' }, esperado: 'dni_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin grupo de usuarios', overrides: { id_grupo: '' }, esperado: 'id_grupo_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD con email duplicado', overrides: { email: 'admin@uvigo.es' }, esperado: 'QUERY_ERROR' },
    { accion: 'ADD', descripcion: 'ADD con DNI duplicado', overrides: { dni: '11111111H' }, esperado: 'QUERY_ERROR' },


    // Buscar usuario
    { accion: 'SEARCH', descripcion: 'SEARCH sin filtros devuelve listado', overrides: {}, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por nombre de usuario', overrides: { nom_usuario: 'QA' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por email', overrides: { email: 'qa.' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por rol mediante grupo', overrides: { id_grupo: '__FIXTURE_ID_GRUPO__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de usuarios ADMIN', overrides: { id_grupo: '__FIXTURE_ID_GRUPO_ADMIN__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de usuarios GESTOR', overrides: { id_grupo: '__FIXTURE_ID_GRUPO__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de usuarios LECTOR', overrides: { id_grupo: '__FIXTURE_ID_GRUPO_LECTOR__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por estado activo', overrides: { activo_usuario: 1 }, esperado: 'RECORDSET_DATOS' },

    // Reactivar usuarios pendientes
    { accion: 'REACTIVAR', descripcion: 'REACTIVAR usuario QA ADMIN pendiente', overrides: { id_usuario: '__FIXTURE_ID_REACTIVAR_ADMIN__' }, esperado: 'REACTIVACION_OK' },
    { accion: 'REACTIVAR', descripcion: 'REACTIVAR usuario QA GESTOR pendiente', overrides: { id_usuario: '__FIXTURE_ID_REACTIVAR_GESTOR__' }, esperado: 'REACTIVACION_OK' },
    { accion: 'REACTIVAR', descripcion: 'REACTIVAR usuario QA ADMIN ya activo', overrides: { id_usuario: '__FIXTURE_ID_REACTIVAR_ADMIN__' }, esperado: 'REGISTRO_YA_ACTIVO_KO' },

    // Rechazar solicitud pendiente
    { accion: 'DELETE', descripcion: 'RECHAZAR solicitud de usuario pendiente', overrides: { id_usuario: '__FIXTURE_ID_RECHAZAR__' }, esperado: 'QUERY_OK' },
    { accion: 'LOGIN', descripcion: 'LOGIN de usuario cuya solicitud fue rechazada', overrides: { email: '__FIXTURE_EMAIL_RECHAZAR__' }, esperado: 'USUARIO_LOGIN_KO' },


    // Editar usuario
    { accion: 'EDIT', descripcion: 'EDIT de un usuario existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin id_usuario', overrides: { id_usuario: '' }, esperado: 'id_usuario_ES_NULO_KO' },
    { accion: 'EDIT', descripcion: 'EDIT sin dni', overrides: { dni: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin email', overrides: { email: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin nombre de usuario', overrides: { nom_usuario: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin apellidos', overrides: { apell_usuario: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin contraseña', overrides: { pass: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin grupo de usuarios', overrides: { id_grupo: '' }, esperado: 'QUERY_ERROR' },
    { accion: 'EDIT', descripcion: 'EDIT con email duplicado', overrides: { email: 'admin@uvigo.es' }, esperado: 'QUERY_ERROR' },
    { accion: 'EDIT', descripcion: 'EDIT con DNI duplicado', overrides: { dni: '11111111H' }, esperado: 'QUERY_ERROR' },


    // Eliminar usuario
    { accion: 'DELETE', descripcion: 'DELETE de un usuario existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE sin identificador', overrides: { id_usuario: '' }, esperado: 'id_usuario_ES_NULO_KO' }
);

// =====================================================================================
// facultades
// =====================================================================================
let facultad_backend_tests = Array(
    
    // Añadir facultad
    { accion: 'ADD', descripcion: 'ADD con todos los campos obligatorios', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD sin nombre de facultad', overrides: { nom_facultad: ''}, esperado: 'nom_facultad_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin año académico', overrides: { anho_acad_facultad: '' }, esperado: 'anho_acad_facultad_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de facultad duplicada', overrides: { nom_facultad: '__FIXTURE_NOM_FACULTAD__', anho_acad_facultad: '__FIXTURE_ANHO_FACULTAD__' }, esperado: 'QUERY_OK' },


    // Buscar facultades
    { accion: 'SEARCH', descripcion: 'SEARCH sin filtros devuelve listado', overrides: {}, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por nombre de facultad', overrides: { nom_facultad: 'QA Facultad' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por año académico', overrides: { anho_acad_facultad: '2026-2027' }, esperado: 'RECORDSET_DATOS' },


    // Editar facultades
    { accion: 'EDIT', descripcion: 'EDIT de una facultad existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin nombre de facultad', overrides: { nom_facultad: '' }, esperado: 'nom_facultad_ES_NULO_KO' },
    { accion: 'EDIT', descripcion: 'EDIT sin año académico', overrides: { anho_acad_facultad: '' }, esperado: 'anho_acad_facultad_ES_NULO_KO' },


    // Duplicar facultades
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR una facultad', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2027-2028' }, esperado: 'FACULTADES_DUPLICADAS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR varias facultades', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__', '__FIXTURE_ID_FACULTAD_2__'], anho_acad_facultad: '2028-2029' }, esperado: 'FACULTADES_DUPLICADAS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con identificadores repetidos', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__', '__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2027-2028' }, esperado: 'FACULTADES_DUPLICADAS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con identificador no válido', overrides: { facultades: ['abc'], anho_acad_facultad: '2027-2028' }, esperado: 'FACULTAD_ID_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con formato de año incorrecto', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2027/2028' }, esperado: 'ANHO_ACADEMICO_FORMATO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año anterior a 2026', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2025-2026' }, esperado: 'ANHO_ACADEMICO_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año no consecutivo', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2027-2029' }, esperado: 'ANHO_ACADEMICO_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año igual al de origen', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_1__'], anho_acad_facultad: '2026-2027' }, esperado: 'ANHO_DESTINO_NO_POSTERIOR_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año anterior al de origen', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_2__'], anho_acad_facultad: '2026-2027' }, esperado: 'ANHO_DESTINO_NO_POSTERIOR_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR una facultad con año de origen inválido', overrides: { facultades: ['__FIXTURE_ID_FACULTAD_3__'], anho_acad_facultad: '2027-2028' }, esperado: 'ANHO_ORIGEN_INVALIDO_KO' },


    // Borrar facultades
    { accion: 'DELETE', descripcion: 'DELETE de una facultad existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE con identificador inexistente', overrides: { id_facultad: 4294967295 }, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE sin identificador', overrides: { id_facultad: '' }, esperado: 'id_facultad_ES_NULO_KO' }

);

// =====================================================================================
// edificios
// =====================================================================================
let edificio_backend_tests = Array(

    // Añadir edificio
    { accion: 'ADD', descripcion: 'ADD con todos los campos obligatorios', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD sin nombre de edificio', overrides: { nom_edificio: ''}, esperado: 'nom_edificio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin gestor de edificio', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD sin direccion de edificio', overrides: { dir_edificio: '' }, esperado: 'dir_edificio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD sin teléfono de edificio', overrides: { tel_edificio: '' }, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD sin año académico', overrides: { anho_acad_edificio: '' }, esperado: 'anho_acad_edificio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de edificio duplicado', overrides: { nom_edificio: '__FIXTURE_NOM_EDIFICIO__', dir_edificio: 'Dirección de prueba', tel_edificio: '986123456', anho_acad_edificio: '__FIXTURE_ANHO_EDIFICIO__' }, esperado: 'QUERY_OK' },


    // Buscar edificio
    { accion: 'SEARCH', descripcion: 'SEARCH sin filtros devuelve listado', overrides: {}, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por nombre de edificio', overrides: { nom_edificio: 'QA Edificio' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH por año académico', overrides: { anho_acad_edificio: '2026-2027' }, esperado: 'RECORDSET_DATOS' },


    // Editar edificio
    { accion: 'EDIT', descripcion: 'EDIT de un edificio existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin nombre de edificio', overrides: { nom_edificio: '' }, esperado: 'nom_edificio_ES_NULO_KO' },
    { accion: 'EDIT', descripcion: 'EDIT sin gestor de edificio', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin dirección de edificio', overrides: { dir_edificio: '' }, esperado: 'dir_edificio_ES_NULO_KO' },
    { accion: 'EDIT', descripcion: 'EDIT sin teléfono de edificio', overrides: { tel_edificio: '' }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT sin año académico', overrides: { anho_acad_edificio: '' }, esperado: 'anho_acad_edificio_ES_NULO_KO' },


    // Duplicar edificios
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR un edificio', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2027-2028' }, esperado: 'EDIFICIOS_DUPLICADOS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR varios edificios', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__', '__FIXTURE_ID_EDIFICIO_2__'], anho_acad_edificio: '2028-2029' }, esperado: 'EDIFICIOS_DUPLICADOS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con identificadores repetidos', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__', '__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2027-2028' }, esperado: 'EDIFICIOS_DUPLICADOS_OK' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con identificador no válido', overrides: { edificios: ['abc'], anho_acad_edificio: '2027-2028' }, esperado: 'EDIFICIO_ID_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con formato de año incorrecto', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2027/2028' }, esperado: 'ANHO_ACADEMICO_FORMATO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año anterior a 2026', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2025-2026' }, esperado: 'ANHO_ACADEMICO_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año no consecutivo', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2027-2029' }, esperado: 'ANHO_ACADEMICO_INVALIDO_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año igual al de origen', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_1__'], anho_acad_edificio: '2026-2027' }, esperado: 'ANHO_DESTINO_NO_POSTERIOR_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR con año anterior al de origen', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_2__'], anho_acad_edificio: '2026-2027' }, esperado: 'ANHO_DESTINO_NO_POSTERIOR_KO' },
    { accion: 'DUPLICAR', descripcion: 'DUPLICAR un edificio con año de origen inválido', overrides: { edificios: ['__FIXTURE_ID_EDIFICIO_3__'], anho_acad_edificio: '2027-2028' }, esperado: 'ANHO_ORIGEN_INVALIDO_KO' },


    // Borrar edificio
    { accion: 'DELETE', descripcion: 'DELETE de un edificio existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE con identificador inexistente', overrides: { id_edificio: 4294967295 }, esperado: 'EDIFICIO_NO_ENCONTRADO_KO' },
    { accion: 'DELETE', descripcion: 'DELETE sin identificador', overrides: { id_edificio: '' }, esperado: 'id_edificio_ES_NULO_KO' }
);


// =====================================================================================
// plantas
// =====================================================================================
let planta_backend_tests = Array(

    // Añadir planta
    { accion: 'ADD', descripcion: 'ADD de una planta correctamente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD de una planta sin edificio', overrides: { id_edificio: 0 }, esperado: 'INVALID_BUILDING' },
    { accion: 'ADD', descripcion: 'ADD de una planta con edificio inexistente', overrides: { id_edificio: 999999 }, esperado: 'INVALID_BUILDING' },
    { accion: 'ADD', descripcion: 'ADD de una planta con nombre vacío', overrides: { nom_planta: '' }, esperado: 'nom_planta_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de una planta con nombre demasiado corto', overrides: { nom_planta: 'AB' }, esperado: 'PLANT_NAME_LENGTH' },
    { accion: 'ADD', descripcion: 'ADD de una planta con caracteres no permitidos', overrides: { nom_planta: 'Planta QA @' }, esperado: 'PLANT_NAME_FORMAT' },
    { accion: 'ADD', descripcion: 'ADD de una planta con formato de curso incorrecto', overrides: { anho_acad_planta: '26/27' }, esperado: 'PLANT_YEAR_FORMAT' },
    { accion: 'ADD', descripcion: 'ADD de una planta con curso anterior al mínimo', overrides: { anho_acad_planta: '2025-2026' }, esperado: 'PLANT_YEAR_MIN' },
    { accion: 'ADD', descripcion: 'ADD de una planta con curso no consecutivo', overrides: { anho_acad_planta: '2026-2028' }, esperado: 'PLANT_YEAR_CONSECUTIVE' },
    { accion: 'ADD', descripcion: 'ADD de una planta con superficie total no numérica', overrides: { superf_total: 'abc' }, esperado: 'PLANT_SURFACE_FORMAT' },
    { accion: 'ADD', descripcion: 'ADD de una planta con superficie total igual a cero', overrides: { superf_total: '0', superf_usable: '0' }, esperado: 'PLANT_SURFACE_MIN' },
    { accion: 'ADD', descripcion: 'ADD de una planta con superficie superior al máximo', overrides: { superf_total: '100000' }, esperado: 'PLANT_SURFACE_MAX' },
    { accion: 'ADD', descripcion: 'ADD de una planta con superficie útil superior a la total', overrides: { superf_total: '400', superf_usable: '450' }, esperado: 'PLANT_SURFACE_RELATION' },
    { accion: 'ADD', descripcion: 'ADD de una planta con curso distinto al del edificio', overrides: { anho_acad_planta: '2027-2028' }, esperado: 'PLANT_YEAR_MISMATCH' },


    // Editar planta
    { accion: 'EDIT', descripcion: 'EDIT de una planta existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta sin identificador de edificio', overrides: { id_edificio: 0 }, esperado: 'INVALID_PLANT_ID' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta sin identificador de planta', overrides: { id_planta: 0 }, esperado: 'INVALID_PLANT_ID' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta inexistente', overrides: { id_planta: 999999 }, esperado: 'PLANT_NOT_FOUND' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta con nombre vacío', overrides: { nom_planta: '' }, esperado: 'nom_planta_ES_NULO_KO' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta con superficie útil superior a la total', overrides: { superf_total: '400', superf_usable: '450' }, esperado: 'PLANT_SURFACE_RELATION' },
    { accion: 'EDIT', descripcion: 'EDIT de una planta con curso distinto al del edificio', overrides: { anho_acad_planta: '2027-2028' }, esperado: 'PLANT_YEAR_MISMATCH' },


    // Buscar planta
    { accion: 'SEARCH', descripcion: 'SEARCH de plantas sin filtros', overrides: {}, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de plantas por nombre parcial', overrides: { nom_planta: 'Planta QA' }, esperado: 'RECORDSET_VACIO' },
    { accion: 'SEARCH', descripcion: 'SEARCH de plantas por edificio', overrides: { id_edificio: '__FIXTURE_ID_EDIFICIO_1__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de plantas por nombre del edificio', overrides: { nom_edificio: '__FIXTURE_NOM_EDIFICIO_1__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de plantas por curso académico', overrides: { anho_acad_planta: '__FIXTURE_ANHO_EDIFICIO_1__' }, esperado: 'RECORDSET_VACIO' },


    // Borrar planta
    { accion: 'DELETE', descripcion: 'DELETE de una planta existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE de una planta sin identificador de edificio', overrides: { id_edificio: 0 }, esperado: 'INVALID_PLANT_ID' },
    { accion: 'DELETE', descripcion: 'DELETE de una planta sin identificador de planta', overrides: { id_planta: 0 }, esperado: 'INVALID_PLANT_ID' },
    { accion: 'DELETE', descripcion: 'DELETE de una planta inexistente', overrides: { id_planta: 999999 }, esperado: 'PLANT_NOT_FOUND' }
)


// =====================================================================================
// espacios
// =====================================================================================
let espacio_backend_tests = Array(

    // Añadir espacio
    { accion: 'ADD', descripcion: 'ADD de un espacio correctamente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con facultad', overrides: { id_facultad: '__FIXTURE_ID_FACULTAD_1__' }, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con nombre vacío', overrides: { nom_espacio: '' }, esperado: 'nom_espacio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con superficie no válida', overrides: { superf_espacio: 0 }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con inventario vacío', overrides: { num_invent_espacio: '' }, esperado: 'num_invent_espacio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con capacidad negativa', overrides: { num_ocupantes_max: -1 }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio sin categoría', overrides: { cat_espacio: '' }, esperado: 'cat_espacio_ES_NULO_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con edificio inexistente', overrides: { id_edificio: 999999 }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con planta inexistente', overrides: { id_planta: 999999 }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con curso académico distinto al de la planta', overrides: { anho_acad_espacio: '2027-2028' }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con facultad inexistente', overrides: { id_facultad: 999999 }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio sin ocupaciones', overrides: { ocupaciones: [] }, esperado: 'QUERY_OK' },
    { accion: 'ADD', descripcion: 'ADD de un espacio sin indicar ocupaciones', overrides: { ocupaciones: null }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con tipo de ocupante inexistente', overrides: { ocupaciones: [{ tipo_ocupante: 'Tipo QA inexistente', hrs_ocupacion: 2, num_dias_ocupacion: 2 }] }, esperado: 'SPACE_ADD_KO' },
    { accion: 'ADD', descripcion: 'ADD de un espacio con más ocupantes que su capacidad máxima', overrides: { num_ocupantes_max: 1, ocupaciones: [{ tipo_ocupante: 'Docente', hrs_ocupacion: 2, num_dias_ocupacion: 2 }, { tipo_ocupante: 'Investigador', hrs_ocupacion: 2, num_dias_ocupacion: 2 }] }, esperado: 'SPACE_ADD_KO' },


    // Editar espacio
    { accion: 'EDIT', descripcion: 'EDIT de un espacio existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio modificando sus ocupaciones', overrides: { ocupaciones: [{ tipo_ocupante: 'Docente', hrs_ocupacion: 4, num_dias_ocupacion: 3 }] }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio eliminando sus ocupaciones', overrides: { ocupaciones: [] }, esperado: 'QUERY_OK' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio con identificador inválido', overrides: { id_espacio: 0 }, esperado: 'SPACE_ID_INVALID' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio inexistente', overrides: { id_espacio: 999999 }, esperado: 'SPACE_EDIT_KO' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio con superficie no válida', overrides: { superf_espacio: 0 }, esperado: 'SPACE_EDIT_KO' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio con curso académico distinto al de la planta', overrides: { anho_acad_espacio: '2027-2028' }, esperado: 'SPACE_EDIT_KO' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio que supera la superficie útil de la planta', overrides: { superf_espacio: 100000 }, esperado: 'PLANT_USABLE_SURFACE_EXCEEDED' },
    { accion: 'EDIT', descripcion: 'EDIT de un espacio con más ocupantes que su capacidad máxima', overrides: { num_ocupantes_max: 1, ocupaciones: [{ tipo_ocupante: 'Docente', hrs_ocupacion: 2, num_dias_ocupacion: 2 }, { tipo_ocupante: 'Investigador', hrs_ocupacion: 2, num_dias_ocupacion: 2 }] }, esperado: 'SPACE_EDIT_KO' },


    // Buscar espacios
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios sin filtros', overrides: {}, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios por nombre parcial', overrides: { nom_espacio: 'QA Espacio' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios por categoría', overrides: { cat_espacio: '__FIXTURE_CAT_ESPACIO__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios por edificio', overrides: { id_edificio: '__FIXTURE_ID_EDIFICIO_1__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios por planta', overrides: { id_planta: '__FIXTURE_ID_PLANTA_1__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios por facultad', overrides: { id_facultad: '__FIXTURE_ID_FACULTAD_1__' }, esperado: 'RECORDSET_DATOS' },
    { accion: 'SEARCH', descripcion: 'SEARCH de espacios sin resultados', overrides: { nom_espacio: 'Espacio inexistente QA' }, esperado: 'RECORDSET_VACIO' },


    // Eliminar espacio
    { accion: 'DELETE', descripcion: 'DELETE de un espacio existente', overrides: {}, esperado: 'QUERY_OK' },
    { accion: 'DELETE', descripcion: 'DELETE de un espacio con identificador inválido', overrides: { id_espacio: 0 }, esperado: 'SPACE_ID_INVALID' },
    { accion: 'DELETE', descripcion: 'DELETE de un espacio inexistente', overrides: { id_espacio: 999999 }, esperado: 'SPACE_DELETE_KO' }
);
