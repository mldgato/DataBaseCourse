const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 2.4.1 ===== */
b.push(el.h1("2.4.1  ¿Qué es un índice y por qué acelera las búsquedas?"));
b.push(el.p("Hasta ahora, cada SELECT sobre una tabla de AutoPrisma se ha resuelto revisando sus filas. Mientras las tablas son pequeñas, esto no se nota; pero conforme una tabla como `ventas` crece a miles o millones de filas, cada búsqueda que revisa fila por fila (lo que se llama un **table scan**) se vuelve cada vez más lenta. Un **índice** es la estructura que resuelve este problema."));
b.push(el.h2("Definición"));
b.push(el.p("Un **índice** es una estructura adicional, guardada junto a una tabla, construida a partir de una o varias de sus columnas, cuyo único propósito es acelerar la **recuperación de datos**. Internamente, la mayoría de los motores organiza un índice como un **árbol B** (B-tree): una estructura ordenada que permite encontrar un valor específico sin tener que revisar todas las filas una por una."));
b.push(el.callout("Ejemplo cotidiano", "Un índice de base de datos funciona igual que el índice alfabético al final de un libro. Si buscas el tema 'claves foráneas' sin índice, tendrías que hojear el libro completo, página por página. Con el índice, buscas la palabra, encuentras el número de página y vas directo ahí. La tabla es el libro; el índice es esa lista ordenada al final."));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("Buscar un cliente por su nombre en la tabla `clientes` sin ningún índice obliga al motor a revisar cada fila, comparando el `nombre` de cada una contra lo buscado:"));
b.push(el.code([
  "SELECT id_cliente, nombre, email",
  "FROM clientes",
  "WHERE nombre = 'Luis Toc';",
]));
b.push(el.p("Con pocas filas (como en los ejemplos de este curso) la diferencia es imperceptible. Pero en la tabla `ventas` de una concesionaria real, con años de historial, un índice sobre las columnas que se filtran con frecuencia (por ejemplo, `fecha` o `id_cliente`) puede ser la diferencia entre una consulta instantánea y una que tarda varios segundos."));
b.push(el.h2("El costo de un índice: no es gratis"));
b.push(el.p("Un índice acelera las **lecturas** (SELECT), pero tiene un costo:"));
b.push(el.num("**Espacio de almacenamiento**: el índice es una estructura adicional que ocupa espacio en disco, aparte de los datos de la tabla.", 1));
b.push(el.num("**Costo en escrituras**: cada vez que se inserta, actualiza o elimina una fila, el motor también debe actualizar todos los índices de esa tabla para que sigan reflejando los datos correctos. Más índices significa más trabajo en cada INSERT/UPDATE/DELETE.", 2));
b.push(el.p("Por eso, la decisión de crear un índice no es 'entre más, mejor': se crean sobre las columnas que realmente se consultan con frecuencia (en `WHERE`, `JOIN` u `ORDER BY`), no sobre todas las columnas de una tabla."));
b.push(el.table(
  ["", "Sin índice sobre la columna", "Con índice sobre la columna"],
  [
    ["Buscar por esa columna (WHERE)", "Revisa todas las filas (table scan).", "Encuentra la fila directamente, sin revisar todas."],
    ["Insertar una fila nueva", "Solo escribe la fila.", "Escribe la fila y además actualiza el índice."],
    ["Espacio en disco", "Solo el de los datos.", "El de los datos más el de la estructura del índice."],
  ]
));
b.push(el.callout("Error común", "Pensar que agregar un índice a cada columna de cada tabla siempre mejora el desempeño. En realidad, cada índice adicional hace más lentas las operaciones de escritura (INSERT/UPDATE/DELETE) y ocupa más espacio; los índices se agregan de forma selectiva, sobre las columnas que de verdad se usan para filtrar o unir datos con frecuencia."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.4 pide elegir entre índices clustered y non-clustered 'dado un escenario'. Antes de eso, ten claro el concepto base: un índice existe para acelerar la recuperación de datos, a cambio de espacio y de un pequeño costo en cada escritura."));

/* ===== 2.4.2 ===== */
b.push(el.h1("2.4.2  Índice clustered"));
b.push(el.p("Existen dos tipos de índice según cómo se relacionan con el orden físico de los datos: **clustered** (agrupado) y **non-clustered** (no agrupado, tema 2.4.3). Este tema explica el primero, que tiene una particularidad que lo distingue de cualquier otro índice."));
b.push(el.h2("Un índice clustered define el orden físico de la tabla"));
b.push(el.p("Un **índice clustered** no es solo una estructura adicional junto a la tabla: es la forma en que los **datos mismos** quedan **físicamente ordenados** en disco, según los valores de la columna (o columnas) que se eligieron para el índice. Por esta razón — los datos solo pueden estar ordenados físicamente de **una** manera — **una tabla puede tener, como máximo, un solo índice clustered**."));
b.push(el.callout("Ejemplo cotidiano", "Piensa en un directorio telefónico impreso ordenado alfabéticamente por apellido: ese orden ES el índice clustered del directorio. No puedes tener el mismo directorio físico ordenado alfabéticamente Y por número de teléfono al mismo tiempo — tendrías que reimprimirlo completo con un orden distinto. Por eso solo hay un orden físico posible, es decir, un solo índice clustered."));
b.push(el.h2("Relación con la clave primaria"));
b.push(el.p("En varios motores (incluido SQL Server), al definir una **clave primaria** el motor crea automáticamente un índice clustered sobre esa columna, si la tabla todavía no tiene uno. Esto tiene sentido: la clave primaria ya es única y se usa con frecuencia para buscar filas específicas, así que ordenar físicamente la tabla por esa columna suele ser una buena elección por defecto."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "CREATE CLUSTERED INDEX ix_id_venta",
  "    ON ventas (id_venta);",
]));
b.push(el.p("`CLUSTERED` es la palabra clave que indica este tipo de índice. Si se intenta crear un segundo índice clustered sobre una tabla que ya tiene uno, el motor rechaza la sentencia — no es un límite arbitrario del curso, es una consecuencia directa de que los datos solo pueden tener un orden físico."));
b.push(el.code([
  "-- Si ventas ya tiene un índice clustered (por ejemplo, sobre id_venta),",
  "-- esta segunda sentencia falla:",
  "CREATE CLUSTERED INDEX ix_fecha_venta",
  "    ON ventas (fecha);",
  "-- Error: la tabla 'ventas' ya tiene un índice CLUSTERED.",
]));
b.push(el.table(
  ["Pregunta", "Respuesta"],
  [
    ["¿Cuántos índices clustered puede tener una tabla?", "Exactamente uno (o ninguno)."],
    ["¿Qué determina el índice clustered?", "El orden físico en que se almacenan los datos de la tabla."],
    ["¿Sobre qué columna suele crearse por defecto?", "Sobre la clave primaria, en varios motores (si aún no existe otro clustered)."],
  ]
));
b.push(el.callout("Buena práctica", "Elige con cuidado la columna del índice clustered: suele convenir una columna que se consulte con frecuencia por rangos o en orden (por ejemplo, una fecha o un id que crece de forma secuencial), porque el propio orden físico de la tabla ya favorece ese tipo de consulta."));
b.push(el.callout("Listo para la certificación", "Ante cualquier pregunta que mencione 'solo puede haber uno' o 'define el orden físico de los datos', la respuesta es índice clustered."));

/* ===== 2.4.3 ===== */
b.push(el.h1("2.4.3  Índice non-clustered"));
b.push(el.p("A diferencia del índice clustered (tema 2.4.2), un **índice non-clustered** no reordena físicamente la tabla: es una estructura **separada**, independiente del orden de los datos."));
b.push(el.h2("Una estructura aparte, con punteros a las filas"));
b.push(el.p("Un índice non-clustered guarda, ordenados, los valores de la columna (o columnas) indexadas junto con un **localizador de fila** (row locator): un puntero que indica dónde está la fila real que tiene ese valor. Al buscar por esa columna, el motor primero encuentra el valor dentro del índice (rápido, porque está ordenado) y luego sigue el localizador hasta la fila completa."));
b.push(el.callout("Ejemplo cotidiano", "Es exactamente el índice alfabético al final de un libro (tema 2.4.1): la palabra 'normalización' no está junto al texto completo del tema, está en una lista aparte, ordenada, con el número de página donde sí está el contenido. El libro (la tabla) no se reordena; el índice solo apunta hacia él."));
b.push(el.h2("Se permiten varios por tabla"));
b.push(el.p("Como un índice non-clustered **no** determina el orden físico de los datos (a diferencia del clustered), una misma tabla puede tener **varios** índices non-clustered a la vez — uno por cada columna o combinación de columnas que se consulte con frecuencia."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "CREATE NONCLUSTERED INDEX ix_marca",
  "    ON vehiculos (marca);",
]));
b.push(el.p("También se puede crear un índice sobre **varias columnas** a la vez, y marcarlo como `UNIQUE` si se quiere que el motor rechace valores repetidos en esa combinación:"));
b.push(el.code([
  "CREATE UNIQUE NONCLUSTERED INDEX ix_email_cliente",
  "    ON clientes (email);",
]));
b.push(el.p("Nada impide crear varios índices non-clustered sobre la misma tabla, cada uno pensado para acelerar un tipo distinto de búsqueda:"));
b.push(el.code([
  "CREATE NONCLUSTERED INDEX ix_marca ON vehiculos (marca);",
  "CREATE NONCLUSTERED INDEX ix_sucursal ON vehiculos (id_sucursal);",
  "CREATE NONCLUSTERED INDEX ix_disponible ON vehiculos (disponible);",
]));
b.push(el.table(
  ["", "Índice clustered", "Índice non-clustered"],
  [
    ["¿Reordena físicamente los datos?", "Sí — es el propio orden de la tabla.", "No — es una estructura aparte con punteros."],
    ["¿Cuántos por tabla?", "Uno como máximo.", "Varios, sin ese límite."],
    ["¿Cómo llega hasta la fila completa?", "Ya está ahí: la fila vive en ese orden.", "Sigue un localizador (row locator) hasta la fila real."],
  ]
));
b.push(el.callout("Error común", "Suponer que un índice non-clustered necesita menos cuidado porque 'se pueden crear varios'. Cada índice adicional sigue teniendo el mismo costo de escritura y espacio explicado en 2.4.1 — crear uno por cada columna de la tabla 'por si acaso' no es una buena práctica."));
b.push(el.callout("Listo para la certificación", "Ante cualquier pregunta que mencione 'estructura separada con punteros a las filas' o 'se pueden crear varios', la respuesta es índice non-clustered."));

