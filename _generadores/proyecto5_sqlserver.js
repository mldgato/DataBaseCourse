const { el, pack } = require("./lib-leccion.js");
const { Paragraph, TextRun, BorderStyle } = require("docx");
const out = process.argv[2];
const NAVY = "1F3864", STEEL = "2E5496", GREY = "595959";
const b = [];

// Portada / cabecera
b.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: "PROYECTO INTEGRADOR · UNIDAD 5 · SOLUCIÓN DE PROBLEMAS · VERSIÓN SQL SERVER", bold: true, size: 18, color: STEEL, characterSpacing: 30 })] }));
b.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: "Biblioteca Municipal Horizonte", bold: true, size: 44, color: NAVY })] }));
b.push(new Paragraph({ spacing: { after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: STEEL, space: 6 } }, children: [new TextRun({ text: "Diagnosticar y corregir un script SQL heredado, en SQL Server", italics: true, size: 22, color: GREY })] }));

// 1. Presentación
b.push(el.h1("1. Presentación del proyecto"));
b.push(el.p("La **Biblioteca Municipal Horizonte** contrató hace unas semanas a un practicante para automatizar su sistema de préstamos: autores, libros, socios y préstamos. El practicante ya no trabaja ahí, y dejó un script (`arranque_sqlserver.sql`) que **nadie ha logrado ejecutar completo**: se detiene con errores en varios puntos distintos."));
b.push(el.p("Te contratan a ti, ya con los cinco objetivos ITS completos, para **diagnosticar y corregir ese script** en **SQL Server**. A diferencia del proyecto de la Unidad 1 (donde diseñabas una base desde cero), aquí la base de datos ya está diseñada — tu trabajo es aplicar todo lo aprendido en la **Unidad 5 (Solución de Problemas)** para encontrar cada error, entender su causa exacta, y corregirlo sin cambiar la intención original de cada sentencia."));
b.push(el.callout("Antes de empezar", "Lee el **Apéndice A** de este documento: explica cómo instalar y usar SQL Server Express y SSMS, y cómo leer el mensaje de error exacto que SQL Server muestra. El escenario (una biblioteca) es **nuevo**, distinto de la concesionaria AutoPrisma de las clases y de la Clínica Vitalis de la Unidad 1: aquí aplicas lo aprendido, no lo copias."));
b.push(el.callout("Cómo trabajar con arranque_sqlserver.sql", "El script está pensado para ejecutarse **de arriba hacia abajo, por bloques** (no todo de un solo golpe): en SSMS, selecciona un bloque de sentencias (hasta el siguiente `GO`) y pulsa **Execute**/**F5** solo sobre esa selección. Avanza hasta el primer error, diagnostícalo con el Apéndice A, corrígelo directamente en el archivo, y continúa desde ahí. Un error temprano (como el BUG 1, en la creación de la tabla `libros`) bloquea todo lo que depende de esa tabla más adelante — es exactamente cómo se comporta un script roto en un entorno de trabajo real."));

// 2. Objetivos
b.push(el.h1("2. Objetivos del proyecto"));
b.push(el.p("Al completar este proyecto habrás demostrado que sabes:"));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y de tiempo de ejecución** en sentencias que crean o modifican objetos: CREATE TABLE, ALTER TABLE (OD 5.1)."));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y lógicos/runtime** en consultas SELECT con JOIN y agregación (OD 5.2)."));
b.push(el.li("Diagnosticar y corregir **errores de sintaxis y de restricciones violadas** en sentencias INSERT, UPDATE y DELETE (OD 5.3)."));
b.push(el.li("Leer un mensaje de error real de SQL Server (`Msg NNNN, Level NN, State N`) y explicar, en tus propias palabras, qué significa y qué lo causó."));

