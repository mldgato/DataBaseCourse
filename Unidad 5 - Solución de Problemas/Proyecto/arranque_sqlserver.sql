-- ============================================================
-- Proyecto Unidad 5 — Biblioteca Municipal Horizonte (SQL Server)
-- Script heredado de un practicante que ya no trabaja en la biblioteca.
-- Contiene 7 errores reales (marcados como BUG 1..BUG 7): unos de
-- SINTAXIS, otros en TIEMPO DE EJECUCIÓN. Tu trabajo (Unidad 5,
-- Solución de Problemas) es diagnosticarlos y corregirlos uno a uno,
-- SIN cambiar la intención original de cada sentencia.
--
-- Cómo trabajar: ejecuta el script por bloques (ver Apéndice A del
-- enunciado), no todo de un solo golpe (en SSMS, selecciona el bloque
-- y pulsa F5 solo sobre esa selección). Un error temprano bloquea
-- todo lo que depende de él más adelante -- exactamente como se
-- comporta un script roto en un entorno de trabajo real.
-- ============================================================

IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'biblioteca_horizonte')
BEGIN
    CREATE DATABASE biblioteca_horizonte;
END
GO
USE biblioteca_horizonte;
GO

-- ---- Tabla autores (correcta, no la toques) ----
CREATE TABLE autores (
  id_autor      INT           IDENTITY(1,1) PRIMARY KEY,
  nombre        NVARCHAR(100) NOT NULL,
  nacionalidad  NVARCHAR(60)
);
GO

-- ============================================================
-- BUG 1 (Tarea 1, objetivo ITS 5.1 -- error de SINTAXIS en DDL)
-- Esta tabla no se crea. Diagnostica el mensaje de SQL Server y
-- corrígela.
-- ============================================================
CREATE TABLE libros (
  id_libro          INT IDENTITY(1,1) PRIMARY KEY
  titulo            NVARCHAR(150) NOT NULL,
  id_autor          INT NOT NULL,
  anio_publicacion  INT,
  precio            DECIMAL(8,2) NOT NULL,
  disponible        BIT NOT NULL DEFAULT 1,
  CONSTRAINT FK_libros_autores FOREIGN KEY (id_autor) REFERENCES autores(id_autor)
);
GO

-- ---- Tabla socios (correcta, no la toques) ----
CREATE TABLE socios (
  id_socio  INT           IDENTITY(1,1) PRIMARY KEY,
  nombre    NVARCHAR(100) NOT NULL,
  telefono  NVARCHAR(20),
  email     NVARCHAR(100)
);
GO

-- ---- Tabla prestamos (correcta, no la toques) ----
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

-- ---- Datos de ejemplo (correctos, no los toques) ----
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

-- ============================================================
-- BUG 2 (Tarea 1, objetivo ITS 5.1 -- error en TIEMPO DE EJECUCIÓN)
-- El practicante quiso agregar una columna a "socios", pero el
-- ALTER TABLE falla. Diagnostica el mensaje y corrígelo.
-- (Nota: en T-SQL, ALTER TABLE ... ADD no lleva la palabra COLUMN,
-- a diferencia de MySQL -- eso ya está corregido aquí; el error
-- real está en otra parte de la sentencia.)
-- ============================================================
ALTER TABLE socio ADD fecha_inscripcion DATE;
GO

-- ============================================================
-- BUG 3 (Tarea 2, objetivo ITS 5.2 -- error de SINTAXIS)
-- Se quiere contar los préstamos por socio, ordenados de mayor a
-- menor. Dos cláusulas están en el orden equivocado.
-- ============================================================
SELECT s.nombre, COUNT(*) AS prestamos_totales
FROM prestamos p
JOIN socios s ON p.id_socio = s.id_socio
ORDER BY prestamos_totales DESC
GROUP BY s.nombre;
GO

-- ============================================================
-- BUG 4 (Tarea 2, objetivo ITS 5.2 -- error LÓGICO / RUNTIME)
-- Se quiere mostrar el identificador del autor junto con el título
-- de cada libro (para armar después una tabla de referencia rápida).
-- La consulta falla por una columna ambigua: "id_autor" existe tanto
-- en libros como en autores.
-- ============================================================
SELECT id_autor, titulo
FROM libros l
JOIN autores a ON l.id_autor = a.id_autor;
GO

-- ============================================================
-- BUG 5 (Tarea 3, objetivo ITS 5.3 -- error de SINTAXIS en DML)
-- Se quiere marcar "Cien Años de Soledad" (id_libro = 3) como
-- disponible otra vez. Falta una palabra clave obligatoria.
-- ============================================================
UPDATE libros
WHERE id_libro = 3
disponible = 1;
GO

-- ============================================================
-- BUG 6 (Tarea 3, objetivo ITS 5.3 -- error de RUNTIME: FOREIGN KEY)
-- Se quiere registrar un nuevo préstamo del socio 1, pero el
-- id_libro que se usó no existe en la tabla libros.
-- ============================================================
INSERT INTO prestamos (id_libro, id_socio, fecha_prestamo)
VALUES (99, 1, '2025-09-01');
GO

-- ============================================================
-- BUG 7 (Tarea 3, objetivo ITS 5.3 -- error de RUNTIME: NOT NULL)
-- Se quiere registrar un nuevo autor, pero falta una columna
-- obligatoria en la lista de columnas/valores.
-- ============================================================
INSERT INTO autores (nacionalidad) VALUES (N'Peruana');
GO

-- ---- Verificación final (correcta, no la toques) ----
SELECT * FROM prestamos;
