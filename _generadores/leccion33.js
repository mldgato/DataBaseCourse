const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 3.3.1 ===== */
b.push(el.h1("3.3.1  COUNT, SUM, AVG, MIN, MAX"));
b.push(el.p("Hasta ahora, cada fila del resultado de un SELECT correspondía a una fila real de una tabla (o a la combinación de varias). Las **funciones de agregación** cambian esa lógica: en vez de mostrar cada fila por separado, **resumen muchas filas en un solo valor** — un total, un promedio, un conteo. Son la herramienta detrás de casi cualquier reporte: 'cuántas ventas', 'cuánto se vendió en total', 'cuál es el precio promedio'."));
b.push(el.h2("Las cinco funciones de agregación"));
b.push(el.table(
  ["Función", "Qué calcula"],
  [
    ["`COUNT(...)`", "Cuenta filas (o valores no NULL de una columna)."],
    ["`SUM(...)`", "Suma los valores numéricos (ignora NULL)."],
    ["`AVG(...)`", "Promedio de los valores numéricos (ignora NULL)."],
    ["`MIN(...)`", "El valor más pequeño."],
    ["`MAX(...)`", "El valor más grande."],
  ]
));
b.push(el.p("Sin ninguna otra cláusula, una función de agregación colapsa **toda la tabla** (o todo lo que quedó después de WHERE) en un solo valor — el resultado tiene una sola fila:"));
b.push(el.code([
  "-- ¿Cuántos vehículos hay en total?",
  "SELECT COUNT(*) AS total_vehiculos FROM vehiculos;",
  "",
  "-- ¿Cuál es el precio promedio de todos los vehículos?",
  "SELECT AVG(precio) AS precio_promedio FROM vehiculos;",
]));
b.push(el.h2("COUNT(*) frente a COUNT(columna)"));
b.push(el.p("`COUNT(*)` cuenta **filas**, sin importar si tienen NULL en alguna columna. `COUNT(columna)` cuenta solo las filas donde **esa columna específica** no es NULL — la diferencia importa exactamente en los mismos casos donde importó NULL en la Lección 3.2:"));
b.push(el.code([
  "-- AutoPrisma tiene 5 clientes, pero uno (Iván Roca) no tiene email registrado",
  "SELECT COUNT(*) AS total_clientes FROM clientes;        -- 5",
  "SELECT COUNT(email) AS clientes_con_email FROM clientes; -- 4",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como contar cuántas personas hay en una sala (COUNT(*), siempre da el total de personas) frente a contar cuántas de ellas traen paraguas (COUNT(paraguas), solo cuenta a las que sí tienen uno)."));
b.push(el.h2("Funciones de agregación combinadas con WHERE"));
b.push(el.p("Una función de agregación se puede combinar con WHERE (Lección 3.2): WHERE filtra las filas primero, y la agregación se calcula solo sobre las que sobrevivieron al filtro."));
b.push(el.code([
  "-- Precio máximo entre los vehículos DISPONIBLES",
  "SELECT MAX(precio) AS precio_maximo_disponible",
  "FROM vehiculos",
  "WHERE disponible = 1;",
]));
b.push(el.h2("Varias funciones de agregación en el mismo SELECT"));
b.push(el.p("Un mismo SELECT puede combinar varias funciones de agregación a la vez, cada una con su propio alias:"));
b.push(el.code([
  "SELECT COUNT(*) AS total, SUM(precio) AS suma, AVG(precio) AS promedio,",
  "       MIN(precio) AS minimo, MAX(precio) AS maximo",
  "FROM vehiculos;",
]));
b.push(el.table(
  ["total", "suma", "promedio", "minimo", "maximo"],
  [
    ["8", "1523000", "190375", "98000", "280000"],
  ]
));
b.push(el.h2("Las funciones ignoran NULL (excepto COUNT(*))"));
b.push(el.p("SUM, AVG, MIN y MAX simplemente **no toman en cuenta** los valores NULL al calcular — no los tratan como cero ni como ningún otro valor, los excluyen del cálculo. Si TODOS los valores de la columna fueran NULL (o no hay ninguna fila), el resultado de SUM/AVG/MIN/MAX es NULL; el de COUNT(*) es 0."));
b.push(el.table(
  ["Consulta sobre una tabla o filtro vacío", "Resultado"],
  [
    ["`COUNT(*)`", "0"],
    ["`SUM(...)`, `AVG(...)`, `MIN(...)`, `MAX(...)`", "NULL"],
  ]
));
b.push(el.h2("MIN y MAX también funcionan con texto y fechas"));
b.push(el.p("A diferencia de SUM y AVG (que solo tienen sentido con números), MIN y MAX también funcionan con texto (orden alfabético) y con fechas guardadas como texto en formato `AAAA-MM-DD` (orden cronológico):"));
b.push(el.code([
  "-- La fecha de la venta más antigua y de la más reciente",
  "SELECT MIN(fecha) AS primera_venta, MAX(fecha) AS ultima_venta",
  "FROM ventas;",
]));
b.push(el.callout("Error común", "Escribir `COUNT(columna)` esperando el total de filas, sin darse cuenta de que esa columna admite NULL. Si la intención es 'cuántas filas hay en total', la forma correcta es siempre `COUNT(*)`."));
b.push(el.callout("Buena práctica", "Usar siempre un alias (`AS`) en una función de agregación. Sin alias, el nombre de columna por defecto es el nombre de la función en mayúsculas (por ejemplo `COUNT`), que rara vez es un nombre claro para un reporte."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.3 lista explícitamente MIN, MAX, COUNT y AVG (AVERAGE), además de SUM. Ante una pregunta con datos que incluyen NULL, recuerda que las funciones de agregación los ignoran — no los tratan como cero."));

/* ===== 3.3.2 ===== */
b.push(el.h1("3.3.2  GROUP BY"));
b.push(el.p("Las funciones de agregación del tema anterior resumen **toda la tabla** en un solo valor. **GROUP BY** cambia eso: en vez de un solo resumen, produce **un resumen por cada grupo** — un total de ventas por sucursal, un conteo de vehículos por marca. Es, junto con las funciones de agregación, la base de casi cualquier reporte."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "-- ¿Cuántos vehículos hay de cada marca?",
  "SELECT marca, COUNT(*) AS cuantos",
  "FROM vehiculos",
  "GROUP BY marca",
  "ORDER BY marca;",
]));
b.push(el.p("GROUP BY toma todas las filas que comparten el mismo valor en `marca` y las junta en un solo grupo; la función de agregación (`COUNT(*)`) se calcula **por cada grupo**, no sobre toda la tabla."));
b.push(el.table(
  ["marca", "cuantos"],
  [
    ["Honda", "2"],
    ["Kia", "2"],
    ["Mazda", "1"],
    ["Nissan", "1"],
    ["Toyota", "2"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como separar una pila de fotos en montones por persona y contar cuántas fotos tiene cada quien: primero se agrupa (una pila por persona), luego se cuenta cada pila por separado."));
b.push(el.h2("La regla de oro de GROUP BY"));
b.push(el.p("Toda columna que aparece en el SELECT, si NO está dentro de una función de agregación, **debe** aparecer también en GROUP BY. La razón es conceptual: dentro de un grupo puede haber varias filas con valores distintos en otras columnas, y SQL no sabe cuál de esos valores mostrar a menos que se le diga explícitamente que agrupe por esa columna también."));
b.push(el.code([
  "-- ERROR: 'modelo' no está agrupado ni dentro de una función de agregación",
  "SELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca;",
  "",
  "-- CORRECTO: agregar 'modelo' al GROUP BY",
  "SELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca, modelo;",
]));
b.push(el.h2("GROUP BY con varias columnas"));
b.push(el.code([
  "-- Vehículos por sucursal y disponibilidad",
  "SELECT id_sucursal, disponible, COUNT(*) AS cuantos",
  "FROM vehiculos",
  "GROUP BY id_sucursal, disponible",
  "ORDER BY id_sucursal, disponible;",
]));
b.push(el.p("Con varias columnas, cada combinación distinta de valores forma su propio grupo — aquí, cada combinación de sucursal y disponibilidad."));
b.push(el.h2("GROUP BY con SUM"));
b.push(el.code([
  "-- Monto total de vehículos (por precio de lista) en cada sucursal",
  "SELECT id_sucursal, SUM(precio) AS valor_inventario",
  "FROM vehiculos",
  "GROUP BY id_sucursal",
  "ORDER BY valor_inventario DESC;",
]));
b.push(el.table(
  ["id_sucursal", "valor_inventario"],
  [
    ["2", "655000"],
    ["1", "560000"],
    ["3", "308000"],
  ]
));
b.push(el.p("Este patrón — agrupar por una dimensión (sucursal, marca, cliente, mes) y sumar o contar una métrica — es, en esencia, cómo se construyen la mayoría de los reportes de negocio en SQL."));
b.push(el.h2("GROUP BY con AVG, sobre una tabla distinta"));
b.push(el.p("GROUP BY funciona igual sobre cualquier tabla, no solo `vehiculos`. Por ejemplo, la comisión promedio por puesto en `empleados`:"));
b.push(el.code([
  "SELECT puesto, COUNT(*) AS cuantos, AVG(comision_pct) AS comision_promedio",
  "FROM empleados",
  "GROUP BY puesto",
  "ORDER BY puesto;",
]));
b.push(el.table(
  ["puesto", "cuantos", "comision_promedio"],
  [
    ["Gerente", "1", "2.0"],
    ["Vendedor", "5", "4.0"],
  ]
));
b.push(el.h2("GROUP BY después de un JOIN"));
b.push(el.p("GROUP BY también funciona sobre el resultado de un JOIN (Lección 3.1): las filas se combinan primero, y después se agrupan."));
b.push(el.code([
  "-- Número de ventas por sucursal (usando el nombre, no el id)",
  "SELECT s.nombre AS sucursal, COUNT(*) AS num_ventas",
  "FROM ventas ve",
  "INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo",
  "INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal",
  "GROUP BY s.nombre",
  "ORDER BY num_ventas DESC;",
]));
b.push(el.table(
  ["sucursal", "num_ventas"],
  [
    ["AutoPrisma Centro", "3"],
    ["AutoPrisma Norte", "1"],
    ["AutoPrisma Sur", "1"],
  ]
));
b.push(el.callout("Error común", "Poner una columna en el SELECT sin ponerla también en GROUP BY (ni envolverla en una función de agregación). El motor rechaza la consulta con un error — es exactamente el mismo tipo de error que se estudia a fondo en la Unidad 5 (solución de problemas)."));
b.push(el.callout("Buena práctica", "Antes de escribir GROUP BY, conviene responder dos preguntas: '¿por qué dimensión quiero agrupar?' (esa va en GROUP BY) y '¿qué quiero medir dentro de cada grupo?' (eso va en una función de agregación)."));
b.push(el.callout("Listo para la certificación", "GROUP BY es explícito en el objetivo ITS 3.3. Ante un SELECT con una función de agregación y otras columnas, revisa primero si esas otras columnas están en el GROUP BY — es la fuente más común de errores de sintaxis en consultas de agregación."));

/* ===== 3.3.3 ===== */
b.push(el.h1("3.3.3  HAVING (vs. WHERE)"));
b.push(el.p("WHERE filtra **filas individuales**, antes de agrupar. Pero, ¿cómo se filtra por el resultado de una función de agregación — por ejemplo, 'solo las marcas con 2 o más vehículos'? Para eso existe **HAVING**: filtra **grupos completos**, después de que GROUP BY ya los formó."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "-- Solo las marcas con 2 o más vehículos",
  "SELECT marca, COUNT(*) AS cuantos",
  "FROM vehiculos",
  "GROUP BY marca",
  "HAVING COUNT(*) >= 2",
  "ORDER BY marca;",
]));
b.push(el.p("HAVING va **después** de GROUP BY (y antes de ORDER BY, si lo hay). Su condición puede usar una función de agregación — algo que WHERE nunca puede hacer, porque WHERE actúa antes de que existan los grupos."));
b.push(el.table(
  ["marca", "cuantos"],
  [
    ["Honda", "2"],
    ["Kia", "2"],
    ["Toyota", "2"],
  ]
));
b.push(el.p("De las cinco marcas de AutoPrisma, HAVING descarta Mazda y Nissan (ambas con solo 1 vehículo) y conserva las tres marcas con 2 o más — GROUP BY ya había calculado el conteo de las cinco, HAVING solo decide cuáles de esos grupos se muestran."));
b.push(el.h2("Por qué WHERE no puede hacer esto"));
b.push(el.p("Intentar `WHERE COUNT(*) >= 2` es un error de sintaxis: en el momento en que WHERE se evalúa, todavía no se han formado los grupos, así que `COUNT(*)` no tiene ningún significado. El orden lógico de evaluación de una consulta con agregación es siempre: **FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY**."));
b.push(el.table(
  ["Cláusula", "¿Cuándo actúa?", "¿Puede usar funciones de agregación?"],
  [
    ["WHERE", "Antes de agrupar, fila por fila.", "No."],
    ["HAVING", "Después de agrupar, grupo por grupo.", "Sí."],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como organizar un torneo: primero se descalifica a jugadores individuales que no cumplen un requisito (WHERE, antes de formar los equipos), y después, ya con los equipos formados, se descalifica a los equipos que no llegan a cierto puntaje total (HAVING, sobre el resultado ya agrupado)."));
b.push(el.h2("WHERE y HAVING juntos"));
b.push(el.code([
  "-- De los vehículos DISPONIBLES, solo las sucursales con 2 o más",
  "SELECT id_sucursal, COUNT(*) AS cuantos",
  "FROM vehiculos",
  "WHERE disponible = 1",
  "GROUP BY id_sucursal",
  "HAVING COUNT(*) >= 2",
  "ORDER BY id_sucursal;",
]));
b.push(el.p("Aquí WHERE elimina primero los vehículos no disponibles; GROUP BY agrupa lo que queda por sucursal; HAVING se queda solo con las sucursales cuyo conteo (ya filtrado por WHERE) es 2 o más — en este caso, únicamente la sucursal 2. Cada cláusula hace su parte, en el orden correcto."));
b.push(el.callout("Error común", "Usar WHERE cuando la condición depende de una función de agregación (`WHERE SUM(...) > ...`, `WHERE COUNT(*) > ...`). Ese tipo de condición siempre va en HAVING."));
b.push(el.callout("Buena práctica", "Filtrar con WHERE todo lo que se pueda filtrar ANTES de agrupar (reduce cuántas filas hay que agrupar) y dejar en HAVING solo lo que realmente depende del resultado agrupado. Es más eficiente y, sobre todo, más claro de leer."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.3 pide explícitamente distinguir HAVING de WHERE. La pregunta clave para decidir cuál usar es: ¿la condición depende de una función de agregación? Si sí, HAVING; si no, WHERE."));

/* ===== 3.3.4 ===== */
b.push(el.h1("3.3.4  Taller: reportes con agregación"));
b.push(el.p("Este tema no presenta sintaxis nueva: junta todo lo aprendido en la Lección 3.3 (y lo combina con lo de las Lecciones 3.1 y 3.2) para construir reportes completos, del tipo que un gerente de AutoPrisma pediría de verdad."));
b.push(el.h2("Reporte 1: ventas totales por sucursal"));
b.push(el.code([
  "SELECT s.nombre AS sucursal, COUNT(ve.id_venta) AS num_ventas, SUM(ve.precio_venta) AS total_vendido",
  "FROM sucursales s",
  "LEFT JOIN vehiculos v ON v.id_sucursal = s.id_sucursal",
  "LEFT JOIN ventas ve ON ve.id_vehiculo = v.id_vehiculo",
  "GROUP BY s.nombre",
  "ORDER BY total_vendido DESC;",
]));
b.push(el.table(
  ["sucursal", "num_ventas", "total_vendido"],
  [
    ["AutoPrisma Centro", "3", "416000"],
    ["AutoPrisma Sur", "1", "205000"],
    ["AutoPrisma Norte", "1", "148000"],
  ]
));
b.push(el.p("Este reporte combina tres ideas: un LEFT JOIN (Lección 3.1) para no perder sucursales sin ventas, GROUP BY por sucursal, y dos funciones de agregación (COUNT y SUM) calculadas dentro de cada grupo."));
b.push(el.h2("Reporte 2: precio promedio por marca, solo las disponibles"));
b.push(el.code([
  "SELECT marca, AVG(precio) AS precio_promedio, COUNT(*) AS cuantos",
  "FROM vehiculos",
  "WHERE disponible = 1",
  "GROUP BY marca",
  "ORDER BY precio_promedio DESC;",
]));
b.push(el.table(
  ["marca", "precio_promedio", "cuantos"],
  [
    ["Toyota", "280000", "1"],
    ["Mazda", "260000", "1"],
    ["Honda", "245000", "1"],
    ["Kia", "98000", "1"],
  ]
));
b.push(el.p("Aquí WHERE (Lección 3.2) filtra antes de agrupar: el promedio se calcula solo sobre los vehículos disponibles de cada marca. Nissan no aparece porque su único vehículo (Sentra) no está disponible, así que WHERE lo elimina antes de que GROUP BY llegue a formar ese grupo."));
b.push(el.h2("Reporte 3: empleados con comisión total por encima de cierto umbral"));
b.push(el.code([
  "SELECT e.nombre, COUNT(ve.id_venta) AS ventas_realizadas, SUM(ve.precio_venta * e.comision_pct / 100) AS comision_total",
  "FROM empleados e",
  "INNER JOIN ventas ve ON ve.id_empleado = e.id_empleado",
  "GROUP BY e.nombre",
  "HAVING SUM(ve.precio_venta * e.comision_pct / 100) > 5000",
  "ORDER BY comision_total DESC;",
]));
b.push(el.table(
  ["nombre", "ventas_realizadas", "comision_total"],
  [
    ["Ana López", "2", "11000"],
    ["Elsa Peña", "1", "9225"],
    ["Carla Ruiz", "1", "7400"],
  ]
));
b.push(el.p("Este reporte combina INNER JOIN, una columna calculada dentro de SUM, GROUP BY y HAVING — prácticamente todo lo que enseña la Unidad 3. Nótese que `comision_pct` es un porcentaje (por ejemplo, 4.0 significa 4%), por eso la expresión dentro de SUM divide entre 100."));
b.push(el.h2("Método para construir un reporte con agregación"));
b.push(el.li("1.  Identificar la MÉTRICA: ¿qué se quiere medir? (un total, un conteo, un promedio) → función de agregación."));
b.push(el.li("2.  Identificar la DIMENSIÓN: ¿por qué se quiere separar el resultado? (por sucursal, por marca, por empleado) → columna de GROUP BY."));
b.push(el.li("3.  Identificar el FILTRO DE FILAS: ¿hay alguna condición sobre los datos originales, antes de agrupar? → WHERE."));
b.push(el.li("4.  Identificar el FILTRO DE GRUPOS: ¿hay alguna condición sobre el resultado ya agrupado? → HAVING."));
b.push(el.li("5.  Decidir el ORDEN del reporte → ORDER BY (a menudo por la misma métrica calculada)."));
b.push(el.callout("Listo para la certificación", "Los reportes con agregación son, en la práctica, donde se combinan la mayoría de los temas de la Unidad 3. Ante un enunciado de reporte, identifica primero la métrica (agregación) y la dimensión (GROUP BY) antes de empezar a escribir SQL — el resto de la consulta se arma alrededor de esas dos decisiones."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("COUNT, SUM, AVG, MIN y MAX resumen muchas filas en un solo valor; sin GROUP BY, resumen toda la tabla (o todo lo que quedó después de WHERE)."));
b.push(el.li("COUNT(*) cuenta filas; COUNT(columna) cuenta solo los valores no NULL de esa columna."));
b.push(el.li("SUM/AVG/MIN/MAX ignoran los NULL; sobre un conjunto vacío, dan NULL (COUNT(*) da 0)."));
b.push(el.li("GROUP BY produce un resultado por cada grupo de filas que comparten los mismos valores en las columnas indicadas."));
b.push(el.li("Toda columna del SELECT que no esté dentro de una función de agregación debe estar también en GROUP BY."));
b.push(el.li("HAVING filtra grupos DESPUÉS de agrupar y puede usar funciones de agregación; WHERE filtra filas ANTES de agrupar y no puede."));
b.push(el.li("Orden lógico de una consulta con agregación: FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY."));
b.push(el.li("Un reporte con agregación se construye identificando su métrica (función de agregación), su dimensión (GROUP BY), y sus filtros de fila y de grupo (WHERE y HAVING)."));

build({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.3 — Agregar datos (funciones de agregación)",
  objective: "Objetivo ITS 3.3 · Construir y analizar consultas que agregan datos",
  runningHead: "Unidad 3 · Lección 3.3 — Funciones de agregación",
  intro: "Esta lección cierra la Unidad 3 enseñando a resumir datos en vez de solo mostrarlos: las funciones de agregación COUNT, SUM, AVG, MIN y MAX, cómo producir un resumen por grupo con GROUP BY, cómo filtrar esos grupos con HAVING (a diferencia de WHERE), y cómo combinar todo lo anterior para construir reportes completos. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los cuatro temas cuenta con una actividad interactiva donde las consultas se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Calcular totales, promedios, conteos y extremos con COUNT, SUM, AVG, MIN y MAX.",
    "Distinguir COUNT(*) de COUNT(columna) y entender cómo tratan las funciones de agregación a los valores NULL.",
    "Producir un resumen por grupo con GROUP BY, respetando la regla de qué columnas pueden ir en el SELECT.",
    "Filtrar grupos con HAVING, distinguiéndolo de WHERE.",
    "Construir reportes completos combinando WHERE, GROUP BY, HAVING, ORDER BY y JOIN.",
  ],
  keywords: [
    { t: "COUNT / SUM / AVG / MIN / MAX", d: "Funciones de agregación: cuentan, suman, promedian o encuentran el extremo de un conjunto de filas." },
    { t: "GROUP BY", d: "Cláusula que agrupa filas con el mismo valor en una o varias columnas, para calcular una agregación por grupo." },
    { t: "HAVING", d: "Cláusula que filtra grupos ya formados, después de GROUP BY; a diferencia de WHERE, puede usar funciones de agregación." },
    { t: "Métrica", d: "El valor que se calcula dentro de cada grupo (típicamente una función de agregación)." },
    { t: "Dimensión", d: "La columna (o columnas) por la que se agrupa el resultado." },
  ],
}, b, out);
