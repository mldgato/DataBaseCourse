const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 5.1.1 ===== */
b.push(el.h1("5.1.1  Errores de sintaxis comunes en DDL"));
b.push(el.p("Las Unidades 1 a 4 enseñaron a **escribir** sentencias SQL correctas: CREATE TABLE, ALTER TABLE, DROP TABLE, vistas, procedimientos, funciones, índices. Esta última unidad enseña la habilidad complementaria, y la que el objetivo ITS 5 llama explícitamente: **solucionar problemas (troubleshooting)** — leer una sentencia que falla, o el mensaje de error que produce, y decidir qué está mal y cómo corregirlo. El motor SQL de este curso reporta errores en español y de forma amistosa; un motor real (SQL Server, MySQL) los reporta con un código numérico y un texto en inglés. Ambos formatos describen el mismo problema, así que esta lección enseña a reconocer el patrón detrás de cada uno, no solo el texto exacto de un motor en particular."));
b.push(el.h2("Qué es un error de sintaxis"));
b.push(el.p("Un **error de sintaxis** ocurre antes de que la sentencia llegue a ejecutarse: el motor no logra entender la estructura del texto que escribiste — falta una palabra clave, sobra o falta un símbolo, las palabras están en el orden equivocado. El motor nunca revisa si la tabla existe, si los datos son válidos, o si hay una fila que cumple la condición: simplemente no puede terminar de \"leer\" la sentencia. Por eso los errores de sintaxis se detectan de inmediato, sin tocar ni una fila de la base de datos."));
b.push(el.h2("Los cuatro errores de sintaxis DDL más comunes"));
b.push(el.h3("1. Falta una coma entre columnas de CREATE TABLE"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "  id_promocion INTEGER PRIMARY KEY",
  "  descripcion  VARCHAR(80) NOT NULL,",
  "  descuento_pct DECIMAL",
  ");",
  "-- Falta la coma después de 'PRIMARY KEY': el motor no sabe dónde termina",
  "-- una columna y empieza la siguiente.",
]));
b.push(el.p("Sin la coma, el motor intenta interpretar `descripcion` como si fuera parte de la definición de `id_promocion` (un segundo nombre, un segundo tipo...) y falla al no reconocer ese patrón. Es, con diferencia, el error de sintaxis más frecuente en CREATE TABLE."));
b.push(el.h3("2. Palabra clave mal escrita o en el orden equivocado"));
b.push(el.code([
  "ALTER TABLA vehiculos ADD COLUMN garantia_meses INTEGER;",
  "-- 'TABLA' no es una palabra reconocida; la correcta es TABLE.",
]));
b.push(el.p("`ALTER TABLA` (en vez de `ALTER TABLE`), `CREAT TABLE`, `DROP TALBE`... cualquier palabra clave del vocabulario fijo de SQL (CREATE, TABLE, ALTER, DROP, ADD, COLUMN, PRIMARY, KEY, FOREIGN, REFERENCES...) mal escrita hace que el motor no reconozca la sentencia. El orden también es fijo: `TABLE ALTER vehiculos` es tan inválido como `ALTER TABLA`, aunque las palabras sean correctas."));
b.push(el.h3("3. Paréntesis sin cerrar"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "  id_promocion INTEGER PRIMARY KEY,",
  "  descripcion  VARCHAR(80) NOT NULL;",
  "-- Falta el ')' que cierra la lista de columnas antes del ';'.",
]));
b.push(el.p("Cada paréntesis que se abre — la lista de columnas de CREATE TABLE, el tipo de dato `VARCHAR(80)`, la lista de columnas de FOREIGN KEY (...) — necesita su paréntesis de cierre correspondiente. El motor detecta el desbalance y lo reporta como un paréntesis faltante, aunque el error real esté varias líneas antes de donde el motor finalmente \"se da cuenta\"."));
b.push(el.h3("4. Tipo de dato mal formado"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "  id_promocion INTEGER PRIMARY KEY,",
  "  descuento_pct DECIMAL(5,)",
  ");",
  "-- Falta el segundo número dentro de los paréntesis de DECIMAL(precision, escala).",
]));
b.push(el.p("Tipos con parámetros — `VARCHAR(n)`, `DECIMAL(precision, escala)` — exigen números válidos dentro del paréntesis. Un paréntesis vacío, una coma de más o un texto donde se esperaba un número producen un error de sintaxis específico del tipo de dato."));
b.push(el.table(
  ["Error de sintaxis", "Ejemplo (roto)", "Corrección"],
  [
    ["Falta coma entre columnas", "id INTEGER PRIMARY KEY nombre VARCHAR(50)", "id INTEGER PRIMARY KEY, nombre VARCHAR(50)"],
    ["Palabra clave mal escrita", "ALTER TABLA vehiculos ...", "ALTER TABLE vehiculos ..."],
    ["Paréntesis sin cerrar", "CREATE TABLE t (id INT PRIMARY KEY;", "CREATE TABLE t (id INT PRIMARY KEY);"],
    ["Tipo de dato mal formado", "DECIMAL(5,)", "DECIMAL(5,2)"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como una receta de cocina con un paso mal escrito: 'agregar sal, pimieta' — el lector entiende la intención, pero un robot que sigue la receta al pie de la letra se detiene ahí, porque 'pimieta' no está en su lista de ingredientes conocidos. El SQL es igual de literal: no adivina qué quisiste decir."));
b.push(el.h2("Cómo leer un mensaje de error de sintaxis en un motor real"));
b.push(el.p("El examen de certificación presenta los errores tal como los reporta un motor real (por ejemplo, SQL Server), no en el formato amistoso en español de este simulador. Reconocer el patrón es lo que importa, no memorizar un texto exacto:"));
b.push(el.table(
  ["Situación", "En este simulador", "En SQL Server (motor real)"],
  [
    ["Falta una coma / palabra fuera de lugar", "\"Sobra texto al final de la consulta cerca de '...'.\"", "Msg 102, Level 15: Incorrect syntax near '...'."],
    ["Palabra clave no reconocida", "\"Se esperaba 'TABLE'.\"", "Msg 156, Level 15: Incorrect syntax near the keyword 'TABLA'."],
    ["Paréntesis sin cerrar", "\"Falta el paréntesis de cierre ')'.\"", "Msg 102, Level 15: Incorrect syntax near ';'."],
  ]
));
b.push(el.p("El patrón se repite: el motor da un número de mensaje (**Msg** en SQL Server, **ERROR NNNN** en MySQL), un nivel de severidad, y un texto que casi siempre incluye la palabra o el símbolo exacto donde \"se dio cuenta\" de que algo no encajaba — que no siempre es el mismo lugar donde está el error real (como el paréntesis sin cerrar del ejemplo anterior, detectado hasta el `;` final)."));
b.push(el.callout("Error común", "Buscar el problema exactamente en la posición que señala el mensaje, y solo ahí. El motor reporta dónde se DIO CUENTA del problema, que suele estar después del error real — especialmente con paréntesis sin cerrar o comas faltantes, donde el motor sigue leyendo token por token hasta que ya no puede continuar."));
b.push(el.callout("Buena práctica", "Ante un error de sintaxis, revisar primero los tres sospechosos más comunes en orden: (1) ¿faltan comas entre elementos de una lista? (2) ¿están bien escritas las palabras clave? (3) ¿todos los paréntesis abiertos tienen su cierre? Estas tres preguntas resuelven la gran mayoría de los errores de sintaxis en DDL."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.1 pide reconocer errores de sintaxis en sentencias que crean, modifican o eliminan objetos (CREATE, ALTER, DROP). Practica leyendo una sentencia DDL rota y, sin ejecutarla, identifica qué palabra, coma o paréntesis falta antes de corregirla."));

/* ===== 5.1.2 ===== */
b.push(el.h1("5.1.2  Errores en tiempo de ejecución (objeto ya existe, dependencias)"));
b.push(el.p("Un **error en tiempo de ejecución (runtime)** es distinto de uno de sintaxis: la sentencia está bien escrita — el motor la entiende perfectamente — pero no puede completarse por una razón relacionada con el ESTADO actual de la base de datos: un objeto que ya existe, un objeto que no existe, u otro objeto que todavía depende de él. A diferencia de un error de sintaxis, un error de runtime en DDL sí requiere que el motor primero revise el estado real de la base de datos antes de fallar."));
b.push(el.h2("Caso 1: el objeto ya existe"));
b.push(el.code([
  "CREATE TABLE vehiculos (",
  "  id_vehiculo INTEGER PRIMARY KEY,",
  "  marca VARCHAR(40)",
  ");",
  "-- Error: ya existe una tabla llamada 'vehiculos' en AutoPrisma.",
]));
b.push(el.p("`vehiculos` ya existe en el esquema de AutoPrisma (Unidad 1). La sentencia es sintácticamente perfecta — el motor la entiende sin problema — pero no puede crear una segunda tabla con el mismo nombre. Lo mismo aplica a vistas (`CREATE VIEW` sobre un nombre ya usado), procedimientos, funciones e índices: cada tipo de objeto exige un nombre único dentro de su categoría."));
b.push(el.p("La solución casi siempre es una de tres: usar un nombre distinto, eliminar primero el objeto existente con DROP (si en verdad ya no se necesita), o — para tablas — usar ALTER TABLE si lo que se buscaba era modificar la existente, no crear una nueva."));
b.push(el.h2("Caso 2: el objeto no existe"));
b.push(el.code([
  "ALTER TABLE vehiculo ADD COLUMN garantia_meses INTEGER;",
  "-- Error: no encuentro la tabla 'vehiculo' (sin 's' al final).",
  "-- Tablas disponibles: sucursales, empleados, clientes, vehiculos, ventas.",
]));
b.push(el.p("El error más frecuente de esta categoría es, simplemente, un nombre mal escrito (un plural olvidado, una letra de más o de menos). El motor no puede adivinar que \"vehiculo\" quería decir \"vehiculos\" — reporta que el objeto no existe y, en este simulador, incluso sugiere la lista de tablas disponibles para ayudar a detectar el error de dedo."));
b.push(el.h2("Caso 3: dependencias — no se puede eliminar un objeto que otro necesita"));
b.push(el.p("El caso más importante de esta lección, porque conecta directamente con la integridad referencial (Lección 1.4): **no se puede eliminar una tabla mientras otra tabla tenga una clave foránea que la referencie**, sin importar si hay filas o no — es una regla sobre la ESTRUCTURA, no sobre los datos."));
b.push(el.code([
  "DROP TABLE sucursales;",
  "-- Error: no se puede eliminar la tabla 'sucursales': la tabla 'empleados'",
  "-- tiene una clave foránea que la referencia",
  "-- (empleados.id_sucursal → sucursales.id_sucursal).",
  "-- Elimina primero esa clave foránea (o la tabla 'empleados'),",
  "-- y después vuelve a intentar el DROP TABLE.",
]));
b.push(el.p("`sucursales` es la tabla \"abuela\" del esquema de AutoPrisma: `empleados` y `vehiculos` la referencian directamente, y `ventas` referencia a `vehiculos` y a `empleados`. Intentar eliminar `sucursales` (o incluso `empleados`, mientras `ventas` la siga referenciando) se rechaza de inmediato, esté vacía la tabla o no."));
b.push(el.table(
  ["Intento", "¿Se puede?", "Por qué"],
  [
    ["DROP TABLE ventas", "Sí", "Ninguna otra tabla tiene una FK que apunte a ventas."],
    ["DROP TABLE vehiculos (sin borrar antes ventas)", "No", "ventas.id_vehiculo → vehiculos.id_vehiculo sigue existiendo."],
    ["DROP TABLE empleados (sin borrar antes ventas)", "No", "ventas.id_empleado → empleados.id_empleado sigue existiendo."],
    ["DROP TABLE sucursales (sin borrar antes empleados/vehiculos)", "No", "empleados y vehiculos referencian a sucursales."],
  ]
));
b.push(el.h2("El orden correcto para eliminar tablas relacionadas"));
b.push(el.p("La solución es la misma idea que ya se practicó para eliminar FILAS con DELETE (Lección 4.3.3), pero ahora aplicada a TABLAS completas: eliminar siempre de \"nieta\" a \"abuela\"."));
b.push(el.code([
  "DROP TABLE ventas;      -- 1) la más 'nieta': nadie depende de ella",
  "DROP TABLE vehiculos;   -- 2) ahora sí, ya no tiene quien la referencie desde ventas",
  "DROP TABLE empleados;   -- 2) igual que vehiculos",
  "DROP TABLE sucursales;  -- 3) al final, la 'abuela', ya sin empleados ni vehiculos",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como intentar tirar los cimientos de un edificio mientras el resto de la estructura sigue en pie: primero hay que retirar los pisos superiores, uno a uno, y solo al final se puede tocar la base."));
b.push(el.callout("Error común", "Suponer que el error de DROP TABLE bloqueado por dependencias es un error de sintaxis y revisar comas y paréntesis, cuando en realidad la sentencia está perfectamente escrita — el problema es de ESTADO (otra tabla todavía depende de esta), no de forma."));
b.push(el.callout("Buena práctica", "Antes de eliminar una tabla, preguntarse: ¿qué otras tablas del esquema tienen una columna FK que apunte a esta? En AutoPrisma conviene memorizar la cadena sucursales ← empleados/vehiculos ← ventas, porque es exactamente el orden que hay que seguir al revés para eliminar sin errores."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.1 distingue explícitamente 'objeto ya existe' de 'dependencias' como dos causas distintas de error en tiempo de ejecución sobre DDL. Ante un DROP o CREATE que falla, la primera pregunta es: ¿el motor entendió la sentencia pero no pudo aplicarla (runtime), o ni siquiera logró leerla (sintaxis)?"));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Un error de SINTAXIS ocurre antes de tocar la base de datos: el motor no logra entender la estructura de la sentencia (coma faltante, palabra clave mal escrita, paréntesis sin cerrar, tipo de dato mal formado)."));
b.push(el.li("Un error de RUNTIME ocurre con una sentencia bien escrita que el motor no puede aplicar por el estado actual de la base de datos: el objeto ya existe, el objeto no existe, u otro objeto todavía depende de él."));
b.push(el.li("No se puede eliminar una tabla mientras otra tabla tenga una clave foránea que la referencie, sin importar si hay filas o no — es una regla estructural."));
b.push(el.li("El orden correcto para eliminar tablas relacionadas va de 'nieta' a 'abuela': primero las tablas que dependen de otras, al final las que son referenciadas."));
b.push(el.li("Un motor real reporta cada error con un código (Msg en SQL Server, ERROR NNNN en MySQL) y un texto en inglés; el patrón detrás del mensaje es lo que hay que reconocer, no el texto exacto de un motor en particular."));

build({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.1 — Errores en gestión de objetos (DDL)",
  objective: "Objetivo ITS 5.1 · Solucionar fallas en consultas de gestión de objetos de datos",
  runningHead: "Unidad 5 · Lección 5.1 — Errores en DDL",
  intro: "Esta lección abre la Unidad 5 (Solución de Problemas), la última del curso, dedicada a diagnosticar y corregir errores en vez de solo escribir sentencias correctas. Se enfoca en DDL (CREATE, ALTER, DROP de tablas, vistas, procedimientos, funciones e índices, Unidad 2): primero los errores de SINTAXIS más comunes (comas faltantes, palabras clave mal escritas, paréntesis sin cerrar), y después los errores en TIEMPO DE EJECUCIÓN (un objeto que ya existe, uno que no existe, o uno que todavía es necesario para otro por una dependencia de clave foránea). Cada tema contrasta el mensaje amistoso de este simulador con el formato real de un motor como SQL Server, porque el examen de certificación presenta los errores tal como los reporta un motor real.",
  objectives: [
    "Distinguir un error de sintaxis (el motor no entiende la sentencia) de un error en tiempo de ejecución (el motor la entiende pero no puede aplicarla).",
    "Reconocer los errores de sintaxis DDL más comunes: coma faltante, palabra clave mal escrita, paréntesis sin cerrar, tipo de dato mal formado.",
    "Explicar por qué el motor rechaza crear un objeto con un nombre ya usado, o modificar/eliminar uno que no existe.",
    "Explicar por qué el motor rechaza eliminar una tabla mientras otra tabla la referencie por clave foránea, y en qué orden eliminar tablas relacionadas.",
    "Relacionar el mensaje amistoso de este simulador con el formato de error (código + texto) de un motor real como SQL Server.",
  ],
  keywords: [
    { t: "Error de sintaxis", d: "Falla detectada antes de ejecutar: el motor no logra entender la estructura de la sentencia." },
    { t: "Error en tiempo de ejecución (runtime)", d: "Falla detectada al intentar aplicar una sentencia bien escrita, por el estado actual de la base de datos." },
    { t: "Objeto ya existe", d: "Intento de CREATE sobre un nombre que ya está en uso por otro objeto del mismo tipo." },
    { t: "Dependencia", d: "Relación (normalmente por clave foránea) que impide eliminar un objeto mientras otro lo necesite." },
    { t: "Msg / ERROR NNNN", d: "Código numérico con el que un motor real (SQL Server: Msg; MySQL: ERROR) identifica cada tipo de error." },
  ],
}, b, out);
