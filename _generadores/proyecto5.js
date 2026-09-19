const { el, pack } = require("./lib-leccion.js");
const { Paragraph, TextRun, BorderStyle } = require("docx");
const out = process.argv[2];
const NAVY = "1F3864", STEEL = "2E5496", GREY = "595959";
const b = [];

// Portada / cabecera
b.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: "PROYECTO INTEGRADOR · UNIDAD 5 · SOLUCIÓN DE PROBLEMAS", bold: true, size: 18, color: STEEL, characterSpacing: 30 })] }));
b.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: "Biblioteca Municipal Horizonte", bold: true, size: 44, color: NAVY })] }));
b.push(new Paragraph({ spacing: { after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: STEEL, space: 6 } }, children: [new TextRun({ text: "Diagnosticar y corregir un script SQL heredado, en MySQL", italics: true, size: 22, color: GREY })] }));

// 1. Presentación
b.push(el.h1("1. Presentación del proyecto"));
b.push(el.p("La **Biblioteca Municipal Horizonte** contrató hace unas semanas a un practicante para automatizar su sistema de préstamos: autores, libros, socios y préstamos. El practicante ya no trabaja ahí, y dejó un script (`arranque.sql`) que **nadie ha logrado ejecutar completo**: se detiene con errores en varios puntos distintos."));
b.push(el.p("Te contratan a ti, ya con los cinco objetivos ITS completos, para **diagnosticar y corregir ese script**. A diferencia del proyecto de la Unidad 1 (donde diseñabas una base desde cero), aquí la base de datos ya está diseñada — tu trabajo es aplicar todo lo aprendido en la **Unidad 5 (Solución de Problemas)** para encontrar cada error, entender su causa exacta, y corregirlo sin cambiar la intención original de cada sentencia."));
b.push(el.callout("Antes de empezar", "Lee el **Apéndice A** de este documento: explica cómo instalar y usar MySQL, y cómo leer el mensaje de error exacto que MySQL muestra en la terminal o en Workbench. El escenario (una biblioteca) es **nuevo**, distinto de la concesionaria AutoPrisma de las clases y de la Clínica Vitalis de la Unidad 1: aquí aplicas lo aprendido, no lo copias."));
b.push(el.callout("Cómo trabajar con arranque.sql", "El script está pensado para ejecutarse **de arriba hacia abajo, por bloques** (no todo de un solo golpe): ejecuta hasta el primer error, diagnostícalo con el Apéndice A, corrígelo directamente en el archivo, y continúa desde ahí. Un error temprano (como el BUG 1, en la creación de la tabla `libros`) bloquea todo lo que depende de esa tabla más adelante — es exactamente cómo se comporta un script roto en un entorno de trabajo real."));

// 2. Objetivos
b.push(el.h1("2. Objetivos del proyecto"));
b.push(el.p("Al completar este proyecto habrás demostrado que sabes:"));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y de tiempo de ejecución** en sentencias que crean o modifican objetos: CREATE TABLE, ALTER TABLE (OD 5.1)."));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y lógicos/runtime** en consultas SELECT con JOIN y agregación (OD 5.2)."));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y de restricciones violadas** en sentencias INSERT, UPDATE y DELETE (OD 5.3)."));
b.push(el.li("Leer un mensaje de error real de MySQL y explicar, en tus propias palabras, qué significa y qué lo causó."));

