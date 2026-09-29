-- ============================================================
-- Proyecto Unidad 5 — Biblioteca Municipal Horizonte (SQL Server)
-- SOLUCIÓN DOCENTE: script completo con los 7 BUG corregidos.
-- Referencia para calificar; el alumno entrega su propio
-- arranque_sqlserver.sql corregido, no necesariamente idéntico
-- letra por letra a este (por ejemplo, puede elegir otro id_libro
-- válido en el FIX 6, o un valor distinto de nacionalidad en el
-- FIX 7).
-- ============================================================

IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'biblioteca_horizonte')
BEGIN
    CREATE DATABASE biblioteca_horizonte;
END
GO
USE biblioteca_horizonte;
GO

CREATE TABLE autores (
  id_autor      INT           IDENTITY(1,1) PRIMARY KEY,
  nombre        NVARCHAR(100) NOT NULL,
  nacionalidad  NVARCHAR(60)
);
GO

-- FIX 1 (BUG 1, ITS 5.1, error de SINTAXIS): faltaba una coma después
-- de "PRIMARY KEY", antes de la columna "titulo". Mensaje real:
-- Msg 102, Level 15, State 1: Incorrect syntax near 'titulo'.
CREATE TABLE libros (
  id_libro          INT IDENTITY(1,1) PRIMARY KEY,
  titulo            NVARCHAR(150) NOT NULL,
  id_autor          INT NOT NULL,
  anio_publicacion  INT,
  precio            DECIMAL(8,2) NOT NULL,
  disponible        BIT NOT NULL DEFAULT 1,
  CONSTRAINT FK_libros_autores FOREIGN KEY (id_autor) REFERENCES autores(id_autor)
);
GO

CREATE TABLE socios (
  id_socio  INT           IDENTITY(1,1) PRIMARY KEY,
  nombre    NVARCHAR(100) NOT NULL,
  telefono  NVARCHAR(20),
  email     NVARCHAR(100)
);
GO

CREATE TABLE prestamos (
  id_prestamo       INT  IDENTITY(1,1) PRIMARY KEY,
  id_libro          INT  NOT NULL,
  id_socio          INT  NOT NULL,
  fecha_prestamo    DATE NOT NULL,
  fecha_devolucion  DATE,
  CONSTRAINT FK_prestamos_libros FOREIGN KEY (id_libro) REFERENCES libros(id_libro),
  CONSTRAINT FK_prestamos_socios FOREIGN KEY (id_socio) REFERENCES socios(id_socio)
);
GO

INSERT INTO autores (nombre, nacionalidad) VALUES
  (N'Miguel Ángel Asturias', N'Guatemalteca'),
  (N'Isabel Allende', N'Chilena'),
  (N'Gabriel García Márquez', N'Colombiana');

INSERT INTO libros (titulo, id_autor, anio_publicacion, precio, disponible) VALUES
  (N'El Señor Presidente', 1, 1946, 120.00, 1),
  (N'La Casa de los Espíritus', 2, 1982, 150.00, 1),
  (N'Cien Años de Soledad', 3, 1967, 180.00, 0);

INSERT INTO socios (nombre, telefono, email) VALUES
  (N'Carla Ruiz', '5551-2233', 'carla@correo.com'),
  (N'Diego Mena', '5552-4455', NULL);

INSERT INTO prestamos (id_libro, id_socio, fecha_prestamo, fecha_devolucion) VALUES
  (3, 1, '2025-08-01', NULL);
GO

-- FIX 2 (BUG 2, ITS 5.1, error de RUNTIME: objeto no existe): la
-- tabla se llama "socios" (plural), no "socio". Mensaje real:
-- Msg 208, Level 16, State 1: Invalid object name 'socio'.
ALTER TABLE socios ADD fecha_inscripcion DATE;
GO

-- FIX 3 (BUG 3, ITS 5.2, error de SINTAXIS): GROUP BY debe ir antes
-- que ORDER BY, nunca después (orden fijo de cláusulas: SELECT ->
-- FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY). Mensaje real:
-- Msg 156, Level 15, State 1: Incorrect syntax near the keyword 'GROUP'.
SELECT s.nombre, COUNT(*) AS prestamos_totales
FROM prestamos p
JOIN socios s ON p.id_socio = s.id_socio
GROUP BY s.nombre
ORDER BY prestamos_totales DESC;
GO

-- FIX 4 (BUG 4, ITS 5.2, error LÓGICO/RUNTIME: columna ambigua):
-- "id_autor" existe en libros Y en autores (es la FK en una y la PK
-- en la otra); hay que calificarla con el alias de la tabla de la
-- que se quiere el valor. Mensaje real:
-- Msg 209, Level 16, State 1: Ambiguous column name 'id_autor'.
SELECT l.id_autor, titulo
FROM libros l
JOIN autores a ON l.id_autor = a.id_autor;
GO

-- FIX 5 (BUG 5, ITS 5.3, error de SINTAXIS): faltaba la palabra SET,
-- y debe ir antes que WHERE (UPDATE tabla SET ... WHERE ...).
-- Mensaje real: Msg 156, Level 15, State 1:
-- Incorrect syntax near the keyword 'WHERE'.
UPDATE libros
SET disponible = 1
WHERE id_libro = 3;
GO

-- FIX 6 (BUG 6, ITS 5.3, error de RUNTIME: violación de FOREIGN KEY):
-- no existe un libro con id_libro = 99; se usa un id_libro real
-- (1 = "El Señor Presidente"). Mensaje real:
-- Msg 547, Level 16, State 0: The INSERT statement conflicted with
-- the FOREIGN KEY constraint "FK_prestamos_libros". The conflict
-- occurred in database "biblioteca_horizonte", table "dbo.libros",
-- column 'id_libro'.
INSERT INTO prestamos (id_libro, id_socio, fecha_prestamo)
VALUES (1, 1, '2025-09-01');
GO

-- FIX 7 (BUG 7, ITS 5.3, error de RUNTIME: violación de NOT NULL):
-- faltaba la columna obligatoria "nombre". Mensaje real:
-- Msg 515, Level 16, State 2: Cannot insert the value NULL into
-- column 'nombre', table 'biblioteca_horizonte.dbo.autores'; column
-- does not allow nulls. INSERT fails.
INSERT INTO autores (nombre, nacionalidad) VALUES (N'César Vallejo', N'Peruana');
GO

SELECT * FROM prestamos;
