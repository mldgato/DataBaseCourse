-- =====================================================================
--  PROYECTO UNIDAD 1  ·  "Clínica Vitalis"
--  SOLUCIÓN DE REFERENCIA (para el docente) · MySQL 8.x
--  Incluye el esquema completo (con los TODO resueltos), datos de
--  ejemplo, el control de acceso y notas de protección.
-- =====================================================================

DROP DATABASE IF EXISTS clinica_vitalis;
CREATE DATABASE clinica_vitalis CHARACTER SET utf8mb4;
USE clinica_vitalis;

-- ---------- Esquema (normalizado a 3FN) ----------
CREATE TABLE especialidades (
    id_especialidad  INT          AUTO_INCREMENT PRIMARY KEY,
    nombre           VARCHAR(60)  NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE medicos (
    id_medico   INT          AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(80)  NOT NULL,
    colegiado   CHAR(8)      UNIQUE,
    telefono    VARCHAR(20),
    activo      BOOLEAN      DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE pacientes (
    id_paciente       INT          AUTO_INCREMENT PRIMARY KEY,
    nombre            VARCHAR(80)  NOT NULL,
    fecha_nacimiento  DATE,
    telefono          VARCHAR(20),
    email             VARCHAR(120)
) ENGINE=InnoDB;

CREATE TABLE citas (
    id_cita      INT          AUTO_INCREMENT PRIMARY KEY,
    id_paciente  INT          NOT NULL,
    id_medico    INT          NOT NULL,
    fecha_hora   DATETIME     NOT NULL,
    motivo       VARCHAR(200),
    diagnostico  TEXT,
    costo        DECIMAL(8,2),
    estado       VARCHAR(20)  DEFAULT 'programada',
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico)   REFERENCES medicos(id_medico)
) ENGINE=InnoDB;

-- TODO 1 resuelto: relación N:M médico-especialidad con clave compuesta
CREATE TABLE medico_especialidad (
    id_medico        INT NOT NULL,
    id_especialidad  INT NOT NULL,
    PRIMARY KEY (id_medico, id_especialidad),
    FOREIGN KEY (id_medico)       REFERENCES medicos(id_medico),
    FOREIGN KEY (id_especialidad) REFERENCES especialidades(id_especialidad)
) ENGINE=InnoDB;

-- TODO 2 resuelto: usuarios del sistema con contraseña en HASH
CREATE TABLE usuarios_sistema (
    id_usuario      INT          AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario  VARCHAR(40)  NOT NULL UNIQUE,
    password_hash   CHAR(64)     NOT NULL          -- SHA-256 en hexadecimal (64 caracteres)
) ENGINE=InnoDB;

-- ---------- Datos de ejemplo ----------
INSERT INTO especialidades (nombre) VALUES ('Cardiología'), ('Pediatría'), ('Dermatología');

INSERT INTO medicos (nombre, colegiado, telefono, activo) VALUES
  ('Dra. Ana López',  'MED00123', '5551-1000', TRUE),
  ('Dr. Bruno Díaz',  'MED00456', '5551-2000', TRUE),
  ('Dra. Carla Ruiz', 'MED00789', '5551-3000', FALSE);

INSERT INTO medico_especialidad (id_medico, id_especialidad) VALUES
  (1, 1), (1, 2),   -- Ana: Cardiología y Pediatría (N:M)
  (2, 3),           -- Bruno: Dermatología
  (3, 2);           -- Carla: Pediatría

INSERT INTO pacientes (nombre, fecha_nacimiento, telefono, email) VALUES
  ('María Gómez', '1990-04-12', '5552-1111', 'maria@correo.com'),
  ('Luis Toc',    '1985-11-30', '5552-2222', NULL),
  ('Sara Cano',   '2001-07-05', '5552-3333', 'sara@correo.com');

INSERT INTO citas (id_paciente, id_medico, fecha_hora, motivo, diagnostico, costo, estado) VALUES
  (1, 1, '2025-09-10 09:00:00', 'Chequeo cardíaco', 'Presión normal', 350.00, 'atendida'),
  (2, 2, '2025-09-10 10:30:00', 'Revisión de piel', NULL,             250.00, 'programada'),
  (3, 1, '2025-09-11 08:15:00', 'Control pediátrico', 'Sano',          200.00, 'atendida');

-- Ejemplo de HASH (SHA-256) para una contraseña. La app calcula el hash;
-- aquí se muestra el concepto con la función de MySQL:
INSERT INTO usuarios_sistema (nombre_usuario, password_hash)
VALUES ('recepcion1', SHA2('CambiaEstaClave!', 256));

-- =====================================================================
--  CONTROL DE ACCESO (Objetivo 1.6) — mínimo privilegio con ROL
--  Recepción: agenda y consulta citas; consulta datos básicos de
--  pacientes y médicos; NO borra y NO ve el diagnóstico ni el costo.
-- =====================================================================
CREATE ROLE 'rol_recepcion';
GRANT SELECT, INSERT ON clinica_vitalis.citas TO 'rol_recepcion';
-- Permiso a nivel de COLUMNA: recepción no ve diagnóstico ni costo (enmascaramiento por diseño)
GRANT SELECT (id_paciente, nombre, telefono) ON clinica_vitalis.pacientes TO 'rol_recepcion';
GRANT SELECT ON clinica_vitalis.medicos TO 'rol_recepcion';

CREATE USER 'recepcion1'@'localhost' IDENTIFIED BY 'CambiaEstaClave!';
GRANT 'rol_recepcion' TO 'recepcion1'@'localhost';
SET DEFAULT ROLE ALL TO 'recepcion1'@'localhost';

-- Para retirar un permiso (ejemplo de REVOKE):
-- REVOKE INSERT ON clinica_vitalis.citas FROM 'rol_recepcion';

-- =====================================================================
--  NOTAS DE PROTECCIÓN (Objetivo 1.6) — resumen del plan
--   · Respaldo:   mysqldump -u root -p clinica_vitalis > respaldo_clinica.sql
--     Restauración: mysql -u root -p clinica_vitalis < respaldo_clinica.sql
--   · Hashing:    contraseñas del personal (usuarios_sistema.password_hash) -> NUNCA en texto claro.
--   · Cifrado:    datos clínicos muy sensibles (p. ej. diagnóstico) si la normativa lo exige.
--   · Enmascaramiento: mostrar el teléfono/email parcialmente a quien no deba verlo completo;
--                 a nivel de acceso, recepción ni siquiera recibe la columna diagnóstico.
--   · Auditoría:  registrar quién crea/cancela citas y quién accede a datos de pacientes.
-- =====================================================================
