-- =====================================================================
--  PROYECTO UNIDAD 1  ·  "Clínica Vitalis"
--  SOLUCIÓN DE REFERENCIA (para el docente) · SQL Server Express / T-SQL
--  Incluye el esquema completo (con los TODO resueltos), datos de
--  ejemplo, el control de acceso y notas de protección.
--  Ejecutar en SQL Server Management Studio (SSMS) o Azure Data Studio,
--  conectado a una instancia local (.\SQLEXPRESS).
-- =====================================================================

IF EXISTS (SELECT * FROM sys.databases WHERE name = 'clinica_vitalis')
BEGIN
    ALTER DATABASE clinica_vitalis SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE clinica_vitalis;
END
GO
CREATE DATABASE clinica_vitalis;
GO
USE clinica_vitalis;
GO

-- ---------- Esquema (normalizado a 3FN) ----------
CREATE TABLE especialidades (
    id_especialidad  INT           IDENTITY(1,1) PRIMARY KEY,
    nombre           NVARCHAR(60)  NOT NULL UNIQUE
);

CREATE TABLE medicos (
    id_medico   INT           IDENTITY(1,1) PRIMARY KEY,
    nombre      NVARCHAR(80)  NOT NULL,
    colegiado   CHAR(8)       UNIQUE,
    telefono    NVARCHAR(20),
    activo      BIT           DEFAULT 1
);

CREATE TABLE pacientes (
    id_paciente       INT            IDENTITY(1,1) PRIMARY KEY,
    nombre            NVARCHAR(80)   NOT NULL,
    fecha_nacimiento  DATE,
    telefono          NVARCHAR(20),
    email             NVARCHAR(120)
);

CREATE TABLE citas (
    id_cita      INT            IDENTITY(1,1) PRIMARY KEY,
    id_paciente  INT            NOT NULL,
    id_medico    INT            NOT NULL,
    fecha_hora   DATETIME2      NOT NULL,
    motivo       NVARCHAR(200),
    diagnostico  NVARCHAR(MAX),
    costo        DECIMAL(8,2),
    estado       NVARCHAR(20)   DEFAULT 'programada',
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico)   REFERENCES medicos(id_medico)
);

-- TODO 1 resuelto: relación N:M médico-especialidad con clave compuesta
CREATE TABLE medico_especialidad (
    id_medico        INT NOT NULL,
    id_especialidad  INT NOT NULL,
    PRIMARY KEY (id_medico, id_especialidad),
    FOREIGN KEY (id_medico)       REFERENCES medicos(id_medico),
    FOREIGN KEY (id_especialidad) REFERENCES especialidades(id_especialidad)
);

-- TODO 2 resuelto: usuarios del sistema con contraseña en HASH
CREATE TABLE usuarios_sistema (
    id_usuario      INT           IDENTITY(1,1) PRIMARY KEY,
    nombre_usuario  NVARCHAR(40)  NOT NULL UNIQUE,
    password_hash   VARBINARY(64) NOT NULL          -- HASHBYTES('SHA2_256', ...) devuelve VARBINARY(64), no texto
);
GO

-- ---------- Datos de ejemplo ----------
INSERT INTO especialidades (nombre) VALUES (N'Cardiología'), (N'Pediatría'), (N'Dermatología');

INSERT INTO medicos (nombre, colegiado, telefono, activo) VALUES
  (N'Dra. Ana López',  'MED00123', '5551-1000', 1),
  (N'Dr. Bruno Díaz',  'MED00456', '5551-2000', 1),
  (N'Dra. Carla Ruiz', 'MED00789', '5551-3000', 0);

INSERT INTO medico_especialidad (id_medico, id_especialidad) VALUES
  (1, 1), (1, 2),   -- Ana: Cardiología y Pediatría (N:M)
  (2, 3),           -- Bruno: Dermatología
  (3, 2);           -- Carla: Pediatría

INSERT INTO pacientes (nombre, fecha_nacimiento, telefono, email) VALUES
  (N'María Gómez', '1990-04-12', '5552-1111', 'maria@correo.com'),
  (N'Luis Toc',    '1985-11-30', '5552-2222', NULL),
  (N'Sara Cano',   '2001-07-05', '5552-3333', 'sara@correo.com');

INSERT INTO citas (id_paciente, id_medico, fecha_hora, motivo, diagnostico, costo, estado) VALUES
  (1, 1, '2025-09-10 09:00:00', N'Chequeo cardíaco',   N'Presión normal', 350.00, 'atendida'),
  (2, 2, '2025-09-10 10:30:00', N'Revisión de piel',   NULL,              250.00, 'programada'),
  (3, 1, '2025-09-11 08:15:00', N'Control pediátrico', N'Sano',           200.00, 'atendida');

-- Ejemplo de HASH (SHA2_256) para una contraseña. La app calcula el hash;
-- aquí se muestra el concepto con la función nativa de SQL Server:
INSERT INTO usuarios_sistema (nombre_usuario, password_hash)
VALUES ('recepcion1', HASHBYTES('SHA2_256', 'CambiaEstaClave!'));
GO

-- =====================================================================
--  CONTROL DE ACCESO (Objetivo 1.6) — mínimo privilegio con ROL
--  Recepción: agenda y consulta citas; consulta datos básicos de
--  pacientes y médicos; NO borra y NO ve el diagnóstico ni el costo.
--  A diferencia de MySQL (CREATE USER crea directamente un usuario con
--  contraseña), SQL Server separa LOGIN (a nivel de servidor, quién se
--  puede conectar) de USER (a nivel de base de datos, qué puede hacer
--  dentro de ella).
-- =====================================================================
CREATE ROLE rol_recepcion;
GRANT SELECT, INSERT ON dbo.citas TO rol_recepcion;
-- Permiso a nivel de COLUMNA: recepción no ve diagnóstico ni costo (enmascaramiento por diseño)
GRANT SELECT (id_paciente, nombre, telefono) ON dbo.pacientes TO rol_recepcion;
GRANT SELECT ON dbo.medicos TO rol_recepcion;

CREATE LOGIN recepcion1 WITH PASSWORD = 'CambiaEstaClave!';
CREATE USER recepcion1 FOR LOGIN recepcion1;
ALTER ROLE rol_recepcion ADD MEMBER recepcion1;
GO

-- Para retirar un permiso (ejemplo de REVOKE):
-- REVOKE INSERT ON dbo.citas FROM rol_recepcion;

-- =====================================================================
--  NOTAS DE PROTECCIÓN (Objetivo 1.6) — resumen del plan
--   · Respaldo:   BACKUP DATABASE clinica_vitalis TO DISK = 'C:\respaldos\clinica_vitalis.bak';
--     Restauración: RESTORE DATABASE clinica_vitalis FROM DISK = 'C:\respaldos\clinica_vitalis.bak';
--   · Hashing:    contraseñas del personal (usuarios_sistema.password_hash) -> NUNCA en texto claro.
--   · Cifrado:    datos clínicos muy sensibles (p. ej. diagnóstico) si la normativa lo exige.
--   · Enmascaramiento: mostrar el teléfono/email parcialmente a quien no deba verlo completo;
--                 a nivel de acceso, recepción ni siquiera recibe la columna diagnóstico.
--   · Auditoría:  registrar quién crea/cancela citas y quién accede a datos de pacientes.
-- =====================================================================
