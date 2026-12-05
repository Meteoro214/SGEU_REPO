/****************************************************************/
/* Archivo: test-frontend.js                                    */
/* Descripción: Contiene las pruebas destinadas a comprobar     */
/* el funcionamiento de los elementos y funcionalidades         */
/* del frontend.                                                */
/****************************************************************/

/*
 * Por cada entidad se definen tres arrays:
 *
 *  <entidad>_def_tests    → [entidad, campo, tipo, NumDef, descripcion, accion, respuestaesperada]
 *  <entidad>_tests_fields → [entidad, campo, NumDef, NumPrueba, accion, [{ campo: valor }], respuestaesperada]
 *  <entidad>_tests_files  → pruebas de campos de tipo fichero (vacío si la entidad no tiene)
 *
 * respuestaesperada es true si el valor es correcto o el código de error
 * '<campo>_min_size_KO', '<campo>_max_size_KO', '<campo>_format_KO'.
 */


// =====================================================================================
// usuarios
// =====================================================================================

let usuarios_def_tests = Array(

    // ==================== ADD ====================

    // dni
    ['usuarios', 'dni', 'input', 1, 'cumple tamaño mínimo', 'ADD', 'dni_min_size_KO'],
    ['usuarios', 'dni', 'input', 2, 'cumple tamaño máximo', 'ADD', 'dni_max_size_KO'],
    ['usuarios', 'dni', 'input', 3, 'cumple formato', 'ADD', 'dni_format_KO'],
    ['usuarios', 'dni', 'input', 4, 'es correcto', 'ADD', true],

    // mail
    ['usuarios', 'mail', 'input', 5, 'cumple tamaño mínimo', 'ADD', 'mail_min_size_KO'],
    ['usuarios', 'mail', 'input', 6, 'cumple tamaño máximo', 'ADD', 'mail_max_size_KO'],
    ['usuarios', 'mail', 'input', 7, 'cumple formato (dominio)', 'ADD', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 8, 'cumple formato (punto del dominio)', 'ADD', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 9, 'es correcto', 'ADD', true],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 'input', 10, 'cumple tamaño mínimo', 'ADD', 'nombre_usuario_min_size_KO'],
    ['usuarios', 'nombre_usuario', 'input', 11, 'cumple tamaño máximo', 'ADD', 'nombre_usuario_max_size_KO'],
    ['usuarios', 'nombre_usuario', 'input', 12, 'cumple formato', 'ADD', 'nombre_usuario_format_KO'],
    ['usuarios', 'nombre_usuario', 'input', 13, 'es correcto', 'ADD', true],

    // apellidos
    ['usuarios', 'apellidos', 'input', 14, 'cumple tamaño mínimo', 'ADD', 'apellidos_min_size_KO'],
    ['usuarios', 'apellidos', 'input', 15, 'cumple tamaño máximo', 'ADD', 'apellidos_max_size_KO'],
    ['usuarios', 'apellidos', 'input', 16, 'cumple formato', 'ADD', 'apellidos_format_KO'],
    ['usuarios', 'apellidos', 'input', 17, 'es correcto', 'ADD', true],

    // telefono
    ['usuarios', 'telefono', 'input', 18, 'cumple tamaño mínimo', 'ADD', 'telefono_min_size_KO'],
    ['usuarios', 'telefono', 'input', 19, 'cumple tamaño máximo', 'ADD', 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 'input', 20, 'cumple formato', 'ADD', 'telefono_format_KO'],
    ['usuarios', 'telefono', 'input', 21, 'es correcto', 'ADD', true],

    // password
    ['usuarios', 'password', 'input', 22, 'cumple tamaño mínimo', 'ADD', 'password_min_size_KO'],
    ['usuarios', 'password', 'input', 23, 'cumple tamaño máximo', 'ADD', 'password_max_size_KO'],
    ['usuarios', 'password', 'input', 24, 'cumple formato', 'ADD', 'password_format_KO'],
    ['usuarios', 'password', 'input', 25, 'es correcto', 'ADD', true],

    // ==================== EDIT ====================

    // dni
    ['usuarios', 'dni', 'input', 26, 'cumple tamaño mínimo', 'EDIT', 'dni_min_size_KO'],
    ['usuarios', 'dni', 'input', 27, 'cumple tamaño máximo', 'EDIT', 'dni_max_size_KO'],
    ['usuarios', 'dni', 'input', 28, 'cumple formato', 'EDIT', 'dni_format_KO'],
    ['usuarios', 'dni', 'input', 29, 'es correcto', 'EDIT', true],

    // mail
    ['usuarios', 'mail', 'input', 30, 'cumple tamaño mínimo', 'EDIT', 'mail_min_size_KO'],
    ['usuarios', 'mail', 'input', 31, 'cumple tamaño máximo', 'EDIT', 'mail_max_size_KO'],
    ['usuarios', 'mail', 'input', 32, 'cumple formato (dominio)', 'EDIT', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 33, 'cumple formato (punto del dominio)', 'EDIT', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 34, 'es correcto', 'EDIT', true],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 'input', 35, 'cumple tamaño mínimo', 'EDIT', 'nombre_usuario_min_size_KO'],
    ['usuarios', 'nombre_usuario', 'input', 36, 'cumple tamaño máximo', 'EDIT', 'nombre_usuario_max_size_KO'],
    ['usuarios', 'nombre_usuario', 'input', 37, 'cumple formato', 'EDIT', 'nombre_usuario_format_KO'],
    ['usuarios', 'nombre_usuario', 'input', 38, 'es correcto', 'EDIT', true],

    // apellidos
    ['usuarios', 'apellidos', 'input', 39, 'cumple tamaño mínimo', 'EDIT', 'apellidos_min_size_KO'],
    ['usuarios', 'apellidos', 'input', 40, 'cumple tamaño máximo', 'EDIT', 'apellidos_max_size_KO'],
    ['usuarios', 'apellidos', 'input', 41, 'cumple formato', 'EDIT', 'apellidos_format_KO'],
    ['usuarios', 'apellidos', 'input', 42, 'es correcto', 'EDIT', true],

    // telefono
    ['usuarios', 'telefono', 'input', 43, 'cumple tamaño mínimo', 'EDIT', 'telefono_min_size_KO'],
    ['usuarios', 'telefono', 'input', 44, 'cumple tamaño máximo', 'EDIT', 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 'input', 45, 'cumple formato', 'EDIT', 'telefono_format_KO'],
    ['usuarios', 'telefono', 'input', 46, 'es correcto', 'EDIT', true],

    // password
    ['usuarios', 'password', 'input', 47, 'cumple tamaño mínimo', 'EDIT', 'password_min_size_KO'],
    ['usuarios', 'password', 'input', 48, 'cumple tamaño máximo', 'EDIT', 'password_max_size_KO'],
    ['usuarios', 'password', 'input', 49, 'cumple formato', 'EDIT', 'password_format_KO'],
    ['usuarios', 'password', 'input', 50, 'es correcto', 'EDIT', true],

    // ==================== SEARCH ====================

    // dni
    ['usuarios', 'dni', 'input', 51, 'es correcto vacío', 'SEARCH', true],
    ['usuarios', 'dni', 'input', 52, 'es correcto como substring', 'SEARCH', true],
    ['usuarios', 'dni', 'input', 53, 'cumple tamaño máximo', 'SEARCH', 'dni_max_size_KO'],
    ['usuarios', 'dni', 'input', 54, 'cumple formato', 'SEARCH', 'dni_format_KO'],

    // mail
    ['usuarios', 'mail', 'input', 55, 'es correcto vacío', 'SEARCH', true],
    ['usuarios', 'mail', 'input', 56, 'es correcto como substring', 'SEARCH', true],
    ['usuarios', 'mail', 'input', 57, 'cumple tamaño máximo', 'SEARCH', 'mail_max_size_KO'],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 'input', 58, 'es correcto vacío', 'SEARCH', true],
    ['usuarios', 'nombre_usuario', 'input', 59, 'cumple tamaño máximo', 'SEARCH', 'nombre_usuario_max_size_KO'],

    // apellidos
    ['usuarios', 'apellidos', 'input', 60, 'es correcto vacío', 'SEARCH', true],
    ['usuarios', 'apellidos', 'input', 61, 'cumple tamaño máximo', 'SEARCH', 'apellidos_max_size_KO'],

    // telefono
    ['usuarios', 'telefono', 'input', 62, 'es correcto vacío', 'SEARCH', true],
    ['usuarios', 'telefono', 'input', 63, 'es correcto como substring', 'SEARCH', true],
    ['usuarios', 'telefono', 'input', 64, 'cumple tamaño máximo', 'SEARCH', 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 'input', 65, 'cumple formato', 'SEARCH', 'telefono_format_KO'],

    // ==================== LOGIN ====================

    // mail
    ['usuarios', 'mail', 'input', 66, 'cumple tamaño mínimo', 'LOGIN', 'mail_min_size_KO'],
    ['usuarios', 'mail', 'input', 67, 'cumple tamaño máximo', 'LOGIN', 'mail_max_size_KO'],
    ['usuarios', 'mail', 'input', 68, 'cumple formato (dominio)', 'LOGIN', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 69, 'cumple formato (punto del dominio)', 'LOGIN', 'mail_format_KO'],
    ['usuarios', 'mail', 'input', 70, 'es correcto', 'LOGIN', true],

    // password
    ['usuarios', 'password', 'input', 71, 'cumple tamaño mínimo', 'LOGIN', 'password_min_size_KO'],
    ['usuarios', 'password', 'input', 72, 'cumple tamaño máximo', 'LOGIN', 'password_max_size_KO'],
    ['usuarios', 'password', 'input', 73, 'cumple formato', 'LOGIN', 'password_format_KO'],
    ['usuarios', 'password', 'input', 74, 'es correcto', 'LOGIN', true]

);