/* ===== 2.4.4 ===== */
b.push(el.h1("2.4.4  Cuándo usar cada uno y sintaxis CREATE INDEX"));
b.push(el.p("Con clustered (2.4.2) y non-clustered (2.4.3) ya explicados por separado, este tema cierra la lección con la sintaxis completa de `CREATE INDEX` y una guía para decidir, ante un escenario, cuál tipo conviene."));
b.push(el.h2("Sintaxis completa"));
b.push(el.code([
  "CREATE [UNIQUE] [CLUSTERED | NONCLUSTERED] INDEX nombre_indice",
  "    ON tabla (columna1 [ASC|DESC], columna2 [ASC|DESC], ...);",
]));
b.push(el.table(
  ["Elemento", "Función"],
  [
    ["`UNIQUE` (opcional)", "El índice además exige que no se repitan valores en esa columna (o combinación)."],
    ["`CLUSTERED` / `NONCLUSTERED`", "Elige el tipo. Si no se indica ninguno, el motor lo trata como NONCLUSTERED por defecto."],
    ["`nombre_indice`", "Nombre del índice; debe ser único dentro de la base de datos."],
    ["`ON tabla (columnas)`", "Tabla y columna(s) sobre las que se construye el índice, con dirección ASC (por defecto) o DESC."],
  ]
));
b.push(el.p("Para eliminar un índice se usa `DROP INDEX`, indicando también la tabla:"));
b.push(el.code([
  "DROP INDEX ix_marca ON vehiculos;",
]));
b.push(el.h2("Guía de decisión"));
b.push(el.q("¿La columna se usa para dar el orden 'natural' de la tabla, se consulta por rangos o secuencialmente, o es la clave primaria? → **CLUSTERED** (recuerda: solo puede haber uno)."));
b.push(el.q("¿La columna se filtra o se une (JOIN) con frecuencia, pero no necesita definir el orden físico de toda la tabla? → **NONCLUSTERED** (se pueden crear varios, uno por cada necesidad de búsqueda)."));
b.push(el.q("¿La columna casi no se usa en WHERE/JOIN/ORDER BY? → Probablemente no necesita ningún índice: el costo en escrituras y espacio no se justifica."));
b.push(el.h2("Ejemplo completo con AutoPrisma"));
b.push(el.p("La tabla `ventas` crece constantemente. Se consulta muy seguido por rango de `fecha` (reportes mensuales) y, por separado, se filtra por `id_cliente` (historial de un cliente) y por `id_empleado` (comisiones de un vendedor):"));
b.push(el.code([
  "-- Un solo índice clustered: define el orden físico, ideal para rangos de fecha",
  "CREATE CLUSTERED INDEX ix_ventas_fecha",
  "    ON ventas (fecha);",
  "",
  "-- Índices non-clustered adicionales, uno por cada búsqueda frecuente",
  "CREATE NONCLUSTERED INDEX ix_ventas_cliente",
  "    ON ventas (id_cliente);",
  "",
  "CREATE NONCLUSTERED INDEX ix_ventas_empleado",
  "    ON ventas (id_empleado);",
]));
b.push(el.callout("Error común", "Escribir CREATE INDEX sin CLUSTERED ni NONCLUSTERED pensando que no se crea ningún índice 'de verdad'. Omitir la palabra clave simplemente hace que el motor use NONCLUSTERED por defecto — el índice sí se crea."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.4 pide, dado un escenario, elegir entre clustered y non-clustered, y conocer la sintaxis de CREATE INDEX. Practica leyendo la descripción de una necesidad de negocio (qué tan seguido se consulta una columna, si define el orden de la tabla o no) y decidiendo el tipo de índice antes de ver la sintaxis."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Un **índice** es una estructura adicional (típicamente un árbol B) construida sobre una o más columnas, que acelera la recuperación de datos a cambio de espacio en disco y de un costo adicional en cada INSERT/UPDATE/DELETE."));
b.push(el.li("Un índice **clustered** define el orden físico de los datos de la tabla; por eso, **solo puede haber uno por tabla**. En varios motores se crea automáticamente sobre la clave primaria."));
b.push(el.li("Un índice **non-clustered** es una estructura aparte con punteros (localizadores) hacia las filas reales; **se pueden crear varios** por tabla."));
b.push(el.li("Sintaxis: **CREATE [UNIQUE] [CLUSTERED|NONCLUSTERED] INDEX nombre ON tabla (columnas);** — sin CLUSTERED/NONCLUSTERED, el motor asume NONCLUSTERED. **DROP INDEX nombre ON tabla;** lo elimina."));
b.push(el.li("Se crean índices de forma selectiva, sobre columnas que realmente se filtran, ordenan o unen con frecuencia — no sobre todas las columnas de cada tabla."));