// 3. Tareas
b.push(el.h1("3. Tareas"));
b.push(el.h2("Tarea 1 — Errores en gestión de objetos, DDL (OD 5.1)"));
b.push(el.p("El script contiene **dos errores** en sentencias DDL, marcados como `BUG 1` y `BUG 2`:"));
b.push(el.li("**BUG 1** (error de **sintaxis**): la tabla `libros` no se crea. Localiza qué falta en la lista de columnas y corrígelo."));
b.push(el.li("**BUG 2** (error de **tiempo de ejecución**): un `ALTER TABLE` falla porque hace referencia a una tabla que no existe con ese nombre exacto. Corrige el nombre."));
b.push(el.p("Para cada uno, copia en tu informe de diagnóstico (Tarea 4) el **mensaje de error exacto** que muestra SQL Server antes de corregirlo."));
b.push(el.h2("Tarea 2 — Errores en recuperación de datos (OD 5.2)"));
b.push(el.p("El script contiene **dos errores** en sentencias SELECT, marcados como `BUG 3` y `BUG 4`:"));
b.push(el.li("**BUG 3** (error de **sintaxis**): una consulta que cuenta los préstamos por socio tiene dos cláusulas en el orden equivocado. Identifícalas y corrige el orden (recuerda el orden fijo: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY)."));
b.push(el.li("**BUG 4** (error **lógico/runtime**): una consulta que combina `libros` y `autores` falla porque una columna existe en ambas tablas. Corrígela calificándola con el alias correcto de la tabla de la que quieres el valor."));
b.push(el.h2("Tarea 3 — Errores en manipulación de datos (OD 5.3)"));
b.push(el.p("El script contiene **tres errores** en sentencias DML, marcados como `BUG 5`, `BUG 6` y `BUG 7`:"));
b.push(el.li("**BUG 5** (error de **sintaxis**): un UPDATE que marca un libro como disponible tiene una palabra clave obligatoria fuera de lugar. Corrígelo (recuerda: `UPDATE tabla SET ... WHERE ...`)."));
b.push(el.li("**BUG 6** (error de **runtime**, violación de FOREIGN KEY): un INSERT en `prestamos` referencia un libro que no existe. Corrige el `id_libro` para que apunte a uno de los libros ya registrados."));
b.push(el.li("**BUG 7** (error de **runtime**, violación de NOT NULL): un INSERT en `autores` no incluye una columna obligatoria. Agrégala con un valor razonable."));
b.push(el.h2("Tarea 4 — Informe de diagnóstico"));
b.push(el.p("Por cada uno de los 7 BUG, documenta en una tabla: **(1)** el mensaje de error exacto que mostró SQL Server antes de corregirlo (código `Msg NNNN`, `Level`, `State` y el texto), **(2)** si es un error de **sintaxis** o de **tiempo de ejecución**, **(3)** la **causa** en una frase, y **(4)** la **corrección** aplicada. Es el mismo método de troubleshooting practicado en las actividades interactivas de la Unidad 5: leer el mensaje, clasificar el error, encontrar la causa, corregir."));
b.push(el.h2("Tarea 5 — Implementación y verificación"));
b.push(el.p("Ejecuta el `arranque_sqlserver.sql` **completo y ya corregido** en SQL Server Express, de principio a fin, sin que se detenga en ningún error. Verifica con `SELECT * FROM prestamos;` que la tabla de préstamos quedó con las filas esperadas, y genera tu **respaldo** con `BACKUP DATABASE` (ver Apéndice A)."));

// 4. Entregables
b.push(el.h1("4. Entregables"));
b.push(el.li("**`arranque_sqlserver.sql` corregido**, con los 7 BUG resueltos, que se ejecuta de principio a fin sin errores en SQL Server Express."));
b.push(el.li("**Informe de diagnóstico** (Tarea 4): tabla con los 7 errores, su mensaje exacto (`Msg NNNN, Level NN, State N` + texto), tipo, causa y corrección."));
b.push(el.li("**Archivo de respaldo** (`respaldo_horizonte.bak`) generado con `BACKUP DATABASE`, tomado DESPUÉS de corregir todo el script."));

// 5. Rúbrica
b.push(el.h1("5. Rúbrica de evaluación"));
b.push(el.table(
  ["Criterio", "Objetivo", "Puntos"],
  [
    ["BUG 1 y BUG 2 diagnosticados y corregidos correctamente", "5.1", "20"],
    ["BUG 3 y BUG 4 diagnosticados y corregidos correctamente", "5.2", "20"],
    ["BUG 5, BUG 6 y BUG 7 diagnosticados y corregidos correctamente", "5.3", "25"],
    ["Informe de diagnóstico: mensaje exacto, tipo, causa y corrección de cada BUG", "Troubleshooting", "20"],
    ["El script completo se ejecuta sin errores en SQL Server Express y el respaldo se generó al final", "Implementación", "15"],
    ["TOTAL", "", "100"],
  ],
  { widths: [5600, 1800, 1960] }
));

