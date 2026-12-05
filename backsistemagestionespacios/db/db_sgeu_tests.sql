
-- ================================================================================================
-- Script SQL para la Base de Datos MySQL del Sistema de Gestión de Espacios Universitarios
-- ================================================================================================
USE `4800965_sgeu`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------------------------------------
-- DROPS
-- ---------------------------------------------------------------------------------------------------
DROP TABLE IF EXISTS ocupa;
DROP TABLE IF EXISTS ocupante;
DROP TABLE IF EXISTS espacio;
DROP TABLE IF EXISTS facultad;
DROP TABLE IF EXISTS planta;
DROP TABLE IF EXISTS tiene_permiso;
DROP TABLE IF EXISTS funcionalidad;
DROP TABLE IF EXISTS accion;
DROP TABLE IF EXISTS gestor_edificio;
DROP TABLE IF EXISTS usuario;
DROP TABLE IF EXISTS grupo_usuarios;
DROP TABLE IF EXISTS edificio;

SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------------------------------------
-- CREATE TABLES
-- ---------------------------------------------------------------------------------------------------

-- =================================================
--              INFRAESTRUCTURA
-- =================================================

CREATE TABLE edificio (
    id_edificio         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom_edificio        VARCHAR(100) NOT NULL,
    dir_edificio        VARCHAR(255) NOT NULL,
    tel_edificio        VARCHAR(15),
    anho_acad_edificio  CHAR(9)      NOT NULL,

    CONSTRAINT pk_edificio         PRIMARY KEY (id_edificio),
    CONSTRAINT uq_edificio_id_anho UNIQUE (id_edificio, anho_acad_edificio)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE planta (
    id_edificio       INT UNSIGNED  NOT NULL,
    id_planta         INT UNSIGNED  NOT NULL,
    nom_planta        VARCHAR(50)   NOT NULL,
    superf_total      DECIMAL(10,2) NOT NULL,
    superf_usable     DECIMAL(10,2) NOT NULL,
    anho_acad_planta  CHAR(9)       NOT NULL,

    CONSTRAINT pk_planta PRIMARY KEY (id_edificio, id_planta),

    CONSTRAINT fk_planta_edificio FOREIGN KEY (id_edificio) REFERENCES edificio (id_edificio) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT ck_planta_superf CHECK (superf_usable <= superf_total)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE facultad (
    id_facultad         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom_facultad        VARCHAR(100) NOT NULL,
    anho_acad_facultad  CHAR(9)      NOT NULL,

    CONSTRAINT pk_facultad PRIMARY KEY (id_facultad)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- =================================================
--      USUARIOS, GRUPO DE USUARIOS, PERMISOS
-- =================================================
CREATE TABLE grupo_usuarios (
    id_grupo    INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom_grupo   VARCHAR(50)  NOT NULL,
    desc_grupo  VARCHAR(255),

    CONSTRAINT pk_grupo     PRIMARY KEY (id_grupo),

    CONSTRAINT uq_grupo_nom UNIQUE (nom_grupo)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE usuario (
    id_usuario      INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    nom_usuario     VARCHAR(50)   NOT NULL,
    apell_usuario   VARCHAR(100)  NOT NULL,
    email           VARCHAR(100)  NOT NULL,
    pass            VARCHAR(255)  NOT NULL,
    telefono        VARCHAR(15),
    dni             CHAR(9)       NOT NULL,
    fech_nacimiento DATE,
    activo_usuario  TINYINT(1)    NOT NULL DEFAULT 1,
    id_grupo        INT UNSIGNED  NOT NULL,

    CONSTRAINT pk_usuario       PRIMARY KEY (id_usuario),
    
    CONSTRAINT uq_usuario_email     UNIQUE (email),
    CONSTRAINT uq_usuario_dni       UNIQUE (dni),
    CONSTRAINT fk_usuario_grupo     FOREIGN KEY (id_grupo) REFERENCES grupo_usuarios (id_grupo) ON DELETE CASCADE ON UPDATE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE gestor_edificio (
    id_edificio        INT UNSIGNED NOT NULL,
    id_usuario         INT UNSIGNED NOT NULL,
    anho_acad_edificio CHAR(9) NOT NULL,

    CONSTRAINT pk_gestor_edificio PRIMARY KEY (id_edificio, id_usuario, anho_acad_edificio),

    -- Un gestor no puede gestionar dos edificios del mismo año.
    CONSTRAINT uq_gestor_anho               UNIQUE (id_usuario, anho_acad_edificio),
    CONSTRAINT fk_gestor_edificio_edificio  FOREIGN KEY (id_edificio, anho_acad_edificio) REFERENCES edificio (id_edificio, anho_acad_edificio) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_gestor_edificio_usuario   FOREIGN KEY (id_usuario) REFERENCES usuario (id_usuario) ON DELETE CASCADE ON UPDATE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE accion (
    id_accion   INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom_accion  VARCHAR(50)  NOT NULL,
    desc_accion VARCHAR(255),

    CONSTRAINT pk_accion     PRIMARY KEY (id_accion),

    CONSTRAINT uq_accion_nom UNIQUE (nom_accion)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE funcionalidad (
    id_func     INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom_func    VARCHAR(50)  NOT NULL,
    desc_func   VARCHAR(255),

    CONSTRAINT pk_funcionalidad     PRIMARY KEY (id_func),

    CONSTRAINT uq_funcionalidad_nom UNIQUE (nom_func)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE tiene_permiso (
    id_grupo    INT UNSIGNED NOT NULL,
    id_accion   INT UNSIGNED NOT NULL,
    id_func     INT UNSIGNED NOT NULL,

    CONSTRAINT pk_tiene_permiso PRIMARY KEY (id_grupo, id_accion, id_func),

    CONSTRAINT fk_permiso_grupo FOREIGN KEY (id_grupo) REFERENCES grupo_usuarios (id_grupo) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_permiso_func FOREIGN KEY (id_func) REFERENCES funcionalidad (id_func) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_permiso_accion FOREIGN KEY (id_accion) REFERENCES accion (id_accion) ON DELETE CASCADE ON UPDATE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- =================================================
--                      ESPACIOS
-- =================================================

CREATE TABLE espacio (
    id_espacio          INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    nom_espacio         VARCHAR(100)  NOT NULL,
    superf_espacio      DECIMAL(10,2) NOT NULL,
    num_invent_espacio  VARCHAR(30)   NOT NULL,
    num_ocupantes_max   INT UNSIGNED  NOT NULL,
    cat_espacio         VARCHAR(50)   NOT NULL,
    anho_acad_espacio   CHAR(9)       NOT NULL,
    id_edificio         INT UNSIGNED  NOT NULL,
    id_planta           INT UNSIGNED  NOT NULL,
    id_facultad         INT UNSIGNED  NULL,
    id_gestor           INT UNSIGNED  NULL,

    CONSTRAINT pk_espacio          PRIMARY KEY (id_espacio),

    CONSTRAINT fk_espacio_planta   FOREIGN KEY (id_edificio, id_planta) REFERENCES planta (id_edificio, id_planta) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_espacio_facultad FOREIGN KEY (id_facultad) REFERENCES facultad (id_facultad) ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_espacio_gestor   FOREIGN KEY (id_gestor)   REFERENCES usuario (id_usuario)   ON DELETE SET NULL ON UPDATE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE ocupante (
    tipo_ocupante VARCHAR(50) PRIMARY KEY
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

CREATE TABLE ocupa (
    id_ocupa INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    tipo_ocupante VARCHAR(50) NOT NULL,
    id_espacio INT UNSIGNED NOT NULL,
    hrs_ocupacion DECIMAL(5,2) NOT NULL,
    num_dias_ocupacion INT UNSIGNED NOT NULL,

    FOREIGN KEY (tipo_ocupante) REFERENCES ocupante(tipo_ocupante) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (id_espacio) REFERENCES espacio(id_espacio) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- ---------------------------------------------------------------------------------------------------
-- INSERT TABLES
-- ---------------------------------------------------------------------------------------------------

-- =================================================
--      USUARIOS, GRUPO DE USUARIOS, PERMISOS
-- =================================================
INSERT INTO grupo_usuarios (id_grupo, nom_grupo, desc_grupo) VALUES
    (1, 'ADMIN', 'Administradores de sistema con acceso total'),
    (2, 'GESTOR', 'Usuario responsable de un edificio'),
    (3, 'LECTOR', 'Usuario común con permisos de lectura');

INSERT INTO usuario (id_usuario, nom_usuario, apell_usuario, email, pass, telefono, dni, fech_nacimiento, activo_usuario, id_grupo) VALUES
    (1, 'admin', 'admin admin', 'admin@uvigo.es', MD5('admin'), '988752698', '11111111H', '1995-04-30', 1, 1);

INSERT INTO accion (id_accion, nom_accion, desc_accion) VALUES
    (1, 'SHOW ALL', 'Acción para mostrar todo el contenido de una entidad'),
    (2, 'ADD', 'Acción para añadir contenido a una entidad'),
    (3, 'EDIT', 'Acción para editar el contenido de una entidad'),
    (4, 'DELETE', 'Acción para eliminar el contenido de una entidad'),
    (5, 'SHOW', 'Acción para mostrar contenido de una entidad'),
    (6, 'SEARCH', 'Acción para buscar un campo de una entidad'),
    (7, 'MANAGE', 'Acción para gestionar una instancia concreta de la entidad');

INSERT INTO funcionalidad (id_func, nom_func, desc_func) VALUES
    (1, 'USER', 'Acciones especificas para un usuario'),
    (2, 'FACULTAD', 'Acciones especificas para una facultad'),
    (3, 'EDIFICIO', 'Acciones especificas para un edificio'),
    (4, 'PLANTA', 'Acciones especificas para una planta'),
    (5, 'ESPACIO', 'Acciones especificas para un espacio'),
    (6, 'TEST', 'Acciones especificas para unas pruebas');

INSERT INTO ocupante (tipo_ocupante) VALUES
    ('Docente'),
    ('Investigador'),
    ('Externo'),
    ('Administración');

INSERT INTO tiene_permiso (id_grupo, id_accion, id_func) VALUES
    -- ADMIN
    (1, 1, 1), (1, 1, 2), (1, 1, 3), (1, 1, 4), (1, 1, 5), (1, 1, 6),
    (1, 2, 1), (1, 2, 2), (1, 2, 3), (1, 2, 4), (1, 2, 5),
    (1, 3, 1), (1, 3, 2), (1, 3, 3), (1, 3, 4), (1, 3, 5),
    (1, 4, 1), (1, 4, 2), (1, 4, 3), (1, 4, 4), (1, 4, 5),
    (1, 5, 1), (1, 5, 2), (1, 5, 3), (1, 5, 4), (1, 5, 5),
    (1, 6, 1), (1, 6, 2), (1, 6, 3), (1, 6, 4), (1, 6, 5),
    -- GESTOR
    (2, 1, 2), (2, 1, 3), (2, 1, 4), (2, 1, 5),
    (2, 5, 2), (2, 5, 3), (2, 5, 4), (2, 5, 5),
    (2, 6, 2), (2, 6, 3), (2, 6, 4), (2, 6, 5),
    (2, 7, 1), (2, 7, 3), (2, 7, 4), (2, 7, 5),
    -- LECTOR
    (3, 1, 2), (3, 1, 3), (3, 1, 4), (3, 1, 5),
    (3, 5, 2), (3, 5, 3), (3, 5, 4), (3, 5, 5),
    (3, 6, 2), (3, 6, 3), (3, 6, 4), (3, 6, 5),
    (3, 7, 1);

-- =================================================
--              INFRAESTRUCTURA
-- =================================================
INSERT INTO edificio (id_edificio, nom_edificio, dir_edificio, tel_edificio, anho_acad_edificio) VALUES
    (29,  'Edificio 3',  'Hola',        '123456789', '2029-2030'),
    (31,  'Edificio 3',  'Hola',        '123456789', '2030-2031'),
    (32,  'David',       'asasasasasa', '123456789', '2026-2027'),
    (33,  'asasasa',     'zdsdsd',      '122222222', '2026-2027'),
    (34,  'asasasa',     'zdsdsd',      '122222222', '2027-2028'),
    (35,  'Edificio 2',  'hasash',      '123456789', '2029-2030'),
    (83,  'asasasa',     'zdsdsd',      '122222222', '2028-2029'),
    (167, 'Edificio 3',  'Hola',        '123456789', '2031-2032'),
    (168, 'Edificio 3',  'Hola',        '123456789', '2040-2041'),
    (169, 'Edificio 2',  'hasash',      '123456789', '2040-2041'),
    (181, 'Edificiooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo', 'asas', '', '2026-2027'),
    (182, 'Edificio 3',  'Hola',        '123456789', '2031-2032'),
    (183, 'David',       'asasasasasa', '123456789', '2027-2028');

INSERT INTO planta (id_edificio, id_planta, nom_planta, superf_total, superf_usable, anho_acad_planta) VALUES
    (29,  1, 'asasas',   12.00,    11.76,   '2029-2030'),
    (29,  2, 'asasa',    12121.00, 1212.00, '2029-2030'),
    (29,  3, 'planta 3', 12.00,    12.00,   '2029-2030'),
    (31,  1, 'asassa',   1212.00,  12.00,   '2030-2031'),
    (32,  1, 'asasas',   1212.00,  12.00,   '2026-2027'),
    (181, 1, 'asassa',   12.00,    12.00,   '2026-2027'),
    (183, 1, 'asasas',   1212.00,  12.00,   '2027-2028');

INSERT INTO facultad (id_facultad, nom_facultad, anho_acad_facultad) VALUES
    (234, 'Facultad',   '2026-2027'),
    (235, 'Facultadd',  '2026-2027'),
    (236, 'Facultaddd', '2026-2027'),
    (237, 'Facultadd',  '2027-2028'),
    (238, 'Facultadd',  '2028-2029'),
    (239, 'Facultad',   '2027-2028'),
    (240, 'Facultadd',  '2027-2028'),
    (241, 'Facultaddd', '2027-2028'),
    (242, 'Facultadd',  '2029-2030'),
    (243, 'Facultadd',  '2029-2030'),
    (244, 'Facultad',   '2027-2028'),
    (245, 'Facultadd',  '2027-2028'),
    (246, 'Facultaddd', '2027-2028'),
    (247, 'Facultadd',  '2040-2041'),
    (248, 'Facultad',   '2040-2041'),
    (249, 'Facultadd',  '2040-2041'),
    (250, 'Facultadd',  '2042-2043'),
    (251, 'Facultad',   '2042-2043'),
    (252, 'Facultadd',  '2042-2043');

-- Gestores de edificio (en el hosting estaban como usuario.id_edificio)
INSERT INTO gestor_edificio (id_edificio, id_usuario, anho_acad_edificio) VALUES
    (183, 551, '2027-2028'),
    (83,  568, '2028-2029');
