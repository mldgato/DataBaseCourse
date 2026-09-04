-- =====================================================================
--  PROYECTO UNIDAD 1  ·  "Clínica Vitalis"
--  Script de ARRANQUE (andamiaje guiado) para MySQL 8.x
-- ---------------------------------------------------------------------
--  Este archivo crea la base y varias tablas ya resueltas, con
--  comentarios que explican cada decisión de diseño. Tu trabajo es
--  COMPLETAR los bloques marcados como  -- TODO  aplicando lo aprendido
--  en la Unidad 1, y luego ejecutar todo en MySQL.
--
--  Cómo ejecutarlo (ver el apéndice del enunciado):
--    MySQL Workbench:  abre este archivo y pulsa el rayo (Run).
--    Línea de comandos:  mysql -u root -p < arranque.sql
-- =====================================================================

-- 1) Crear la base de datos y usarla
DROP DATABASE IF EXISTS clinica_vitalis;
CREATE DATABASE clinica_vitalis CHARACTER SET utf8mb4;   -- utf8mb4 = Unicode (acentos, ñ, emojis)
USE clinica_vitalis;

-- =====================================================================
--  TABLAS RESUELTAS (léelas: son tu modelo a seguir)
-- =====================================================================

-- Entidad "especialidad" (Cardiología, Pediatría, ...)
-- id_especialidad: clave SUSTITUTA autoincremental (1.2).
CREATE TABLE especialidades (
    id_especialidad  INT           AUTO_INCREMENT PRIMARY KEY,
    nombre           VARCHAR(60)   NOT NULL UNIQUE          -- texto de largo variable (1.3)
) ENGINE=InnoDB;   -- InnoDB es obligatorio para usar claves foráneas

-- Entidad "médico"
CREATE TABLE medicos (
    id_medico    INT          AUTO_INCREMENT PRIMARY KEY,
    nombre       VARCHAR(80)  NOT NULL,
    colegiado    CHAR(8)      UNIQUE,        -- código de largo FIJO -> CHAR (1.3)
    telefono     VARCHAR(20),
    activo       BOOLEAN      DEFAULT TRUE   -- dato de dos estados -> booleano (1.3)
) ENGINE=InnoDB;

-- Entidad "paciente"  (contiene datos sensibles: pensarás su protección en la tarea 6)
CREATE TABLE pacientes (
    id_paciente       INT           AUTO_INCREMENT PRIMARY KEY,
    nombre            VARCHAR(80)   NOT NULL,
    fecha_nacimiento  DATE,                       -- solo fecha -> DATE (1.3)
    telefono          VARCHAR(20),
    email             VARCHAR(120)
) ENGINE=InnoDB;

-- Entidad "cita": relaciona un paciente con un médico (dos relaciones 1:N, 1.4)
CREATE TABLE citas (
    id_cita      INT           AUTO_INCREMENT PRIMARY KEY,
    id_paciente  INT           NOT NULL,          -- clave foránea (1.4)
    id_medico    INT           NOT NULL,          -- clave foránea (1.4)
    fecha_hora   DATETIME      NOT NULL,          -- fecha y hora juntas -> DATETIME (1.3)
    motivo       VARCHAR(200),
    diagnostico  TEXT,                            -- dato sensible
    costo        DECIMAL(8,2),                    -- dinero -> DECIMAL exacto (1.3)
    estado       VARCHAR(20)   DEFAULT 'programada',
    -- Integridad referencial (1.4): la cita debe apuntar a paciente y médico existentes
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico)   REFERENCES medicos(id_medico)
) ENGINE=InnoDB;

-- =====================================================================
--  TODO 1 (Objetivo 1.4) — Relación MUCHOS A MUCHOS
--  Un médico puede tener varias especialidades y una especialidad la
--  tienen varios médicos. Crea la TABLA PUENTE 'medico_especialidad'
--  con clave primaria COMPUESTA y dos claves foráneas.
--  Pista: PRIMARY KEY (id_medico, id_especialidad)
-- =====================================================================
-- CREATE TABLE medico_especialidad (
--     ...
-- ) ENGINE=InnoDB;


-- =====================================================================
--  TODO 2 (Objetivo 1.6) — Contraseñas con HASHING
--  Crea la tabla 'usuarios_sistema' para el personal que entra al
--  sistema. La contraseña NUNCA se guarda en texto claro: se guarda su
--  HASH. Usa una columna password_hash CHAR(64) (un hash SHA-256 en
--  hexadecimal ocupa 64 caracteres).
-- =====================================================================
-- CREATE TABLE usuarios_sistema (
--     ...
-- ) ENGINE=InnoDB;


-- =====================================================================
--  TODO 3 (Objetivo 1.6) — Control de acceso con ROL y MÍNIMO PRIVILEGIO
--  Recepción solo debe poder AGENDAR y CONSULTAR citas y CONSULTAR
--  pacientes y médicos. NO debe poder borrar nada ni ver el diagnóstico.
--  Completa las instrucciones (DCL):
-- =====================================================================
-- CREATE ROLE 'rol_recepcion';
-- GRANT SELECT, INSERT ON clinica_vitalis.citas      TO 'rol_recepcion';
-- GRANT SELECT (id_paciente, nombre, telefono) ON clinica_vitalis.pacientes TO 'rol_recepcion';  -- sin datos de más
-- GRANT SELECT ON clinica_vitalis.medicos            TO 'rol_recepcion';
-- CREATE USER 'recepcion1'@'localhost' IDENTIFIED BY 'CambiaEstaClave!';
-- GRANT 'rol_recepcion' TO 'recepcion1'@'localhost';
-- SET DEFAULT ROLE ALL TO 'recepcion1'@'localhost';


-- =====================================================================
--  Verificación rápida (ejecuta después de completar los TODO):
--    SHOW TABLES;
--    DESCRIBE citas;
--  Y no olvides tu RESPALDO (tarea 6) desde la línea de comandos:
--    mysqldump -u root -p clinica_vitalis > respaldo_clinica.sql
-- =====================================================================
