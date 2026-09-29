const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 3.2.1 ===== */
b.push(el.h1("3.2.1  WHERE y operadores de comparación"));
b.push(el.p("La Lección 3.1 mostró cómo elegir columnas y combinar tablas, pero siempre trabajando con **todas** las filas disponibles. En la práctica casi nunca se quieren todas las filas: se quiere el vehículo con cierto precio, el cliente de cierta ciudad, las ventas de cierto mes. La cláusula **WHERE** es la herramienta para quedarse solo con las filas que cumplen una condición."));
b.push(el.h2("Estructura básica"));
b.push(el.p("WHERE va después de FROM (y de los JOIN, si los hay) y antes de ORDER BY. Contiene una **condición** que se evalúa fila por fila: si es verdadera, la fila se conserva; si es falsa, se descarta."));
b.push(el.code([
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "WHERE marca = 'Toyota';",
]));
b.push(el.p("Esta consulta recorre cada fila de `vehiculos` y se pregunta '¿la marca de esta fila es igual a Toyota?'. Solo las filas donde la respuesta es sí llegan al resultado."));
b.push(el.table(
  ["marca", "modelo", "precio"],
  [
    ["Toyota", "Corolla", "145000"],
    ["Toyota", "Hilux", "280000"],
  ]
));
b.push(el.p("De los ocho vehículos de AutoPrisma, solo dos son Toyota, así que el resultado tiene exactamente esas dos filas — el resto de la tabla sigue existiendo, WHERE nunca borra ni modifica nada, solo decide qué se muestra en **este** resultado."));
b.push(el.h2("Comparar una columna contra otra columna"));
b.push(el.p("El lado derecho de una condición no tiene que ser un valor fijo: también puede ser otra columna de la misma fila. Esto es útil para comparar dos datos que están relacionados entre sí dentro de la misma tabla."));
b.push(el.code([
  "-- Ventas donde el precio de venta fue MENOR al precio de lista del vehículo",
  "SELECT ve.id_venta, v.precio AS precio_lista, ve.precio_venta",
  "FROM ventas ve",
  "INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo",
  "WHERE ve.precio_venta < v.precio;",
]));
b.push(el.p("Aquí la condición no compara contra un número escrito a mano, sino contra el valor de `v.precio` en esa misma fila combinada — el motor evalúa la comparación fila por fila, igual que con un literal."));
b.push(el.h2("WHERE después de un JOIN"));
b.push(el.p("Cuando la consulta combina varias tablas (Lección 3.1), WHERE se aplica sobre las filas ya combinadas por el JOIN — puede filtrar por una columna de cualquiera de las tablas involucradas, usando el alias correspondiente:"));
b.push(el.code([
  "-- Ventas de vehículos Honda, con el nombre del cliente",
  "SELECT c.nombre, v.marca, v.modelo, ve.precio_venta",
  "FROM ventas ve",
  "INNER JOIN clientes c ON ve.id_cliente = c.id_cliente",
  "INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo",
  "WHERE v.marca = 'Honda';",
]));
b.push(el.p("El JOIN combina las tres tablas primero; WHERE después descarta las filas combinadas donde la marca del vehículo no es 'Honda'. El orden lógico siempre es: primero se arma la combinación completa, luego se filtra."));
b.push(el.h2("Los seis operadores de comparación"));
b.push(el.table(
  ["Operador", "Significado", "Ejemplo"],
  [
    ["`=`", "Igual a", "`precio = 150000`"],
    ["`<>`", "Distinto de", "`marca <> 'Kia'`"],
    ["`<`", "Menor que", "`precio < 150000`"],
    ["`>`", "Mayor que", "`anio > 2021`"],
    ["`<=`", "Menor o igual que", "`precio <= 150000`"],
    ["`>=`", "Mayor o igual que", "`anio >= 2022`"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "WHERE funciona como el filtro de una tienda en línea: al marcar 'precio menor a $150,000' o 'marca: Toyota', la página no borra el catálogo, solo oculta temporalmente lo que no cumple el filtro. El WHERE de SQL hace exactamente eso con las filas de una tabla."));
b.push(el.p("Los operadores funcionan igual sobre números, texto y fechas. Con texto, la comparación es alfabética (y en la mayoría de motores, sin distinguir mayúsculas de minúsculas); con fechas guardadas en formato `AAAA-MM-DD`, comparar como texto también da el resultado cronológico correcto, porque ese formato ordena igual como texto que como fecha."));
b.push(el.code([
  "-- Ventas registradas a partir de marzo de 2025",
  "SELECT id_venta, fecha, precio_venta",
  "FROM ventas",
  "WHERE fecha >= '2025-03-01';",
]));
b.push(el.h2("<> frente a !="));
b.push(el.p("Algunos motores (entre ellos SQL Server y MySQL) también aceptan `!=` como sinónimo de `<>` para 'distinto de'. **`<>` es la forma del estándar ANSI SQL** y funciona en todos los motores, así que este curso la usa de manera consistente; `!=` es una extensión conveniente pero no universal."));
b.push(el.callout("Error común", "Usar `=` para comparar con NULL, por ejemplo `WHERE email = NULL`. Esa condición nunca es verdadera para ninguna fila, aunque la columna sí tenga valores NULL — el motivo se explica a fondo en el tema 3.2.8 (IS NULL)."));
b.push(el.callout("Buena práctica", "Cuando el valor de comparación es texto, va siempre entre comillas simples (`'Toyota'`); los números van sin comillas (`150000`). Mezclar esto es una de las causas más comunes de errores de sintaxis en WHERE."));
b.push(el.p("Toda la Lección 3.2 gira, en el fondo, alrededor de una misma idea: WHERE recibe una condición y decide, fila por fila, si se queda o se va. Lo que cambia de un tema a otro es qué tan expresiva es esa condición — desde una comparación simple hasta un patrón de texto, un rango, una lista o una subconsulta completa."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.2 pide construir y analizar consultas que filtran datos. WHERE junto con los operadores de comparación es el punto de partida de todo lo demás en esta lección: LIKE, BETWEEN, IN y ANY/ALL son, en el fondo, formas más expresivas de escribir una condición en WHERE."));

/* ===== 3.2.2 ===== */
b.push(el.h1("3.2.2  AND, OR, NOT"));
b.push(el.p("Una sola condición en WHERE rara vez alcanza para expresar lo que hace falta. **AND**, **OR** y **NOT** permiten combinar varias condiciones simples en una condición más completa, igual que en el lenguaje natural ('marca Toyota **y** disponible', 'ciudad Guatemala **o** ciudad Mixco')."));
b.push(el.p("Cada condición simple (como `marca = 'Toyota'`) se evalúa, para cada fila, como verdadera o falsa. AND, OR y NOT combinan esos resultados verdadero/falso siguiendo reglas exactas, igual que en la lógica booleana:"));
b.push(el.table(
  ["A", "B", "A AND B", "A OR B", "NOT A"],
  [
    ["verdadero", "verdadero", "verdadero", "verdadero", "falso"],
    ["verdadero", "falso", "falso", "verdadero", "falso"],
    ["falso", "verdadero", "falso", "verdadero", "verdadero"],
    ["falso", "falso", "falso", "falso", "verdadero"],
  ]
));
b.push(el.h2("AND: se deben cumplir todas las condiciones"));
b.push(el.code([
  "SELECT marca, modelo, precio, disponible",
  "FROM vehiculos",
  "WHERE marca = 'Toyota' AND disponible = 1;",
]));
b.push(el.p("Con AND, una fila solo aparece en el resultado si **ambas** condiciones son verdaderas para esa fila. Si un Toyota no está disponible, la fila se descarta; si un Honda sí está disponible, también se descarta (no es Toyota)."));
b.push(el.p("AND no está limitado a dos condiciones: se pueden encadenar tantas como haga falta, y **todas** deben cumplirse."));
b.push(el.code([
  "-- Vehículos Toyota, disponibles, Y de la sucursal 1",
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "WHERE marca = 'Toyota' AND disponible = 1 AND id_sucursal = 1;",
]));
b.push(el.h2("OR: basta con que se cumpla una condición"));
b.push(el.code([
  "SELECT nombre, ciudad",
  "FROM clientes",
  "WHERE ciudad = 'Guatemala' OR ciudad = 'Mixco';",
]));
b.push(el.p("Con OR, una fila aparece si **al menos una** de las condiciones es verdadera. Un cliente de Guatemala aparece, uno de Mixco también, uno de Escuintla no aparece porque no cumple ninguna de las dos."));
b.push(el.h2("NOT: invierte una condición"));
b.push(el.code([
  "SELECT marca, modelo",
  "FROM vehiculos",
  "WHERE NOT disponible = 1;",
]));
b.push(el.p("NOT hace que una condición verdadera se vuelva falsa y viceversa. `NOT disponible = 1` selecciona los vehículos donde esa condición es falsa, es decir, donde `disponible` no es 1."));
b.push(el.p("NOT también se puede aplicar a una condición compuesta completa, no solo a una comparación simple — para eso hacen falta paréntesis, como se ve en el siguiente tema:"));
b.push(el.code([
  "-- Vehículos que NO son (Toyota disponible)",
  "SELECT marca, modelo, disponible",
  "FROM vehiculos",
  "WHERE NOT (marca = 'Toyota' AND disponible = 1);",
]));
b.push(el.h2("Precedencia y paréntesis"));
b.push(el.p("Cuando se combinan AND y OR en la misma condición, SQL evalúa **AND antes que OR** (igual que la multiplicación se evalúa antes que la suma en aritmética). Por eso, mezclarlos sin paréntesis puede dar un resultado distinto del que se esperaba:"));
b.push(el.code([
  "-- Sin paréntesis: AND se evalúa primero.",
  "-- Se lee como: (marca = 'Kia') OR (marca = 'Honda' AND disponible = 1)",
  "SELECT marca, disponible FROM vehiculos",
  "WHERE marca = 'Kia' OR marca = 'Honda' AND disponible = 1;",
  "",
  "-- Con paréntesis: la intención queda explícita y sin ambigüedad.",
  "SELECT marca, disponible FROM vehiculos",
  "WHERE (marca = 'Kia' OR marca = 'Honda') AND disponible = 1;",
]));
b.push(el.table(
  ["Consulta", "¿Qué selecciona?"],
  [
    ["`marca = 'Kia' OR marca = 'Honda' AND disponible = 1`", "Todos los Kia (sin importar disponibilidad) + los Honda que sí están disponibles."],
    ["`(marca = 'Kia' OR marca = 'Honda') AND disponible = 1`", "Los Kia o Honda que además están disponibles."],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como la frase 'quiero pastel o helado y refresco': sin más contexto, es ambiguo si el refresco va con las dos opciones o solo con el helado. Los paréntesis en SQL cumplen el mismo papel que decir la frase completa sin ambigüedad: '(quiero pastel o helado) y refresco'."));
b.push(el.h2("Un segundo ejemplo, con tres condiciones"));
b.push(el.p("La regla 'AND antes que OR' se aplica sin importar cuántas condiciones haya. En una expresión con tres condiciones y una mezcla de AND/OR, conviene identificar primero cada bloque unido por AND, y después ver cómo esos bloques se combinan con OR:"));
b.push(el.code([
  "-- Se lee como: (marca = 'Kia' AND disponible = 1) OR (marca = 'Mazda' AND disponible = 1) OR id_sucursal = 3",
  "SELECT marca, disponible, id_sucursal FROM vehiculos",
  "WHERE marca = 'Kia' AND disponible = 1",
  "   OR marca = 'Mazda' AND disponible = 1",
  "   OR id_sucursal = 3;",
]));
b.push(el.p("Aquí hay tres 'bloques' separados por OR: `marca = 'Kia' AND disponible = 1`, `marca = 'Mazda' AND disponible = 1`, y simplemente `id_sucursal = 3` (que no tiene AND, así que es su propio bloque). Basta con que se cumpla cualquiera de los tres."));
b.push(el.callout("Error común", "Confiar en la precedencia de memoria en vez de usar paréntesis. Aunque el resultado sea el correcto, una consulta con paréntesis explícitos es más fácil de leer y de mantener — y elimina cualquier duda sobre qué se quiso decir."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.2 lista explícitamente AND, OR y NOT. Es común que una pregunta muestre una condición sin paréntesis y pida identificar exactamente qué filas selecciona — recuerda que AND liga más fuerte que OR."));

/* ===== 3.2.3 ===== */
b.push(el.h1("3.2.3  ORDER BY"));
b.push(el.p("Sin ninguna instrucción adicional, un motor de base de datos no garantiza en qué orden llegan las filas de un SELECT — puede depender del orden físico de almacenamiento, de un índice usado internamente, o de otros factores invisibles para quien escribe la consulta. **ORDER BY** es la única forma confiable de pedir un orden específico en el resultado."));
b.push(el.h2("Orden ascendente y descendente"));
b.push(el.code([
  "-- Ascendente (ASC es el valor por defecto, se puede omitir)",
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "ORDER BY precio ASC;",
  "",
  "-- Descendente: del más caro al más barato",
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "ORDER BY precio DESC;",
]));
b.push(el.p("**ASC** (ascendente, de menor a mayor) es el orden por defecto: si no se escribe nada después de la columna, se asume ASC. **DESC** (descendente, de mayor a menor) debe escribirse explícitamente."));
b.push(el.h2("Ordenar por varias columnas"));
b.push(el.p("ORDER BY admite una lista de columnas separadas por coma. La primera columna manda; la segunda solo se usa para desempatar filas que quedaron iguales según la primera, y así sucesivamente:"));
b.push(el.code([
  "SELECT id_sucursal, marca, precio",
  "FROM vehiculos",
  "ORDER BY id_sucursal ASC, precio DESC;",
]));
b.push(el.p("Esta consulta agrupa visualmente los vehículos por sucursal (de menor a mayor número de sucursal) y, dentro de cada sucursal, los ordena del más caro al más barato. Cada columna del ORDER BY puede llevar su propia dirección — ASC y DESC no tienen que coincidir entre columnas."));
b.push(el.table(
  ["id_sucursal", "marca", "precio"],
  [
    ["1", "Toyota (Hilux)", "280000"],
    ["1", "Toyota (Corolla)", "145000"],
    ["1", "Nissan", "135000"],
    ["2", "Mazda", "260000"],
    ["2", "Honda (CR-V)", "245000"],
    ["2", "Honda (Civic)", "150000"],
  ]
));
b.push(el.h2("ORDER BY combinado con WHERE"));
b.push(el.p("ORDER BY se escribe siempre después de WHERE, cuando ambos están presentes — SQL exige ese orden de cláusulas. Primero se filtran las filas, y solo después se ordenan las que sobrevivieron al filtro:"));
b.push(el.code([
  "-- Solo los vehículos disponibles, del más barato al más caro",
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "WHERE disponible = 1",
  "ORDER BY precio ASC;",
]));
b.push(el.h2("¿Dónde quedan los NULL?"));
b.push(el.p("Una columna con valores NULL (como `clientes.email`) también se puede usar en ORDER BY. La mayoría de los motores colocan los NULL al **principio** en orden ascendente y al **final** en orden descendente, tratándolos como 'el valor más pequeño posible' — aunque no es una regla universal entre todos los motores, así que si el orden exacto de los NULL importa, conviene revisarlo explícitamente."));
b.push(el.callout("Ejemplo cotidiano", "Es como ordenar una lista de contactos por apellido: sin pedirlo explícitamente no hay garantía de que queden alfabéticos — podrían aparecer en el orden en que se guardaron. ORDER BY es el equivalente a decir 'ordénalos por apellido, de la A a la Z'."));
b.push(el.callout("Error común", "Asumir que un SELECT sin ORDER BY siempre devuelve las filas 'en el orden en que se insertaron'. Puede parecer así en pruebas pequeñas, pero no es una garantía del lenguaje SQL — sin ORDER BY, el orden no está definido."));
b.push(el.h2("Ordenar por una columna que no está en el SELECT"));
b.push(el.p("ORDER BY puede usar cualquier columna de las tablas de FROM, incluso si esa columna no aparece en la lista de SELECT — el orden se calcula igual, solo que la columna usada para ordenar no se muestra en el resultado final:"));
b.push(el.code([
  "-- Se muestran marca y modelo, pero se ordena por año (que no se muestra)",
  "SELECT marca, modelo FROM vehiculos",
  "ORDER BY anio DESC;",
]));
b.push(el.callout("Listo para la certificación", "ORDER BY se combina naturalmente con TOP/LIMIT (tema 3.2.7): para pedir 'los 3 vehículos más caros', primero se ordena por precio DESC y luego se limita a las primeras 3 filas."));
b.push(el.h2("Ordenar por una columna calculada o un alias"));
b.push(el.p("ORDER BY también puede referirse al **alias** de una columna calculada (Lección 3.1), en vez de repetir toda la expresión:"));
b.push(el.code([
  "SELECT marca, precio, precio * 1.16 AS precio_con_iva",
  "FROM vehiculos",
  "ORDER BY precio_con_iva DESC;",
]));
b.push(el.p("Esto se vuelve especialmente útil en la Lección 3.3, cuando el ORDER BY necesita ordenar por el resultado de una función de agregación (como un total de ventas) en vez de por una columna simple de la tabla."));

/* ===== 3.2.4 ===== */
b.push(el.h1("3.2.4  LIKE y comodines"));
b.push(el.p("Los operadores de comparación (`=`, `<>`, etc.) solo sirven para coincidencias exactas. Cuando la necesidad es buscar un **patrón** dentro de un texto — nombres que empiezan con cierta letra, correos que contienen cierto dominio — la herramienta es **LIKE**, junto con dos símbolos comodín."));
b.push(el.h2("Los dos comodines de LIKE"));
b.push(el.table(
  ["Comodín", "Significa"],
  [
    ["`%`", "Cualquier cantidad de caracteres, incluido ninguno."],
    ["`_`", "Exactamente un carácter, cualquiera que sea."],
  ]
));
b.push(el.code([
  "-- Clientes cuyo nombre empieza con 'L'",
  "SELECT nombre FROM clientes WHERE nombre LIKE 'L%';",
  "",
  "-- Clientes cuyo nombre contiene 'toc' en cualquier parte",
  "SELECT nombre FROM clientes WHERE nombre LIKE '%toc%';",
  "",
  "-- Modelos de exactamente 4 caracteres que empiezan con C y terminan en V",
  "SELECT modelo FROM vehiculos WHERE modelo LIKE 'C__V';",
]));
b.push(el.p("En el último ejemplo, cada `_` representa exactamente un carácter: `'C__V'` tiene 4 posiciones (C, cualquiera, cualquiera, V) y coincide con `'CR-V'`, pero no con un modelo de 3 o 5 caracteres."));
b.push(el.table(
  ["Patrón LIKE", "¿Qué busca?", "Ejemplo que coincide"],
  [
    ["`'Toyota%'`", "Empieza con 'Toyota'.", "'Toyota Corolla'"],
    ["`'%Civic'`", "Termina en 'Civic'.", "'Honda Civic'"],
    ["`'%Sport%'`", "Contiene 'Sport' en cualquier parte.", "'Kia Sportage'"],
    ["`'_ia'`", "Exactamente 3 caracteres, terminando en 'ia'.", "'Kia'"],
  ]
));
b.push(el.h2("NOT LIKE"));
b.push(el.p("Anteponer NOT invierte la coincidencia: selecciona las filas donde el patrón **no** coincide."));
b.push(el.code([
  "-- Clientes cuyo nombre NO contiene la letra 'a'",
  "SELECT nombre FROM clientes WHERE nombre NOT LIKE '%a%';",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como buscar en el buscador de un celular escribiendo solo parte de un nombre de contacto: no hace falta escribir el nombre completo para encontrarlo, con que el patrón coincida en algún lado alcanza. Eso es exactamente lo que hace `%patrón%`."));
b.push(el.p("Por convención, en este curso LIKE no distingue mayúsculas de minúsculas — `'toc'` encuentra `'Toc'` igual que `'TOC'` — que es el comportamiento por defecto en SQL Server con su configuración de idioma más común."));
b.push(el.h2("LIKE combinado con otras condiciones"));
b.push(el.code([
  "-- Vehículos Toyota cuyo modelo empieza con 'C'",
  "SELECT marca, modelo FROM vehiculos",
  "WHERE marca = 'Toyota' AND modelo LIKE 'C%';",
]));
b.push(el.callout("Error común", "Olvidar el signo `%` cuando se busca 'que contenga' en vez de 'que sea exactamente'. `WHERE nombre LIKE 'Luis'` es equivalente a `WHERE nombre = 'Luis'` (coincidencia exacta): sin comodines, LIKE no hace ninguna búsqueda parcial."));
b.push(el.callout("Buena práctica", "Usar `%patrón%` (comodín a ambos lados) cuando el patrón puede estar en cualquier parte del texto; usar `patrón%` cuando se sabe que debe estar al inicio (por ejemplo, buscar por las primeras letras de un nombre) — es una búsqueda más precisa y, en una base de datos real con índices, normalmente más eficiente."));
b.push(el.h2("¿Y si se busca un % o un _ de verdad?"));
b.push(el.p("Si el texto que se busca contiene literalmente el carácter `%` o `_` (por ejemplo, un código con guion bajo), el estándar SQL ofrece la cláusula **ESCAPE** para decirle al motor que ese comodín, en esa posición, debe tratarse como texto normal y no como comodín: `LIKE '50\\%' ESCAPE '\\'` busca la cadena exacta `50%`. Es un caso poco frecuente en la práctica, pero vale la pena saber que existe."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.2 incluye LIKE explícitamente. Ante una consulta con LIKE, identifica primero dónde están los comodines (inicio, final, ambos lados, o ninguno) para saber exactamente qué patrón se está buscando."));

/* ===== 3.2.5 ===== */
b.push(el.h1("3.2.5  BETWEEN"));
b.push(el.p("Filtrar por un rango de valores — precios entre dos cifras, fechas entre dos días, años entre dos límites — se puede escribir con dos comparaciones unidas por AND, pero SQL ofrece una forma más corta y legible: **BETWEEN**."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "-- Estas dos consultas son equivalentes:",
  "SELECT marca, precio FROM vehiculos",
  "WHERE precio >= 140000 AND precio <= 160000;",
  "",
  "SELECT marca, precio FROM vehiculos",
  "WHERE precio BETWEEN 140000 AND 160000;",
]));
b.push(el.p("BETWEEN siempre incluye **ambos límites**: un vehículo de precio exactamente 140000 o exactamente 160000 sí aparece en el resultado (es lo mismo que decir 'entre 140000 y 160000, inclusive')."));
b.push(el.table(
  ["marca", "precio"],
  [
    ["Toyota (Corolla)", "145000"],
    ["Honda (Civic)", "150000"],
  ]
));
b.push(el.p("De los ocho vehículos, solo estos dos caen dentro del rango 140000-160000 (ambos límites incluidos); el resto queda fuera por estar por debajo o por encima."));
b.push(el.h2("BETWEEN con fechas"));
b.push(el.code([
  "-- Ventas registradas durante febrero de 2025",
  "SELECT id_venta, fecha, precio_venta",
  "FROM ventas",
  "WHERE fecha BETWEEN '2025-02-01' AND '2025-02-28';",
]));
b.push(el.h2("BETWEEN con años"));
b.push(el.code([
  "-- Vehículos de modelo 2022 o 2023",
  "SELECT marca, modelo, anio",
  "FROM vehiculos",
  "WHERE anio BETWEEN 2022 AND 2023;",
]));
b.push(el.h2("NOT BETWEEN"));
b.push(el.code([
  "-- Vehículos fuera de ese rango de precio (por debajo o por encima)",
  "SELECT marca, precio FROM vehiculos",
  "WHERE precio NOT BETWEEN 140000 AND 160000;",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como un filtro de 'rango de precio' en una tienda en línea, con un deslizador de mínimo y máximo: BETWEEN es exactamente esa idea, con dos límites y todo lo que cae adentro (incluidos los extremos)."));
b.push(el.callout("Error común", "Escribir el límite mayor primero: `BETWEEN 160000 AND 140000` no produce un error de sintaxis, pero tampoco selecciona nada, porque ningún valor puede ser a la vez mayor o igual a 160000 y menor o igual a 140000. El orden correcto es siempre valor menor, luego valor mayor."));
b.push(el.callout("Listo para la certificación", "BETWEEN es 'azúcar sintáctico': todo lo que hace se puede escribir también con `>=` y `<=` unidos por AND. Reconocer esa equivalencia ayuda a leer preguntas donde una opción usa BETWEEN y otra usa comparaciones explícitas para describir exactamente lo mismo."));
b.push(el.h2("BETWEEN combinado con otras condiciones"));
b.push(el.code([
  "-- Toyotas con precio entre 140000 y 300000",
  "SELECT marca, modelo, precio FROM vehiculos",
  "WHERE marca = 'Toyota' AND precio BETWEEN 140000 AND 300000;",
]));
b.push(el.p("BETWEEN es, en sí mismo, una sola condición: se combina con AND, OR y NOT exactamente igual que cualquier comparación simple."));

/* ===== 3.2.6 ===== */
b.push(el.h1("3.2.6  IN / NOT IN"));
b.push(el.p("Cuando la condición es 'que la columna sea igual a alguno de estos valores', escribir varias comparaciones con OR funciona, pero **IN** lo expresa de forma mucho más corta y clara, sobre todo cuando la lista de valores crece."));
b.push(el.h2("Sintaxis: lista de valores"));
b.push(el.code([
  "-- Estas dos consultas son equivalentes:",
  "SELECT marca, modelo FROM vehiculos",
  "WHERE marca = 'Kia' OR marca = 'Mazda';",
  "",
  "SELECT marca, modelo FROM vehiculos",
  "WHERE marca IN ('Kia', 'Mazda');",
]));
b.push(el.p("La lista dentro de los paréntesis puede tener tantos valores como haga falta, separados por coma. Con texto, cada valor va entre comillas simples; con números, sin comillas."));
b.push(el.table(
  ["marca", "modelo"],
  [
    ["Kia", "Sportage"],
    ["Kia", "Rio"],
    ["Mazda", "CX-5"],
  ]
));
b.push(el.p("Con una lista de solo dos valores, la diferencia entre IN y una cadena de OR es mínima; la ventaja de IN se nota más cuando la lista crece a cinco, diez o más valores — la consulta sigue siendo una sola línea clara, en vez de una cadena larga de `columna = valor OR columna = valor OR ...`."));
b.push(el.h2("NOT IN"));
b.push(el.code([
  "-- Sucursales que NO están en Guatemala",
  "SELECT nombre, ciudad FROM sucursales",
  "WHERE ciudad NOT IN ('Guatemala');",
]));
b.push(el.h2("IN con una subconsulta"));
b.push(el.p("En vez de escribir la lista de valores a mano, IN también acepta una **subconsulta** (un SELECT completo entre paréntesis) que produce esa lista de forma dinámica — muy útil cuando los valores dependen de otra tabla y pueden cambiar:"));
b.push(el.code([
  "-- Sucursales que tienen al menos un vehículo disponible",
  "SELECT nombre",
  "FROM sucursales",
  "WHERE id_sucursal IN (",
  "    SELECT id_sucursal FROM vehiculos WHERE disponible = 1",
  ");",
]));
b.push(el.p("La subconsulta `(SELECT id_sucursal FROM vehiculos WHERE disponible = 1)` se ejecuta primero y produce una lista de identificadores de sucursal; la consulta externa después revisa, para cada sucursal, si su `id_sucursal` aparece en esa lista."));
b.push(el.p("Conceptualmente, el motor resuelve esta consulta en dos pasos: primero calcula la subconsulta como si fuera independiente (obteniendo, por ejemplo, `{1, 2, 3}`), y después evalúa la consulta externa usando ese resultado como si fuera una lista literal escrita a mano. Pensar en dos pasos separados ayuda a leer subconsultas más complejas sin perderse."));
b.push(el.h2("IN con lista numérica"));
b.push(el.code([
  "-- Vehículos de las sucursales 1 y 3",
  "SELECT marca, id_sucursal FROM vehiculos",
  "WHERE id_sucursal IN (1, 3)",
  "ORDER BY id_sucursal;",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como preguntar '¿este color está entre los que tengo disponibles en mi clóset?' en vez de preguntar uno por uno '¿es azul? ¿es rojo? ¿es verde?'. IN compara contra toda una lista de una sola vez."));
b.push(el.callout("Error común", "Olvidar que una subconsulta dentro de IN debe devolver **una sola columna** (aquí, solo `id_sucursal`). Si la subconsulta selecciona varias columnas, el motor no sabe contra cuál de ellas comparar y lo rechaza como un error."));
b.push(el.callout("Buena práctica", "Si la subconsulta de un NOT IN pudiera devolver algún NULL entre sus valores, conviene filtrarlo explícitamente (por ejemplo, agregando `WHERE columna IS NOT NULL` dentro de la subconsulta). En muchos motores reales, un solo NULL en la lista de NOT IN hace que la condición completa deje de encontrar filas, de forma poco intuitiva — un detalle que vale la pena conocer aunque este simulador didáctico lo trate de forma más simple."));
b.push(el.callout("Listo para la certificación", "IN y NOT IN aparecen explícitamente en el objetivo ITS 3.2. Ante una lista larga de condiciones unidas por OR sobre la misma columna, reconoce que se puede (y generalmente conviene) reescribir como un solo IN."));

/* ===== 3.2.7 ===== */
b.push(el.h1("3.2.7  TOP / LIMIT"));
b.push(el.p("A veces no se quiere el resultado completo, sino solo las primeras N filas — el vehículo más caro, los 3 clientes más recientes. **TOP** (sintaxis de SQL Server) y **LIMIT** (sintaxis de MySQL) hacen exactamente lo mismo: cortar el resultado a un número fijo de filas. El examen de certificación evalúa T-SQL (SQL Server), así que **TOP es la sintaxis que se practica y se evalúa en este curso**; LIMIT se explica para que la reconozcas si en el futuro trabajas con MySQL u otro motor, pero no es la forma que debes escribir en un examen o en un entorno SQL Server real."));
b.push(el.h2("TOP (SQL Server — la que usarás en este curso y en el examen)"));
b.push(el.code([
  "-- Los 2 vehículos más caros",
  "SELECT TOP 2 marca, modelo, precio",
  "FROM vehiculos",
  "ORDER BY precio DESC;",
]));
b.push(el.p("TOP va inmediatamente después de SELECT (y después de DISTINCT, si lo hay), antes de la lista de columnas. También se acepta con paréntesis: `SELECT TOP (2) ...`."));
b.push(el.h2("LIMIT (estilo MySQL — para reconocerla, no es la que se evalúa aquí)"));
b.push(el.code([
  "-- Los 2 vehículos más caros (mismo resultado, otra sintaxis)",
  "SELECT marca, modelo, precio",
  "FROM vehiculos",
  "ORDER BY precio DESC",
  "LIMIT 2;",
]));
b.push(el.p("LIMIT va al final de la consulta, después de ORDER BY (si lo hay). Verás esta forma en MySQL o PostgreSQL, pero en SQL Server (y en el examen) se escribe con TOP."));
b.push(el.h2("TOP / LIMIT combinado con WHERE"));
b.push(el.code([
  "-- El vehículo disponible más barato",
  "SELECT TOP 1 marca, modelo, precio",
  "FROM vehiculos",
  "WHERE disponible = 1",
  "ORDER BY precio ASC;",
]));
b.push(el.p("El orden de las cláusulas siempre es el mismo: primero WHERE filtra, luego ORDER BY ordena lo que sobrevivió al filtro, y TOP/LIMIT corta ese resultado ya filtrado y ordenado."));
b.push(el.h2("El orden con ORDER BY es lo que le da sentido"));
b.push(el.p("Sin ORDER BY, 'las primeras N filas' no tiene un significado confiable (como se vio en el tema 3.2.3, el orden sin ORDER BY no está garantizado). Por eso TOP/LIMIT casi siempre se combinan con ORDER BY: primero se define el criterio de orden, y luego se corta a las N filas que quedaron primero según ese criterio."));
b.push(el.table(
  ["Se quiere...", "ORDER BY necesario"],
  [
    ["Los 3 vehículos más caros", "`ORDER BY precio DESC` + TOP/LIMIT 3"],
    ["Las 5 ventas más antiguas", "`ORDER BY fecha ASC` + TOP/LIMIT 5"],
    ["El cliente cuyo nombre es primero alfabéticamente", "`ORDER BY nombre ASC` + TOP/LIMIT 1"],
  ]
));
b.push(el.h2("Un vistazo a otros motores"));
b.push(el.p("El estándar ANSI SQL no define una única sintaxis para esto, y cada motor eligió la suya. Aunque este curso trabaja con TOP y LIMIT (las dos más comunes), vale la pena reconocer que existen otras variantes:"));
b.push(el.table(
  ["Motor", "Sintaxis típica"],
  [
    ["SQL Server", "`SELECT TOP 5 ... FROM ...`"],
    ["MySQL / PostgreSQL", "`SELECT ... FROM ... LIMIT 5`"],
    ["Oracle (moderno)", "`SELECT ... FROM ... FETCH FIRST 5 ROWS ONLY`"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como pedir 'el top 3 de la tabla de posiciones': primero hace falta un criterio de orden (más puntos primero), y después sí tiene sentido hablar de 'los primeros 3'. Sin el orden, 'los primeros 3' sería arbitrario."));
b.push(el.callout("Error común", "Mezclar TOP y LIMIT en la misma consulta. Son dos formas de escribir lo mismo — se usa una o la otra, nunca las dos juntas en la misma sentencia."));
b.push(el.callout("Listo para la certificación", "El objetivo oficial ITS 3.2 lista textualmente 'TOP (LIMIT)': TOP es la palabra clave principal (la que usa T-SQL/SQL Server, el motor del examen) y LIMIT aparece entre paréntesis como la variante de otros motores. Practica escribiendo TOP; si ves LIMIT en una pregunta, es para que reconozcas que es la misma idea en MySQL."));

/* ===== 3.2.8 ===== */
b.push(el.h1("3.2.8  NULL / NOT NULL en filtros (IS NULL)"));
b.push(el.p("La Lección 1.2 y la Unidad 2 ya presentaron NULL como 'ausencia de valor'. Este tema resuelve una pregunta muy concreta: ¿cómo se filtra por filas que **sí** o **no** tienen un valor en cierta columna? La respuesta no es `=`, sino una sintaxis especial: **IS NULL** e **IS NOT NULL**."));
b.push(el.h2("Por qué WHERE columna = NULL no funciona"));
b.push(el.p("NULL representa un valor **desconocido**, no un valor concreto. Por eso, comparar cualquier cosa con NULL usando `=` no produce ni verdadero ni falso de forma útil — el resultado es siempre 'no coincide', incluso para las filas que sí tienen NULL en esa columna:"));
b.push(el.code([
  "-- Esto NO devuelve ninguna fila, ni siquiera las que tienen email en blanco",
  "SELECT nombre FROM clientes WHERE email = NULL;",
]));
b.push(el.h2("La forma correcta: IS NULL / IS NOT NULL"));
b.push(el.code([
  "-- Clientes SIN correo registrado",
  "SELECT nombre FROM clientes WHERE email IS NULL;",
  "",
  "-- Clientes CON correo registrado",
  "SELECT nombre FROM clientes WHERE email IS NOT NULL;",
]));
b.push(el.p("En el dataset de AutoPrisma, el cliente Iván Roca no tiene correo registrado. `email IS NULL` es la única forma correcta de encontrar esa fila; `email IS NOT NULL` encuentra a todos los demás clientes."));
b.push(el.table(
  ["Consulta", "Resultado"],
  [
    ["`WHERE email = NULL`", "Ninguna fila (siempre, sin importar los datos)."],
    ["`WHERE email IS NULL`", "Iván Roca (1 fila)."],
    ["`WHERE email IS NOT NULL`", "María Gómez, Luis Toc, Sara Cano, Nora Vela (4 filas)."],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Preguntar '¿tu casillero está vacío?' no es lo mismo que preguntar '¿tu casillero es igual a vacío?' — la primera es la pregunta correcta ('¿tiene algo adentro o no?'), la segunda no tiene mucho sentido. IS NULL es la forma de SQL de hacer la primera pregunta."));
b.push(el.h2("IS NULL con AND / OR"));
b.push(el.code([
  "-- Clientes de Guatemala que además no tienen correo registrado",
  "SELECT nombre, ciudad FROM clientes",
  "WHERE ciudad = 'Guatemala' AND email IS NULL;",
]));
b.push(el.p("IS NULL / IS NOT NULL se combinan con AND, OR y NOT exactamente igual que cualquier otra condición de WHERE (tema 3.2.2)."));
b.push(el.callout("Error común", "Usar `<> NULL` para 'que no sea NULL'. Igual que `= NULL`, esta comparación nunca produce el resultado esperado. La única forma correcta es `IS NOT NULL`."));
b.push(el.h2("NULL no es lo mismo que cero o cadena vacía"));
b.push(el.p("Es un error frecuente pensar que NULL, 0 y `''` (cadena vacía) son formas distintas de decir 'no hay nada'. Para SQL son tres cosas completamente distintas: 0 es un número real (el resultado de una resta, por ejemplo), `''` es una cadena de texto real (de longitud cero, pero una cadena al fin), y NULL es la ausencia total de valor conocido."));
b.push(el.table(
  ["Valor", "¿Qué es?", "¿`columna IS NULL` lo encuentra?"],
  [
    ["`NULL`", "Ausencia de valor conocido.", "Sí."],
    ["`0`", "El número cero (un valor real).", "No."],
    ["`''`", "Cadena de texto vacía (un valor real).", "No."],
  ]
));
b.push(el.callout("Buena práctica", "Cuando una columna admite NULL (fue definida sin NOT NULL, ver Lección 2.1), cualquier consulta que filtre por esa columna debería considerar explícitamente qué pasa con las filas en NULL: ¿deben incluirse, excluirse, o tratarse aparte?"));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 3.2 menciona 'NULL, NOT NULL' junto con los demás operadores de filtro. Ante una consulta con `= NULL` o `<> NULL`, reconoce de inmediato que es un error — la forma correcta siempre usa IS."));

/* ===== 3.2.9 ===== */
b.push(el.h1("3.2.9  ANY y ALL"));
b.push(el.p("IN (tema 3.2.6) compara una columna contra una **lista** de valores buscando una coincidencia exacta. **ANY** y **ALL** van un paso más allá: comparan una columna contra los resultados de una subconsulta usando cualquiera de los operadores de comparación (`>`, `<`, `>=`, etc.), no solo `=`."));
b.push(el.h2("ANY: se cumple con al menos un valor"));
b.push(el.p("`expresión operador ANY (subconsulta)` es verdadero si la comparación es verdadera contra **al menos uno** de los valores que devuelve la subconsulta."));
b.push(el.code([
  "-- Vehículos más caros que ALGÚN Kia (es decir, más caros que el Kia más barato)",
  "SELECT marca, precio FROM vehiculos",
  "WHERE precio > ANY (",
  "    SELECT precio FROM vehiculos WHERE marca = 'Kia'",
  ");",
]));
b.push(el.p("AutoPrisma tiene dos Kia: uno de 210000 y uno de 98000. `precio > ANY (...)` selecciona cualquier vehículo cuyo precio sea mayor que **al menos uno** de esos dos valores — en la práctica, mayor que el más barato de los dos (98000), porque superar al menor ya es 'mayor que alguno'."));
b.push(el.h2("ALL: se debe cumplir con todos los valores"));
b.push(el.p("`expresión operador ALL (subconsulta)` es verdadero solo si la comparación es verdadera contra **todos** los valores que devuelve la subconsulta — la condición más exigente de las dos."));
b.push(el.code([
  "-- Vehículos más caros que TODOS los Kia (más caros que el Kia más caro)",
  "SELECT marca, precio FROM vehiculos",
  "WHERE precio > ALL (",
  "    SELECT precio FROM vehiculos WHERE marca = 'Kia'",
  ");",
]));
b.push(el.p("Aquí, para calificar, el precio debe superar **ambos** valores de Kia (210000 y 98000) — en la práctica, superar al más caro de los dos (210000), porque superar solo al más barato no bastaría para superar 'a todos'."));
b.push(el.table(
  ["marca", "precio"],
  [
    ["Toyota (Hilux)", "280000"],
    ["Honda (CR-V)", "245000"],
    ["Mazda (CX-5)", "260000"],
  ]
));
b.push(el.p("Solo estos tres vehículos superan los 210000 del Kia más caro; el resto de la tabla (incluidos ambos Kia) queda fuera del resultado de `precio > ALL (...)`."));
b.push(el.h2("ANY con = es lo mismo que IN"));
b.push(el.p("Un caso particular vale la pena notarlo: `columna = ANY (subconsulta)` significa exactamente lo mismo que `columna IN (subconsulta)` — ambos preguntan si el valor coincide con **alguno** de los que devuelve la subconsulta. IN es, en el fondo, un caso especial y más legible de `= ANY`."));
b.push(el.h2("Un ejemplo con empleados"));
b.push(el.p("ANY y ALL no están limitados a comparar contra una sola marca: la subconsulta puede ser cualquier SELECT válido. Este ejemplo busca empleados cuya comisión supera la de todos los vendedores de la sucursal 1:"));
b.push(el.code([
  "SELECT nombre, puesto, comision_pct",
  "FROM empleados",
  "WHERE comision_pct > ALL (",
  "    SELECT comision_pct FROM empleados",
  "    WHERE id_sucursal = 1 AND puesto = 'Vendedor'",
  ");",
]));
b.push(el.p("Los vendedores de la sucursal 1 son Ana López (4.0%), Bruno Díaz (3.5%) y Frank Soto (3.0%); el mayor de esos tres es 4.0%. `> ALL (...)` selecciona entonces a cualquier empleado con una comisión mayor a 4.0% — en este caso, Carla Ruiz (5.0%) y Elsa Peña (4.5%)."));
b.push(el.table(
  ["Expresión", "Equivale, en este caso, a comparar contra...", "Precios de Kia: 210000 y 98000"],
  [
    ["`precio > ANY (subconsulta)`", "el valor MÁS PEQUEÑO de la subconsulta", "`precio > 98000`"],
    ["`precio > ALL (subconsulta)`", "el valor MÁS GRANDE de la subconsulta", "`precio > 210000`"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "'Soy más alto que ALGUNO de mis hermanos' es una condición fácil de cumplir (basta con ser más alto que el más bajito); 'soy más alto que TODOS mis hermanos' es mucho más exigente (hay que superar al más alto de todos). ANY y ALL capturan exactamente esa diferencia."));
b.push(el.p("Un caso especial: si la subconsulta no devuelve ninguna fila, `ANY` siempre es falso (no hay ningún valor con el cual comparar favorablemente) y `ALL` siempre es verdadero (no hay ningún valor que incumpla la condición) — es una regla del estándar SQL que conviene recordar, aunque no sea intuitiva a primera vista."));
b.push(el.callout("Error común", "Confundir `> ANY` con `> ALL` por su lectura en español: 'mayor que cualquiera' suena parecido a 'mayor que todos', pero ANY es la condición más fácil de cumplir (basta con superar al menor) y ALL es la más difícil (hay que superar al mayor)."));
b.push(el.callout("Listo para la certificación", "ANY y ALL cierran el objetivo ITS 3.2. Suelen evaluarse pidiendo identificar a qué comparación simple equivale un `> ANY` o `> ALL` contra una subconsulta concreta — como en la tabla de arriba."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("WHERE filtra filas según una condición, usando los operadores `=`, `<>`, `<`, `>`, `<=`, `>=`."));
b.push(el.li("AND exige que se cumplan todas las condiciones; OR exige al menos una; NOT invierte una condición. AND se evalúa antes que OR — los paréntesis evitan ambigüedad."));
b.push(el.li("ORDER BY define el orden del resultado (ASC por defecto, DESC explícito) y admite varias columnas como criterios de desempate."));
b.push(el.li("LIKE busca patrones de texto con los comodines % (cualquier cantidad de caracteres) y _ (exactamente uno)."));
b.push(el.li("BETWEEN filtra por un rango, incluyendo ambos límites; equivale a dos comparaciones unidas por AND."));
b.push(el.li("IN compara contra una lista de valores (literal o de una subconsulta); NOT IN invierte la comparación."));
b.push(el.li("TOP (SQL Server) y LIMIT (MySQL) cortan el resultado a un número fijo de filas; casi siempre se usan junto con ORDER BY."));
b.push(el.li("IS NULL / IS NOT NULL son la única forma correcta de filtrar por ausencia o presencia de valor — `= NULL` nunca funciona."));
b.push(el.li("ANY exige cumplir la comparación contra al menos un valor de la subconsulta (el caso más fácil); ALL exige cumplirla contra todos (el caso más exigente)."));

build({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.2 — Ordenar y filtrar datos",
  objective: "Objetivo ITS 3.2 · Construir y analizar consultas que ordenan y filtran datos",
  runningHead: "Unidad 3 · Lección 3.2 — Ordenar y filtrar datos",
  intro: "Esta lección se enfoca en quedarse solo con los datos que interesan y presentarlos en el orden deseado: WHERE y sus operadores de comparación, la lógica AND/OR/NOT, ORDER BY, y las herramientas de filtrado más expresivas de SQL — LIKE, BETWEEN, IN, TOP/LIMIT, IS NULL y ANY/ALL. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los nueve temas cuenta con una actividad interactiva donde las consultas se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Filtrar filas con WHERE y los operadores de comparación (=, <>, <, >, <=, >=).",
    "Combinar condiciones con AND, OR y NOT, usando paréntesis para evitar ambigüedad.",
    "Ordenar resultados con ORDER BY, en una o varias columnas, ascendente o descendente.",
    "Buscar patrones de texto con LIKE y los comodines % y _.",
    "Filtrar por rangos con BETWEEN y por listas de valores con IN / NOT IN, incluyendo subconsultas.",
    "Limitar el número de filas del resultado con TOP / LIMIT, típicamente junto con ORDER BY.",
    "Filtrar por presencia o ausencia de valor con IS NULL / IS NOT NULL, y comparar contra subconsultas con ANY / ALL.",
  ],
  keywords: [
    { t: "WHERE", d: "Cláusula que filtra las filas de un SELECT según una condición." },
    { t: "AND / OR / NOT", d: "Operadores lógicos para combinar o invertir condiciones en WHERE." },
    { t: "ORDER BY", d: "Cláusula que define el orden del resultado (ASC/DESC, una o varias columnas)." },
    { t: "LIKE", d: "Operador de comparación por patrón de texto, con los comodines % y _." },
    { t: "BETWEEN", d: "Operador que filtra por un rango de valores, incluyendo ambos límites." },
    { t: "IN / NOT IN", d: "Operador que compara una columna contra una lista de valores o una subconsulta." },
    { t: "TOP / LIMIT", d: "Cláusulas equivalentes (SQL Server / MySQL) que limitan el número de filas del resultado." },
    { t: "IS NULL / IS NOT NULL", d: "Única forma correcta de filtrar por ausencia o presencia de valor NULL." },
    { t: "ANY / ALL", d: "Comparan una expresión contra los valores de una subconsulta: con al menos uno (ANY) o con todos (ALL)." },
  ],
}, b, out);
