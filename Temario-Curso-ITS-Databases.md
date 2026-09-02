# Curso: Fundamentos de Bases de Datos (Certificación IT Specialist – Databases)

Basado en los objetivos oficiales **ITS Databases (Certiport)** y apoyado en el contenido del libro MTA 98-364 (actualizado a ANSI SQL y a un enfoque práctico e interactivo).

- **Duración objetivo:** ≤ 40 horas (distribución ~37 h + 3 h de holgura)
- **Estructura:** 5 Unidades (= 5 objetivos ITS) · Lecciones (= sub-objetivos) · Temas
- **SQL:** ANSI SQL (neutro), fiel a la sintaxis del examen ITS.
- **Motor de práctica (🧪):** simulador propio en JavaScript con set de datos fijo (validación hecha a la medida por tema; cubre 100% de la sintaxis ANSI del examen).
- **Escenario base único de todo el curso:** **Concesionaria de autos** (empleados, vehículos/inventario, ventas, comisiones, clientes). Todos los ejemplos y ejercicios usan este dominio.
- **Leyenda del tipo de HTML interactivo por tema:**
  - 🧪 **Práctica con datos** (ejecutar/escribir SQL o manipular datos)
  - 🌍 **Analogía cotidiana** (tema teórico llevado a un ejemplo de la vida diaria)
  - 🧩 **Ejercicio de decisión / taller** (elegir, diagramar, "encuentra el error")

---

## UNIDAD 1 — Diseño de Bases de Datos  (Objetivo ITS 1) · ~11 h

### Lección 1.0 — Introducción: el mundo de las bases de datos (fundamentos)
- 1.0.1 ¿Qué es una base de datos? Datos vs. información — 🌍 (agenda de contactos)
- 1.0.2 De la hoja de cálculo a la base de datos: por qué Excel no basta — 🧪
- 1.0.3 Tipos de bases de datos: plana, jerárquica y relacional — 🌍
- 1.0.4 El DBMS y el modelo cliente/servidor (MySQL, SQL Server, Oracle) — 🌍 (restaurante: mesero/cocina)
- 1.0.5 ANSI SQL y las familias de comandos: DDL, DML, DQL, DCL — 🧩 (mapa interactivo)
- 1.0.6 Preparar el entorno de práctica (motor SQL en el navegador) — 🧪

### Lección 1.1 — Diseñar tablas para almacenar datos  (ITS 1.1)
- 1.1.1 Entidades: identificar "las cosas" del mundo real — 🌍
- 1.1.2 Registros / filas: una instancia de la entidad — 🧪
- 1.1.3 Campos / columnas: los atributos — 🧪
- 1.1.4 Del escenario a la tabla: taller de diseño (caso concesionaria) — 🧩

### Lección 1.2 — Elegir la clave primaria  (ITS 1.2)
- 1.2.1 ¿Qué es una clave primaria? Unicidad e identidad — 🌍 (DPI / placa)
- 1.2.2 Claves naturales vs. sustitutas (autoincrement) — 🧩
- 1.2.3 Claves compuestas / compound — 🧪 (detalle de factura)
- 1.2.4 Cómo elegir una buena clave primaria — 🧩

### Lección 1.3 — Elegir tipos de datos  (ITS 1.3)
- 1.3.1 Qué son y por qué importan (almacenamiento e integridad) — 🌍 (recipientes del tamaño correcto)
- 1.3.2 Texto: CHAR, VARCHAR y Unicode — 🧪
- 1.3.3 Números: enteros y decimales, exactos vs. aproximados — 🧪
- 1.3.4 Fechas y horas: DATE, TIME, DATETIME — 🧪
- 1.3.5 Booleanos y su representación — 🌍 (interruptores sí/no)
- 1.3.6 Impacto en almacenamiento y elegir el tipo correcto — 🧩