let usuarios_tests_fields = Array(

    // ==================== ADD ====================

    // dni
    ['usuarios', 'dni', 1, 1, 'ADD', [{ dni: '1234' }], 'dni_min_size_KO'],
    ['usuarios', 'dni', 2, 2, 'ADD', [{ dni: '1234567890' }], 'dni_max_size_KO'],
    ['usuarios', 'dni', 3, 3, 'ADD', [{ dni: '1234567AB' }], 'dni_format_KO'],
    ['usuarios', 'dni', 4, 4, 'ADD', [{ dni: '12345678A' }], true],

    // mail
    ['usuarios', 'mail', 5, 5, 'ADD', [{ mail: 'a@uvigo.e' }], 'mail_min_size_KO'],
    ['usuarios', 'mail', 6, 6, 'ADD', [{ mail: 'a'.repeat(92) + '@uvigo.es' }], 'mail_max_size_KO'],
    ['usuarios', 'mail', 7, 7, 'ADD', [{ mail: 'ana.perez@gmail.com' }], 'mail_format_KO'],
    ['usuarios', 'mail', 8, 8, 'ADD', [{ mail: 'ana.perez@uvigoXes' }], 'mail_format_KO'],
    ['usuarios', 'mail', 9, 9, 'ADD', [{ mail: 'ana.perez@uvigo.es' }], true],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 10, 10, 'ADD', [{ nombre_usuario: 'A' }], 'nombre_usuario_min_size_KO'],
    ['usuarios', 'nombre_usuario', 11, 11, 'ADD', [{ nombre_usuario: 'A'.repeat(26) }], 'nombre_usuario_max_size_KO'],
    ['usuarios', 'nombre_usuario', 12, 12, 'ADD', [{ nombre_usuario: 'Ana1' }], 'nombre_usuario_format_KO'],
    ['usuarios', 'nombre_usuario', 13, 13, 'ADD', [{ nombre_usuario: 'María José' }], true],

    // apellidos
    ['usuarios', 'apellidos', 14, 14, 'ADD', [{ apellidos: 'P' }], 'apellidos_min_size_KO'],
    ['usuarios', 'apellidos', 15, 15, 'ADD', [{ apellidos: 'P'.repeat(101) }], 'apellidos_max_size_KO'],
    ['usuarios', 'apellidos', 16, 16, 'ADD', [{ apellidos: 'Pérez 2' }], 'apellidos_format_KO'],
    ['usuarios', 'apellidos', 17, 17, 'ADD', [{ apellidos: "Pérez O'Neill" }], true],

    // telefono
    ['usuarios', 'telefono', 18, 18, 'ADD', [{ telefono: '61234' }], 'telefono_min_size_KO'],
    ['usuarios', 'telefono', 19, 19, 'ADD', [{ telefono: '6123456789' }], 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 20, 20, 'ADD', [{ telefono: '61234567A' }], 'telefono_format_KO'],
    ['usuarios', 'telefono', 21, 21, 'ADD', [{ telefono: '612345678' }], true],

    // password
    ['usuarios', 'password', 22, 22, 'ADD', [{ password: 'abc' }], 'password_min_size_KO'],
    ['usuarios', 'password', 23, 23, 'ADD', [{ password: 'a'.repeat(21) }], 'password_max_size_KO'],
    ['usuarios', 'password', 24, 24, 'ADD', [{ password: 'clave_123' }], 'password_format_KO'],
    ['usuarios', 'password', 25, 25, 'ADD', [{ password: 'Clave123' }], true],

    // ==================== EDIT ====================

    // dni
    ['usuarios', 'dni', 26, 26, 'EDIT', [{ dni: '1234' }], 'dni_min_size_KO'],
    ['usuarios', 'dni', 27, 27, 'EDIT', [{ dni: '1234567890' }], 'dni_max_size_KO'],
    ['usuarios', 'dni', 28, 28, 'EDIT', [{ dni: '1234567AB' }], 'dni_format_KO'],
    ['usuarios', 'dni', 29, 29, 'EDIT', [{ dni: '12345678A' }], true],

    // mail
    ['usuarios', 'mail', 30, 30, 'EDIT', [{ mail: 'a@uvigo.e' }], 'mail_min_size_KO'],
    ['usuarios', 'mail', 31, 31, 'EDIT', [{ mail: 'a'.repeat(92) + '@uvigo.es' }], 'mail_max_size_KO'],
    ['usuarios', 'mail', 32, 32, 'EDIT', [{ mail: 'ana.perez@gmail.com' }], 'mail_format_KO'],
    ['usuarios', 'mail', 33, 33, 'EDIT', [{ mail: 'ana.perez@uvigoXes' }], 'mail_format_KO'],
    ['usuarios', 'mail', 34, 34, 'EDIT', [{ mail: 'ana.perez@uvigo.es' }], true],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 35, 35, 'EDIT', [{ nombre_usuario: 'A' }], 'nombre_usuario_min_size_KO'],
    ['usuarios', 'nombre_usuario', 36, 36, 'EDIT', [{ nombre_usuario: 'A'.repeat(26) }], 'nombre_usuario_max_size_KO'],
    ['usuarios', 'nombre_usuario', 37, 37, 'EDIT', [{ nombre_usuario: 'Ana1' }], 'nombre_usuario_format_KO'],
    ['usuarios', 'nombre_usuario', 38, 38, 'EDIT', [{ nombre_usuario: 'María José' }], true],

    // apellidos
    ['usuarios', 'apellidos', 39, 39, 'EDIT', [{ apellidos: 'P' }], 'apellidos_min_size_KO'],
    ['usuarios', 'apellidos', 40, 40, 'EDIT', [{ apellidos: 'P'.repeat(101) }], 'apellidos_max_size_KO'],
    ['usuarios', 'apellidos', 41, 41, 'EDIT', [{ apellidos: 'Pérez 2' }], 'apellidos_format_KO'],
    ['usuarios', 'apellidos', 42, 42, 'EDIT', [{ apellidos: "Pérez O'Neill" }], true],

    // telefono
    ['usuarios', 'telefono', 43, 43, 'EDIT', [{ telefono: '61234' }], 'telefono_min_size_KO'],
    ['usuarios', 'telefono', 44, 44, 'EDIT', [{ telefono: '6123456789' }], 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 45, 45, 'EDIT', [{ telefono: '61234567A' }], 'telefono_format_KO'],
    ['usuarios', 'telefono', 46, 46, 'EDIT', [{ telefono: '612345678' }], true],

    // password
    ['usuarios', 'password', 47, 47, 'EDIT', [{ password: 'abc' }], 'password_min_size_KO'],
    ['usuarios', 'password', 48, 48, 'EDIT', [{ password: 'a'.repeat(21) }], 'password_max_size_KO'],
    ['usuarios', 'password', 49, 49, 'EDIT', [{ password: 'clave_123' }], 'password_format_KO'],
    ['usuarios', 'password', 50, 50, 'EDIT', [{ password: 'Clave123' }], true],

    // ==================== SEARCH ====================

    // dni
    ['usuarios', 'dni', 51, 51, 'SEARCH', [{ dni: '' }], true],
    ['usuarios', 'dni', 52, 52, 'SEARCH', [{ dni: '1234' }], true],
    ['usuarios', 'dni', 53, 53, 'SEARCH', [{ dni: '1234567890' }], 'dni_max_size_KO'],
    ['usuarios', 'dni', 54, 54, 'SEARCH', [{ dni: 'ABC' }], 'dni_format_KO'],

    // mail
    ['usuarios', 'mail', 55, 55, 'SEARCH', [{ mail: '' }], true],
    ['usuarios', 'mail', 56, 56, 'SEARCH', [{ mail: 'ana' }], true],
    ['usuarios', 'mail', 57, 57, 'SEARCH', [{ mail: 'a'.repeat(101) }], 'mail_max_size_KO'],

    // nombre_usuario
    ['usuarios', 'nombre_usuario', 58, 58, 'SEARCH', [{ nombre_usuario: '' }], true],
    ['usuarios', 'nombre_usuario', 59, 59, 'SEARCH', [{ nombre_usuario: 'A'.repeat(26) }], 'nombre_usuario_max_size_KO'],

    // apellidos
    ['usuarios', 'apellidos', 60, 60, 'SEARCH', [{ apellidos: '' }], true],
    ['usuarios', 'apellidos', 61, 61, 'SEARCH', [{ apellidos: 'P'.repeat(101) }], 'apellidos_max_size_KO'],

    // telefono
    ['usuarios', 'telefono', 62, 62, 'SEARCH', [{ telefono: '' }], true],
    ['usuarios', 'telefono', 63, 63, 'SEARCH', [{ telefono: '612' }], true],
    ['usuarios', 'telefono', 64, 64, 'SEARCH', [{ telefono: '6123456789' }], 'telefono_max_size_KO'],
    ['usuarios', 'telefono', 65, 65, 'SEARCH', [{ telefono: 'abc' }], 'telefono_format_KO'],

    // ==================== LOGIN ====================
    
    // mail
    ['usuarios', 'mail', 66, 66, 'LOGIN', [{ mail: 'a@uvigo.e' }], 'mail_min_size_KO'],
    ['usuarios', 'mail', 67, 67, 'LOGIN', [{ mail: 'a'.repeat(92) + '@uvigo.es' }], 'mail_max_size_KO'],
    ['usuarios', 'mail', 68, 68, 'LOGIN', [{ mail: 'ana.perez@gmail.com' }], 'mail_format_KO'],
    ['usuarios', 'mail', 69, 69, 'LOGIN', [{ mail: 'ana.perez@uvigoXes' }], 'mail_format_KO'],
    ['usuarios', 'mail', 70, 70, 'LOGIN', [{ mail: 'ana.perez@uvigo.es' }], true],

    // password
    ['usuarios', 'password', 71, 71, 'LOGIN', [{ password: 'abc' }], 'password_min_size_KO'],
    ['usuarios', 'password', 72, 72, 'LOGIN', [{ password: 'a'.repeat(21) }], 'password_max_size_KO'],
    ['usuarios', 'password', 73, 73, 'LOGIN', [{ password: 'clave_123' }], 'password_format_KO'],
    ['usuarios', 'password', 74, 74, 'LOGIN', [{ password: 'Clave123' }], true]
);

// usuarios no tiene ningún campo de tipo fichero.
let usuarios_tests_files = Array();

