/**
 * Utilidades de datos para las pruebas de integración con el backend.
 * Las fixtures creadas por este archivo usan identificadores QA y se eliminan al terminar.
 */
let _sufijoContador = 0;
let tokenAdmin = '';

/**
 * Genera un sufijo numérico para evitar colisiones entre ejecuciones.
 * @param {number} digitos Número de dígitos que debe tener el sufijo.
 * @returns {string} Sufijo numérico generado.
 */
function sufijo(digitos) {
    _sufijoContador++;
    return String(Date.now() + _sufijoContador).slice(-digitos).padStart(digitos, '0');
}

/**
 * Crea una fila mediante la operación ADD del backend.
 * @param {string} entidad Tabla o entidad destino.
 * @param {object} payload Datos que se enviarán al backend.
 * @returns {Promise<*>} Identificador o recurso creado; null si falla.
 */
async function crear(entidad, payload) {
    const res = await apiPost(entidad, 'ADD', { ...payload, token: tokenAdmin, db_mode: "TEST" });
    return res.ok ? res.resource : null;
}

/**
 * Crea únicamente las filas QA que pueden modificarse o eliminarse.
 * Las entidades semilla se referencian por sus IDs definidos en db_sgeu.sql.
 * @param {string} nombreEntidad Nombre de la entidad para la que se preparan las fixtures.
 * @returns {Promise<object>} Identificadores de las fixtures creadas.
 */