build({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.4 — Índices clustered y non-clustered",
  objective: "Objetivo ITS 2.4 · Dado un escenario, elegir entre índices clustered y non-clustered",
  runningHead: "Unidad 2 · Lección 2.4 — Índices clustered y non-clustered",
  intro: "Cuando una tabla crece, buscar datos revisando fila por fila deja de ser práctico. Un índice es la estructura que resuelve ese problema, acelerando la recuperación de datos a cambio de espacio y de un pequeño costo en cada escritura. Esta lección explica qué es un índice y por qué acelera las búsquedas, la diferencia entre un índice clustered (que define el orden físico de la tabla, y del que solo puede haber uno) y un índice non-clustered (una estructura aparte, de la que puede haber varios), y cómo decidir cuál usar junto con la sintaxis completa de CREATE INDEX. Todos los ejemplos usan la concesionaria AutoPrisma, y cada tema cuenta con una actividad interactiva donde los índices se crean y se consultan de verdad.",
  objectives: [
    "Explicar qué es un índice y por qué acelera la recuperación de datos, y reconocer su costo en espacio y en escrituras.",
    "Explicar qué es un índice clustered y por qué una tabla solo puede tener uno.",
    "Explicar qué es un índice non-clustered y por qué una tabla puede tener varios.",
    "Elegir, dado un escenario, entre un índice clustered y uno non-clustered, y escribir la sintaxis de CREATE INDEX y DROP INDEX.",
  ],
  keywords: [
    { t: "Índice", d: "Estructura adicional construida sobre una o más columnas de una tabla, que acelera la recuperación de datos." },
    { t: "Table scan", d: "Búsqueda que revisa todas las filas de una tabla una por una, por no contar con un índice adecuado." },
    { t: "Árbol B (B-tree)", d: "Estructura ordenada que usan la mayoría de los motores para construir internamente un índice." },
    { t: "Índice clustered", d: "Índice que define el orden físico de almacenamiento de los datos de la tabla; solo puede haber uno por tabla." },
    { t: "Índice non-clustered", d: "Índice construido como estructura aparte, con punteros (localizadores) hacia las filas reales; puede haber varios por tabla." },
    { t: "Localizador de fila (row locator)", d: "Puntero que guarda un índice non-clustered para llegar hasta la fila real de datos." },
    { t: "CREATE INDEX", d: "Sentencia que crea un índice; admite UNIQUE y CLUSTERED/NONCLUSTERED (por defecto, NONCLUSTERED)." },
    { t: "DROP INDEX", d: "Sentencia que elimina un índice existente de una tabla." },
  ],
}, b, out);
