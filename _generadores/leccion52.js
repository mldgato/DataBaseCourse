const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 5.2.1 ===== */
b.push(el.h1("5.2.1  Errores de sintaxis en SELECT / JOIN"));
b.push(el.p("La Unidad 3 enseñó a construir consultas SELECT: columnas, JOIN, WHERE, GROUP BY, HAVING, ORDER BY. Esta lección enseña a diagnosticar por qué una consulta SELECT falla — empezando, igual que en 5.1, por los errores de sintaxis: la consulta está mal formada y el motor no logra entenderla, sin llegar siquiera a revisar las tablas."));
b.push(el.h2("La regla más importante: el orden de las cláusulas es fijo"));
b.push(el.p("SQL exige que las cláusulas de un SELECT aparezcan siempre en este orden. Ninguna combinación distinta es válida, aunque todas las palabras estén bien escritas:"));
b.push(el.table(
  ["Orden", "Cláusula", "Obligatoria"],
  [
    ["1", "SELECT columnas", "Sí"],
    ["2", "FROM tabla [JOIN ... ON ...]", "Sí (excepto SELECT sin FROM de una expresión suelta)"],
    ["3", "WHERE condición", "No"],
    ["4", "GROUP BY columnas", "No"],
    ["5", "HAVING condición", "No (solo tiene sentido junto con GROUP BY)"],
    ["6", "ORDER BY columnas", "No"],
  ]
));
b.push(el.h2("El error clásico: ORDER BY antes de GROUP BY"));
b.push(el.code([
  "SELECT id_sucursal, COUNT(*) AS n",
  "FROM empleados",
  "ORDER BY id_sucursal",
  "GROUP BY id_sucursal;",
  "-- Error de sintaxis: 'GROUP' aparece donde ya no se esperaba nada",
  "-- (ORDER BY debe ser la ÚLTIMA cláusula, nunca antes de GROUP BY).",
]));
b.push(el.p("Es uno de los errores de sintaxis más frecuentes en consultas con agregación (Lección 3.3), precisamente porque ORDER BY y GROUP BY sirven para cosas relacionadas (organizar el resultado) y es fácil escribirlas en el orden en que se piensan, en vez del orden en que SQL las exige. La corrección es simplemente intercambiar las dos líneas."));
b.push(el.code([
  "SELECT id_sucursal, COUNT(*) AS n",
  "FROM empleados",
  "GROUP BY id_sucursal",
  "ORDER BY id_sucursal;   -- correcto: GROUP BY antes que ORDER BY",
]));
b.push(el.h2("Otros errores de sintaxis frecuentes en SELECT/JOIN"));
b.push(el.h3("JOIN sin ON"));
b.push(el.code([
  "SELECT e.nombre, s.nombre",
  "FROM empleados e",
  "INNER JOIN sucursales s;",
  "-- Error: el INNER JOIN necesita una condición ON.",
]));
b.push(el.p("A diferencia de la forma antigua `FROM tabla1, tabla2` (Lección 3.1.9), la palabra JOIN explícita (INNER, LEFT, RIGHT, FULL) siempre exige su cláusula ON — omitirla es un error de sintaxis, no un producto cartesiano silencioso."));
b.push(el.h3("WHERE antes que FROM"));
b.push(el.code([
  "SELECT nombre",
  "WHERE precio > 200000",
  "FROM vehiculos;",
  "-- Error: FROM debe ir inmediatamente después de la lista de columnas del SELECT.",
]));
b.push(el.h3("Coma de más (o de menos) en la lista de columnas"));
b.push(el.code([
  "SELECT marca, modelo,",
  "FROM vehiculos;",
  "-- La coma después de 'modelo' deja la lista de columnas incompleta:",
  "-- el motor espera un tercer nombre de columna y en su lugar encuentra FROM.",
]));
b.push(el.table(
  ["Error", "Ejemplo (roto)", "Corrección"],
  [
    ["ORDER BY antes de GROUP BY", "... ORDER BY x GROUP BY x", "... GROUP BY x ORDER BY x"],
    ["JOIN sin ON", "... INNER JOIN sucursales s;", "... INNER JOIN sucursales s ON e.id_sucursal = s.id_sucursal;"],
    ["WHERE antes de FROM", "SELECT n WHERE ... FROM t", "SELECT n FROM t WHERE ..."],
    ["Coma de más al final de la lista", "SELECT marca, modelo, FROM t", "SELECT marca, modelo FROM t"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como armar una oración leyendo las palabras en el orden equivocado: 'Vehículos de sucursal la muestra' se entiende por contexto para una persona, pero un motor SQL exige la gramática exacta, sin excepciones."));
b.push(el.callout("Error común", "Pensar el orden de las cláusulas como el orden en que el motor las EJECUTA internamente (que en realidad es distinto: primero FROM/JOIN, luego WHERE, luego GROUP BY, luego HAVING, luego SELECT, y al final ORDER BY) y no como el orden en que hay que ESCRIBIRLAS. Para escribir la sentencia, lo único que importa es el orden fijo de arriba: SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY."));
b.push(el.callout("Buena práctica", "Memorizar el orden con la frase completa 'SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY' (aunque una consulta no use todas las cláusulas, las que sí use deben respetar ese orden relativo)."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.2 pide reconocer errores de sintaxis en consultas de recuperación de datos. El examen suele mostrar una consulta con dos cláusulas intercambiadas (como ORDER BY antes de GROUP BY) y pedir identificar cuál sobra o está fuera de orden."));

/* ===== 5.2.2 ===== */
b.push(el.h1("5.2.2  Errores lógicos / runtime (columna ambigua, GROUP BY inválido)"));
b.push(el.p("Una consulta SELECT puede estar perfectamente escrita — el motor la entiende sin problema — y aun así fallar al ejecutarse, porque el significado de alguna columna es ambiguo o porque viola las reglas de agregación de GROUP BY (Lección 3.3). Estos son errores en tiempo de ejecución, no de sintaxis."));
b.push(el.h2("Columna ambigua: el mismo nombre existe en varias tablas del JOIN"));
b.push(el.code([
  "SELECT nombre",
  "FROM empleados e",
  "JOIN sucursales s ON e.id_sucursal = s.id_sucursal;",
  "-- Error: la columna 'nombre' es ambigua (existe en varias tablas).",
  "-- Usa alias.columna, p. ej. e.nombre.",
]));
b.push(el.p("Tanto `empleados` como `sucursales` tienen una columna llamada `nombre` (el nombre del empleado, y el nombre de la sucursal). Al escribir solo `nombre` sin indicar de cuál tabla, el motor no puede decidir cuál de las dos quisiste — y, a diferencia de adivinar, reporta el error. La solución siempre es calificar la columna con su alias: `e.nombre` o `s.nombre`."));
b.push(el.table(
  ["Consulta", "¿Ambigua?", "Por qué"],
  [
    ["SELECT nombre FROM empleados e JOIN sucursales s ON ...", "Sí", "'nombre' existe en ambas tablas."],
    ["SELECT e.nombre FROM empleados e JOIN sucursales s ON ...", "No", "El alias e. deja claro cuál 'nombre' se pide."],
    ["SELECT puesto FROM empleados e JOIN sucursales s ON ...", "No", "'puesto' solo existe en empleados."],
  ]
));
b.push(el.p("La ambigüedad depende exclusivamente de qué tablas participan en la consulta: `puesto` nunca es ambigua en AutoPrisma porque solo `empleados` la tiene, pero `nombre` sí lo es en cualquier consulta que combine dos o más de las tablas que la tienen (`sucursales`, `empleados`, `clientes` también tiene `nombre`)."));
b.push(el.h2("GROUP BY inválido: una columna que no está agrupada ni agregada"));
b.push(el.code([
  "SELECT id_sucursal, nombre, COUNT(*) AS empleados_totales",
  "FROM empleados",
  "GROUP BY id_sucursal;",
  "-- Error: la columna 'nombre' debe aparecer en GROUP BY o estar dentro",
  "-- de una función de agregación, como SUM(...) o COUNT(...).",
]));
b.push(el.p("La regla de GROUP BY (introducida en 3.3.2) es estricta: toda columna que aparece en el SELECT y NO está en GROUP BY debe estar dentro de una función de agregación (COUNT, SUM, AVG, MIN, MAX). `nombre` no cumple ninguna de las dos condiciones — no está en el GROUP BY y no está dentro de una función — así que el motor no sabe qué valor de `nombre` mostrar para un grupo que puede tener VARIAS filas con nombres distintos."));
b.push(el.p("Dos formas válidas de corregirlo, según lo que realmente se necesite:"));
b.push(el.code([
  "-- Opción 1: agregar la columna al GROUP BY (si tiene sentido agrupar también por ella)",
  "SELECT id_sucursal, nombre, COUNT(*) AS empleados_totales",
  "FROM empleados",
  "GROUP BY id_sucursal, nombre;",
  "",
  "-- Opción 2: envolverla en una función de agregación (si solo se quiere UN valor representativo)",
  "SELECT id_sucursal, MIN(nombre) AS un_nombre, COUNT(*) AS empleados_totales",
  "FROM empleados",
  "GROUP BY id_sucursal;",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como pedir 'el color del carro' después de agrupar carros por marca: si una marca tiene carros de varios colores, la pregunta no tiene una sola respuesta — hay que decidir si agrupar también por color, o pedir un resumen (como 'cuántos colores distintos' en vez de 'el color')."));
b.push(el.h2("Cómo distinguir columna ambigua de GROUP BY inválido"));
b.push(el.table(
  ["Pista en el mensaje de error", "Causa probable"],
  [
    ["\"es ambigua (existe en varias tablas)\"", "La misma columna existe en dos o más tablas del FROM/JOIN; falta el alias."],
    ["\"debe aparecer en GROUP BY o estar dentro de una función de agregación\"", "Hay GROUP BY en la consulta y una columna del SELECT no está agrupada ni agregada."],
  ]
));
b.push(el.callout("Error común", "Confundir estos dos errores porque ambos mencionan 'columna' en el mensaje. La ambigüedad es sobre DE QUÉ TABLA viene la columna (se resuelve con un alias); el error de GROUP BY es sobre CÓMO RESUMIR una columna dentro de un grupo (se resuelve agregándola al GROUP BY o envolviéndola en una función)."));
b.push(el.callout("Buena práctica", "En cualquier consulta con JOIN, calificar SIEMPRE las columnas con su alias (`e.nombre`, no solo `nombre`), aunque en ese momento no exista ambigüedad — evita que la consulta se rompa después, si alguien agrega una tabla nueva con una columna del mismo nombre."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.2 agrupa 'columna ambigua' y 'GROUP BY inválido' como los dos errores lógicos/runtime más representativos de una consulta de recuperación de datos. Ante cualquiera de los dos, la sentencia es sintácticamente correcta — el problema está en cómo se relacionan las columnas con las tablas o con la agrupación."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("El orden de las cláusulas de un SELECT es fijo: SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY. Escribirlas fuera de orden (como ORDER BY antes de GROUP BY) es un error de sintaxis."));
b.push(el.li("Un JOIN explícito (INNER/LEFT/RIGHT/FULL) siempre exige su cláusula ON; omitirla es un error de sintaxis."));
b.push(el.li("Una columna es AMBIGUA cuando el mismo nombre existe en dos o más tablas de la consulta y no se indica de cuál viene; se corrige calificándola con su alias (tabla.columna)."));
b.push(el.li("Con GROUP BY, toda columna del SELECT que no esté agrupada debe estar dentro de una función de agregación (COUNT, SUM, AVG, MIN, MAX); si no cumple ninguna, el motor no sabe qué valor mostrar para el grupo."));
b.push(el.li("Ambigüedad y GROUP BY inválido son errores en TIEMPO DE EJECUCIÓN, no de sintaxis: la consulta está bien escrita, pero el motor no puede resolverla con la información disponible."));

build({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.2 — Errores en recuperación de datos",
  objective: "Objetivo ITS 5.2 · Solucionar fallas en consultas de recuperación de datos",
  runningHead: "Unidad 5 · Lección 5.2 — Errores en SELECT",
  intro: "Esta lección continúa la Unidad 5 aplicando el troubleshooting a la recuperación de datos (Unidad 3): SELECT, JOIN, WHERE, GROUP BY, HAVING, ORDER BY. Primero los errores de sintaxis más comunes — con especial atención al orden fijo y obligatorio de las cláusulas, cuya violación (como escribir ORDER BY antes de GROUP BY) es uno de los errores más frecuentes en consultas con agregación — y después dos errores lógicos/runtime centrales: la columna ambigua en un JOIN y la violación de las reglas de GROUP BY. Todos los ejemplos usan AutoPrisma y contrastan el mensaje de este simulador con el patrón que produce un motor real.",
  objectives: [
    "Recitar el orden obligatorio de las cláusulas de un SELECT: SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY.",
    "Detectar y corregir un SELECT con cláusulas fuera de orden, como ORDER BY antes de GROUP BY.",
    "Reconocer por qué un JOIN explícito sin ON es un error de sintaxis.",
    "Explicar por qué una columna se vuelve ambigua al combinar tablas con JOIN, y corregirla calificándola con su alias.",
    "Explicar por qué una columna no agrupada ni agregada en una consulta con GROUP BY produce un error, y corregirlo de las dos formas válidas.",
  ],
  keywords: [
    { t: "Orden de cláusulas", d: "Secuencia fija en la que deben escribirse SELECT, FROM, WHERE, GROUP BY, HAVING y ORDER BY." },
    { t: "Columna ambigua", d: "Columna cuyo nombre existe en más de una tabla de la consulta, sin alias que la distinga." },
    { t: "Calificar una columna", d: "Anteponerle el alias de su tabla (tabla.columna) para eliminar cualquier ambigüedad." },
    { t: "GROUP BY inválido", d: "Situación en la que una columna del SELECT no está agrupada ni dentro de una función de agregación." },
    { t: "Error lógico / runtime", d: "Falla que ocurre al ejecutar una consulta bien escrita, por cómo se relacionan sus columnas y tablas." },
  ],
}, b, out);