async function prepararFixtures(nombreEntidad) {
    const login = await apiPost('usuario', 'LOGIN', {
        email: 'admin@uvigo.es',
        pass: 'admin',
        db_mode: "TEST"
    });


    if (!login.ok || !login.resource || !login.resource.token) {
        throw new Error(login.code || 'No se pudo obtener el token para las pruebas backend');
    }
    tokenAdmin = login.resource.token;

    // Estos IDs pertenecen a los datos semilla definidos en db_sgeu.sql.
    // Solo se crean datos QA que puedan editarse y eliminarse sin tocar la semilla
    const grupos = {
        admin: 1,
        gestor: 2,
        lector: 3
    };

    const idAccion = 6;     // SEARCH
    const idFuncionalidad = 2;  // Usuarios
    const crearUsuarioQA = (idGrupo, rol) => crear('usuario', {
        nom_usuario: 'QA',
        apell_usuario: `Automatica ${rol}`,
        email: `qa.${rol.toLowerCase()}.${sufijo(8)}@example.com`,
        pass: 'Test1234!',
        telefono: '6' + sufijo(8),
        dni: sufijo(8) + 'A',
        fech_nacimiento: '1995-04-30',
        activo_usuario: 1,
        id_grupo: idGrupo
    });
    const idUsuarios = {
        admin: await crearUsuarioQA(grupos.admin, 'Admin'),
        gestor: await crearUsuarioQA(grupos.gestor, 'Gestor'),
        lector: await crearUsuarioQA(grupos.lector, 'Lector')
    };
    const idUsuariosReactivar = {
        admin: await crearUsuarioQA(grupos.admin, 'ReactivarAdmin'),
        gestor: await crearUsuarioQA(grupos.gestor, 'ReactivarGestor')
    };
    const emailUsuarioRechazar = `qa.rechazar.${sufijo(8)}@example.com`;
    const idUsuarioRechazar = await crear('usuario', {
        nom_usuario: 'QA',
        apell_usuario: 'Automatica Rechazar',
        email: emailUsuarioRechazar,
        pass: 'Test1234!',
        telefono: '6' + sufijo(8),
        dni: sufijo(8) + 'A',
        fech_nacimiento: '1995-04-30',
        activo_usuario: 1,
        id_grupo: grupos.gestor
    });
    // La tabla de permisos usa una clave primaria compuesta. Combinacion existente
    const idPermiso = {
        id_grupo: grupos.gestor,
        id_accion: idAccion,
        id_func: idFuncionalidad
    };

    let facultad = null;
    let facultades = null;

    if (nombreEntidad === 'facultad') {
        const sufijoFacultad = sufijo(6);

        const facultad1 = {
            nombre: `QA Facultad 1 ${sufijoFacultad}`,
            anho: '2026-2027'
        };

        facultad1.id = await crear('facultad', {
            nom_facultad: facultad1.nombre,
            anho_acad_facultad: facultad1.anho
        });

        const facultad2 = {
            nombre: `QA Facultad 2 ${sufijoFacultad}`,
            anho: '2027-2028'
        };

        facultad2.id = await crear('facultad', {
            nom_facultad: facultad2.nombre,
            anho_acad_facultad: facultad2.anho
        });

        const facultad3 = {
            nombre: `QA Facultad 3 ${sufijoFacultad}`,
            anho: '2026/27'
        };

        facultad3.id = await crear('facultad', {
            nom_facultad: facultad3.nombre,
            anho_acad_facultad: facultad3.anho
        });

        if (!facultad1.id || !facultad2.id || !facultad3.id) {
            throw new Error('No se pudieron crear todas las facultades QA');
        }

        // Se conserva la primera para las pruebas CRUD existentes.
        facultad = facultad1;

        // Se guardan las tres para las pruebas de DUPLICAR.
        facultades = {
            primera: facultad1,
            segunda: facultad2,
            tercera: facultad3
        };
    }

    let edificio = null;
    let edificios = null;

    if (nombreEntidad === 'edificio') {
        
        const sufijoEdificio = sufijo(6);

        const edificio1 = {
            nombre: `QA Edificio 1 ${sufijoEdificio}`,
            direccion: `Dirección QA 1`,
            telefono: '986123451',
            anho: '2026-2027'
        };

        edificio1.id = await crear('edificio', {
            nom_edificio: edificio1.nombre,
            dir_edificio: edificio1.direccion,
            tel_edificio: edificio1.telefono,
            anho_acad_edificio: edificio1.anho
        });

        const edificio2 = {
            nombre: `QA Edificio 2 ${sufijoEdificio}`,
            direccion: `Dirección QA 2`,
            telefono: '986123452',
            anho: '2027-2028'
        };

        edificio2.id = await crear('edificio', {
            nom_edificio: edificio2.nombre,
            dir_edificio: edificio2.direccion,
            tel_edificio: edificio2.telefono,
            anho_acad_edificio: edificio2.anho
        });

        const edificio3 = {
            nombre: `QA Edificio 3 ${sufijoEdificio}`,
            direccion: `Dirección QA 3`,
            telefono: '986123453',
            anho: '2025-2026'
        };

        edificio3.id = await crear('edificio', {
            nom_edificio: edificio3.nombre,
            dir_edificio: edificio3.direccion,
            tel_edificio: edificio3.telefono,
            anho_acad_edificio: edificio3.anho
        });

        if (!edificio1.id || !edificio2.id || !edificio3.id) {
            throw new Error('No se pudieron crear todos los edificios QA');
        }
        
        // Se conserva la primera para las pruebas CRUD existentes.
        edificio = edificio1;

        // Se guardan las tres para las pruebas de DUPLICAR.
        edificios = {
            primera: edificio1,
            segunda: edificio2,
            tercera: edificio3
        };

    }

    // creacion de plantas qa
    let planta = null;
    let plantas = null;

    if (nombreEntidad === 'planta') {
        const sufijoPlanta = sufijo(6);

        // Las plantas necesitan edificios QA propios.
        // Se crean dos para poder probar también búsquedas y cursos distintos.
        const edificio1 = {
            nombre: `QA Edificio Planta 1 ${sufijoPlanta}`,
            anho: '2026-2027'
        };

        edificio1.id = await crear('edificio', {
            nom_edificio: edificio1.nombre,
            dir_edificio: 'Dirección QA Planta 1',
            tel_edificio: '986123451',
            anho_acad_edificio: edificio1.anho
        });

        const edificio2 = {
            nombre: `QA Edificio Planta 2 ${sufijoPlanta}`,
            anho: '2027-2028'
        };

        edificio2.id = await crear('edificio', {
            nom_edificio: edificio2.nombre,
            dir_edificio: 'Dirección QA Planta 2',
            tel_edificio: '986123452',
            anho_acad_edificio: edificio2.anho
        });

        if (!edificio1.id || !edificio2.id) {
            throw new Error('No se pudieron crear los edificios QA para las plantas');
        }

        // Cada planta debe tener el mismo curso académico que su edificio.
        const crearPlantaQA = async (nombre, edificio) => {
            const id = await crear('planta', {
                id_edificio: edificio.id,
                nom_planta: nombre,
                superf_total: '500',
                superf_usable: '450',
                anho_acad_planta: edificio.anho
            });

            if (!id) {
                throw new Error(`No se pudo crear la planta QA: ${nombre}`);
            }

            return {
                id_edificio: edificio.id,
                id_planta: id,
                nombre,
                anho: edificio.anho
            };
        };

        const planta1 = await crearPlantaQA(
            `QA Planta EDIT ${sufijoPlanta}`,
            edificio1
        );

        const planta2 = await crearPlantaQA(
            `QA Planta SEARCH ${sufijoPlanta}`,
            edificio1
        );

        const plantaDelete = await crearPlantaQA(
            `QA Planta DELETE ${sufijoPlanta}`,
            edificio1
        );

        planta = planta1;

        plantas = {
            primera: planta1,
            segunda: planta2,
            delete: plantaDelete
        };

        edificios = {
            primera: edificio1,
            segunda: edificio2
        };
    }


    // Creación de fixtures QA para espacios.
    let espacio = null;
    let espacios = null;
    let edificioEspacio = null;
    let plantaEspacio = null;
    let facultadEspacio = null;

    if (nombreEntidad === 'espacio') {
        const sufijoEspacio = sufijo(6);

        // Crear facultad QA.
        facultadEspacio = {
            nombre: `QA Facultad Espacio ${sufijoEspacio}`,
            anho: '2026-2027'
        };

        facultadEspacio.id = await crear('facultad', {
            nom_facultad: facultadEspacio.nombre,
            anho_acad_facultad: facultadEspacio.anho
        });

        // Crear edificio QA.
        edificioEspacio = {
            nombre: `QA Edificio Espacio ${sufijoEspacio}`,
            anho: '2026-2027'
        };

        edificioEspacio.id = await crear('edificio', {
            nom_edificio: edificioEspacio.nombre,
            dir_edificio: 'Dirección QA Espacios',
            tel_edificio: '986123456',
            anho_acad_edificio: edificioEspacio.anho
        });

        if (!facultadEspacio.id || !edificioEspacio.id) {
            throw new Error('No se pudieron crear las fixtures de facultad o edificio para espacios');
        }

        // Crear planta QA.
        const idPlanta = await crear('planta', {
            id_edificio: edificioEspacio.id,
            nom_planta: `QA Planta Espacios ${sufijoEspacio}`,
            superf_total: '500',
            superf_usable: '450',
            anho_acad_planta: edificioEspacio.anho
        });

        if (!idPlanta) {
            throw new Error('No se pudo crear la planta QA para espacios');
        }

        plantaEspacio = {
            id_edificio: edificioEspacio.id,
            id_planta: idPlanta,
            anho: edificioEspacio.anho
        };

        // Crear espacios independientes para EDIT, SEARCH y DELETE.
        const crearEspacioQA = async (nombre, inventario, idFacultad = null) => {
            const payload = {
                nom_espacio: nombre,
                superf_espacio: 10,
                num_invent_espacio: inventario,
                num_ocupantes_max: 10,
                cat_espacio: 'Aula',
                anho_acad_espacio: plantaEspacio.anho,
                id_edificio: plantaEspacio.id_edificio,
                id_planta: plantaEspacio.id_planta,
                ocupaciones: []
            };

            if (idFacultad !== null) {
                payload.id_facultad = idFacultad;
            }

            const id = await crear('espacio', payload);

            if (!id) {
                throw new Error(`No se pudo crear el espacio QA: ${nombre}`);
            }

            return {
                id,
                nombre,
                inventario,
                categoria: 'Aula',
                id_facultad: idFacultad
            };
        };

        const espacio1 = await crearEspacioQA(
            `QA Espacio EDIT ${sufijoEspacio}`,
            `QA-EDIT-${sufijoEspacio}`
        );

        const espacio2 = await crearEspacioQA(
            `QA Espacio SEARCH ${sufijoEspacio}`,
            `QA-SEARCH-${sufijoEspacio}`,
            facultadEspacio.id
        );

        const espacioDelete = await crearEspacioQA(
            `QA Espacio DELETE ${sufijoEspacio}`,
            `QA-DELETE-${sufijoEspacio}`
        );

        espacio = espacio1;

        espacios = {
            primera: espacio1,
            segunda: espacio2,
            delete: espacioDelete
        };
    }


    return {
        idGrupo: grupos.gestor,
        grupos,
        idUsuario: idUsuarios.gestor,
        idUsuarios,
        idUsuariosReactivar,
        idUsuarioRechazar,
        facultad,
        facultades,
        edificio,
        edificios,
        planta,
        plantas,
        espacio,
        espacios,
        edificioEspacio,
        plantaEspacio,
        facultadEspacio,
        emailUsuarioRechazar,
        idAccion,
        idFuncionalidad,
        idPermiso
    };
}

