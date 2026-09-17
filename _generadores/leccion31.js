const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 3.1.1 ===== */
b.push(el.h1("3.1.1  SELECT básico: columnas y todas (*)"));
b.push(el.p("Las Unidades 1 y 2 se dedicaron a diseñar y crear los objetos de una base de datos: tablas, vistas, procedimientos, funciones, índices. La Unidad 3 cambia de enfoque: ya con los datos guardados, ¿cómo se recuperan? La sentencia **SELECT** es la herramienta central para leer datos, y esta lección explora a fondo todo lo que puede hacer un SELECT sobre una sola tabla o combinando varias."));
b.push(el.h2("Seleccionar columnas específicas"));
b.push(el.p("La forma más simple de SELECT indica exactamente qué columnas se quieren, separadas por comas, y de qué tabla:"));
b.push(el.code([
  "SELECT marca, modelo, precio",
  "FROM vehiculos;",
]));
b.push(el.p("Esto devuelve únicamente esas tres columnas, en ese orden, para todas las filas de `vehiculos` — sin ningún WHERE que filtre filas (eso se estudia en la Lección 3.2)."));
b.push(el.h2("Seleccionar todas las columnas con *"));
b.push(el.p("El asterisco `*` es un atajo para 'todas las columnas de la tabla', sin tener que escribir cada nombre:"));
b.push(el.code([
  "SELECT * FROM vehiculos;",
]));
b.push(el.table(
  ["", "SELECT columna1, columna2", "SELECT *"],
  [
    ["¿Qué devuelve?", "Solo las columnas indicadas, en ese orden.", "Todas las columnas de la tabla, en su orden de definición."],
    ["¿Qué pasa si la tabla cambia?", "El resultado no cambia (columnas fijas).", "Si se agrega o quita una columna, el resultado cambia automáticamente."],
    ["Uso recomendado", "Consultas de producción: predecible y más liviano.", "Exploración rápida, revisar qué hay en una tabla."],
  ]
));
b.push(el.callout("Buena práctica", "En una consulta que otro sistema o reporte va a depender de ella, es mejor nombrar las columnas explícitamente en vez de usar *. Si alguien agrega una columna nueva a la tabla más adelante, un SELECT * cambia su resultado sin avisar, mientras que un SELECT con columnas nombradas sigue devolviendo exactamente lo mismo."));
b.push(el.callout("Error común", "Olvidar el FROM, o escribirlo antes que las columnas. La estructura siempre es SELECT <columnas> FROM <tabla>, en ese orden — SQL no es flexible con el orden de sus cláusulas principales."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 evalúa 'construir y analizar consultas que seleccionan datos'. La base de todo son estos dos elementos: qué columnas (columna por columna, o *) y de qué tabla (FROM)."));

/* ===== 3.1.2 ===== */
b.push(el.h1("3.1.2  Alias de columna y columnas calculadas"));
b.push(el.p("Un SELECT no está limitado a devolver columnas tal como existen en la tabla: puede **calcular** nuevos valores a partir de ellas (columnas calculadas) y puede **renombrar** cualquier columna del resultado (alias), sin que ninguna de las dos cosas modifique la tabla original."));
b.push(el.h2("Alias de columna: AS"));
b.push(el.p("Un **alias** le da un nombre distinto a una columna dentro del resultado, con la palabra clave **AS**. Es puramente cosmético para el resultado — no cambia el nombre real de la columna en la tabla:"));
b.push(el.code([
  "SELECT nombre AS cliente, ciudad AS ciudad_cliente",
  "FROM clientes;",
]));
b.push(el.h2("Columnas calculadas"));
b.push(el.p("Una **columna calculada** (o columna computada) es una expresión — típicamente aritmética — que se evalúa para cada fila y aparece como una columna más en el resultado. SQL admite los operadores `+`, `-`, `*`, `/`, con paréntesis para agrupar:"));
b.push(el.code([
  "SELECT marca, modelo, precio, precio * 1.16 AS precio_con_iva",
  "FROM vehiculos;",
]));
b.push(el.p("Aquí `precio_con_iva` no existe como columna en la tabla `vehiculos`: se calcula al vuelo, multiplicando `precio` por 1.16, una vez por cada fila del resultado."));
b.push(el.callout("Ejemplo cotidiano", "Es como cuando un mesero suma el precio de varios platillos y añade la propina en la cuenta: el total con propina no está guardado en ningún lado de antemano, se calcula en el momento a partir de números que sí existen (el precio de cada platillo)."));
b.push(el.h2("Siempre usa AS en una columna calculada"));
b.push(el.p("Si una columna calculada no lleva alias, el motor le asigna un nombre genérico y poco útil al resultado (por ejemplo, algo como `col1`). Por eso es una práctica casi obligatoria ponerle siempre un alias descriptivo a cualquier columna calculada:"));
b.push(el.code([
  "-- Sin alias: el resultado tiene un nombre de columna poco claro",
  "SELECT precio * 1.16 FROM vehiculos;",
  "",
  "-- Con alias: el resultado es legible e inmediatamente reutilizable",
  "SELECT precio * 1.16 AS precio_con_iva FROM vehiculos;",
]));
b.push(el.table(
  ["Expresión", "Significado"],
  [
    ["`precio * 1.16`", "Precio con 16% agregado (por ejemplo, impuesto)."],
    ["`precio - (precio * 0.10)`", "Precio con 10% de descuento."],
    ["`(precio_venta - precio) `", "Diferencia entre el precio de venta y el precio de lista (ganancia o pérdida)."],
  ]
));
b.push(el.callout("Error común", "Pensar que una columna calculada modifica los datos guardados en la tabla. No es así: `precio * 1.16 AS precio_con_iva` no cambia el valor de `precio` en `vehiculos`; solo aparece calculado en el resultado de ESTA consulta."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona explícitamente 'column alias' y 'computed columns'. Ante una consulta con una expresión aritmética en el SELECT, identifica qué columnas reales intervienen y qué alias tendrá el resultado."));

/* ===== 3.1.3 ===== */
b.push(el.h1("3.1.3  Concatenación: operador + y CONCAT()"));
b.push(el.p("Además de sumar o restar números, el operador `+` también sirve para **concatenar** (unir) cadenas de texto. ANSI SQL además ofrece la función **CONCAT()**, que hace lo mismo pero con una diferencia importante frente a NULL, como se verá en este tema."));
b.push(el.h2("Concatenar con +"));
b.push(el.code([
  "SELECT nombre + ' - ' + ciudad AS cliente_y_ciudad",
  "FROM clientes;",
]));
b.push(el.p("Cuando ambos lados de `+` son texto, el resultado es la unión de ambas cadenas: `'Luis Toc' + ' - ' + 'Guatemala'` produce `'Luis Toc - Guatemala'`."));
b.push(el.h2("Concatenar con CONCAT()"));
b.push(el.p("**CONCAT(valor1, valor2, ...)** admite dos o más argumentos y los une en una sola cadena, sin necesidad de escribir `+` entre cada uno:"));
b.push(el.code([
  "SELECT CONCAT(nombre, ' - ', ciudad) AS cliente_y_ciudad",
  "FROM clientes;",
]));
b.push(el.h2("La diferencia clave: NULL"));
b.push(el.p("AutoPrisma tiene un cliente sin correo registrado (`email` es NULL). Esto revela la diferencia central entre `+` y `CONCAT()`:"));
b.push(el.code([
  "-- Con +: si CUALQUIER parte es NULL, el resultado completo es NULL",
  "SELECT nombre + ' <' + email + '>' AS contacto FROM clientes;",
  "-- Para el cliente sin email: contacto = NULL",
  "",
  "-- Con CONCAT(): NULL se trata como cadena vacía, el resto sí se concatena",
  "SELECT CONCAT(nombre, ' <', email, '>') AS contacto FROM clientes;",
  "-- Para el cliente sin email: contacto = 'Luis Toc <>'",
]));
b.push(el.table(
  ["", "Operador +", "CONCAT()"],
  [
    ["Cantidad de valores", "Dos a la vez (se puede encadenar).", "Dos o más en una sola llamada."],
    ["¿Qué pasa si un valor es NULL?", "Todo el resultado se vuelve NULL.", "Ese valor se trata como cadena vacía; el resto se concatena igual."],
  ]
));
b.push(el.callout("Buena práctica", "Cuando una columna puede tener NULL (como email en clientes), CONCAT() suele ser más seguro que + para armar un texto combinado, precisamente porque no arrastra el NULL a todo el resultado."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona explícitamente 'concatenation using the + operator and CONCAT()'. Ante un ejercicio con columnas que pueden ser NULL, reconoce cuál de las dos formas conviene según si se quiere o no que el NULL 'contamine' el resultado."));

/* ===== 3.1.4 ===== */
b.push(el.h1("3.1.4  DISTINCT: eliminar duplicados"));
b.push(el.p("Al seleccionar solo algunas columnas de una tabla con muchas filas, es común que varias filas terminen teniendo el mismo valor en esas columnas — por ejemplo, varios vehículos de la misma marca. **DISTINCT** elimina esas repeticiones del resultado."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "SELECT DISTINCT marca",
  "FROM vehiculos;",
]));
b.push(el.p("Sin DISTINCT, esta consulta devolvería una fila por cada vehículo (8 filas, con marcas repetidas). Con DISTINCT, devuelve una sola fila por cada marca diferente que exista en la tabla."));
b.push(el.h2("DISTINCT considera TODAS las columnas seleccionadas juntas"));
b.push(el.p("Cuando se seleccionan varias columnas, DISTINCT no elimina duplicados columna por columna: elimina filas donde la **combinación completa** de todas las columnas seleccionadas se repite."));
b.push(el.code([
  "SELECT DISTINCT marca, id_sucursal",
  "FROM vehiculos;",
]));
b.push(el.p("Esta consulta deja una fila por cada combinación distinta de marca y sucursal — si 'Toyota' aparece en dos sucursales distintas, esas dos combinaciones sí se conservan ambas, porque como combinación (marca, sucursal) no son iguales entre sí."));
b.push(el.table(
  ["Consulta", "¿Qué elimina?"],
  [
    ["`SELECT DISTINCT marca FROM vehiculos;`", "Marcas repetidas — una fila por marca."],
    ["`SELECT DISTINCT marca, id_sucursal FROM vehiculos;`", "Combinaciones repetidas de (marca, sucursal) — no marcas por separado."],
    ["`SELECT marca FROM vehiculos;` (sin DISTINCT)", "Nada — una fila por cada vehículo, aunque la marca se repita."],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como pedir la lista de 'ciudades donde tenemos clientes' en vez de la lista de 'clientes': si diez clientes viven en la misma ciudad, sin DISTINCT esa ciudad aparecería diez veces; con DISTINCT aparece una sola."));
b.push(el.callout("Error común", "Colocar DISTINCT antes de cada columna (`SELECT DISTINCT marca, DISTINCT modelo`). DISTINCT se escribe **una sola vez**, justo después de SELECT, y aplica a toda la lista de columnas junta."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona DISTINCT explícitamente. Ante un ejercicio, distingue si se pide eliminar duplicados de una sola columna o de una combinación de varias — la sintaxis es la misma, pero el resultado cambia según cuántas columnas se seleccionen."));

/* ===== 3.1.5 ===== */
b.push(el.h1("3.1.5  NULLIF()"));
b.push(el.p("**NULLIF()** es una función que compara dos valores y, si son iguales, obliga al resultado a ser NULL. Es la contraparte de comparar 'si son distintos, muéstrame el valor' — muy útil para evitar errores o para marcar casos especiales como 'sin dato válido'."));
b.push(el.h2("Sintaxis y comportamiento"));
b.push(el.code([
  "NULLIF(valor1, valor2)",
]));
b.push(el.table(
  ["¿valor1 es igual a valor2?", "Resultado de NULLIF"],
  [
    ["Sí", "NULL"],
    ["No", "valor1 (el primer argumento, sin cambios)"],
  ]
));
b.push(el.code([
  "SELECT NULLIF(5, 5) AS a,   -- NULL, porque 5 = 5",
  "       NULLIF(5, 3) AS b;   -- 5, porque 5 <> 3",
]));
b.push(el.h2("El caso de uso clásico: evitar división entre cero"));
b.push(el.p("El uso más común de NULLIF es dentro de una división, para convertir un divisor igual a cero en NULL — y así evitar el error de 'división entre cero', ya que dividir por NULL da NULL en lugar de fallar:"));
b.push(el.code([
  "SELECT precio / NULLIF(anio - 2020, 0) AS precio_por_anio",
  "FROM vehiculos;",
  "-- Si anio = 2020, (anio - 2020) es 0; NULLIF lo convierte en NULL",
  "-- y el resultado de esa fila es NULL en vez de un error.",
]));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("Otro uso típico: tratar un valor 'centinela' (un valor especial usado para representar 'sin dato', en sistemas donde no se puede usar NULL directamente) como si fuera NULL de verdad. Por ejemplo, si una columna usara `0` para representar 'sin comisión asignada':"));
b.push(el.code([
  "SELECT nombre, NULLIF(comision_pct, 0) AS comision_real",
  "FROM empleados;",
  "-- Un empleado con comision_pct = 0 mostrará NULL en comision_real,",
  "-- distinguiéndolo de un empleado con una comisión válida.",
]));
b.push(el.callout("Error común", "Confundir el orden de los argumentos. NULLIF(a, b) siempre regresa **a** (no b) cuando son distintos — el segundo argumento solo se usa para la comparación, nunca aparece en el resultado."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona NULLIF() de forma explícita. El caso de uso que más se pregunta es evitar la división entre cero: NULLIF(divisor, 0) dentro de una división."));

/* ===== 3.1.6 ===== */
b.push(el.h1("3.1.6  INNER JOIN"));
b.push(el.p("Hasta ahora, cada SELECT ha leído una sola tabla. Pero la información de AutoPrisma vive repartida en varias tablas relacionadas (Unidad 1): un vehículo pertenece a una sucursal, una venta involucra un vehículo, un cliente y un empleado. **JOIN** es la operación que combina filas de dos (o más) tablas relacionadas en un solo resultado."));
b.push(el.h2("INNER JOIN: solo las coincidencias"));
b.push(el.p("**INNER JOIN** combina las filas de dos tablas únicamente cuando existe una coincidencia entre ellas, según la condición indicada en **ON**. Si una fila de una tabla no tiene ninguna fila correspondiente en la otra, esa fila **no aparece** en el resultado."));
b.push(el.code([
  "SELECT v.marca, v.modelo, s.nombre AS sucursal",
  "FROM vehiculos v",
  "INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal;",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como cruzar dos listas de invitados para una fiesta: una lista tiene nombres y otra tiene qué mesa les toca. Un INNER JOIN solo muestra a quienes aparecen en AMBAS listas — si alguien está en una lista pero no en la otra, no sale en el cruce."));
b.push(el.h2("Anatomía de un JOIN"));
b.push(el.table(
  ["Parte", "Función"],
  [
    ["`FROM vehiculos v`", "Tabla izquierda del JOIN, con su alias `v`."],
    ["`INNER JOIN sucursales s`", "Tabla derecha del JOIN, con su alias `s`."],
    ["`ON v.id_sucursal = s.id_sucursal`", "Condición de coincidencia: la clave foránea de una tabla contra la clave primaria de la otra."],
  ]
));
b.push(el.p("Los alias (`v`, `s`) no son obligatorios, pero se vuelven casi indispensables en cuanto hay más de una tabla: permiten escribir `v.marca` en vez de `vehiculos.marca`, y son obligatorios cuando dos tablas comparten un nombre de columna (como `id_sucursal` aquí)."));
b.push(el.h2("Combinar tres tablas"));
b.push(el.p("Un JOIN no se limita a dos tablas: se pueden encadenar varios INNER JOIN para combinar tantas tablas relacionadas como haga falta."));
b.push(el.code([
  "SELECT ve.fecha, c.nombre AS cliente, v.marca, v.modelo, ve.precio_venta",
  "FROM ventas ve",
  "INNER JOIN clientes c ON ve.id_cliente = c.id_cliente",
  "INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;",
]));
b.push(el.callout("Error común", "Olvidar la cláusula ON. Sin ON, el motor no sabe cómo relacionar las filas de ambas tablas y la consulta falla (o, en motores que sí lo permiten sin condición, produce un CROSS JOIN accidental — tema 3.1.9 — con muchas más filas de las esperadas)."));
b.push(el.callout("Listo para la certificación", "INNER JOIN es la base de todos los demás tipos de JOIN de esta lección. Practica identificar, en un enunciado, cuál es la clave foránea y cuál la clave primaria que deben coincidir en el ON."));

/* ===== 3.1.7 ===== */
b.push(el.h1("3.1.7  LEFT JOIN y RIGHT JOIN"));
b.push(el.p("INNER JOIN (tema 3.1.6) descarta cualquier fila sin coincidencia. A veces, sin embargo, es exactamente lo contrario lo que se necesita: ver TODAS las filas de una tabla, tengan o no coincidencia en la otra. Para eso existen **LEFT JOIN** y **RIGHT JOIN**."));
b.push(el.h2("LEFT JOIN: todas las filas de la tabla izquierda"));
b.push(el.p("**LEFT JOIN** (o LEFT OUTER JOIN) conserva **todas** las filas de la tabla que aparece a la izquierda del JOIN, tengan o no coincidencia en la tabla derecha. Cuando no hay coincidencia, las columnas de la tabla derecha aparecen como NULL."));
b.push(el.code([
  "SELECT v.marca, v.modelo, ve.fecha, ve.precio_venta",
  "FROM vehiculos v",
  "LEFT JOIN ventas ve ON v.id_vehiculo = ve.id_vehiculo;",
]));
b.push(el.p("Esta consulta muestra a **todos** los vehículos del inventario, incluso los que todavía no se han vendido — para esos vehículos, `fecha` y `precio_venta` aparecen como NULL, en lugar de que el vehículo simplemente desaparezca del resultado (como pasaría con INNER JOIN)."));
b.push(el.h2("RIGHT JOIN: todas las filas de la tabla derecha"));
b.push(el.p("**RIGHT JOIN** es exactamente el espejo de LEFT JOIN: conserva todas las filas de la tabla de la **derecha**, y rellena con NULL las columnas de la tabla izquierda cuando no hay coincidencia."));
b.push(el.code([
  "SELECT v.marca, v.modelo, ve.fecha, ve.precio_venta",
  "FROM ventas ve",
  "RIGHT JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;",
]));
b.push(el.p("Nótese que esta consulta produce exactamente el mismo resultado que el LEFT JOIN anterior — porque intercambiar RIGHT JOIN con las tablas en el orden opuesto es equivalente a un LEFT JOIN. Por eso, en la práctica, la mayoría de las personas usa casi siempre LEFT JOIN y evita RIGHT JOIN, simplemente reordenando las tablas."));
b.push(el.table(
  ["", "LEFT JOIN", "RIGHT JOIN"],
  [
    ["¿Qué tabla conserva TODAS sus filas?", "La de la izquierda (FROM).", "La de la derecha (JOIN)."],
    ["¿Dónde aparecen los NULL?", "En las columnas de la tabla derecha, si no hay coincidencia.", "En las columnas de la tabla izquierda, si no hay coincidencia."],
  ]
));
b.push(el.callout("Buena práctica", "Si el objetivo es 'mostrar todo de la tabla X, tenga o no relación', casi siempre es más claro escribir esa tabla primero (FROM) y usar LEFT JOIN, en vez de escribirla después y usar RIGHT JOIN — el resultado es el mismo, pero se lee más natural."));
b.push(el.callout("Listo para la certificación", "Ante un enunciado como 'mostrar TODOS los clientes, incluso los que no han comprado nada', la palabra clave 'incluso los que no...' es la señal de que se necesita LEFT JOIN (o RIGHT JOIN, según el orden de las tablas), no INNER JOIN."));

/* ===== 3.1.8 ===== */
b.push(el.h1("3.1.8  FULL OUTER JOIN"));
b.push(el.p("LEFT JOIN conserva todo de una tabla; RIGHT JOIN conserva todo de la otra. **FULL OUTER JOIN** combina ambos comportamientos a la vez: conserva todas las filas de **ambas** tablas, coincidan o no."));
b.push(el.h2("Sintaxis y comportamiento"));
b.push(el.code([
  "SELECT v.marca, v.modelo, ve.fecha",
  "FROM vehiculos v",
  "FULL OUTER JOIN ventas ve ON v.id_vehiculo = ve.id_vehiculo;",
]));
b.push(el.p("Este FULL OUTER JOIN muestra: (1) los vehículos que sí se han vendido, junto con la fecha de su venta; (2) los vehículos que **todavía no** se han vendido, con `fecha` en NULL; y (3), si existiera alguna venta sin un vehículo válido asociado (un caso anómalo, poco común si la integridad referencial se respeta), esa venta también aparecería, con `marca`/`modelo` en NULL."));
b.push(el.callout("Ejemplo cotidiano", "Retomando la analogía de las dos listas de invitados (tema 3.1.6): un FULL OUTER JOIN muestra absolutamente a todos, de ambas listas — quienes están en las dos, quienes solo están en la primera, y quienes solo están en la segunda. Nadie se queda fuera."));
b.push(el.h2("Comparación de los cuatro JOIN vistos hasta ahora"));
b.push(el.table(
  ["Tipo de JOIN", "¿Qué conserva?"],
  [
    ["INNER JOIN", "Solo las filas que coinciden en ambas tablas."],
    ["LEFT JOIN", "Todas las filas de la tabla izquierda, coincidan o no."],
    ["RIGHT JOIN", "Todas las filas de la tabla derecha, coincidan o no."],
    ["FULL OUTER JOIN", "Todas las filas de ambas tablas, coincidan o no."],
  ]
));
b.push(el.callout("Buena práctica", "FULL OUTER JOIN es el más costoso de calcular y el que más se malinterpreta al leer un resultado (hay que revisar con cuidado cuáles columnas vienen NULL y de qué lado). Úsalo solo cuando de verdad se necesite ver 'todo de ambos lados' — para la mayoría de los reportes de AutoPrisma, INNER o LEFT JOIN son suficientes."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 pide reconocer FULL OUTER JOIN entre los tipos de combinación. La señal en un enunciado es algo como 'quiero ver todo de ambas tablas, incluso lo que no tiene relación en la otra'."));

/* ===== 3.1.9 ===== */
b.push(el.h1("3.1.9  CROSS JOIN (producto cartesiano)"));
b.push(el.p("Todos los JOIN vistos hasta ahora (3.1.6–3.1.8) usan una condición ON para decidir qué filas combinar. **CROSS JOIN** es distinto: combina **cada fila de una tabla con cada fila de la otra**, sin ninguna condición — por eso se le llama producto cartesiano."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "SELECT e.nombre AS empleado, s.nombre AS sucursal",
  "FROM empleados e",
  "CROSS JOIN sucursales s;",
]));
b.push(el.p("Nótese que CROSS JOIN **no lleva ON**: no hay ninguna condición de coincidencia que evaluar. Si `empleados` tiene 6 filas y `sucursales` tiene 3, el resultado tiene exactamente 6 × 3 = 18 filas — todas las combinaciones posibles entre un empleado y una sucursal, sin importar en cuál trabaje realmente cada empleado."));
b.push(el.callout("Ejemplo cotidiano", "Un menú de restaurante que ofrece 'elige 1 entrada + 1 plato fuerte' es un producto cartesiano: si hay 4 entradas y 5 platos fuertes, existen 4 × 5 = 20 combinaciones posibles, una por cada par (entrada, plato). CROSS JOIN genera exactamente ese tipo de lista completa de combinaciones."));
b.push(el.h2("¿Para qué sirve, si mezcla filas sin relación real?"));
b.push(el.p("CROSS JOIN es útil quien se necesita generar **todas las combinaciones posibles** entre dos conjuntos, como punto de partida para un análisis — por ejemplo, listar todas las combinaciones (empleado, sucursal) para luego marcar cuáles son válidas, o generar una tabla de posibles turnos, tallas, o promociones cruzadas."));
b.push(el.h2("La forma antigua: listar tablas separadas por coma"));
b.push(el.p("Antes de que el estándar SQL adoptara la palabra `JOIN`, la única forma de combinar dos tablas era listarlas separadas por coma en el `FROM`. Esa sintaxis sigue siendo válida hoy en la mayoría de los motores, y produce **el mismo producto cartesiano** que un CROSS JOIN explícito si no se agrega una condición en el `WHERE`:"));
b.push(el.code([
  "SELECT e.nombre, s.nombre",
  "FROM empleados e, sucursales s;",
  "-- Equivale exactamente a: FROM empleados e CROSS JOIN sucursales s;",
]));
b.push(el.p("La diferencia es que, con la coma, el producto cartesiano es **implícito**: nada en la sentencia avisa que se trata de un CROSS JOIN, a menos que se reconozca el patrón 'dos tablas separadas por coma, sin WHERE que las relacione'. Por eso el examen puede presentar exactamente esta forma — sin la palabra CROSS JOIN en ningún lado — y preguntar qué tipo de operación es."));
b.push(el.callout("Error común", "Escribir un INNER JOIN sin ON (por accidente, o porque el motor lo permite como sinónimo de CROSS JOIN) y terminar con muchas más filas de las esperadas. Un resultado con una cantidad de filas sorprendentemente grande, que además no tiene sentido lógico, es la señal clásica de un producto cartesiano no intencional. La misma trampa aplica a `FROM tabla1, tabla2` sin WHERE: parece una consulta normal, pero es un producto cartesiano disfrazado."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 llama a CROSS JOIN explícitamente 'producto cartesiano (Cartesian product)'. Ante una pregunta sobre cuántas filas produce un CROSS JOIN entre una tabla de N filas y otra de M filas, la respuesta es siempre N × M. Y si la pregunta muestra `FROM tabla1, tabla2` sin ON ni WHERE (la forma antigua, sin la palabra JOIN), sigue siendo un producto cartesiano — reconoce el patrón aunque no aparezca la palabra CROSS JOIN."));

/* ===== 3.1.10 ===== */
b.push(el.h1("3.1.10  Self join (auto-combinación)"));
b.push(el.p("Un **self join** (auto-combinación) es un JOIN donde una tabla se combina **consigo misma**. No es un tipo de JOIN nuevo — se puede usar INNER JOIN, LEFT JOIN, etc. — sino una forma particular de usarlos, cuando dos filas de la MISMA tabla necesitan compararse entre sí."));
b.push(el.h2("La clave: dos alias distintos para la misma tabla"));
b.push(el.p("Como ambos 'lados' del JOIN son la misma tabla, es obligatorio darle un alias distinto a cada aparición — de lo contrario, el motor no podría distinguir a cuál de las dos copias se refiere cada columna. El ejemplo clásico de un self join es comparar cada empleado con su propio jefe, cuando ambos son filas de la misma tabla `empleados` (con una columna que apunte al id del jefe, que también es un empleado)."));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("AutoPrisma no guarda una relación de jefe directo, pero sí puede aprovecharse un self join para comparar vehículos entre sí — por ejemplo, encontrar pares de vehículos de la **misma marca**, para detectar posible competencia interna de inventario entre sucursales:"));
b.push(el.code([
  "SELECT a.marca, a.modelo AS vehiculo_1, b.modelo AS vehiculo_2",
  "FROM vehiculos a",
  "INNER JOIN vehiculos b",
  "    ON a.marca = b.marca AND a.id_vehiculo <> b.id_vehiculo;",
]));
b.push(el.p("`a` y `b` son dos alias distintos que apuntan a la **misma tabla** `vehiculos`. La condición `a.marca = b.marca` empareja vehículos de la misma marca, y `a.id_vehiculo <> b.id_vehiculo` evita que un vehículo se empareje consigo mismo (sin esa segunda condición, cada vehículo aparecería emparejado con él mismo, lo cual no aporta nada)."));
b.push(el.callout("Ejemplo cotidiano", "El caso más citado de self join es 'empleado y su jefe': si la tabla empleados tuviera una columna id_jefe que apunta al id de otro empleado, un self join permitiría mostrar, en la misma fila, el nombre del empleado junto con el nombre de su jefe — dos roles distintos (empleado, jefe), ambos representados por la misma tabla."));
b.push(el.table(
  ["Elemento", "Por qué es obligatorio en un self join"],
  [
    ["Dos alias distintos (p. ej. `a`, `b`)", "Sin ellos, el motor no puede distinguir a cuál 'copia' de la tabla se refiere cada columna."],
    ["Condición para excluir la propia fila (`a.id <> b.id`)", "Sin ella, cada fila se empareja también consigo misma, lo que casi nunca es útil."],
  ]
));
b.push(el.callout("Error común", "Olvidar la condición que excluye emparejar una fila consigo misma. El resultado no falla, pero incluye filas 'inútiles' donde ambos lados son exactamente la misma fila original."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona self joins explícitamente. La señal para reconocer que se necesita uno es que la MISMA tabla aparece dos veces en el FROM/JOIN, cada vez con un alias distinto."));

/* ===== 3.1.11 ===== */
b.push(el.h1("3.1.11  Combinar resultados: UNION e INTERSECT"));
b.push(el.p("Todo lo visto hasta ahora combina **columnas** de distintas tablas (JOIN). **UNION** e **INTERSECT** hacen algo diferente: combinan los **resultados** de dos consultas SELECT completas, como si fueran conjuntos — apilando o cruzando sus filas, no sus columnas."));
b.push(el.h2("Requisitos para combinar dos SELECT"));
b.push(el.p("Para que dos consultas SELECT puedan combinarse con UNION o INTERSECT, ambas deben devolver **el mismo número de columnas**, en un orden compatible (aunque los nombres de columna no tengan que ser idénticos — se usan los nombres de la primera consulta)."));
b.push(el.h2("UNION: junta las filas de ambas consultas, sin duplicados"));
b.push(el.code([
  "SELECT marca FROM vehiculos WHERE id_sucursal = 1",
  "UNION",
  "SELECT marca FROM vehiculos WHERE id_sucursal = 2;",
]));
b.push(el.p("Esta consulta junta las marcas de vehículos de la sucursal 1 con las de la sucursal 2, eliminando cualquier marca que se repita entre ambos resultados — cada marca aparece **una sola vez** en el resultado final, sin importar en cuántas de las dos consultas apareciera."));
b.push(el.h2("UNION ALL: junta las filas SIN eliminar duplicados"));
b.push(el.p("Si en cambio interesa conservar todas las filas, incluidas las repetidas, se usa **UNION ALL**:"));
b.push(el.code([
  "SELECT marca FROM vehiculos WHERE id_sucursal = 1",
  "UNION ALL",
  "SELECT marca FROM vehiculos WHERE id_sucursal = 2;",
]));
b.push(el.h2("INTERSECT: solo lo que aparece en AMBAS consultas"));
b.push(el.p("**INTERSECT** hace lo contrario de simplemente 'juntar': deja únicamente las filas que aparecen en el resultado de **ambas** consultas a la vez."));
b.push(el.code([
  "SELECT marca FROM vehiculos WHERE id_sucursal = 1",
  "INTERSECT",
  "SELECT marca FROM vehiculos WHERE disponible = 1;",
  "-- Solo las marcas que están en la sucursal 1 Y que además tienen",
  "-- al menos un vehículo disponible.",
]));
b.push(el.callout("Ejemplo cotidiano", "Piensa en dos listas de invitados a dos eventos distintos. UNION es la lista combinada de todos los que fueron invitados a cualquiera de los dos eventos (sin repetir a nadie dos veces). INTERSECT es la lista de quienes fueron invitados a AMBOS eventos."));
b.push(el.table(
  ["Operador", "¿Qué filas conserva?", "¿Elimina duplicados?"],
  [
    ["UNION", "Las de la consulta 1 más las de la consulta 2.", "Sí"],
    ["UNION ALL", "Las de la consulta 1 más las de la consulta 2.", "No"],
    ["INTERSECT", "Solo las que aparecen en AMBAS consultas.", "Sí (el resultado ya es un conjunto de valores únicos)"],
  ]
));
b.push(el.callout("Error común", "Intentar combinar dos SELECT que no tienen el mismo número de columnas (por ejemplo, uno con 2 columnas y otro con 3). El motor rechaza la sentencia — hay que igualar la cantidad de columnas seleccionadas en ambas consultas antes de combinarlas."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.1 menciona explícitamente 'combine result sets by using UNION and INTERSECT'. Recuerda la diferencia clave: UNION junta (quitando duplicados salvo que se use ALL), INTERSECT solo deja lo común a ambas consultas."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("**SELECT columnas FROM tabla** recupera columnas específicas; **SELECT \\*** recupera todas. Un **alias (AS)** renombra una columna en el resultado; una **columna calculada** (`precio * 1.16 AS ...`) genera un valor nuevo con aritmética, sin modificar la tabla."));
b.push(el.li("**Concatenación**: el operador **+** une texto (pero se vuelve NULL si cualquier parte es NULL); **CONCAT()** también une texto, tratando NULL como cadena vacía. **DISTINCT** elimina filas duplicadas según la combinación completa de columnas seleccionadas. **NULLIF(a, b)** regresa NULL si a = b, si no regresa a (útil para evitar división entre cero)."));
b.push(el.li("**INNER JOIN** conserva solo las filas que coinciden en ambas tablas; **LEFT/RIGHT JOIN** conservan todas las filas de un lado aunque no haya coincidencia (rellenando con NULL el otro lado); **FULL OUTER JOIN** conserva todas las filas de ambos lados."));
b.push(el.li("**CROSS JOIN** combina cada fila de una tabla con cada fila de la otra (producto cartesiano, N × M filas, sin ON). Un **self join** combina una tabla consigo misma, usando dos alias distintos para distinguir cada 'copia'."));
b.push(el.li("**UNION** combina las filas de dos SELECT eliminando duplicados; **UNION ALL** las combina sin eliminarlos; **INTERSECT** deja solo las filas presentes en ambos SELECT. Las consultas combinadas deben tener el mismo número de columnas."));

build({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.1 — Consultas SELECT y combinación de tablas",
  objective: "Objetivo ITS 3.1 · Construir y analizar consultas que seleccionan datos",
  runningHead: "Unidad 3 · Lección 3.1 — SELECT y combinación de tablas",
  intro: "Con las tablas, vistas, procedimientos, funciones e índices ya definidos (Unidades 1 y 2), esta lección se enfoca en la operación más usada de SQL: recuperar datos con SELECT. Cubre desde lo más básico (elegir columnas, alias, columnas calculadas) hasta combinar información de varias tablas con los distintos tipos de JOIN (INNER, LEFT, RIGHT, FULL OUTER, CROSS y self join), y cierra combinando los resultados de varias consultas completas con UNION e INTERSECT. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los once temas cuenta con una actividad interactiva donde las consultas se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Escribir SELECT con columnas específicas o con *, usando alias y columnas calculadas con operadores aritméticos.",
    "Concatenar texto con el operador + y con CONCAT(), reconociendo la diferencia de ambos frente a valores NULL.",
    "Eliminar filas duplicadas con DISTINCT y usar NULLIF() para casos como evitar la división entre cero.",
    "Combinar tablas relacionadas con INNER, LEFT, RIGHT y FULL OUTER JOIN, reconociendo qué filas conserva cada uno.",
    "Generar un producto cartesiano con CROSS JOIN y combinar una tabla consigo misma con un self join.",
    "Combinar los resultados de dos consultas SELECT completas con UNION, UNION ALL e INTERSECT.",
  ],
  keywords: [
    { t: "Alias de columna (AS)", d: "Nombre alternativo que se le da a una columna dentro del resultado de un SELECT, sin modificar la tabla real." },
    { t: "Columna calculada", d: "Valor generado con una expresión (aritmética, por ejemplo) dentro del SELECT, evaluado por cada fila." },
    { t: "CONCAT()", d: "Función que une dos o más valores en una sola cadena, tratando NULL como cadena vacía." },
    { t: "DISTINCT", d: "Palabra clave que elimina filas duplicadas del resultado, según la combinación completa de columnas seleccionadas." },
    { t: "NULLIF(a, b)", d: "Función que regresa NULL si a es igual a b; si no, regresa a." },
    { t: "INNER JOIN", d: "Combina filas de dos tablas solo cuando existe coincidencia según la condición ON." },
    { t: "LEFT/RIGHT JOIN", d: "Conservan todas las filas de un lado del JOIN (izquierdo o derecho), aunque no haya coincidencia en el otro lado." },
    { t: "FULL OUTER JOIN", d: "Conserva todas las filas de ambas tablas del JOIN, coincidan o no." },
    { t: "CROSS JOIN", d: "Combina cada fila de una tabla con cada fila de otra, sin condición ON (producto cartesiano)." },
    { t: "Self join", d: "JOIN donde una tabla se combina consigo misma, usando dos alias distintos." },
    { t: "UNION / INTERSECT", d: "Operadores que combinan los resultados de dos SELECT completos como conjuntos de filas, exigiendo el mismo número de columnas en ambos." },
  ],
}, b, out);