// 3. Tareas
b.push(el.h1("3. Tareas"));
b.push(el.h2("Tarea 1 — Errores en gestión de objetos, DDL (OD 5.1)"));
b.push(el.p("El script contiene **dos errores** en sentencias DDL, marcados como `BUG 1` y `BUG 2`:"));
b.push(el.li("**BUG 1** (error de **sintaxis**): la tabla `libros` no se crea. Localiza qué falta en la lista de columnas y corrígelo."));
b.push(el.li("**BUG 2** (error de **tiempo de ejecución**): un `ALTER TABLE` falla porque hace referencia a una tabla que no existe con ese nombre exacto. Corrige el nombre."));
b.push(el.p("Para cada uno, copia en tu informe de diagnóstico (Tarea 4) el **mensaje de error exacto** que muestra MySQL antes de corregirlo."));
b.push(el.h2("Tarea 2 — Errores en recuperación de datos (OD 5.2)"));
b.push(el.p("El script contiene **dos errores** en sentencias SELECT, marcados como `BUG 3` y `BUG 4`:"));
b.push(el.li("**BUG 3** (error de **sintaxis**): una consulta que cuenta los préstamos por socio tiene dos cláusulas en el orden equivocado. Identifícalas y corrige el orden."));
b.push(el.li("**BUG 4** (error **lógico/runtime**): una consulta que combina `libros` y `autores` falla porque una columna existe en ambas tablas. Corrígela calificándola con el alias correcto (debe mostrar el nombre del AUTOR, no del libro)."));
b.push(el.h2("Tarea 3 — Errores en manipulación de datos (OD 5.3)"));
b.push(el.p("El script contiene **tres errores** en sentencias DML, marcados como `BUG 5`, `BUG 6` y `BUG 7`:"));
b.push(el.li("**BUG 5** (error de **sintaxis**): un UPDATE que marca un libro como no disponible tiene una palabra clave obligatoria fuera de lugar. Corrígelo."));
b.push(el.li("**BUG 6** (error de **runtime**, violación de FOREIGN KEY): un INSERT en `prestamos` referencia un libro que no existe. Corrige el `id_libro` para que apunte a uno de los libros ya registrados."));
b.push(el.li("**BUG 7** (error de **runtime**, violación de NOT NULL): un INSERT en `autores` no incluye una columna obligatoria. Agrégala con un valor razonable."));
b.push(el.h2("Tarea 4 — Informe de diagnóstico"));
b.push(el.p("Por cada uno de los 7 BUG, documenta en una tabla: **(1)** el mensaje de error exacto que mostró MySQL antes de corregirlo, **(2)** si es un error de **sintaxis** o de **tiempo de ejecución**, **(3)** la **causa** en una frase, y **(4)** la **corrección** aplicada. Es el mismo método de troubleshooting practicado en las actividades interactivas de la Unidad 5: leer el mensaje, clasificar el error, encontrar la causa, corregir."));
b.push(el.h2("Tarea 5 — Implementación y verificación"));
b.push(el.p("Ejecuta el `arranque.sql` **completo y ya corregido** en MySQL, de principio a fin, sin que se detenga en ningún error. Verifica con `SELECT * FROM prestamos;` que la tabla de préstamos quedó con las filas esperadas, y genera tu **respaldo** con `mysqldump` (ver Apéndice A)."));

// 4. Entregables
b.push(el.h1("4. Entregables"));
b.push(el.li("**`arranque.sql` corregido**, con los 7 BUG resueltos, que se ejecuta de principio a fin sin errores en MySQL."));
b.push(el.li("**Informe de diagnóstico** (Tarea 4): tabla con los 7 errores, su mensaje exacto, tipo, causa y corrección."));
b.push(el.li("**Archivo de respaldo** (`respaldo_horizonte.sql`) generado con `mysqldump`, tomado DESPUÉS de corregir todo el script."));

// 5. Rúbrica
b.push(el.h1("5. Rúbrica de evaluación"));
b.push(el.table(
  ["Criterio", "Objetivo", "Puntos"],
  [
    ["BUG 1 y BUG 2 diagnosticados y corregidos correctamente", "5.1", "20"],
    ["BUG 3 y BUG 4 diagnosticados y corregidos correctamente", "5.2", "20"],
    ["BUG 5, BUG 6 y BUG 7 diagnosticados y corregidos correctamente", "5.3", "25"],
    ["Informe de diagnóstico: mensaje exacto, tipo, causa y corrección de cada BUG", "Troubleshooting", "20"],
    ["El script completo se ejecuta sin errores en MySQL y el respaldo se generó al final", "Implementación", "15"],
    ["TOTAL", "", "100"],
  ],
  { widths: [5600, 1800, 1960] }
));