/**
 * Construye un payload válido para ADD o EDIT.
 * @param {string} entidad Entidad que se está probando.
 * @param {object} fx Identificadores de las fixtures compartidas.
 * @param {string} accion Operación que utilizará el payload.
 * @returns {object} Payload válido para la operación.
 */
function payloadValido(entidad, fx, accion) {
    switch (entidad) {
        case 'grupo_usuarios':
            return { nom_grupo: 'QA Grupo ' + sufijo(4), desc_grupo: 'Grupo temporal de pruebas QA' };
        case 'usuario':
            return {
                nom_usuario: 'QA',
                apell_usuario: 'Automatica Backend',
                email: `qa.${sufijo(8)}@example.com`,
                pass: 'Test1234!',
                telefono: '6' + sufijo(8),
                dni: sufijo(8) + 'A',
                fech_nacimiento: '1995-04-30',
                activo_usuario: 1,
                id_grupo: fx.grupos.gestor
            };
        case 'accion':
            return { nom_accion: 'QA Accion ' + sufijo(4), desc_accion: 'Accion temporal de pruebas QA' };
        case 'funcionalidad':
            return { nom_func: 'QA Funcionalidad ' + sufijo(4), desc_func: 'Funcionalidad temporal de pruebas QA' };
        case 'tiene_permiso':
            return { ...fx.idPermiso };
        case 'facultad':
            return {
                nom_facultad: 'QA Facultad ' + sufijo(6),
                anho_acad_facultad: '2026-2027'
            };
        case 'edificio':
            return {
                nom_edificio: 'QA Edificio ' + sufijo(6),
                dir_edificio: 'Dirección de prueba',
                tel_edificio: '986123456',
                anho_acad_edificio: '2026-2027'
            };
        case 'planta':
            return {
                id_edificio: fx.edificios.primera.id,
                nom_planta: 'QA Planta ' + sufijo(6),
                superf_total: '500',
                superf_usable: '450',
                anho_acad_planta: fx.edificios.primera.anho
            };
        case 'espacio':
            return {
                nom_espacio: 'QA Espacio ' + sufijo(6),
                superf_espacio: 10,
                num_invent_espacio: 'QA-' + sufijo(8),
                num_ocupantes_max: 10,
                cat_espacio: 'Aula',
                anho_acad_espacio: fx.plantaEspacio.anho,
                id_edificio: fx.plantaEspacio.id_edificio,
                id_planta: fx.plantaEspacio.id_planta,
                ocupaciones: []
            };
        default:
            return {};
    }
}

