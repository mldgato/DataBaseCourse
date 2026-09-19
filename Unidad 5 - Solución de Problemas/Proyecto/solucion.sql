-- ============================================================
-- Proyecto Unidad 5 — Biblioteca Municipal Horizonte
-- SOLUCIÓN DOCENTE: script completo con los 7 BUG corregidos.
-- Referencia para calificar; el alumno entrega su propio
-- arranque.sql corregido, no necesariamente idéntico letra por
-- letra a este (por ejemplo, puede elegir otro id_libro válido en
-- el FIX 6, o un valor distinto de nacionalidad en el FIX 7).
-- ============================================================

CREATE DATABASE IF NOT EXISTS biblioteca_horizonte;
USE biblioteca_horizonte;

CREATE TABLE autores (
  id_autor      INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  nacionalidad  VARCHAR(60)
) ENGINE=InnoDB;

-- FIX 1 (BUG 1, ITS 5.1, error de SINTAXIS): faltaba una coma después
-- de "PRIMARY KEY", antes de la columna "titulo".
CREATE TABLE libros (
  id_libro          INT AUTO_INCREMENT PRIMARY KEY,
  titulo            VARCHAR(150) NOT NULL,
  id_autor          INT NOT NULL,
  anio_publicacion  INT,
  precio            DECIMAL(8,2) NOT NULL,
  disponible        BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (id_autor) REFERENCES autores(id_autor)
) ENGINE=InnoDB;

CREATE TABLE socios (
  id_socio  INT AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(100) NOT NULL,
  telefono  VARCHAR(20),
  email     VARCHAR(100)
) ENGINE=InnoDB;

CREATE TABLE prestamos (
  id_prestamo       INT AUTO_INCREMENT PRIMARY KEY,
  id_libro          INT NOT NULL,
  id_socio          INT NOT NULL,
  fecha_prestamo    DATE NOT NULL,
  fecha_devolucion  DATE,
  FOREIGN KEY (id_libro) REFERENCES libros(id_libro),
  FOREIGN KEY (id_socio) REFERENCES socios(id_socio)
) ENGINE=InnoDB;

INSERT INTO autores (nombre, nacionalidad) VALUES
  ('Miguel Ángel Asturias', 'Guatemalteca'),
  ('Isabel Allende', 'Chilena'),
  ('Gabriel García Márquez', 'Colombiana');

INSERT INTO libros (titulo, id_autor, anio_publicacion, precio, disponible) VALUES
  ('El Señor Presidente', 1, 1946, 120.00, TRUE),
  ('La Casa de los Espíritus', 2, 1982, 150.00, TRUE),
  ('Cien Años de Soledad', 3, 1967, 180.00, FALSE);

INSERT INTO socios (nombre, telefono, email) VALUES
  ('Carla Ruiz', '5551-2233', 'carla@correo.com'),
  ('Diego Mena', '5552-4455', NULL);

INSERT INTO prestamos (id_libro, id_socio, fecha_prestamo, fecha_devolucion) VALUES
  (3, 1, '2025-08-01', NULL);

-- FIX 2 (BUG 2, ITS 5.1, error de RUNTIME: objeto no existe): la
-- tabla se llama "socios" (plural), no "socio".
ALTER TABLE socios ADD COLUMN fecha_inscripcion DATE;

-- FIX 3 (BUG 3, ITS 5.2, error de SINTAXIS): GROUP BY debe ir antes
-- que ORDER BY, nunca después (orden fijo de cláusulas).
SELECT s.nombre, COUNT(*) AS prestamos_totales
FROM prestamos p
JOIN socios s ON p.id_socio = s.id_socio
GROUP BY s.nombre
ORDER BY prestamos_totales DESC;

-- FIX 4 (BUG 4, ITS 5.2, error LÓGICO/RUNTIME: columna ambigua):
-- "nombre" existe en libros? no -- existe en autores y en socios,
-- así que en este JOIN (libros + autores) hay que calificarla con
-- el alias de autores para mostrar el nombre del autor.
SELECT a.nombre, titulo
FROM libros l
JOIN autores a ON l.id_autor = a.id_autor;

-- FIX 5 (BUG 5, ITS 5.3, error de SINTAXIS): faltaba la palabra SET,
-- y debe ir antes que WHERE (UPDATE tabla SET ... WHERE ...).
UPDATE libros
SET disponible = TRUE
WHERE id_libro = 3;

-- FIX 6 (BUG 6, ITS 5.3, error de RUNTIME: violación de FOREIGN KEY):
-- no existe un libro con id_libro = 99; se usa un id_libro real
-- (1 = "El Señor Presidente").
INSERT INTO prestamos (id_libro, id_socio, fecha_prestamo)
VALUES (1, 1, '2025-09-01');

-- FIX 7 (BUG 7, ITS 5.3, error de RUNTIME: violación de NOT NULL):
-- faltaba la columna obligatoria "nombre".
INSERT INTO autores (nombre, nacionalidad) VALUES ('César Vallejo', 'Peruana');

SELECT * FROM prestamos;