### Lección 1.4 — Diseñar relaciones entre tablas  (ITS 1.4)
- 1.4.1 Claves foráneas: conectar tablas — 🌍
- 1.4.2 Tipos de relación: 1:1, 1:N, N:M — 🌍
- 1.4.3 Diagramas entidad-relación (ERD): leer y dibujar — 🧩 (constructor de ERD)
- 1.4.4 Integridad referencial: evitar datos huérfanos — 🧪

### Lección 1.5 — Normalizar una base de datos  (ITS 1.5)
- 1.5.1 ¿Por qué normalizar? Anomalías y redundancia — 🌍
- 1.5.2 Primera Forma Normal (1NF): eliminar grupos repetidos — 🧪
- 1.5.3 Segunda Forma Normal (2NF): dependencias parciales — 🧪
- 1.5.4 Tercera Forma Normal (3NF): dependencias transitivas — 🧪
- 1.5.5 Taller: normalizar paso a paso hasta 3NF — 🧩

### Lección 1.6 — Medidas de protección de datos  (ITS 1.6)
- 1.6.1 Respaldos (backup) y restauración (restore) — 🌍
- 1.6.2 Principio de mínimo privilegio — 🌍 (llaves de un edificio)
- 1.6.3 Control de acceso: GRANT, WITH GRANT OPTION, REVOKE — 🧪
- 1.6.4 Roles: para qué sirven — 🌍 (puestos de trabajo)
- 1.6.5 Cifrado, hashing y enmascaramiento: cuándo usar cada uno — 🧩
- 1.6.6 Auditoría: para qué sirve — 🌍 (bitácora / cámaras)

---

## UNIDAD 2 — Gestión de Objetos con DDL  (Objetivo ITS 2) · ~6 h

### Lección 2.1 — CREATE, ALTER y DROP de tablas  (ITS 2.1)
- 2.1.1 CREATE TABLE con sintaxis ANSI SQL — 🧪
- 2.1.2 NULL vs. NOT NULL — 🧪 (campos obligatorios de un formulario)
- 2.1.3 ALTER TABLE: agregar / modificar / eliminar columnas — 🧪
- 2.1.4 DROP TABLE (y diferencia con TRUNCATE / DELETE) — 🧪
- 2.1.5 Definir claves y restricciones al crear la tabla (PK, FK, UNIQUE) — 🧪

### Lección 2.2 — Vistas (views)  (ITS 2.2)
- 2.2.1 ¿Qué es una vista y para qué sirve? — 🌍 (ventana / resumen filtrado)
- 2.2.2 CREATE VIEW — 🧪
- 2.2.3 ALTER y DROP VIEW — 🧪
- 2.2.4 Casos de uso: seguridad y simplificación — 🧩

### Lección 2.3 — Procedimientos almacenados y funciones  (ITS 2.3)
- 2.3.1 ¿Qué son y por qué usarlos? — 🌍 (receta / máquina expendedora)
- 2.3.2 Parámetros de entrada y de salida — 🧪
- 2.3.3 Valores de retorno — 🧪
- 2.3.4 Procedimiento vs. función: cuándo usar cada uno — 🧩

### Lección 2.4 — Índices clustered y non-clustered  (ITS 2.4)
- 2.4.1 ¿Qué es un índice y por qué acelera las búsquedas? — 🌍 (índice de un libro)
- 2.4.2 Índice clustered — 🧩
- 2.4.3 Índice non-clustered — 🧩
- 2.4.4 Cuándo usar cada uno y sintaxis CREATE INDEX — 🧩

---

## UNIDAD 3 — Recuperación de Datos  (Objetivo ITS 3) · ~10 h

### Lección 3.1 — Consultas SELECT y combinación de tablas  (ITS 3.1)
- 3.1.1 SELECT básico: columnas y todas (*) — 🧪
- 3.1.2 Alias de columna y columnas calculadas — 🧪
- 3.1.3 Concatenación: operador + y CONCAT() — 🧪
- 3.1.4 DISTINCT: eliminar duplicados — 🧪
- 3.1.5 NULLIF() — 🧪
- 3.1.6 INNER JOIN — 🌍 + 🧪
- 3.1.7 LEFT JOIN y RIGHT JOIN — 🧪
- 3.1.8 FULL OUTER JOIN — 🧪
- 3.1.9 CROSS JOIN (producto cartesiano) — 🌍 (combinaciones de menú)
- 3.1.10 Self join (auto-combinación) — 🧪 (empleado–jefe)
- 3.1.11 Combinar resultados: UNION e INTERSECT — 🌍 (conjuntos)