/**
 * Devuelve la clave primaria de la fixture que se modificará o eliminará.
 * @param {string} entidad Entidad que se está probando.
 * @param {object} fx Identificadores de las fixtures compartidas.
 * @param {string} accion Acción que se está realizando.
 * @returns {object} Campos que identifican la fila.
 */
function idPrincipalPayload(entidad, fx, accion) {
    switch (entidad) {
        case 'grupo_usuarios': return { id_grupo: fx.idGrupo };
        case 'usuario': return { id_usuario: fx.idUsuario };
        case 'accion': return { id_accion: fx.idAccion };
        case 'funcionalidad': return { id_func: fx.idFuncionalidad };
        case 'tiene_permiso': return { ...fx.idPermiso };
        case 'facultad': return { id_facultad: fx.facultad.id };
        case 'edificio': return { id_edificio: fx.edificio.id };
        case 'planta': {
            const objetivo = accion === 'DELETE'
                ? fx.plantas.delete
                : fx.plantas.primera;
            return { id_edificio: objetivo.id_edificio, id_planta: objetivo.id_planta };
        }        
        case 'espacio': {
            const objetivo = accion === 'DELETE'
                ? fx.espacios.delete
                : fx.espacios.primera;

            return { id_espacio: objetivo.id };
        }
        default: return {};
    }
}