// Apéndice A
b.push(el.h1("Apéndice A — Cómo usar MySQL y leer sus mensajes de error"));
b.push(el.h2("A.1 Instalar y conectarse"));
b.push(el.p("Instala **MySQL Community Server 8.x** y **MySQL Workbench** (interfaz gráfica), o usa **XAMPP** (incluye MySQL/MariaDB y phpMyAdmin). Conéctate con Workbench a `localhost` (usuario `root`) o desde la terminal con `mysql -u root -p`."));
b.push(el.h2("A.2 Ejecutar el script por bloques"));
b.push(el.li("**Workbench:** File ▸ Open SQL Script ▸ `arranque.sql`. Selecciona un bloque de sentencias y pulsa el **rayo** (Execute Selection) en vez de ejecutar todo el archivo de un golpe — así puedes avanzar hasta el primer error, corregirlo, y continuar."));
b.push(el.li("**Línea de comandos:** `mysql -u root -p < arranque.sql` ejecuta todo el archivo; si se detiene en un error, corrígelo en el archivo y vuelve a correr el comando (MySQL saltará las sentencias que ya se ejecutaron con éxito solo si agregas `IF NOT EXISTS`/`IF EXISTS` donde ya existan — más simple: usa Workbench por bloques mientras depuras)."));
b.push(el.h2("A.3 Cómo se ve un error real de MySQL"));
b.push(el.p("MySQL reporta cada error con un **código** (`ERROR NNNN`), un **SQLSTATE** entre paréntesis, y un texto en inglés. Algunos de los que puedes encontrar en este proyecto:"));
b.push(el.table(
  ["Código típico", "Significado", "Se relaciona con"],
  [
    ["ERROR 1064 (42000)", "You have an error in your SQL syntax...", "Error de sintaxis (BUG 1, 3, 5)"],
    ["ERROR 1146 (42S02)", "Table '...' doesn't exist", "Objeto no existe (BUG 2)"],
    ["ERROR 1052 (23000)", "Column '...' in field list/on clause is ambiguous", "Columna ambigua (BUG 4)"],
    ["ERROR 1452 (23000)", "Cannot add or update a child row: a foreign key constraint fails", "Violación de FOREIGN KEY (BUG 6)"],
    ["ERROR 1364 (HY000)", "Field '...' doesn't have a default value", "Violación de NOT NULL sin valor por defecto (BUG 7)"],
  ]
));
b.push(el.p("El número exacto puede variar un poco según la versión de MySQL, pero el patrón es el mismo que se practicó en la Unidad 5: identificar primero si el motor logró entender la sentencia (sintaxis) o no pudo aplicarla (runtime), y después qué tabla/columna/restricción señala el mensaje."));
b.push(el.h2("A.4 Respaldar"));
b.push(el.code([
  "-- Desde la terminal del sistema, no dentro de mysql:",
  "mysqldump -u root -p biblioteca_horizonte > respaldo_horizonte.sql",
]));
b.push(el.h2("A.5 Diferencias de MySQL frente a ANSI SQL usadas en este proyecto"));
b.push(el.li("**`AUTO_INCREMENT`**: genera la clave primaria automáticamente (1, 2, 3…) en cada INSERT."));
b.push(el.li("**`ENGINE=InnoDB`**: necesario para que funcionen las claves foráneas (sin él, MySQL no las hace cumplir)."));
b.push(el.li("**`BOOLEAN`**: equivalente a `TINYINT(1)`; acepta `TRUE`/`FALSE` como alias de 1/0."));

pack({
  title: "Proyecto Unidad 5 — Biblioteca Municipal Horizonte",
  runningHead: "Proyecto Unidad 5 · Biblioteca Municipal Horizonte · MySQL",
}, b, out);