### Lección 3.2 — Ordenar y filtrar datos  (ITS 3.2)
- 3.2.1 WHERE y operadores de comparación — 🧪
- 3.2.2 AND, OR, NOT — 🧩 (lógica)
- 3.2.3 ORDER BY — 🧪
- 3.2.4 LIKE y comodines — 🧪 (búsqueda de nombres)
- 3.2.5 BETWEEN — 🧪
- 3.2.6 IN / NOT IN — 🧪
- 3.2.7 TOP / LIMIT — 🧪
- 3.2.8 NULL / NOT NULL en filtros (IS NULL) — 🧪
- 3.2.9 ANY y ALL — 🧪

### Lección 3.3 — Agregar datos (funciones de agregación)  (ITS 3.3)
- 3.3.1 COUNT, SUM, AVG, MIN, MAX — 🧪
- 3.3.2 GROUP BY — 🌍 + 🧪 (totalizar ventas)
- 3.3.3 HAVING (vs. WHERE) — 🧪
- 3.3.4 Taller: reportes con agregación — 🧩

---

## UNIDAD 4 — Manipulación de Datos con DML  (Objetivo ITS 4) · ~4 h

### Lección 4.1 — INSERT  (ITS 4.1)
- 4.1.1 INSERT INTO ... VALUES — 🧪
- 4.1.2 INSERT INTO ... SELECT — 🧪
- 4.1.3 Insertar respetando restricciones (NOT NULL, FK) — 🧪

### Lección 4.2 — UPDATE  (ITS 4.2)
- 4.2.1 UPDATE de una tabla con WHERE — 🧪
- 4.2.2 El peligro del UPDATE sin WHERE — 🌍 + 🧪

### Lección 4.3 — DELETE  (ITS 4.3)
- 4.3.1 DELETE con WHERE — 🧪
- 4.3.2 DELETE vs. TRUNCATE vs. DROP — 🧩
- 4.3.3 DELETE e integridad referencial — 🧪

---

## UNIDAD 5 — Solución de Problemas (Troubleshooting)  (Objetivo ITS 5) · ~4 h

### Lección 5.1 — Errores en gestión de objetos (DDL)  (ITS 5.1)
- 5.1.1 Errores de sintaxis comunes en DDL — 🧩 ("encuentra el error")
- 5.1.2 Errores en tiempo de ejecución (objeto ya existe, dependencias) — 🧪

### Lección 5.2 — Errores en recuperación de datos  (ITS 5.2)
- 5.2.1 Errores de sintaxis en SELECT / JOIN — 🧩
- 5.2.2 Errores lógicos / runtime (columna ambigua, GROUP BY inválido) — 🧪

### Lección 5.3 — Errores en manipulación de datos  (ITS 5.3)
- 5.3.1 Errores de sintaxis en INSERT / UPDATE / DELETE — 🧩
- 5.3.2 Errores runtime (violación de FK, NOT NULL, tipo de dato) — 🧪

### Cierre — Repaso y simulacro  · ~2 h
- Examen de práctica tipo ITS + proyecto integrador — 🧩 + 🧪

---

## Resumen de horas
| Unidad | Tema principal | Horas aprox. |
|---|---|---|
| 1 | Diseño de Bases de Datos | 11 |
| 2 | Gestión de Objetos con DDL | 6 |
| 3 | Recuperación de Datos | 10 |
| 4 | Manipulación de Datos con DML | 4 |
| 5 | Solución de Problemas | 4 |
| — | Cierre / simulacro | 2 |
| **Total** | | **~37 h** (holgura hasta 40) |