/**
 * Convierte la respuesta de un ADD en una referencia para limpieza QA.
 * @param {string} entidad Entidad creada.
 * @param {object} payload Payload utilizado en el ADD.
 * @param {*} idBackend Identificador devuelto por el backend.
 * @returns {?object} Referencia de fila creada o null si no se puede determinar.
 */
function claveFilaCreada(entidad, payload, idBackend) {
    switch (entidad) {
        case 'grupo_usuarios': return { tabla: entidad, valores: { id_grupo: idBackend } };
        case 'usuario': return { tabla: entidad, valores: { id_usuario: idBackend } };
        case 'accion': return { tabla: entidad, valores: { id_accion: idBackend } };
        case 'funcionalidad': return { tabla: entidad, valores: { id_func: idBackend } };
        case 'tiene_permiso':
            return {
                tabla: entidad, valores: {
                    id_grupo: payload.id_grupo,
                    id_accion: payload.id_accion,
                    id_func: payload.id_func
                }
            };
        case 'facultad':
            return {
                tabla: entidad,
                valores: { id_facultad: idBackend }
            };
        case 'edificio':
            return {
                tabla: entidad,
                valores: { id_edificio: idBackend }
            };
        case 'planta':
            return {
                tabla: entidad,
                valores: {
                    id_edificio: payload.id_edificio,
                    id_planta: idBackend
                }
            };
        case 'espacio':
            return {
                tabla: entidad,
                valores: { id_espacio: idBackend }
            };
        default: return null;
    }
}

/**
 * Ejecuta una operación y compara su resultado con la respuesta esperada.
 * @param {string} nombreEntidad Entidad sobre la que se ejecuta la prueba.
 * @param {string} accion Operación ADD, EDIT, SEARCH o DELETE.
 * @param {object} fixtures Identificadores de datos QA.
 * @param {object} overrides Valores que modifican el payload válido.
 * @param {*} respuestaEsperadaLocal Resultado esperado por la prueba.
 * @returns {Promise<object>} Estado de comparación y referencia creada.
 */