let facultades_def_tests = Array(

    // ==================== ADD ====================

    // nombre
    ['facultades', 'nombre_facultad', 'input', 1, 'cumple tamaño mínimo', 'ADD', 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 'input', 2, 'cumple tamaño máximo', 'ADD', 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 'input', 3, 'cumple formato', 'ADD', 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 'input', 4, 'es correcto', 'ADD', true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 'input', 5, 'cumple tamaño mínimo', 'ADD', 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 6, 'cumple tamaño máximo', 'ADD', 'anho_academico_facultad_max_size_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 7, 'cumple formato', 'ADD', 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 8, 'es correcto', 'ADD', true],

    
    // ==================== EDIT ====================

    // nombre
    ['facultades', 'nombre_facultad', 'input', 9, 'cumple tamaño mínimo', 'EDIT', 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 'input', 10, 'cumple tamaño máximo', 'EDIT', 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 'input', 11, 'cumple formato', 'EDIT', 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 'input', 12, 'es correcto', 'EDIT', true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 'input', 13, 'cumple tamaño mínimo', 'EDIT', 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 14, 'cumple tamaño máximo', 'EDIT', 'anho_academico_facultad_max_size_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 15, 'cumple formato', 'EDIT', 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 16, 'es correcto', 'EDIT', true],

    
    // ==================== SEARCH ====================

    // nombre
    ['facultades', 'nombre_facultad', 'input', 17, 'cumple tamaño máximo', 'SEARCH', 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 'input', 18, 'cumple formato', 'SEARCH', 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 'input', 19, 'es correcto', 'SEARCH', true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 'input', 20, 'cumple tamaño máximo', 'SEARCH', 'anho_academico_facultad_max_size_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 21, 'cumple formato', 'SEARCH', 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 'input', 22, 'es correcto', 'SEARCH', true]
)

let facultades_tests_fields = Array (
    
    // ==================== ADD ====================

    // nombre
    ['facultades', 'nombre_facultad', 1, 1, 'ADD', [{ nombre_facultad: '' }], 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 1, 2, 'ADD', [{ nombre_facultad: 'F' }], 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 1, 3, 'ADD', [{ nombre_facultad: 'Fa' }], 'nombre_facultad_min_size_KO'],

    ['facultades', 'nombre_facultad', 2, 4, 'ADD', [{ nombre_facultad: 'F'.repeat(101) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 2, 5, 'ADD', [{ nombre_facultad: 'F'.repeat(102) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 2, 6, 'ADD', [{ nombre_facultad: 'F'.repeat(103) }], 'nombre_facultad_max_size_KO'],

    ['facultades', 'nombre_facultad', 3, 7, 'ADD', [{ nombre_facultad: 'Fa1' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 8, 'ADD', [{ nombre_facultad: 'Fa-' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 9, 'ADD', [{ nombre_facultad: 'Fa/' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 10, 'ADD', [{ nombre_facultad: 'Fa@' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 11, 'ADD', [{ nombre_facultad: 'Fa#' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 12, 'ADD', [{ nombre_facultad: 'Fa_' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 3, 13, 'ADD', [{ nombre_facultad: 'Fa.' }], 'nombre_facultad_format_KO'],

    ['facultades', 'nombre_facultad', 4, 14, 'ADD', [{ nombre_facultad: 'Fac' }], true],
    ['facultades', 'nombre_facultad', 4, 15, 'ADD', [{ nombre_facultad: 'Facu' }], true],
    ['facultades', 'nombre_facultad', 4, 16, 'ADD', [{ nombre_facultad: 'F'.repeat(99) }], true],
    ['facultades', 'nombre_facultad', 4, 17, 'ADD', [{ nombre_facultad: 'F'.repeat(100) }], true],
    ['facultades', 'nombre_facultad', 4, 18, 'ADD', [{ nombre_facultad: 'Facultad de Ciencias' }], true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 5, 19, 'ADD', [{ anho_academico_facultad: '2026' }], 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 5, 20, 'ADD', [{ anho_academico_facultad: '25-26' }], 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 5, 21, 'ADD', [{ anho_academico_facultad: '2026-26' }], 'anho_academico_facultad_min_size_KO'],

    ['facultades', 'anho_academico_facultad', 6, 22, 'ADD', [{ anho_academico_facultad: '2026-2027-2028' }], 'anho_academico_facultad_max_size_KO'],

    ['facultades', 'anho_academico_facultad', 7, 23, 'ADD', [{ anho_academico_facultad: '2025-2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 7, 24, 'ADD', [{ anho_academico_facultad: '2026/2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 7, 25, 'ADD', [{ anho_academico_facultad: '2026:2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 7, 26, 'ADD', [{ anho_academico_facultad: '2026-202a' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 7, 27, 'ADD', [{ anho_academico_facultad: '2026-2028' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 7, 28, 'ADD', [{ anho_academico_facultad: '2026-2026' }], 'anho_academico_facultad_format_KO'],

    ['facultades', 'anho_academico_facultad', 8, 29, 'ADD', [{ anho_academico_facultad: '2026-2027' }], true],
    ['facultades', 'anho_academico_facultad', 8, 30, 'ADD', [{ anho_academico_facultad: '2027-2028' }], true],


    // ==================== EDIT ====================

    // nombre
    ['facultades', 'nombre_facultad', 9, 31, 'EDIT', [{ nombre_facultad: '' }], 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 9, 32, 'EDIT', [{ nombre_facultad: 'F' }], 'nombre_facultad_min_size_KO'],
    ['facultades', 'nombre_facultad', 9, 33, 'EDIT', [{ nombre_facultad: 'Fa' }], 'nombre_facultad_min_size_KO'],

    ['facultades', 'nombre_facultad', 10, 34, 'EDIT', [{ nombre_facultad: 'F'.repeat(101) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 10, 35, 'EDIT', [{ nombre_facultad: 'F'.repeat(102) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 10, 36, 'EDIT', [{ nombre_facultad: 'F'.repeat(103) }], 'nombre_facultad_max_size_KO'],

    ['facultades', 'nombre_facultad', 11, 37, 'EDIT', [{ nombre_facultad: 'Fa1' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 38, 'EDIT', [{ nombre_facultad: 'Fa-' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 39, 'EDIT', [{ nombre_facultad: 'Fa/' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 40, 'EDIT', [{ nombre_facultad: 'Fa@' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 41, 'EDIT', [{ nombre_facultad: 'Fa#' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 42, 'EDIT', [{ nombre_facultad: 'Fa_' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 11, 43, 'EDIT', [{ nombre_facultad: 'Fa.' }], 'nombre_facultad_format_KO'],

    ['facultades', 'nombre_facultad', 12, 44, 'EDIT', [{ nombre_facultad: 'Fac' }], true],
    ['facultades', 'nombre_facultad', 12, 45, 'EDIT', [{ nombre_facultad: 'Facu' }], true],
    ['facultades', 'nombre_facultad', 12, 46, 'EDIT', [{ nombre_facultad: 'F'.repeat(99) }], true],
    ['facultades', 'nombre_facultad', 12, 47, 'EDIT', [{ nombre_facultad: 'F'.repeat(100) }], true],
    ['facultades', 'nombre_facultad', 12, 48, 'EDIT', [{ nombre_facultad: 'Facultad de Ciencias' }], true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 13, 49, 'EDIT', [{ anho_academico_facultad: '2026' }], 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 13, 50, 'EDIT', [{ anho_academico_facultad: '26-27' }], 'anho_academico_facultad_min_size_KO'],
    ['facultades', 'anho_academico_facultad', 13, 51, 'EDIT', [{ anho_academico_facultad: '2026-27' }], 'anho_academico_facultad_min_size_KO'],

    ['facultades', 'anho_academico_facultad', 14, 52, 'EDIT', [{ anho_academico_facultad: '2026-2026-2028' }], 'anho_academico_facultad_max_size_KO'],
    ['facultades', 'anho_academico_facultad', 14, 53, 'EDIT', [{ anho_academico_facultad: '2026-2026-2028' }], 'anho_academico_facultad_max_size_KO'],

    ['facultades', 'anho_academico_facultad', 15, 54, 'EDIT', [{ anho_academico_facultad: '2026/2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 15, 55, 'EDIT', [{ anho_academico_facultad: '2026:2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 15, 56, 'EDIT', [{ anho_academico_facultad: '2026-202a' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 15, 57, 'EDIT', [{ anho_academico_facultad: '2026-2028' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 15, 58, 'EDIT', [{ anho_academico_facultad: '2026-2026' }], 'anho_academico_facultad_format_KO'],

    ['facultades', 'anho_academico_facultad', 16, 59, 'EDIT', [{ anho_academico_facultad: '2026-2027' }], true],
    ['facultades', 'anho_academico_facultad', 16, 60, 'EDIT', [{ anho_academico_facultad: '2027-2028' }], true],


    // ==================== SEARCH ====================

    // nombre
    ['facultades', 'nombre_facultad', 17, 61, 'SEARCH', [{ nombre_facultad: 'F'.repeat(101) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 17, 62, 'SEARCH', [{ nombre_facultad: 'F'.repeat(102) }], 'nombre_facultad_max_size_KO'],
    ['facultades', 'nombre_facultad', 17, 63, 'SEARCH', [{ nombre_facultad: 'F'.repeat(103) }], 'nombre_facultad_max_size_KO'],

    ['facultades', 'nombre_facultad', 18, 64, 'SEARCH', [{ nombre_facultad: 'Fa1' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 65, 'SEARCH', [{ nombre_facultad: 'Fa-' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 66, 'SEARCH', [{ nombre_facultad: 'Fa/' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 67, 'SEARCH', [{ nombre_facultad: 'Fa@' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 68, 'SEARCH', [{ nombre_facultad: 'Fa#' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 69, 'SEARCH', [{ nombre_facultad: 'Fa_' }], 'nombre_facultad_format_KO'],
    ['facultades', 'nombre_facultad', 18, 70, 'SEARCH', [{ nombre_facultad: 'Fa.' }], 'nombre_facultad_format_KO'],

    ['facultades', 'nombre_facultad', 19, 71, 'SEARCH', [{ nombre_facultad: '' }], true],
    ['facultades', 'nombre_facultad', 19, 72, 'SEARCH', [{ nombre_facultad: 'Fac' }], true],
    ['facultades', 'nombre_facultad', 19, 73, 'SEARCH', [{ nombre_facultad: 'Facu' }], true],
    ['facultades', 'nombre_facultad', 19, 74, 'SEARCH', [{ nombre_facultad: 'F'.repeat(99) }], true],
    ['facultades', 'nombre_facultad', 19, 75, 'SEARCH', [{ nombre_facultad: 'F'.repeat(100) }], true],
    ['facultades', 'nombre_facultad', 19, 76, 'SEARCH', [{ nombre_facultad: 'Facultad de Ciencias' }], true],

    // anho_academico_facultad
    ['facultades', 'anho_academico_facultad', 20, 77, 'SEARCH', [{ anho_academico_facultad: '2026-2026-2028' }], 'anho_academico_facultad_max_size_KO'],
    ['facultades', 'anho_academico_facultad', 20, 78, 'SEARCH', [{ anho_academico_facultad: '2026-2026-2028' }], 'anho_academico_facultad_max_size_KO'],

    ['facultades', 'anho_academico_facultad', 21, 79, 'SEARCH', [{ anho_academico_facultad: '2026/2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 21, 80, 'SEARCH', [{ anho_academico_facultad: '2026:2026' }], 'anho_academico_facultad_format_KO'],
    ['facultades', 'anho_academico_facultad', 21, 81, 'SEARCH', [{ anho_academico_facultad: '2026-202a' }], 'anho_academico_facultad_format_KO'],

    ['facultades', 'anho_academico_facultad', 22, 82, 'SEARCH', [{ anho_academico_facultad: '' }], true],
    ['facultades', 'anho_academico_facultad', 22, 83, 'SEARCH', [{ anho_academico_facultad: '19' }], true],
    ['facultades', 'anho_academico_facultad', 22, 84, 'SEARCH', [{ anho_academico_facultad: '1998' }], true],
    ['facultades', 'anho_academico_facultad', 22, 85, 'SEARCH', [{ anho_academico_facultad: '1998-' }], true],
    ['facultades', 'anho_academico_facultad', 22, 86, 'SEARCH', [{ anho_academico_facultad: '1998-2' }], true],
    ['facultades', 'anho_academico_facultad', 22, 87, 'SEARCH', [{ anho_academico_facultad: '1998-1999' }], true],
    ['facultades', 'anho_academico_facultad', 22, 88, 'SEARCH', [{ anho_academico_facultad: '1999-2000' }], true],
    ['facultades', 'anho_academico_facultad', 22, 89, 'SEARCH', [{ anho_academico_facultad: '2026-2026' }], true],
    ['facultades', 'anho_academico_facultad', 22, 90, 'SEARCH', [{ anho_academico_facultad: '2026-2028' }], true]
);

let facultades_tests_files = Array();

let edificios_def_tests = Array(
    // ==================== ADD ====================

    // nombre
    ['edificios', 'nombre_edificio', 'input', 1, 'cumple tamaño mínimo', 'ADD', 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 'input', 2, 'cumple tamaño máximo', 'ADD', 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 'input', 3, 'cumple formato', 'ADD', 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 'input', 4, 'es correcto', 'ADD', true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 'input', 5, 'cumple tamaño mínimo', 'ADD', 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 6, 'cumple tamaño máximo', 'ADD', 'anho_academico_edificio_max_size_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 7, 'cumple formato', 'ADD', 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 8, 'es correcto', 'ADD', true],

    // direccion
    ['edificios', 'direccion_edificio', 'input', 9, 'cumple tamaño mínimo', 'ADD', 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 'input', 10, 'cumple tamaño máximo', 'ADD', 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 'input', 11, 'cumple formato', 'ADD', 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 'input', 12, 'es correcto', 'ADD', true],

    // telefono
    ['edificios', 'telefono_edificio', 'input', 13, 'es nullable (vacío)', 'ADD', true],
    ['edificios', 'telefono_edificio', 'input', 14, 'cumple tamaño mínimo', 'ADD', 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 'input', 15, 'cumple tamaño máximo', 'ADD', 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 'input', 16, 'cumple formato', 'ADD', 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 'input', 17, 'es correcto', 'ADD', true],


    // ==================== EDIT ====================

    // nombre
    ['edificios', 'nombre_edificio', 'input', 18, 'cumple tamaño mínimo', 'EDIT', 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 'input', 19, 'cumple tamaño máximo', 'EDIT', 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 'input', 20, 'cumple formato', 'EDIT', 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 'input', 21, 'es correcto', 'EDIT', true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 'input', 22, 'cumple tamaño mínimo', 'EDIT', 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 23, 'cumple tamaño máximo', 'EDIT', 'anho_academico_edificio_max_size_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 24, 'cumple formato', 'EDIT', 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 25, 'es correcto', 'EDIT', true],

    // direccion
    ['edificios', 'direccion_edificio', 'input', 26, 'cumple tamaño mínimo', 'EDIT', 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 'input', 27, 'cumple tamaño máximo', 'EDIT', 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 'input', 28, 'cumple formato', 'EDIT', 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 'input', 29, 'es correcto', 'EDIT', true],

    // telefono
    ['edificios', 'telefono_edificio', 'input', 30, 'es nullable (vacío)', 'EDIT', true],
    ['edificios', 'telefono_edificio', 'input', 31, 'cumple tamaño mínimo', 'EDIT', 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 'input', 32, 'cumple tamaño máximo', 'EDIT', 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 'input', 33, 'cumple formato', 'EDIT', 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 'input', 34, 'es correcto', 'EDIT', true],
    

    // ==================== SEARCH ====================

    // nombre
    ['edificios', 'nombre_edificio', 'input', 35, 'cumple tamaño máximo', 'SEARCH', 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 'input', 36, 'cumple formato', 'SEARCH', 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 'input', 37, 'es correcto', 'SEARCH', true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 'input', 38, 'cumple tamaño máximo', 'SEARCH', 'anho_academico_edificio_max_size_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 39, 'cumple formato', 'SEARCH', 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 'input', 40, 'es correcto', 'SEARCH', true],

    // direccion
    ['edificios', 'direccion_edificio', 'input', 41, 'cumple tamaño máximo', 'SEARCH', 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 'input', 42, 'cumple formato', 'SEARCH', 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 'input', 43, 'es correcto', 'SEARCH', true],

    // telefono
    ['edificios', 'telefono_edificio', 'input', 44, 'cumple tamaño máximo', 'SEARCH', 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 'input', 45, 'cumple formato', 'SEARCH', 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 'input', 46, 'es correcto', 'SEARCH', true]

);

let edificios_tests_fields = Array (

    // ==================== ADD ====================

    // nombre
    ['edificios', 'nombre_edificio', 1, 1, 'ADD', [{ nombre_edificio: '' }], 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 1, 2, 'ADD', [{ nombre_edificio: 'E' }], 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 1, 3, 'ADD', [{ nombre_edificio: 'Ed' }], 'nombre_edificio_min_size_KO'],

    ['edificios', 'nombre_edificio', 2, 4, 'ADD', [{ nombre_edificio: 'E'.repeat(101) }], 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 2, 5, 'ADD', [{ nombre_edificio: 'E'.repeat(102) }], 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 2, 6, 'ADD', [{ nombre_edificio: 'E'.repeat(103) }], 'nombre_edificio_max_size_KO'],

    ['edificios', 'nombre_edificio', 3, 7, 'ADD', [{ nombre_edificio: 'Ed$' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 8, 'ADD', [{ nombre_edificio: 'Ed-' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 9, 'ADD', [{ nombre_edificio: 'Ed/' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 10, 'ADD', [{ nombre_edificio: 'Ed@' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 11, 'ADD', [{ nombre_edificio: 'Ed#' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 12, 'ADD', [{ nombre_edificio: 'Ed_' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 3, 13, 'ADD', [{ nombre_edificio: 'Ed.' }], 'nombre_edificio_format_KO'],

    ['edificios', 'nombre_edificio', 4, 14, 'ADD', [{ nombre_edificio: 'Edi' }], true],
    ['edificios', 'nombre_edificio', 4, 15, 'ADD', [{ nombre_edificio: 'Edif' }], true],
    ['edificios', 'nombre_edificio', 4, 16, 'ADD', [{ nombre_edificio: 'E'.repeat(99) }], true],
    ['edificios', 'nombre_edificio', 4, 17, 'ADD', [{ nombre_edificio: 'E'.repeat(100) }], true],
    ['edificios', 'nombre_edificio', 4, 18, 'ADD', [{ nombre_edificio: 'Edificio de Ciencias' }], true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 5, 19, 'ADD', [{ anho_academico_edificio: '2026' }], 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 5, 20, 'ADD', [{ anho_academico_edificio: '25-26' }], 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 5, 21, 'ADD', [{ anho_academico_edificio: '2026-26' }], 'anho_academico_edificio_min_size_KO'],

    ['edificios', 'anho_academico_edificio', 6, 22, 'ADD', [{ anho_academico_edificio: '2026-2027-2028' }], 'anho_academico_edificio_max_size_KO'],

    ['edificios', 'anho_academico_edificio', 7, 23, 'ADD', [{ anho_academico_edificio: '2025-2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 7, 24, 'ADD', [{ anho_academico_edificio: '2026/2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 7, 25, 'ADD', [{ anho_academico_edificio: '2026:2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 7, 26, 'ADD', [{ anho_academico_edificio: '2026-202a' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 7, 27, 'ADD', [{ anho_academico_edificio: '2026-2028' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 7, 28, 'ADD', [{ anho_academico_edificio: '2026-2026' }], 'anho_academico_edificio_format_KO'],

    ['edificios', 'anho_academico_edificio', 8, 29, 'ADD', [{ anho_academico_edificio: '2026-2027' }], true],
    ['edificios', 'anho_academico_edificio', 8, 30, 'ADD', [{ anho_academico_edificio: '2027-2028' }], true],

    // direccion
    ['edificios', 'direccion_edificio', 9, 31, 'ADD', [{ direccion_edificio: '' }], 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 9, 32, 'ADD', [{ direccion_edificio: 'C' }], 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 9, 33, 'ADD', [{ direccion_edificio: 'Ca' }], 'direccion_edificio_min_size_KO'],

    ['edificios', 'direccion_edificio', 10, 34, 'ADD', [{ direccion_edificio: 'C'.repeat(256) }], 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 10, 35, 'ADD', [{ direccion_edificio: 'C'.repeat(257) }], 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 10, 36, 'ADD', [{ direccion_edificio: 'C'.repeat(258) }], 'direccion_edificio_max_size_KO'],

    ['edificios', 'direccion_edificio', 11, 37, 'ADD', [{ direccion_edificio: 'Calle $' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 38, 'ADD', [{ direccion_edificio: 'Calle @' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 39, 'ADD', [{ direccion_edificio: 'Calle #' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 40, 'ADD', [{ direccion_edificio: 'Calle _' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 41, 'ADD', [{ direccion_edificio: 'Calle +' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 42, 'ADD', [{ direccion_edificio: 'Calle *' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 11, 43, 'ADD', [{ direccion_edificio: 'Calle !' }], 'direccion_edificio_format_KO'],

    ['edificios', 'direccion_edificio', 12, 44, 'ADD', [{ direccion_edificio: 'Cal' }], true],
    ['edificios', 'direccion_edificio', 12, 45, 'ADD', [{ direccion_edificio: 'Call' }], true],
    ['edificios', 'direccion_edificio', 12, 46, 'ADD', [{ direccion_edificio: 'C'.repeat(254) }], true],
    ['edificios', 'direccion_edificio', 12, 47, 'ADD', [{ direccion_edificio: 'C'.repeat(255) }], true],
    ['edificios', 'direccion_edificio', 12, 48, 'ADD', [{ direccion_edificio: 'Avda. España 10/12' }], true],
    ['edificios', 'direccion_edificio', 12, 49, 'ADD', [{ direccion_edificio: "Calle O'Higgins 3ª" }], true],
    ['edificios', 'direccion_edificio', 12, 50, 'ADD', [{ direccion_edificio: 'Rúa 5, 2º A' }], true],
    ['edificios', 'direccion_edificio', 12, 51, 'ADD', [{ direccion_edificio: 'Avda. España 10/12' }], true],
    ['edificios', 'direccion_edificio', 12, 52, 'ADD', [{ direccion_edificio: "Calle O'Higgins 3ª" }], true],

    // telefono
    ['edificios', 'telefono_edificio', 13, 53, 'ADD', [{ telefono_edificio: '' }], true],

    
    ['edificios', 'telefono_edificio', 14, 54, 'ADD', [{ telefono_edificio: '6' }], 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 14, 55, 'ADD', [{ telefono_edificio: '61' }], 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 14, 56, 'ADD', [{ telefono_edificio: '61234567' }], 'telefono_edificio_min_size_KO'],

    ['edificios', 'telefono_edificio', 15, 57, 'ADD', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 15, 58, 'ADD', [{ telefono_edificio: '61234567890' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 15, 59, 'ADD', [{ telefono_edificio: '612345678901' }], 'telefono_edificio_max_size_KO'],

    ['edificios', 'telefono_edificio', 16, 60, 'ADD', [{ telefono_edificio: '61234567a' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 16, 61, 'ADD', [{ telefono_edificio: '6123456ab' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 16, 62, 'ADD', [{ telefono_edificio: '612-45678' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 16, 63, 'ADD', [{ telefono_edificio: '612 45678' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 16, 64, 'ADD', [{ telefono_edificio: '+34612345' }], 'telefono_edificio_format_KO'],

    ['edificios', 'telefono_edificio', 17, 65, 'ADD', [{ telefono_edificio: '612345678' }], true],
    ['edificios', 'telefono_edificio', 17, 66, 'ADD', [{ telefono_edificio: '987654321' }], true],
    

    // ==================== EDIT ====================

    // nombre
    ['edificios', 'nombre_edificio', 18, 67, 'EDIT', [{ nombre_edificio: '' }], 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 18, 68, 'EDIT', [{ nombre_edificio: 'E' }], 'nombre_edificio_min_size_KO'],
    ['edificios', 'nombre_edificio', 18, 69, 'EDIT', [{ nombre_edificio: 'Ed' }], 'nombre_edificio_min_size_KO'],

    ['edificios', 'nombre_edificio', 19, 70, 'EDIT', [{ nombre_edificio: 'E'.repeat(101) }], 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 19, 71, 'EDIT', [{ nombre_edificio: 'E'.repeat(102) }], 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 19, 72, 'EDIT', [{ nombre_edificio: 'E'.repeat(103) }], 'nombre_edificio_max_size_KO'],

    ['edificios', 'nombre_edificio', 20, 73, 'EDIT', [{ nombre_edificio: 'Ed$' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 74, 'EDIT', [{ nombre_edificio: 'Ed-' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 75, 'EDIT', [{ nombre_edificio: 'Ed/' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 76, 'EDIT', [{ nombre_edificio: 'Ed@' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 77, 'EDIT', [{ nombre_edificio: 'Ed#' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 78, 'EDIT', [{ nombre_edificio: 'Ed_' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 20, 79, 'EDIT', [{ nombre_edificio: 'Ed.' }], 'nombre_edificio_format_KO'],

    ['edificios', 'nombre_edificio', 21, 80, 'EDIT', [{ nombre_edificio: 'Edi' }], true],
    ['edificios', 'nombre_edificio', 21, 81, 'EDIT', [{ nombre_edificio: 'Edif' }], true],
    ['edificios', 'nombre_edificio', 21, 82, 'EDIT', [{ nombre_edificio: 'E'.repeat(99) }], true],
    ['edificios', 'nombre_edificio', 21, 83, 'EDIT', [{ nombre_edificio: 'E'.repeat(100) }], true],
    ['edificios', 'nombre_edificio', 21, 84, 'EDIT', [{ nombre_edificio: 'Edificio de Ciencias' }], true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 22, 85, 'EDIT', [{ anho_academico_edificio: '2026' }], 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 22, 86, 'EDIT', [{ anho_academico_edificio: '25-26' }], 'anho_academico_edificio_min_size_KO'],
    ['edificios', 'anho_academico_edificio', 22, 87, 'EDIT', [{ anho_academico_edificio: '2026-26' }], 'anho_academico_edificio_min_size_KO'],

    ['edificios', 'anho_academico_edificio', 23, 88, 'EDIT', [{ anho_academico_edificio: '2026-2027-2028' }], 'anho_academico_edificio_max_size_KO'],

    ['edificios', 'anho_academico_edificio', 24, 89, 'EDIT', [{ anho_academico_edificio: '2025-2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 24, 90, 'EDIT', [{ anho_academico_edificio: '2026/2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 24, 91, 'EDIT', [{ anho_academico_edificio: '2026:2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 24, 92, 'EDIT', [{ anho_academico_edificio: '2026-202a' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 24, 93, 'EDIT', [{ anho_academico_edificio: '2026-2028' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 24, 94, 'EDIT', [{ anho_academico_edificio: '2026-2026' }], 'anho_academico_edificio_format_KO'],

    ['edificios', 'anho_academico_edificio', 25, 95, 'EDIT', [{ anho_academico_edificio: '2026-2027' }], true],
    ['edificios', 'anho_academico_edificio', 25, 96, 'EDIT', [{ anho_academico_edificio: '2027-2028' }], true],

    // direccion
    ['edificios', 'direccion_edificio', 26, 97, 'EDIT', [{ direccion_edificio: '' }], 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 26, 98, 'EDIT', [{ direccion_edificio: 'C' }], 'direccion_edificio_min_size_KO'],
    ['edificios', 'direccion_edificio', 26, 99, 'EDIT', [{ direccion_edificio: 'Ca' }], 'direccion_edificio_min_size_KO'],

    ['edificios', 'direccion_edificio', 27, 100, 'EDIT', [{ direccion_edificio: 'C'.repeat(256) }], 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 27, 101, 'EDIT', [{ direccion_edificio: 'C'.repeat(257) }], 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 27, 102, 'EDIT', [{ direccion_edificio: 'C'.repeat(258) }], 'direccion_edificio_max_size_KO'],

    ['edificios', 'direccion_edificio', 28, 103, 'EDIT', [{ direccion_edificio: 'Calle $' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 104, 'EDIT', [{ direccion_edificio: 'Calle @' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 105, 'EDIT', [{ direccion_edificio: 'Calle #' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 106, 'EDIT', [{ direccion_edificio: 'Calle _' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 107, 'EDIT', [{ direccion_edificio: 'Calle +' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 108, 'EDIT', [{ direccion_edificio: 'Calle *' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 28, 109, 'EDIT', [{ direccion_edificio: 'Calle !' }], 'direccion_edificio_format_KO'],

    ['edificios', 'direccion_edificio', 29, 110, 'EDIT', [{ direccion_edificio: 'Cal' }], true],
    ['edificios', 'direccion_edificio', 29, 111, 'EDIT', [{ direccion_edificio: 'Call' }], true],
    ['edificios', 'direccion_edificio', 29, 112, 'EDIT', [{ direccion_edificio: 'C'.repeat(254) }], true],
    ['edificios', 'direccion_edificio', 29, 113, 'EDIT', [{ direccion_edificio: 'C'.repeat(255) }], true],
    ['edificios', 'direccion_edificio', 29, 114, 'EDIT', [{ direccion_edificio: 'Avda. España 10/12' }], true],
    ['edificios', 'direccion_edificio', 29, 115, 'EDIT', [{ direccion_edificio: "Calle O'Higgins 3ª" }], true],
    ['edificios', 'direccion_edificio', 29, 116, 'EDIT', [{ direccion_edificio: 'Rúa 5, 2º A' }], true],
    ['edificios', 'direccion_edificio', 29, 117, 'EDIT', [{ direccion_edificio: 'Avda. España 10/12' }], true],
    ['edificios', 'direccion_edificio', 29, 118, 'EDIT', [{ direccion_edificio: "Calle O'Higgins 3ª" }], true],

    // telefono
    ['edificios', 'telefono_edificio', 30, 119, 'EDIT', [{ telefono_edificio: '' }], true],

    
    ['edificios', 'telefono_edificio', 31, 120, 'EDIT', [{ telefono_edificio: '6' }], 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 31, 121, 'EDIT', [{ telefono_edificio: '61' }], 'telefono_edificio_min_size_KO'],
    ['edificios', 'telefono_edificio', 31, 122, 'EDIT', [{ telefono_edificio: '61234567' }], 'telefono_edificio_min_size_KO'],

    ['edificios', 'telefono_edificio', 32, 123, 'EDIT', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 32, 124, 'EDIT', [{ telefono_edificio: '61234567890' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 32, 125, 'EDIT', [{ telefono_edificio: '612345678901' }], 'telefono_edificio_max_size_KO'],

    ['edificios', 'telefono_edificio', 33, 126, 'EDIT', [{ telefono_edificio: '61234567a' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 33, 127, 'EDIT', [{ telefono_edificio: '6123456ab' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 33, 128, 'EDIT', [{ telefono_edificio: '612-45678' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 33, 129, 'EDIT', [{ telefono_edificio: '612 45678' }], 'telefono_edificio_format_KO'],
    ['edificios', 'telefono_edificio', 33, 130, 'EDIT', [{ telefono_edificio: '+34612345' }], 'telefono_edificio_format_KO'],

    ['edificios', 'telefono_edificio', 34, 131, 'EDIT', [{ telefono_edificio: '612345678' }], true],
    ['edificios', 'telefono_edificio', 34, 132, 'EDIT', [{ telefono_edificio: '987654321' }], true],


    // ==================== SEARCH ====================

    // nombre
    ['edificios', 'nombre_edificio', 35, 133, 'SEARCH', [{ nombre_edificio: 'E'.repeat(101) }], 'nombre_edificio_max_size_KO'],
    ['edificios', 'nombre_edificio', 35, 134, 'SEARCH', [{ nombre_edificio: 'E'.repeat(102) }], 'nombre_edificio_max_size_KO'],

    ['edificios', 'nombre_edificio', 36, 135, 'SEARCH', [{ nombre_edificio: 'Ed$' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 36, 136, 'SEARCH', [{ nombre_edificio: 'Ed@' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 36, 137, 'SEARCH', [{ nombre_edificio: 'Ed#' }], 'nombre_edificio_format_KO'],
    ['edificios', 'nombre_edificio', 36, 138, 'SEARCH', [{ nombre_edificio: 'Ed_' }], 'nombre_edificio_format_KO'],

    ['edificios', 'nombre_edificio', 37, 139, 'SEARCH', [{ nombre_edificio: '' }], true],
    ['edificios', 'nombre_edificio', 37, 140, 'SEARCH', [{ nombre_edificio: 'Ed' }], true],
    ['edificios', 'nombre_edificio', 37, 141, 'SEARCH', [{ nombre_edificio: 'Edificio' }], true],
    ['edificios', 'nombre_edificio', 37, 142, 'SEARCH', [{ nombre_edificio: 'Ciencias 2' }], true],
    ['edificios', 'nombre_edificio', 37, 143, 'SEARCH', [{ nombre_edificio: 'E' }], true],

    // anho_academico_edificio
    ['edificios', 'anho_academico_edificio', 38, 144, 'SEARCH', [{ anho_academico_edificio: '2026-2026-2028' }], 'anho_academico_edificio_max_size_KO'],
    ['edificios', 'anho_academico_edificio', 38, 145, 'SEARCH', [{ anho_academico_edificio: '2026-2026-2028' }], 'anho_academico_edificio_max_size_KO'],

    ['edificios', 'anho_academico_edificio', 39, 146, 'SEARCH', [{ anho_academico_edificio: '2026/2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 39, 147, 'SEARCH', [{ anho_academico_edificio: '2026:2026' }], 'anho_academico_edificio_format_KO'],
    ['edificios', 'anho_academico_edificio', 39, 148, 'SEARCH', [{ anho_academico_edificio: '2026-202a' }], 'anho_academico_edificio_format_KO'],

    ['edificios', 'anho_academico_edificio', 40, 149, 'SEARCH', [{ anho_academico_edificio: '' }], true],
    ['edificios', 'anho_academico_edificio', 40, 150, 'SEARCH', [{ anho_academico_edificio: '19' }], true],
    ['edificios', 'anho_academico_edificio', 40, 151, 'SEARCH', [{ anho_academico_edificio: '1998' }], true],
    ['edificios', 'anho_academico_edificio', 40, 152, 'SEARCH', [{ anho_academico_edificio: '1998-' }], true],
    ['edificios', 'anho_academico_edificio', 40, 153, 'SEARCH', [{ anho_academico_edificio: '1998-2' }], true],
    ['edificios', 'anho_academico_edificio', 40, 154, 'SEARCH', [{ anho_academico_edificio: '1998-1999' }], true],
    ['edificios', 'anho_academico_edificio', 40, 155, 'SEARCH', [{ anho_academico_edificio: '1999-2000' }], true],
    ['edificios', 'anho_academico_edificio', 40, 156, 'SEARCH', [{ anho_academico_edificio: '2026-2026' }], true],
    ['edificios', 'anho_academico_edificio', 40, 157, 'SEARCH', [{ anho_academico_edificio: '2026-2028' }], true],

    // direccion
    ['edificios', 'direccion_edificio', 41, 158, 'SEARCH', [{ direccion_edificio: 'C'.repeat(256) }], 'direccion_edificio_max_size_KO'],
    ['edificios', 'direccion_edificio', 41, 159, 'SEARCH', [{ direccion_edificio: 'C'.repeat(257) }], 'direccion_edificio_max_size_KO'],

    ['edificios', 'direccion_edificio', 42, 160, 'SEARCH', [{ direccion_edificio: 'Ca$' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 42, 161, 'SEARCH', [{ direccion_edificio: 'Ca@' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 42, 162, 'SEARCH', [{ direccion_edificio: 'Ca#' }], 'direccion_edificio_format_KO'],
    ['edificios', 'direccion_edificio', 42, 163, 'SEARCH', [{ direccion_edificio: 'Ca_' }], 'direccion_edificio_format_KO'],

    ['edificios', 'direccion_edificio', 43, 164, 'SEARCH', [{ direccion_edificio: '' }], true],
    ['edificios', 'direccion_edificio', 43, 165, 'SEARCH', [{ direccion_edificio: 'Ca' }], true],
    ['edificios', 'direccion_edificio', 43, 166, 'SEARCH', [{ direccion_edificio: 'Calle' }], true],
    ['edificios', 'direccion_edificio', 43, 167, 'SEARCH', [{ direccion_edificio: 'Calle 2' }], true],
    ['edificios', 'direccion_edificio', 43, 168, 'SEARCH', [{ direccion_edificio: 'C' }], true],

    // telefono
    ['edificios', 'telefono_edificio', 44, 169, 'SEARCH', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 44, 170, 'SEARCH', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],

    ['edificios', 'telefono_edificio', 45, 171, 'SEARCH', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 45, 172, 'SEARCH', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],
    ['edificios', 'telefono_edificio', 45, 173, 'SEARCH', [{ telefono_edificio: '6123456789' }], 'telefono_edificio_max_size_KO'],

    ['edificios', 'telefono_edificio', 46, 174, 'SEARCH', [{ telefono_edificio: '' }], true],
    ['edificios', 'telefono_edificio', 46, 175, 'SEARCH', [{ telefono_edificio: '6' }], true],
    ['edificios', 'telefono_edificio', 46, 176, 'SEARCH', [{ telefono_edificio: '61' }], true],
    ['edificios', 'telefono_edificio', 46, 177, 'SEARCH', [{ telefono_edificio: '612345678' }], true]

);

let edificios_tests_files = Array();

let plantas_def_tests = Array(
    
    // ==================== ADD ====================

    // nombre
    ['plantas', 'nombre_planta', 'input', 1, 'cumple tamaño mínimo', 'ADD', 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 'input', 2, 'cumple tamaño máximo', 'ADD', 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 'input', 3, 'cumple formato', 'ADD', 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 'input', 4, 'es correcto', 'ADD', true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 'input', 5, 'cumple tamaño mínimo', 'ADD', 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 'input', 6, 'cumple tamaño máximo', 'ADD', 'anho_academico_planta_max_size_KO'],
    ['plantas', 'anho_academico_planta', 'input', 7, 'cumple formato', 'ADD', 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 'input', 8, 'es correcto', 'ADD', true],

    // superficie_total
    ['plantas', 'superficie_total_planta', 'input', 9, 'cumple valor mínimo', 'ADD', 'superficie_total_planta_min_value_KO'],
    ['plantas', 'superficie_total_planta', 'input', 10, 'cumple valor máximo', 'ADD', 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 'input', 11, 'cumple formato', 'ADD', 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 'input', 12, 'es correcto', 'ADD', true],

    // superficie_usable
    ['plantas', 'superficie_usable_planta', 'input', 13, 'cumple valor mínimo', 'ADD', 'superficie_usable_planta_min_value_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 14, 'cumple valor máximo', 'ADD', 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 15, 'cumple formato', 'ADD', 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 16, 'es correcto', 'ADD', true],


    // ==================== EDIT ====================

    // nombre
    ['plantas', 'nombre_planta', 'input', 17, 'cumple tamaño mínimo', 'EDIT', 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 'input', 18, 'cumple tamaño máximo', 'EDIT', 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 'input', 19, 'cumple formato', 'EDIT', 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 'input', 20, 'es correcto', 'EDIT', true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 'input', 21, 'cumple tamaño mínimo', 'EDIT', 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 'input', 22, 'cumple tamaño máximo', 'EDIT', 'anho_academico_planta_max_size_KO'],
    ['plantas', 'anho_academico_planta', 'input', 23, 'cumple formato', 'EDIT', 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 'input', 24, 'es correcto', 'EDIT', true],

    // superficie_total
    ['plantas', 'superficie_total_planta', 'input', 25, 'cumple valor mínimo', 'EDIT', 'superficie_total_planta_min_value_KO'],
    ['plantas', 'superficie_total_planta', 'input', 26, 'cumple valor máximo', 'EDIT', 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 'input', 27, 'cumple formato', 'EDIT', 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 'input', 28, 'es correcto', 'EDIT', true],

    // superficie_usable
    ['plantas', 'superficie_usable_planta', 'input', 29, 'cumple valor mínimo', 'EDIT', 'superficie_usable_planta_min_value_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 30, 'cumple valor máximo', 'EDIT', 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 31, 'cumple formato', 'EDIT', 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 32, 'es correcto', 'EDIT', true],
    

    // ==================== SEARCH ====================

    // nombre
    ['plantas', 'nombre_planta', 'input', 33, 'cumple tamaño máximo', 'SEARCH', 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 'input', 34, 'cumple formato', 'SEARCH', 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 'input', 35, 'es correcto', 'SEARCH', true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 'input', 36, 'cumple tamaño máximo', 'SEARCH', 'anho_academico_planta_max_size_KO'],
    ['plantas', 'anho_academico_planta', 'input', 37, 'cumple formato', 'SEARCH', 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 'input', 38, 'es correcto', 'SEARCH', true],

    // superficie_total
    ['plantas', 'superficie_total_planta', 'input', 39, 'cumple valor máximo', 'SEARCH', 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 'input', 40, 'cumple formato', 'SEARCH', 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 'input', 41, 'es correcto', 'SEARCH', true],

    // superficie_usable
    ['plantas', 'superficie_usable_planta', 'input', 42, 'cumple valor máximo', 'SEARCH', 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 43, 'cumple formato', 'SEARCH', 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 'input', 44, 'es correcto', 'SEARCH', true]

);

let plantas_tests_fields = Array (
    
    // ==================== ADD ====================

    // nombre
    ['plantas', 'nombre_planta', 1, 1, 'ADD', [{ nombre_planta: '' }], 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 1, 2, 'ADD', [{ nombre_planta: 'P' }], 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 1, 3, 'ADD', [{ nombre_planta: 'Pl' }], 'nombre_planta_min_size_KO'],

    ['plantas', 'nombre_planta', 2, 4, 'ADD', [{ nombre_planta: 'P'.repeat(101) }], 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 2, 5, 'ADD', [{ nombre_planta: 'P'.repeat(102) }], 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 2, 6, 'ADD', [{ nombre_planta: 'P'.repeat(103) }], 'nombre_planta_max_size_KO'],

    ['plantas', 'nombre_planta', 3, 7, 'ADD', [{ nombre_planta: 'Pl$' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 8, 'ADD', [{ nombre_planta: 'Pl&' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 9, 'ADD', [{ nombre_planta: 'Pl%' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 10, 'ADD', [{ nombre_planta: 'Pl@' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 11, 'ADD', [{ nombre_planta: 'Pl#' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 12, 'ADD', [{ nombre_planta: 'Pl_' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 3, 13, 'ADD', [{ nombre_planta: 'Pl)' }], 'nombre_planta_format_KO'],

    ['plantas', 'nombre_planta', 4, 14, 'ADD', [{ nombre_planta: 'Pla' }], true],
    ['plantas', 'nombre_planta', 4, 15, 'ADD', [{ nombre_planta: 'Plan' }], true],
    ['plantas', 'nombre_planta', 4, 16, 'ADD', [{ nombre_planta: 'P'.repeat(99) }], true],
    ['plantas', 'nombre_planta', 4, 17, 'ADD', [{ nombre_planta: 'P'.repeat(100) }], true],
    ['plantas', 'nombre_planta', 4, 18, 'ADD', [{ nombre_planta: 'Planta 1' }], true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 5, 19, 'ADD', [{ anho_academico_planta: '2026' }], 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 5, 20, 'ADD', [{ anho_academico_planta: '25-26' }], 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 5, 21, 'ADD', [{ anho_academico_planta: '2026-26' }], 'anho_academico_planta_min_size_KO'],

    ['plantas', 'anho_academico_planta', 6, 22, 'ADD', [{ anho_academico_planta: '2026-2027-2028' }], 'anho_academico_planta_max_size_KO'],

    ['plantas', 'anho_academico_planta', 7, 23, 'ADD', [{ anho_academico_planta: '2025-2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 7, 24, 'ADD', [{ anho_academico_planta: '2026/2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 7, 25, 'ADD', [{ anho_academico_planta: '2026:2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 7, 26, 'ADD', [{ anho_academico_planta: '2026-202a' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 7, 27, 'ADD', [{ anho_academico_planta: '2026-2028' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 7, 28, 'ADD', [{ anho_academico_planta: '2026-2026' }], 'anho_academico_planta_format_KO'],

    ['plantas', 'anho_academico_planta', 8, 29, 'ADD', [{ anho_academico_planta: '2026-2027' }], true],
    ['plantas', 'anho_academico_planta', 8, 30, 'ADD', [{ anho_academico_planta: '2027-2028' }], true],

    // superficie total
    ['plantas', 'superficie_total_planta', 9, 31, 'ADD', [{ superficie_total_planta: '0.0' }], 'superficie_total_planta_min_value_KO'],

    ['plantas', 'superficie_total_planta', 10, 32, 'ADD', [{ superficie_total_planta: '100000.0' }], 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 10, 33, 'ADD', [{ superficie_total_planta: '100000.01' }], 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 10, 34, 'ADD', [{ superficie_total_planta: '100000.1' }], 'superficie_total_planta_max_value_KO'],

    ['plantas', 'superficie_total_planta', 11, 35, 'ADD', [{ superficie_total_planta: '1,01' }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 11, 36, 'ADD', [{ superficie_total_planta: '1.234' }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 11, 37, 'ADD', [{ superficie_total_planta: "1'01" }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 11, 38, 'ADD', [{ superficie_total_planta: "-0'01" }], 'superficie_total_planta_format_KO'],

    ['plantas', 'superficie_total_planta', 12, 39, 'ADD', [{ superficie_total_planta: "0.01" }], true],
    ['plantas', 'superficie_total_planta', 12, 40, 'ADD', [{ superficie_total_planta: "1.00" }], true],
    ['plantas', 'superficie_total_planta', 12, 41, 'ADD', [{ superficie_total_planta: "99999.99" }], true],

    //superficie usable
    ['plantas', 'superficie_usable_planta', 13, 42, 'ADD', [{ superficie_usable_planta: '0.0' }], 'superficie_usable_planta_min_value_KO'],

    ['plantas', 'superficie_usable_planta', 14, 43, 'ADD', [{ superficie_usable_planta: '100000.0' }], 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 14, 44, 'ADD', [{ superficie_usable_planta: '100000.01' }], 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 14, 45, 'ADD', [{ superficie_usable_planta: '100000.1' }], 'superficie_usable_planta_max_value_KO'],

    ['plantas', 'superficie_usable_planta', 15, 46, 'ADD', [{ superficie_usable_planta: '1,01' }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 15, 47, 'ADD', [{ superficie_usable_planta: '1.234' }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 15, 48, 'ADD', [{ superficie_usable_planta: "1'01" }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 15, 49, 'ADD', [{ superficie_usable_planta: "-0'01" }], 'superficie_usable_planta_format_KO'],
    
    ['plantas', 'superficie_usable_planta', 16, 50, 'ADD', [{ superficie_total_planta: '80', superficie_usable_planta: '100'}], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 16, 51, 'ADD', [{ superficie_usable_planta: "0.01" }], true],
    ['plantas', 'superficie_usable_planta', 16, 52, 'ADD', [{ superficie_usable_planta: "1.00" }], true],
    ['plantas', 'superficie_usable_planta', 16, 53, 'ADD', [{ superficie_usable_planta: "99999.99" }], true],
    ['plantas', 'superficie_usable_planta', 16, 54, 'ADD', [{ superficie_total_planta: '100', superficie_usable_planta: '80' }], true],
    ['plantas', 'superficie_usable_planta', 16, 55, 'ADD', [{ superficie_total_planta: '100', superficie_usable_planta: '100' }], true],
    

    
    // ==================== EDIT ====================

    // nombre
    ['plantas', 'nombre_planta', 17, 56, 'EDIT', [{ nombre_planta: '' }], 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 17, 57, 'EDIT', [{ nombre_planta: 'P' }], 'nombre_planta_min_size_KO'],
    ['plantas', 'nombre_planta', 17, 58, 'EDIT', [{ nombre_planta: 'Pl' }], 'nombre_planta_min_size_KO'],

    ['plantas', 'nombre_planta', 18, 59, 'EDIT', [{ nombre_planta: 'P'.repeat(101) }], 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 18, 60, 'EDIT', [{ nombre_planta: 'P'.repeat(102) }], 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 18, 61, 'EDIT', [{ nombre_planta: 'P'.repeat(103) }], 'nombre_planta_max_size_KO'],

    ['plantas', 'nombre_planta', 19, 62, 'EDIT', [{ nombre_planta: 'Pl$' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 63, 'EDIT', [{ nombre_planta: 'Pl&' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 64, 'EDIT', [{ nombre_planta: 'Pl%' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 65, 'EDIT', [{ nombre_planta: 'Pl@' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 66, 'EDIT', [{ nombre_planta: 'Pl#' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 67, 'EDIT', [{ nombre_planta: 'Pl_' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 19, 68, 'EDIT', [{ nombre_planta: 'Pl)' }], 'nombre_planta_format_KO'],

    ['plantas', 'nombre_planta', 20, 69, 'EDIT', [{ nombre_planta: 'Pla' }], true],
    ['plantas', 'nombre_planta', 20, 70, 'EDIT', [{ nombre_planta: 'Plan' }], true],
    ['plantas', 'nombre_planta', 20, 71, 'EDIT', [{ nombre_planta: 'P'.repeat(99) }], true],
    ['plantas', 'nombre_planta', 20, 72, 'EDIT', [{ nombre_planta: 'P'.repeat(100) }], true],
    ['plantas', 'nombre_planta', 20, 73, 'EDIT', [{ nombre_planta: 'Planta 1' }], true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 21, 74, 'EDIT', [{ anho_academico_planta: '2026' }], 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 21, 75, 'EDIT', [{ anho_academico_planta: '25-26' }], 'anho_academico_planta_min_size_KO'],
    ['plantas', 'anho_academico_planta', 21, 76, 'EDIT', [{ anho_academico_planta: '2026-26' }], 'anho_academico_planta_min_size_KO'],

    ['plantas', 'anho_academico_planta', 22, 77, 'EDIT', [{ anho_academico_planta: '2026-2027-2028' }], 'anho_academico_planta_max_size_KO'],

    ['plantas', 'anho_academico_planta', 23, 78, 'EDIT', [{ anho_academico_planta: '2025-2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 23, 79, 'EDIT', [{ anho_academico_planta: '2026/2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 23, 80, 'EDIT', [{ anho_academico_planta: '2026:2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 23, 81, 'EDIT', [{ anho_academico_planta: '2026-202a' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 23, 82, 'EDIT', [{ anho_academico_planta: '2026-2028' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 23, 83, 'EDIT', [{ anho_academico_planta: '2026-2026' }], 'anho_academico_planta_format_KO'],

    ['plantas', 'anho_academico_planta', 24, 84, 'EDIT', [{ anho_academico_planta: '2026-2027' }], true],
    ['plantas', 'anho_academico_planta', 24, 85, 'EDIT', [{ anho_academico_planta: '2027-2028' }], true],

    // superficie total
    ['plantas', 'superficie_total_planta', 25, 86, 'EDIT', [{ superficie_total_planta: '0.0' }], 'superficie_total_planta_min_value_KO'],

    ['plantas', 'superficie_total_planta', 26, 87, 'EDIT', [{ superficie_total_planta: '100000.0' }], 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 26, 88, 'EDIT', [{ superficie_total_planta: '100000.01' }], 'superficie_total_planta_max_value_KO'],
    ['plantas', 'superficie_total_planta', 26, 89, 'EDIT', [{ superficie_total_planta: '100000.1' }], 'superficie_total_planta_max_value_KO'],

    ['plantas', 'superficie_total_planta', 27, 90, 'EDIT', [{ superficie_total_planta: '1,01' }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 27, 91, 'EDIT', [{ superficie_total_planta: '1.234' }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 27, 92, 'EDIT', [{ superficie_total_planta: "1'01" }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 27, 93, 'EDIT', [{ superficie_total_planta: "-0'01" }], 'superficie_total_planta_format_KO'],

    ['plantas', 'superficie_total_planta', 28, 94, 'EDIT', [{ superficie_total_planta: "0.01" }], true],
    ['plantas', 'superficie_total_planta', 28, 95, 'EDIT', [{ superficie_total_planta: "1.00" }], true],
    ['plantas', 'superficie_total_planta', 28, 96, 'EDIT', [{ superficie_total_planta: "99999.99" }], true],

    //superficie usable
    ['plantas', 'superficie_usable_planta', 29, 97, 'EDIT', [{ superficie_usable_planta: '0.0' }], 'superficie_usable_planta_min_value_KO'],

    ['plantas', 'superficie_usable_planta', 30, 98, 'EDIT', [{ superficie_usable_planta: '100000.0' }], 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 30, 99, 'EDIT', [{ superficie_usable_planta: '100000.01' }], 'superficie_usable_planta_max_value_KO'],
    ['plantas', 'superficie_usable_planta', 30, 100, 'EDIT', [{ superficie_usable_planta: '100000.1' }], 'superficie_usable_planta_max_value_KO'],

    ['plantas', 'superficie_usable_planta', 31, 101, 'EDIT', [{ superficie_usable_planta: '1,01' }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 31, 102, 'EDIT', [{ superficie_usable_planta: '1.234' }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 31, 103, 'EDIT', [{ superficie_usable_planta: "1'01" }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 31, 104, 'EDIT', [{ superficie_usable_planta: "-0'01" }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 32, 105, 'EDIT', [{ superficie_total_planta: '80', superficie_usable_planta: '100'}], 'superficie_usable_planta_format_KO'],
    
    ['plantas', 'superficie_usable_planta', 32, 106, 'EDIT', [{ superficie_usable_planta: "0.01" }], true],
    ['plantas', 'superficie_usable_planta', 32, 107, 'EDIT', [{ superficie_usable_planta: "1.00" }], true],
    ['plantas', 'superficie_usable_planta', 32, 108, 'EDIT', [{ superficie_usable_planta: "99999.99" }], true],
    ['plantas', 'superficie_usable_planta', 32, 109, 'EDIT', [{ superficie_total_planta: '100', superficie_usable_planta: '80' }], true],
    ['plantas', 'superficie_usable_planta', 32, 110, 'EDIT', [{ superficie_total_planta: '100', superficie_usable_planta: '100' }], true],

    // ==================== SEARCH ====================

    // nombre
    ['plantas', 'nombre_planta', 33, 111, 'SEARCH', [{ nombre_planta: 'P'.repeat(101) }], 'nombre_planta_max_size_KO'],
    ['plantas', 'nombre_planta', 33, 112, 'SEARCH', [{ nombre_planta: 'P'.repeat(102) }], 'nombre_planta_max_size_KO'],

    ['plantas', 'nombre_planta', 34, 113, 'SEARCH', [{ nombre_planta: 'Pl$' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 34, 114, 'SEARCH', [{ nombre_planta: 'Pl@' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 34, 115, 'SEARCH', [{ nombre_planta: 'Pl#' }], 'nombre_planta_format_KO'],
    ['plantas', 'nombre_planta', 34, 116, 'SEARCH', [{ nombre_planta: 'Pl_' }], 'nombre_planta_format_KO'],

    ['plantas', 'nombre_planta', 35, 117, 'SEARCH', [{ nombre_planta: '' }], true],
    ['plantas', 'nombre_planta', 35, 118, 'SEARCH', [{ nombre_planta: 'Pl' }], true],
    ['plantas', 'nombre_planta', 35, 119, 'SEARCH', [{ nombre_planta: 'Planta' }], true],
    ['plantas', 'nombre_planta', 35, 120, 'SEARCH', [{ nombre_planta: 'Planta 2' }], true],
    ['plantas', 'nombre_planta', 35, 121, 'SEARCH', [{ nombre_planta: 'P' }], true],

    // anho_academico_planta
    ['plantas', 'anho_academico_planta', 36, 122, 'SEARCH', [{ anho_academico_planta: '2026-2026-2028' }], 'anho_academico_planta_max_size_KO'],

    ['plantas', 'anho_academico_planta', 37, 123, 'SEARCH', [{ anho_academico_planta: '2026/2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 37, 124, 'SEARCH', [{ anho_academico_planta: '2026:2026' }], 'anho_academico_planta_format_KO'],
    ['plantas', 'anho_academico_planta', 37, 125, 'SEARCH', [{ anho_academico_planta: '2026-202a' }], 'anho_academico_planta_format_KO'],

    ['plantas', 'anho_academico_planta', 38, 126, 'SEARCH', [{ anho_academico_planta: '' }], true],
    ['plantas', 'anho_academico_planta', 38, 127, 'SEARCH', [{ anho_academico_planta: '19' }], true],
    ['plantas', 'anho_academico_planta', 38, 128, 'SEARCH', [{ anho_academico_planta: '1998' }], true],
    ['plantas', 'anho_academico_planta', 38, 129, 'SEARCH', [{ anho_academico_planta: '1998-' }], true],
    ['plantas', 'anho_academico_planta', 38, 130, 'SEARCH', [{ anho_academico_planta: '1998-2' }], true],
    ['plantas', 'anho_academico_planta', 38, 131, 'SEARCH', [{ anho_academico_planta: '1998-1999' }], true],
    ['plantas', 'anho_academico_planta', 38, 132, 'SEARCH', [{ anho_academico_planta: '1999-2000' }], true],
    ['plantas', 'anho_academico_planta', 38, 133, 'SEARCH', [{ anho_academico_planta: '2026-2026' }], true],
    ['plantas', 'anho_academico_planta', 38, 134, 'SEARCH', [{ anho_academico_planta: '2026-2028' }], true],

    // superficie total
    ['plantas', 'superficie_total_planta', 39, 135, 'SEARCH', [{ superficie_total_planta: '100000.00' }], 'superficie_total_planta_max_value_KO'],

    ['plantas', 'superficie_total_planta', 40, 136, 'SEARCH', [{ superficie_total_planta: '1,0' }], 'superficie_total_planta_format_KO'],
    ['plantas', 'superficie_total_planta', 40, 137, 'SEARCH', [{ superficie_total_planta: "1'0" }], 'superficie_total_planta_format_KO'],

    ['plantas', 'superficie_total_planta', 41, 138, 'SEARCH', [{ superficie_total_planta: '0' }], true],
    ['plantas', 'superficie_total_planta', 41, 139, 'SEARCH', [{ superficie_total_planta: '0.1' }], true],
    ['plantas', 'superficie_total_planta', 41, 140, 'SEARCH', [{ superficie_total_planta: '1' }], true],

    // superficie usable
    ['plantas', 'superficie_usable_planta', 42, 141, 'SEARCH', [{ superficie_usable_planta: '100000.00' }], 'superficie_usable_planta_max_value_KO'],

    ['plantas', 'superficie_usable_planta', 43, 142, 'SEARCH', [{ superficie_usable_planta: '1,0' }], 'superficie_usable_planta_format_KO'],
    ['plantas', 'superficie_usable_planta', 43, 143, 'SEARCH', [{ superficie_usable_planta: "1'0" }], 'superficie_usable_planta_format_KO'],

    ['plantas', 'superficie_usable_planta', 44, 144, 'SEARCH', [{ superficie_usable_planta: '0' }], true],
    ['plantas', 'superficie_usable_planta', 44, 145, 'SEARCH', [{ superficie_usable_planta: '0.1' }], true],
    ['plantas', 'superficie_usable_planta', 44, 146, 'SEARCH', [{ superficie_usable_planta: '1' }], true],   
);

let plantas_tests_files = Array();

let espacios_def_tests = Array(

    // ==================== ADD ====================

    // nombre
    ['espacios', 'nom_espacio', 'input', 1, 'cumple tamaño mínimo', 'ADD', 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 'input', 2, 'cumple tamaño máximo', 'ADD', 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 'input', 3, 'cumple formato', 'ADD', 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 'input', 4, 'es correcto', 'ADD', true],

    // anho_acad_espacio
    ['espacios', 'anho_acad_espacio', 'input', 5, 'cumple tamaño mínimo', 'ADD', 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 6, 'cumple tamaño máximo', 'ADD', 'anho_acad_espacio_max_size_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 7, 'cumple formato', 'ADD', 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 8, 'es correcto', 'ADD', true],

    // superf_espacio
    ['espacios', 'superf_espacio', 'input', 9, 'cumple valor mínimo', 'ADD', 'superf_espacio_min_value_KO'],
    ['espacios', 'superf_espacio', 'input', 10, 'cumple valor máximo', 'ADD', 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 'input', 11, 'cumple formato', 'ADD', 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 'input', 12, 'es correcto', 'ADD', true],

    // num_inventario
    ['espacios', 'num_invent_espacio', 'input', 13, 'cumple tamaño mínimo', 'ADD', 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 'input', 14, 'cumple tamaño máximo', 'ADD', 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 'input', 15, 'cumple formato', 'ADD', 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 'input', 16, 'es correcto', 'ADD', true],

    // num_ocupantes_max
    ['espacios', 'num_ocupantes_max_espacio', 'input', 17, 'cumple valor máximo', 'ADD', 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 'input', 18, 'cumple formato', 'ADD', 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 'input', 19, 'es correcto', 'ADD', true],

    // cat_espacio
    ['espacios', 'cat_espacio', 'select', 20, 'es una categoría válida', 'ADD', 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 'select', 21, 'es correcto', 'ADD', true],


    // ==================== EDIT ====================

    // nombre
    ['espacios', 'nom_espacio', 'input', 22, 'cumple tamaño mínimo', 'EDIT', 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 'input', 23, 'cumple tamaño máximo', 'EDIT', 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 'input', 24, 'cumple formato', 'EDIT', 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 'input', 25, 'es correcto', 'EDIT', true],

    // anho_acad_espacio
    ['espacios', 'anho_acad_espacio', 'input', 26, 'cumple tamaño mínimo', 'EDIT', 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 27, 'cumple tamaño máximo', 'EDIT', 'anho_acad_espacio_max_size_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 28, 'cumple formato', 'EDIT', 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 'input', 29, 'es correcto', 'EDIT', true],

    // superf_espacio
    ['espacios', 'superf_espacio', 'input', 30, 'cumple valor mínimo', 'EDIT', 'superf_espacio_min_value_KO'],
    ['espacios', 'superf_espacio', 'input', 31, 'cumple valor máximo', 'EDIT', 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 'input', 32, 'cumple formato', 'EDIT', 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 'input', 33, 'es correcto', 'EDIT', true],

    // num_inventario
    ['espacios', 'num_invent_espacio', 'input', 34, 'cumple tamaño mínimo', 'EDIT', 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 'input', 35, 'cumple tamaño máximo', 'EDIT', 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 'input', 36, 'cumple formato', 'EDIT', 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 'input', 37, 'es correcto', 'EDIT', true],

    // num_ocupantes_max
    ['espacios', 'num_ocupantes_max_espacio', 'input', 38, 'cumple valor máximo', 'EDIT', 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 'input', 39, 'cumple formato', 'EDIT', 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 'input', 40, 'es correcto', 'EDIT', true],

    // cat_espacio
    ['espacios', 'cat_espacio', 'select', 41, 'es una categoría válida', 'EDIT', 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 'select', 42, 'es correcto', 'EDIT', true]
);

let espacios_tests_fields = Array (
    
    // ==================== ADD ====================

    // nombre
    ['espacios', 'nom_espacio', 1, 1, 'ADD', [{ nom_espacio: '' }], 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 1, 2, 'ADD', [{ nom_espacio: 'E' }], 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 1, 3, 'ADD', [{ nom_espacio: 'Es' }], 'nom_espacio_min_size_KO'],

    ['espacios', 'nom_espacio', 2, 4, 'ADD', [{ nom_espacio: 'E'.repeat(101) }], 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 2, 5, 'ADD', [{ nom_espacio: 'E'.repeat(102) }], 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 2, 6, 'ADD', [{ nom_espacio: 'E'.repeat(103) }], 'nom_espacio_max_size_KO'],

    ['espacios', 'nom_espacio', 3, 7, 'ADD', [{ nom_espacio: 'Es$' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 8, 'ADD', [{ nom_espacio: 'Es&' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 9, 'ADD', [{ nom_espacio: 'Es%' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 10, 'ADD', [{ nom_espacio: 'Es@' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 11, 'ADD', [{ nom_espacio: 'Es#' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 12, 'ADD', [{ nom_espacio: 'Es_' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 3, 13, 'ADD', [{ nom_espacio: 'Es)' }], 'nom_espacio_format_KO'],

    ['espacios', 'nom_espacio', 4, 14, 'ADD', [{ nom_espacio: 'Esp' }], true],
    ['espacios', 'nom_espacio', 4, 15, 'ADD', [{ nom_espacio: 'Espa' }], true],
    ['espacios', 'nom_espacio', 4, 16, 'ADD', [{ nom_espacio: 'E'.repeat(99) }], true],
    ['espacios', 'nom_espacio', 4, 17, 'ADD', [{ nom_espacio: 'E'.repeat(100) }], true],
    ['espacios', 'nom_espacio', 4, 18, 'ADD', [{ nom_espacio: 'Espacio 1' }], true],

    // anho_acad_espacio
    ['espacios', 'anho_acad_espacio', 5, 19, 'ADD', [{ anho_acad_espacio: '2026' }], 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 5, 20, 'ADD', [{ anho_acad_espacio: '25-26' }], 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 5, 21, 'ADD', [{ anho_acad_espacio: '2026-26' }], 'anho_acad_espacio_min_size_KO'],

    ['espacios', 'anho_acad_espacio', 6, 22, 'ADD', [{ anho_acad_espacio: '2026-2027-2028' }], 'anho_acad_espacio_max_size_KO'],

    ['espacios', 'anho_acad_espacio', 7, 23, 'ADD', [{ anho_acad_espacio: '2025-2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 7, 24, 'ADD', [{ anho_acad_espacio: '2026/2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 7, 25, 'ADD', [{ anho_acad_espacio: '2026:2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 7, 26, 'ADD', [{ anho_acad_espacio: '2026-202a' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 7, 27, 'ADD', [{ anho_acad_espacio: '2026-2028' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 7, 28, 'ADD', [{ anho_acad_espacio: '2026-2026' }], 'anho_acad_espacio_format_KO'],

    ['espacios', 'anho_acad_espacio', 8, 29, 'ADD', [{ anho_acad_espacio: '2026-2027' }], true],
    ['espacios', 'anho_acad_espacio', 8, 30, 'ADD', [{ anho_acad_espacio: '2027-2028' }], true],

    // superf_espacio
    ['espacios', 'superf_espacio', 9, 31, 'ADD', [{ superf_espacio: '0.0' }], 'superf_espacio_min_value_KO'],

    ['espacios', 'superf_espacio', 10, 32, 'ADD', [{ superf_espacio: '100000.0' }], 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 10, 33, 'ADD', [{ superf_espacio: '100000.01' }], 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 10, 34, 'ADD', [{ superf_espacio: '100000.1' }], 'superf_espacio_max_value_KO'],

    ['espacios', 'superf_espacio', 11, 35, 'ADD', [{ superf_espacio: '1,01' }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 11, 36, 'ADD', [{ superf_espacio: '1.234' }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 11, 37, 'ADD', [{ superf_espacio: "1'01" }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 11, 38, 'ADD', [{ superf_espacio: "-0'01" }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 11, 39, 'ADD', [{ superficie_usable_planta: '3', superf_espacio: '4' }], 'superf_espacio_format_KO'],

    ['espacios', 'superf_espacio', 12, 40, 'ADD', [{ superf_espacio: "0.01" }], true],
    ['espacios', 'superf_espacio', 12, 41, 'ADD', [{ superf_espacio: "1.00" }], true],
    ['espacios', 'superf_espacio', 12, 42, 'ADD', [{ superf_espacio: "99999.99" }], true],
    ['espacios', 'superf_espacio', 12, 43, 'ADD', [{ superficie_usable_planta: '100', superf_espacio: '80' }], true],
    ['espacios', 'superf_espacio', 12, 44, 'ADD', [{ superficie_usable_planta: '100', superf_espacio: '100' }], true],

    // num_inventario
    ['espacios', 'num_invent_espacio', 13, 45, 'ADD', [{ num_invent_espacio: '1' }], 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 13, 46, 'ADD', [{ num_invent_espacio: '12' }], 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 13, 47, 'ADD', [{ num_invent_espacio: '12345678901' }], 'num_invent_espacio_min_size_KO'],

    ['espacios', 'num_invent_espacio', 14, 48, 'ADD', [{ num_invent_espacio: '1234567890123' }], 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 14, 49, 'ADD', [{ num_invent_espacio: '123456789012Q' }], 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 14, 50, 'ADD', [{ num_invent_espacio: 'ABCDEFGHIJKLM' }], 'num_invent_espacio_max_size_KO'],

    ['espacios', 'num_invent_espacio', 15, 51, 'ADD', [{ num_invent_espacio: '12345678901_' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 15, 52, 'ADD', [{ num_invent_espacio: '12345678901-' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 15, 53, 'ADD', [{ num_invent_espacio: '12345678901/' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 15, 54, 'ADD', [{ num_invent_espacio: '1234567890()' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 15, 55, 'ADD', [{ num_invent_espacio: '12345678901+' }], 'num_invent_espacio_format_KO'],
    
    ['espacios', 'num_invent_espacio', 16, 56, 'ADD', [{ num_invent_espacio: '123456789012' }], true],
    ['espacios', 'num_invent_espacio', 16, 57, 'ADD', [{ num_invent_espacio: 'ABCDEFGHIJKL' }], true],
    ['espacios', 'num_invent_espacio', 16, 58, 'ADD', [{ num_invent_espacio: 'A1B2D3E4F5G6' }], true],

    ['espacios', 'num_ocupantes_max_espacio', 17, 59, 'ADD', [{ num_ocupantes_max_espacio: '1001' }], 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 17, 60, 'ADD', [{ num_ocupantes_max_espacio: '1002' }], 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 17, 61, 'ADD', [{ num_ocupantes_max_espacio: '1003' }], 'num_ocupantes_max_espacio_max_value_KO'],

    ['espacios', 'num_ocupantes_max_espacio', 18, 62, 'ADD', [{ num_ocupantes_max_espacio: '1A' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 18, 63, 'ADD', [{ num_ocupantes_max_espacio: '1_' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 18, 64, 'ADD', [{ num_ocupantes_max_espacio: '1*' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 18, 65, 'ADD', [{ num_ocupantes_max_espacio: '1+' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 18, 66, 'ADD', [{ num_ocupantes_max_espacio: '1/' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 18, 67, 'ADD', [{ num_ocupantes_max_espacio: '1-' }], 'num_ocupantes_max_espacio_format_KO'],

    ['espacios', 'num_ocupantes_max_espacio', 19, 68, 'ADD', [{ num_ocupantes_max_espacio: '0' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 19, 69, 'ADD', [{ num_ocupantes_max_espacio: '1' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 19, 70, 'ADD', [{ num_ocupantes_max_espacio: '2' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 19, 71, 'ADD', [{ num_ocupantes_max_espacio: '998' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 19, 72, 'ADD', [{ num_ocupantes_max_espacio: '999' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 19, 73, 'ADD', [{ num_ocupantes_max_espacio: '1000' }], true],

    // cat_espacio
    ['espacios', 'cat_espacio', 20, 74, 'ADD', [{ cat_espacio: '' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 20, 75, 'ADD', [{ cat_espacio: 'Laboratorios' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 20, 76, 'ADD', [{ cat_espacio: 'Deportes' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 20, 77, 'ADD', [{ cat_espacio: 'Docencia ' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 20, 78, 'ADD', [{ cat_espacio: '1' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 20, 79, 'ADD', [{ cat_espacio: 'Investigacion' }], 'cat_espacio_valid_KO'],

    ['espacios', 'cat_espacio', 21, 80, 'ADD', [{ cat_espacio: 'Docencia' }], true],
    ['espacios', 'cat_espacio', 21, 81, 'ADD', [{ cat_espacio: 'Investigación' }], true],
    ['espacios', 'cat_espacio', 21, 82, 'ADD', [{ cat_espacio: 'Administración' }], true],
    ['espacios', 'cat_espacio', 21, 83, 'ADD', [{ cat_espacio: 'Servicios externos' }], true],
    ['espacios', 'cat_espacio', 21, 84, 'ADD', [{ cat_espacio: 'Infraestructura' }], true],

    // ==================== EDIT ====================

    // nombre
    ['espacios', 'nom_espacio', 22, 85, 'EDIT', [{ nom_espacio: '' }], 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 22, 86, 'EDIT', [{ nom_espacio: 'E' }], 'nom_espacio_min_size_KO'],
    ['espacios', 'nom_espacio', 22, 87, 'EDIT', [{ nom_espacio: 'Es' }], 'nom_espacio_min_size_KO'],

    ['espacios', 'nom_espacio', 23, 88, 'EDIT', [{ nom_espacio: 'E'.repeat(101) }], 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 23, 89, 'EDIT', [{ nom_espacio: 'E'.repeat(102) }], 'nom_espacio_max_size_KO'],
    ['espacios', 'nom_espacio', 23, 90, 'EDIT', [{ nom_espacio: 'E'.repeat(103) }], 'nom_espacio_max_size_KO'],

    ['espacios', 'nom_espacio', 24, 91, 'EDIT', [{ nom_espacio: 'Es$' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 92, 'EDIT', [{ nom_espacio: 'Es&' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 93, 'EDIT', [{ nom_espacio: 'Es%' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 94, 'EDIT', [{ nom_espacio: 'Es@' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 95, 'EDIT', [{ nom_espacio: 'Es#' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 96, 'EDIT', [{ nom_espacio: 'Es_' }], 'nom_espacio_format_KO'],
    ['espacios', 'nom_espacio', 24, 97, 'EDIT', [{ nom_espacio: 'Es)' }], 'nom_espacio_format_KO'],

    ['espacios', 'nom_espacio', 25, 98, 'EDIT', [{ nom_espacio: 'Esp' }], true],
    ['espacios', 'nom_espacio', 25, 99, 'EDIT', [{ nom_espacio: 'Espa' }], true],
    ['espacios', 'nom_espacio', 25, 100, 'EDIT', [{ nom_espacio: 'E'.repeat(99) }], true],
    ['espacios', 'nom_espacio', 25, 101, 'EDIT', [{ nom_espacio: 'E'.repeat(100) }], true],
    ['espacios', 'nom_espacio', 25, 102, 'EDIT', [{ nom_espacio: 'Espacio 1' }], true],

    // anho_acad_espacio
    ['espacios', 'anho_acad_espacio', 26, 103, 'EDIT', [{ anho_acad_espacio: '2026' }], 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 26, 104, 'EDIT', [{ anho_acad_espacio: '25-26' }], 'anho_acad_espacio_min_size_KO'],
    ['espacios', 'anho_acad_espacio', 26, 105, 'EDIT', [{ anho_acad_espacio: '2026-26' }], 'anho_acad_espacio_min_size_KO'],

    ['espacios', 'anho_acad_espacio', 27, 106, 'EDIT', [{ anho_acad_espacio: '2026-2027-2028' }], 'anho_acad_espacio_max_size_KO'],

    ['espacios', 'anho_acad_espacio', 28, 107, 'EDIT', [{ anho_acad_espacio: '2025-2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 28, 108, 'EDIT', [{ anho_acad_espacio: '2026/2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 28, 109, 'EDIT', [{ anho_acad_espacio: '2026:2026' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 28, 110, 'EDIT', [{ anho_acad_espacio: '2026-202a' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 28, 111, 'EDIT', [{ anho_acad_espacio: '2026-2028' }], 'anho_acad_espacio_format_KO'],
    ['espacios', 'anho_acad_espacio', 28, 112, 'EDIT', [{ anho_acad_espacio: '2026-2026' }], 'anho_acad_espacio_format_KO'],

    ['espacios', 'anho_acad_espacio', 29, 113, 'EDIT', [{ anho_acad_espacio: '2026-2027' }], true],
    ['espacios', 'anho_acad_espacio', 29, 114, 'EDIT', [{ anho_acad_espacio: '2027-2028' }], true],

    // superf_espacio
    ['espacios', 'superf_espacio', 30, 115, 'EDIT', [{ superf_espacio: '0.0' }], 'superf_espacio_min_value_KO'],

    ['espacios', 'superf_espacio', 31, 116, 'EDIT', [{ superf_espacio: '100000.0' }], 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 31, 117, 'EDIT', [{ superf_espacio: '100000.01' }], 'superf_espacio_max_value_KO'],
    ['espacios', 'superf_espacio', 31, 118, 'EDIT', [{ superf_espacio: '100000.1' }], 'superf_espacio_max_value_KO'],

    ['espacios', 'superf_espacio', 32, 119, 'EDIT', [{ superf_espacio: '1,01' }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 32, 120, 'EDIT', [{ superf_espacio: '1.234' }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 32, 121, 'EDIT', [{ superf_espacio: "1'01" }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 32, 122, 'EDIT', [{ superf_espacio: "-0'01" }], 'superf_espacio_format_KO'],
    ['espacios', 'superf_espacio', 32, 123, 'EDIT', [{ superficie_usable_planta: '3', superf_espacio: '4' }], 'superf_espacio_format_KO'],

    ['espacios', 'superf_espacio', 33, 124, 'EDIT', [{ superf_espacio: "0.01" }], true],
    ['espacios', 'superf_espacio', 33, 125, 'EDIT', [{ superf_espacio: "1.00" }], true],
    ['espacios', 'superf_espacio', 33, 126, 'EDIT', [{ superf_espacio: "99999.99" }], true],
    ['espacios', 'superf_espacio', 33, 127, 'EDIT', [{ superficie_usable_planta: '100', superf_espacio: '80' }], true],
    ['espacios', 'superf_espacio', 33, 128, 'EDIT', [{ superficie_usable_planta: '100', superf_espacio: '100' }], true],

    // num_inventario
    ['espacios', 'num_invent_espacio', 34, 129, 'EDIT', [{ num_invent_espacio: '1' }], 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 34, 130, 'EDIT', [{ num_invent_espacio: '12' }], 'num_invent_espacio_min_size_KO'],
    ['espacios', 'num_invent_espacio', 34, 131, 'EDIT', [{ num_invent_espacio: '12345678901' }], 'num_invent_espacio_min_size_KO'],

    ['espacios', 'num_invent_espacio', 35, 132, 'EDIT', [{ num_invent_espacio: '1234567890123' }], 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 35, 133, 'EDIT', [{ num_invent_espacio: '123456789012Q' }], 'num_invent_espacio_max_size_KO'],
    ['espacios', 'num_invent_espacio', 35, 134, 'EDIT', [{ num_invent_espacio: 'ABCDEFGHIJKLM' }], 'num_invent_espacio_max_size_KO'],

    ['espacios', 'num_invent_espacio', 36, 135, 'EDIT', [{ num_invent_espacio: '12345678901_' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 36, 136, 'EDIT', [{ num_invent_espacio: '12345678901-' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 36, 137, 'EDIT', [{ num_invent_espacio: '12345678901/' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 36, 138, 'EDIT', [{ num_invent_espacio: '1234567890()' }], 'num_invent_espacio_format_KO'],
    ['espacios', 'num_invent_espacio', 36, 139, 'EDIT', [{ num_invent_espacio: '12345678901+' }], 'num_invent_espacio_format_KO'],
    
    ['espacios', 'num_invent_espacio', 37, 140, 'EDIT', [{ num_invent_espacio: '123456789012' }], true],
    ['espacios', 'num_invent_espacio', 37, 141, 'EDIT', [{ num_invent_espacio: 'ABCDEFGHIJKL' }], true],
    ['espacios', 'num_invent_espacio', 37, 142, 'EDIT', [{ num_invent_espacio: 'A1B2D3E4F5G6' }], true],

    ['espacios', 'num_ocupantes_max_espacio', 38, 143, 'EDIT', [{ num_ocupantes_max_espacio: '1001' }], 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 38, 144, 'EDIT', [{ num_ocupantes_max_espacio: '1002' }], 'num_ocupantes_max_espacio_max_value_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 38, 145, 'EDIT', [{ num_ocupantes_max_espacio: '1003' }], 'num_ocupantes_max_espacio_max_value_KO'],

    ['espacios', 'num_ocupantes_max_espacio', 39, 146, 'EDIT', [{ num_ocupantes_max_espacio: '1A' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 39, 147, 'EDIT', [{ num_ocupantes_max_espacio: '1_' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 39, 148, 'EDIT', [{ num_ocupantes_max_espacio: '1*' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 39, 149, 'EDIT', [{ num_ocupantes_max_espacio: '1+' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 39, 150, 'EDIT', [{ num_ocupantes_max_espacio: '1/' }], 'num_ocupantes_max_espacio_format_KO'],
    ['espacios', 'num_ocupantes_max_espacio', 39, 151, 'EDIT', [{ num_ocupantes_max_espacio: '1-' }], 'num_ocupantes_max_espacio_format_KO'],

    ['espacios', 'num_ocupantes_max_espacio', 40, 152, 'EDIT', [{ num_ocupantes_max_espacio: '0' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 40, 153, 'EDIT', [{ num_ocupantes_max_espacio: '1' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 40, 154, 'EDIT', [{ num_ocupantes_max_espacio: '2' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 40, 155, 'EDIT', [{ num_ocupantes_max_espacio: '998' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 40, 156, 'EDIT', [{ num_ocupantes_max_espacio: '999' }], true],
    ['espacios', 'num_ocupantes_max_espacio', 40, 157, 'EDIT', [{ num_ocupantes_max_espacio: '1000' }], true],

    // cat_espacio
    ['espacios', 'cat_espacio', 41, 158, 'EDIT', [{ cat_espacio: '' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 41, 159, 'EDIT', [{ cat_espacio: 'Laboratorios' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 41, 160, 'EDIT', [{ cat_espacio: 'Deportes' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 41, 161, 'EDIT', [{ cat_espacio: 'Docencia ' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 41, 162, 'EDIT', [{ cat_espacio: '1' }], 'cat_espacio_valid_KO'],
    ['espacios', 'cat_espacio', 41, 163, 'EDIT', [{ cat_espacio: 'Investigacion' }], 'cat_espacio_valid_KO'],

    ['espacios', 'cat_espacio', 42, 164, 'EDIT', [{ cat_espacio: 'Docencia' }], true],
    ['espacios', 'cat_espacio', 42, 165, 'EDIT', [{ cat_espacio: 'Investigación' }], true],
    ['espacios', 'cat_espacio', 42, 166, 'EDIT', [{ cat_espacio: 'Administración' }], true],
    ['espacios', 'cat_espacio', 42, 167, 'EDIT', [{ cat_espacio: 'Servicios externos' }], true],
    ['espacios', 'cat_espacio', 42, 168, 'EDIT', [{ cat_espacio: 'Infraestructura' }], true]
);

let espacios_tests_files = Array();