// Apéndice A
b.push(el.h1("Apéndice A — Cómo usar SQL Server Express y leer sus mensajes de error"));
b.push(el.h2("A.1 Instalar y conectarse"));
b.push(el.p("Descarga e instala **SQL Server Express** (edición gratuita, desde el sitio de Microsoft) y **SQL Server Management Studio (SSMS)** — es una herramienta gráfica aparte, no viene incluida con el motor. Alternativa multiplataforma más ligera: **Azure Data Studio**. Conéctate a **Server name:** `.\\SQLEXPRESS` (o `localhost\\SQLEXPRESS`), con Windows Authentication (tu sesión de Windows) salvo que necesites un login con contraseña."));
b.push(el.h2("A.2 Ejecutar el script por bloques"));
b.push(el.li("**SSMS:** File ▸ Open ▸ File... y selecciona `arranque_sqlserver.sql`. Selecciona un bloque de sentencias (hasta el siguiente `GO`) y pulsa **Execute** (▶) o **F5** sobre esa selección, en vez de ejecutar todo el archivo de un golpe — así puedes avanzar hasta el primer error, corregirlo, y continuar."));
b.push(el.li("`GO` separa **lotes** (*batches*) en T-SQL: SQL Server ejecuta todo lo que está entre dos `GO` como una unidad. El script ya trae los `GO` colocados donde conviene ejecutar por bloques."));
b.push(el.h2("A.3 Cómo se ve un error real de SQL Server"));
b.push(el.p("SQL Server reporta cada error con un **código** (`Msg NNNN`), un **nivel de severidad** (`Level`), un **estado** (`State`), la **línea** donde ocurrió, y un texto en inglés. Algunos de los que puedes encontrar en este proyecto:"));
b.push(el.table(
  ["Código típico", "Significado", "Se relaciona con"],
  [
    ["Msg 102, Level 15", "Incorrect syntax near '...'.", "Error de sintaxis general (BUG 1)"],
    ["Msg 208, Level 16", "Invalid object name '...'.", "Objeto no existe (BUG 2)"],
    ["Msg 156, Level 15", "Incorrect syntax near the keyword '...'.", "Palabra clave/cláusula fuera de lugar (BUG 3, BUG 5)"],
    ["Msg 209, Level 16", "Ambiguous column name '...'.", "Columna ambigua (BUG 4)"],
    ["Msg 547, Level 16", "The INSERT statement conflicted with the FOREIGN KEY constraint \"...\".", "Violación de FOREIGN KEY (BUG 6)"],
    ["Msg 515, Level 16", "Cannot insert the value NULL into column '...'; column does not allow nulls.", "Violación de NOT NULL (BUG 7)"],
  ]
));
b.push(el.p("El patrón es el mismo que se practicó en la Unidad 5: identificar primero si el motor logró entender la sentencia (sintaxis, `Level 15`) o la entendió pero no pudo aplicarla (runtime, `Level 16`), y después qué tabla/columna/restricción señala el mensaje."));
b.push(el.h2("A.4 Respaldar"));
b.push(el.p("A diferencia de `mysqldump` (un comando de terminal aparte), en SQL Server el respaldo es una sentencia T-SQL más, que se ejecuta dentro de SSMS:"));
b.push(el.code([
  "BACKUP DATABASE biblioteca_horizonte",
  "TO DISK = 'C:\\respaldo_horizonte.bak';",
]));
b.push(el.h2("A.5 Diferencias de SQL Server frente a MySQL usadas en este proyecto"));
b.push(el.table(
  ["En MySQL", "En SQL Server", "Para qué"],
  [
    ["`AUTO_INCREMENT`", "`IDENTITY(1,1)`", "Clave primaria sustituta autogenerada (1, 2, 3…)."],
    ["`ENGINE=InnoDB`", "(no existe / no hace falta)", "En SQL Server las claves foráneas siempre se hacen cumplir; no se elige motor de almacenamiento por tabla."],
    ["`BOOLEAN`", "`BIT`", "Valor 0/1 (falso/verdadero); T-SQL no tiene palabras clave TRUE/FALSE."],
    ["`VARCHAR(n)`", "`NVARCHAR(n)`, literales con prefijo `N'...'`", "Texto Unicode (acentos, ñ) garantizado."],
    ["`CREATE DATABASE IF NOT EXISTS`", "`IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = '...') CREATE DATABASE ...`", "Crear la base solo si no existe ya."],
    ["`ALTER TABLE ... ADD COLUMN`", "`ALTER TABLE ... ADD`", "T-SQL no usa la palabra COLUMN en ADD."],
    ["`mysqldump` (terminal)", "`BACKUP DATABASE` (sentencia T-SQL)", "Generar un respaldo."],
  ],
  { widths: [3200, 3200, 2960] }
));
b.push(el.p("El resto — `SELECT`, `JOIN`, `WHERE`, `GROUP BY`, `ORDER BY`, `INSERT`, `UPDATE`, `DELETE`, `CREATE`/`ALTER`/`DROP TABLE` — es prácticamente idéntico a lo que ya conoces del curso."));

pack({
  title: "Proyecto Unidad 5 — Biblioteca Municipal Horizonte (SQL Server Express)",
  runningHead: "Proyecto Unidad 5 · Biblioteca Municipal Horizonte · SQL Server Express",
}, b, out);