async function compararConBackend(nombreEntidad, accion, fixtures, overrides, respuestaEsperadaLocal) {
    if (!['ADD', 'EDIT', 'SEARCH', 'DELETE', 'REACTIVAR', 'LOGIN', 'DUPLICAR'].includes(accion)) {
        return { backend_status: 'N/A', backend_code: '' };
    }

    try {
        let payload;
        if (accion === 'SEARCH' || accion === 'DUPLICAR') {
            payload = { ...overrides };
        } else if (accion === 'DELETE') {
            payload = idPrincipalPayload(nombreEntidad, fixtures, accion);
        } else if (accion === 'REACTIVAR') {
            payload = {};
        } else if (accion === 'LOGIN') {
            payload = { email: fixtures.emailUsuarioRechazar, pass: 'Test1234!' };
        } else {
            payload = payloadValido(nombreEntidad, fixtures, accion);
            if (accion === 'EDIT') {
                Object.assign(payload, idPrincipalPayload(nombreEntidad, fixtures, accion));
                payload.oldPass = 'Test1234!';
            }
        }
        // Los overrides permiten probar campos vacíos o valores inválidos sin duplicar payloads.
        const overridesResueltos = { ...overrides };
        if (overridesResueltos.id_grupo === '__FIXTURE_ID_GRUPO__') {
            overridesResueltos.id_grupo = fixtures.idGrupo;
        } else if (overridesResueltos.id_grupo === '__FIXTURE_ID_GRUPO_ADMIN__') {
            overridesResueltos.id_grupo = fixtures.grupos.admin;
        } else if (overridesResueltos.id_grupo === '__FIXTURE_ID_GRUPO_LECTOR__') {
            overridesResueltos.id_grupo = fixtures.grupos.lector;
        }
        if (overridesResueltos.id_usuario === '__FIXTURE_ID_REACTIVAR_ADMIN__') {
            overridesResueltos.id_usuario = fixtures.idUsuariosReactivar.admin;
        } else if (overridesResueltos.id_usuario === '__FIXTURE_ID_REACTIVAR_GESTOR__') {
            overridesResueltos.id_usuario = fixtures.idUsuariosReactivar.gestor;
        }
        if (overridesResueltos.id_usuario === '__FIXTURE_ID_RECHAZAR__') {
            overridesResueltos.id_usuario = fixtures.idUsuarioRechazar;
        }
        if (overridesResueltos.email === '__FIXTURE_EMAIL_RECHAZAR__') {
            overridesResueltos.email = fixtures.emailUsuarioRechazar;
        }
        if (overridesResueltos.nom_facultad === '__FIXTURE_NOM_FACULTAD__') {
            overridesResueltos.nom_facultad = fixtures.facultad.nombre;
        }
        if (overridesResueltos.anho_acad_facultad === '__FIXTURE_ANHO_FACULTAD__') {
            overridesResueltos.anho_acad_facultad = fixtures.facultad.anho;
        }
        if (overridesResueltos.nom_edificio === '__FIXTURE_NOM_EDIFICIO__') {
            overridesResueltos.nom_edificio = fixtures.edificio.nombre;
        }
        if (overridesResueltos.anho_acad_edificio === '__FIXTURE_ANHO_EDIFICIO__') {
            overridesResueltos.anho_acad_edificio = fixtures.edificio.anho;
        }
        // Resolver identificadores de edificios QA utilizados directamente.
        if (overridesResueltos.id_edificio === '__FIXTURE_ID_EDIFICIO_1__') {
            overridesResueltos.id_edificio = fixtures.plantaEspacio
                ? fixtures.plantaEspacio.id_edificio
                : fixtures.edificios.primera.id;
        } else if (overridesResueltos.id_edificio === '__FIXTURE_ID_EDIFICIO_2__') {
            overridesResueltos.id_edificio = fixtures.edificios.segunda.id;
        }
        // Resolver identificadores y valores de las fixtures de espacios.
        if (overridesResueltos.id_facultad === '__FIXTURE_ID_FACULTAD_1__') {
            overridesResueltos.id_facultad = fixtures.facultadEspacio.id;
        }

        if (overridesResueltos.id_planta === '__FIXTURE_ID_PLANTA_1__') {
            overridesResueltos.id_planta = fixtures.plantaEspacio.id_planta;
        }

        if (overridesResueltos.cat_espacio === '__FIXTURE_CAT_ESPACIO__') {
            overridesResueltos.cat_espacio = 'Aula';
        }
        // Resolver nombre y curso de los edificios QA.

        if (overridesResueltos.nom_edificio === '__FIXTURE_NOM_EDIFICIO_1__') {
            overridesResueltos.nom_edificio = fixtures.edificios.primera.nombre;
        } else if (overridesResueltos.nom_edificio === '__FIXTURE_NOM_EDIFICIO_2__') {
            overridesResueltos.nom_edificio = fixtures.edificios.segunda.nombre;
        }
        if (overridesResueltos.anho_acad_edificio === '__FIXTURE_ANHO_EDIFICIO_1__') {
            overridesResueltos.anho_acad_edificio = fixtures.edificios.primera.anho;
        } else if (overridesResueltos.anho_acad_edificio === '__FIXTURE_ANHO_EDIFICIO_2__') {
            overridesResueltos.anho_acad_edificio = fixtures.edificios.segunda.anho;
        }
        // Resolver los identificadores de las facultades QA.
        if (Array.isArray(overridesResueltos.facultades)) {
            overridesResueltos.facultades = overridesResueltos.facultades.map((id) => {
                if (id === '__FIXTURE_ID_FACULTAD_1__') {
                    return fixtures.facultades.primera.id;
                }
                if (id === '__FIXTURE_ID_FACULTAD_2__') {
                    return fixtures.facultades.segunda.id;
                }
                if (id === '__FIXTURE_ID_FACULTAD_3__') {
                    return fixtures.facultades.tercera.id;
                }
                return id;
            });
        }

        // Resolver los identificadores de los edificios QA.
        if (Array.isArray(overridesResueltos.edificios)) {
            overridesResueltos.edificios = overridesResueltos.edificios.map((id) => {
                if (id === '__FIXTURE_ID_EDIFICIO_1__') {
                    return fixtures.edificios.primera.id;
                }
                if (id === '__FIXTURE_ID_EDIFICIO_2__') {
                    return fixtures.edificios.segunda.id;
                }
                if (id === '__FIXTURE_ID_EDIFICIO_3__') {
                    return fixtures.edificios.tercera.id;
                }
                return id;
            });
        }

        Object.assign(payload, overridesResueltos);
        // Evitar valores null en los campos opcionales del EDIT de espacio.
        if (nombreEntidad === 'espacio' && accion === 'EDIT') {
            if (payload.id_facultad === undefined) {
                payload.id_facultad = '';
            }

            if (payload.id_gestor === undefined) {
                payload.id_gestor = '';
            }
        }

        const tokenPeticion = payload.token || tokenAdmin;
        delete payload.token;

        const res = await apiPost(nombreEntidad, accion, {
            ...payload,
            token: tokenPeticion,
            db_mode: "TEST"
        });

        if (nombreEntidad === 'espacio' && accion === 'EDIT') {
            console.log('[DEBUG ESPACIO EDIT]', {
                payload: { ...payload },
                respuesta: res
            });
}
        const backendOk = res.ok === true;
        const backendCode = res.code || '';
        // Comprobamos que la petición sea correcta.
        const backend_status = backendCode === respuestaEsperadaLocal
            ? 'OK'
            : backendOk ? 'DIVERGENCIA' : 'BACKEND_MAS_ESTRICTO';
        const filaCreada = accion === 'ADD' && backendOk
            ? claveFilaCreada(nombreEntidad, payload, res.resource)
            : null;

        let filasCreadas = [];

        if (accion === 'DUPLICAR') {
            const filasDuplicadas = Array.isArray(res.resource)
                ? res.resource
                : (res.resource && Array.isArray(res.resource.creadas)
                    ? res.resource.creadas
                    : []);

            const campoId = `id_${nombreEntidad}`;

            filasCreadas = filasDuplicadas.map((fila) => {
                const idCreado = typeof fila === 'object' && fila !== null
                    ? fila[campoId]
                    : fila;

                return claveFilaCreada(nombreEntidad, {}, idCreado);
            }).filter(Boolean);
        }

        return {
            backend_status,
            backend_code: backendCode,
            filaCreada,
            filasCreadas
        };
    } catch (e) {
        const backendCode = e.message || 'ERROR_DESCONOCIDO';
        const backendStatus = backendCode === respuestaEsperadaLocal
            ? 'OK'
            : 'SIN_CONEXION';
        return { backend_status: backendStatus, backend_code: backendCode };
    }
}

const TABLAS_RELACION = ['tiene_permiso'];

/**
 * Elimina las fixtures creadas durante la ejecución mediante qa_cleanup.
 * @param {Array<object>} filasExtra Filas creadas por casos ADD durante la prueba.
 * @param {?object} fixtures Fixtures base creadas al iniciar la ejecución.
 * @returns {Promise<object>} Resumen de filas borradas y omitidas.
 */
async function limpiarFixtures(filasExtra, fixtures) {
    const extra = filasExtra.filter(Boolean);
    // Las relaciones se limpian antes que sus tablas padre para respetar las FK.
    const filas = [
        ...extra.filter((fila) => TABLAS_RELACION.includes(fila.tabla)),
        ...extra.filter((fila) => !TABLAS_RELACION.includes(fila.tabla))
    ];

    if (fixtures) {
        // Las fixtures actuales crean un usuario QA por cada grupo.
        if (fixtures.idUsuarios) {
            Object.values(fixtures.idUsuarios)
                .filter(Boolean)
                .forEach((idUsuario) => {
                    filas.push({ tabla: 'usuario', valores: { id_usuario: idUsuario } });
                });
        }
        if (fixtures.idUsuariosReactivar) {
            Object.values(fixtures.idUsuariosReactivar)
                .filter(Boolean)
                .forEach((idUsuario) => {
                    filas.push({ tabla: 'usuario', valores: { id_usuario: idUsuario } });
                });
        }
        if (fixtures.idUsuarioRechazar) {
            filas.push({ tabla: 'usuario', valores: { id_usuario: fixtures.idUsuarioRechazar } });
        }
        // Mantiene la limpieza compatible con fixtures antiguas de un solo usuario.
        if (!fixtures.idUsuarios && !fixtures.idUsuariosReactivar && fixtures.idUsuario) {
            filas.push({ tabla: 'usuario', valores: { id_usuario: fixtures.idUsuario } });
        }
        // Limpiar los espacios antes de sus plantas y facultades.
        if (fixtures.espacios) {
            Object.values(fixtures.espacios).forEach((espacio) => {
                if (espacio && espacio.id) {
                    filas.push({
                        tabla: 'espacio',
                        valores: { id_espacio: espacio.id }
                    });
                }
            });
        }
        if (fixtures.facultades) {
            Object.values(fixtures.facultades).forEach((facultad) => {
                if (facultad && facultad.id) {
                    filas.push({
                        tabla: 'facultad',
                        valores: { id_facultad: facultad.id }
                    });
                }
            });
        } else if (fixtures.facultad && fixtures.facultad.id) {
            filas.push({
                tabla: 'facultad',
                valores: { id_facultad: fixtures.facultad.id }
            });
        }
        // Limpiar la facultad utilizada por las fixtures de espacios.
        if (fixtures.facultadEspacio && fixtures.facultadEspacio.id) {
            filas.push({
                tabla: 'facultad',
                valores: { id_facultad: fixtures.facultadEspacio.id }
            });
        }
        // Las plantas deben eliminarse antes que los edificios a los que pertenecen.
        if (fixtures.plantas) {
            Object.values(fixtures.plantas).forEach((planta) => {
                if (planta && planta.id_edificio && planta.id_planta) {
                    filas.push({
                        tabla: 'planta',
                        valores: {
                            id_edificio: planta.id_edificio,
                            id_planta: planta.id_planta
                        }
                    });
                }
            });
        } else if (fixtures.planta && fixtures.planta.id_edificio && fixtures.planta.id_planta) {
            filas.push({
                tabla: 'planta',
                valores: {
                    id_edificio: fixtures.planta.id_edificio,
                    id_planta: fixtures.planta.id_planta
                }
            });
        }
        // Limpiar la planta utilizada por las fixtures de espacios.
        if (fixtures.plantaEspacio && fixtures.plantaEspacio.id_edificio && fixtures.plantaEspacio.id_planta) {
            filas.push({
                tabla: 'planta',
                valores: {
                    id_edificio: fixtures.plantaEspacio.id_edificio,
                    id_planta: fixtures.plantaEspacio.id_planta
                }
            });
        }
        if (fixtures.edificios) {
            Object.values(fixtures.edificios).forEach((edificio) => {
                if (edificio && edificio.id) {
                    filas.push({
                        tabla: 'edificio',
                        valores: { id_edificio: edificio.id }
                    });
                }
            });
        } else if (fixtures.edificio && fixtures.edificio.id) {
            filas.push({
                tabla: 'edificio',
                valores: { id_edificio: fixtures.edificio.id }
            });
        }
    }
    // Limpiar el edificio utilizado por las fixtures de espacios.
    if (fixtures.edificioEspacio && fixtures.edificioEspacio.id) {
        filas.push({
            tabla: 'edificio',
            valores: {
                id_edificio: fixtures.edificioEspacio.id
            }
        });
    }

    // Elimina también residuos de ejecuciones anteriores, pero solo usuarios
    // cuyo nombre exacto identifica las fixtures del runner.
    filas.push({ tabla: 'usuario', valores: { nom_usuario: 'QA' } });

    if (filas.length === 0) return { borradas: [], omitidas: [] };

    try {
        const res = await apiPost('qa_cleanup', 'LIMPIAR', {
            filas: JSON.stringify(filas),
            token: tokenAdmin,
            db_mode: "TEST"
        });
        if (!res.ok) {
            console.error('Limpieza de fixtures QA falló:', res.code);
            return { borradas: [], omitidas: filas.map((fila) => `${fila.tabla}: ${res.code}`) };
        }
        if (!res.resource || !Array.isArray(res.resource.borradas) || !Array.isArray(res.resource.omitidas)) {
            console.error('Limpieza de fixtures QA devolvió una respuesta inválida:', res);
            return { borradas: [], omitidas: ['Respuesta inválida de qa_cleanup'] };
        }
        return res.resource;
    } catch (e) {
        console.error('Limpieza de fixtures QA falló:', e);
        return { borradas: [], omitidas: filas.map((fila) => `${fila.tabla}: ${e.message}`) };
    }
}
