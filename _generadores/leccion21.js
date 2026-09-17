const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 2.1.1 ===== */
b.push(el.h1("2.1.1  CREATE TABLE con sintaxis ANSI SQL"));
b.push(el.p("En la Unidad 1 diseñaste tablas en papel: decidiste qué entidades existían, qué columnas tendría cada una, cuál sería su clave primaria y cómo se relacionarían. Esta unidad da el siguiente paso: convertir ese diseño en objetos reales dentro de un motor de base de datos, usando el lenguaje **DDL** (Data Definition Language, 'lenguaje de definición de datos'). El primer comando de DDL, y el más usado, es **CREATE TABLE**."));
b.push(el.h2("¿Qué hace CREATE TABLE?"));
b.push(el.p("**CREATE TABLE** crea una tabla nueva y vacía dentro de la base de datos: define su nombre, sus columnas, el tipo de dato de cada columna y, opcionalmente, sus restricciones (claves y reglas de validación). Después de ejecutarlo, la tabla existe en el catálogo del motor aunque todavía no tenga ninguna fila; insertar datos es tarea de **INSERT** (DML), que se estudia en la Unidad 4."));
b.push(el.p("La sintaxis ANSI SQL tiene esta forma general:"));
b.push(el.code([
  "CREATE TABLE nombre_tabla (",
  "    columna1  tipo_dato  [restricciones],",
  "    columna2  tipo_dato  [restricciones],",
  "    ...",
  ");",
]));
b.push(el.p("Cada línea dentro de los paréntesis define una columna: primero su nombre, después su tipo de dato (Lección 1.3) y, de forma opcional, restricciones como `NOT NULL` o `PRIMARY KEY`. Las columnas se separan con comas, y la sentencia termina con punto y coma."));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("Supón que AutoPrisma quiere lanzar promociones temporales sobre ciertos vehículos. Antes de guardar ningún dato, hace falta crear la tabla:"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "    id_promocion   INTEGER      PRIMARY KEY,",
  "    descripcion    VARCHAR(100) NOT NULL,",
  "    descuento_pct  DECIMAL(5,2) NOT NULL,",
  "    id_vehiculo    INTEGER,",
  "    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo)",
  ");",
]));
b.push(el.p("Esta sentencia crea `promociones` con cinco columnas, marca `id_promocion` como clave primaria, exige que `descripcion` y `descuento_pct` siempre tengan un valor, y enlaza `id_vehiculo` con la tabla `vehiculos` mediante una clave foránea (Lección 1.4). Nótese el orden: primero las columnas, y al final, después de la última coma, las restricciones que involucran a más de una columna o que se prefiere escribir aparte, como el `FOREIGN KEY`."));
b.push(el.h2("Reglas de nombres"));
b.push(el.p("El nombre de la tabla y el de cada columna deben empezar con una letra, no contener espacios (se usa guion bajo, como `id_vehiculo`) y no coincidir con una palabra reservada de SQL (`SELECT`, `TABLE`, `ORDER`, etc.). Aunque ANSI SQL no impone si los nombres de tabla van en singular o en plural, lo importante es **elegir una convención y mantenerla en todo el proyecto** — AutoPrisma usa plural (`vehiculos`, `clientes`, `ventas`)."));
b.push(el.table(
  ["Elemento de la sentencia", "Función"],
  [
    ["`CREATE TABLE nombre`", "Declara la tabla nueva y su nombre."],
    ["`columna tipo_dato`", "Define cada columna y el tipo de valores que aceptará."],
    ["`NOT NULL`, `PRIMARY KEY`, etc.", "Restricciones que validan los datos que se guardarán."],
    ["`( ... )`", "Delimita la lista completa de columnas y restricciones."],
    ["`;`", "Cierra la sentencia."],
  ]
));
b.push(el.callout("Error común", "Olvidar una coma entre columnas, o dejar una coma sobrante después de la última columna (justo antes del paréntesis de cierre). El motor rechaza la sentencia completa con un error de sintaxis; no crea 'una tabla a medias'."));
b.push(el.callout("Buena práctica", "Antes de escribir el CREATE TABLE, ten a la vista el diseño de la Unidad 1 (columnas, tipos y clave primaria ya decididos). Escribir la sentencia debería ser una simple traducción del diseño, no una improvisación."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.1 evalúa 'construir y analizar consultas que creen, alteren y eliminen tablas usando la sintaxis ANSI SQL correcta'. Practica leer un CREATE TABLE y decir, sin ejecutarlo, qué tabla y qué columnas resultarían."));

/* ===== 2.1.2 ===== */
b.push(el.h1("2.1.2  NULL frente a NOT NULL"));
b.push(el.p("Al definir cada columna hay que decidir algo más que su tipo de dato: ¿es obligatorio que tenga un valor, o puede quedar vacía? Esa decisión se expresa con las palabras clave **NULL** y **NOT NULL**."));
b.push(el.h2("¿Qué significa NULL?"));
b.push(el.p("**NULL** representa la ausencia de valor: no es cero, no es una cadena vacía `''`, no es 'falso'. Es la marca que usa el motor para decir *'este dato no se conoce, no aplica o no se ha capturado todavía'*. En AutoPrisma, `clientes.email` acepta `NULL` porque no todos los clientes registran un correo — el cliente Iván Roca, por ejemplo, no tiene email en la tabla."));
b.push(el.callout("Ejemplo cotidiano", "En un formulario de papel, un campo en blanco no es lo mismo que escribir '0' o 'ninguno': simplemente nadie lo llenó. NULL es ese campo en blanco dentro de la base de datos."));
b.push(el.h2("¿Qué hace NOT NULL?"));
b.push(el.p("La restricción **NOT NULL** obliga a que la columna siempre reciba un valor: cualquier intento de guardar una fila sin ese dato es rechazado por el motor. Se declara justo después del tipo de dato:"));
b.push(el.code([
  "CREATE TABLE clientes (",
  "    id_cliente  INTEGER      PRIMARY KEY,",
  "    nombre      VARCHAR(80)  NOT NULL,",
  "    ciudad      VARCHAR(50)  NOT NULL,",
  "    email       VARCHAR(100)             -- sin NOT NULL: puede quedar en blanco",
  ");",
]));
b.push(el.p("Aquí `nombre` y `ciudad` son obligatorios (toda fila de `clientes` debe traerlos), mientras que `email` es opcional: al no llevar `NOT NULL`, el motor acepta `NULL` en esa columna. Por convención, toda **clave primaria** es siempre `NOT NULL` de forma implícita — no puede existir una fila sin identificador —, así que muchos motores lo aplican automáticamente aunque no se escriba."));
b.push(el.h2("Cómo decidir cuándo usar NOT NULL"));
b.push(el.p("La pregunta a hacerse por cada columna es: *¿puede existir una fila válida en la que este dato todavía no se conozca?* Si la respuesta es no (como el nombre de un cliente o el precio de un vehículo), la columna debe ser `NOT NULL`. Si la respuesta es sí (como el email, o una fecha de baja que solo se llena cuando algo termina), se deja sin esa restricción."));
b.push(el.table(
  ["Columna (AutoPrisma)", "¿NOT NULL?", "Razón"],
  [
    ["`vehiculos.marca`", "Sí", "Todo vehículo tiene marca; no tiene sentido una fila sin ella."],
    ["`vehiculos.precio`", "Sí", "El precio es indispensable para vender el vehículo."],
    ["`clientes.email`", "No", "Un cliente puede no haber proporcionado correo."],
    ["`ventas.fecha`", "Sí", "Toda venta ocurre en una fecha conocida."],
  ]
));
b.push(el.callout("Error común", "Marcar una columna como `NOT NULL` y luego intentar insertar una fila sin darle valor: el motor rechaza la operación completa con un error, no la deja 'a medio llenar'. También es común olvidar `NOT NULL` en una columna que en realidad siempre debería tener dato, lo que abre la puerta a información incompleta más adelante."));
b.push(el.callout("Buena práctica", "Cuando dudes, empieza siendo estricto: declara `NOT NULL` en toda columna que conceptualmente sea obligatoria. Es más fácil quitar la restricción después (si de verdad hace falta permitir vacíos) que descubrir, con miles de filas ya cargadas, que faltan datos críticos."));

/* ===== 2.1.3 ===== */
b.push(el.h1("2.1.3  ALTER TABLE: agregar, modificar y eliminar columnas"));
b.push(el.p("Ninguna base de datos queda congelada el día que se crea. AutoPrisma puede necesitar, meses después, registrar el color del vehículo, ampliar el tamaño de un campo de texto o eliminar una columna que ya no se usa. Para modificar la **estructura** de una tabla que ya existe (sin perder los datos que contiene) se usa **ALTER TABLE**."));
b.push(el.h2("Agregar una columna: ADD COLUMN"));
b.push(el.p("Para añadir una columna nueva a una tabla existente:"));
b.push(el.code([
  "ALTER TABLE vehiculos",
  "ADD COLUMN color VARCHAR(30);",
]));
b.push(el.p("Las filas que ya existían en `vehiculos` reciben automáticamente `NULL` en la columna nueva (a menos que se especifique un valor por `DEFAULT`), porque el motor no puede adivinar el color de vehículos que ya estaban registrados."));
b.push(el.h2("Eliminar una columna: DROP COLUMN"));
b.push(el.p("Para quitar una columna que ya no hace falta:"));
b.push(el.code([
  "ALTER TABLE vehiculos",
  "DROP COLUMN color;",
]));
b.push(el.p("Esta operación **borra la columna y todos sus valores de forma permanente** en cada fila de la tabla; el resto de columnas y filas no se ve afectado."));
b.push(el.h2("Modificar una columna existente"));
b.push(el.p("Para cambiar el tipo de dato o las restricciones de una columna que ya existe, ANSI SQL usa `ALTER COLUMN`, aunque en la práctica cada motor tiene su propia variante de sintaxis:"));
b.push(el.table(
  ["Motor", "Sintaxis típica para modificar una columna"],
  [
    ["ANSI SQL / SQL Server", "`ALTER TABLE t ALTER COLUMN col nuevo_tipo;`"],
    ["MySQL", "`ALTER TABLE t MODIFY COLUMN col nuevo_tipo;`"],
    ["Oracle", "`ALTER TABLE t MODIFY col nuevo_tipo;`"],
  ]
));
b.push(el.p("Por ejemplo, si `vehiculos.modelo` se definió como `VARCHAR(30)` y algunos modelos necesitan más espacio:"));
b.push(el.code([
  "ALTER TABLE vehiculos",
  "ALTER COLUMN modelo VARCHAR(60);",
]));
b.push(el.h2("Eliminar una restricción o clave externa ya existente"));
b.push(el.p("`ALTER TABLE` no solo agrega, modifica o elimina columnas: también es la instrucción que se usa para **quitar una restricción** que ya está definida en la tabla — por ejemplo, una clave foránea (Lección 1.4/2.1.5) que ya no debe seguir aplicando. La sintaxis ANSI general es:"));
b.push(el.code([
  "ALTER TABLE tabla",
  "DROP CONSTRAINT nombre_restriccion;",
]));
b.push(el.p("Y en motores como MySQL, para el caso específico de una clave foránea, existe además la variante `DROP FOREIGN KEY`:"));
b.push(el.code([
  "ALTER TABLE vehiculos",
  "DROP FOREIGN KEY fk_vehiculos_sucursal;",
]));
b.push(el.p("Para poder escribir cualquiera de las dos, la restricción necesita un **nombre** — de ahí la importancia de nombrar las restricciones explícitamente con la palabra clave `CONSTRAINT` al crearlas (tema 2.1.5), en vez de dejar que el motor les asigne un nombre automático difícil de adivinar después."));
b.push(el.callout("Ejemplo cotidiano", "ALTER TABLE es como remodelar una casa habitada: se puede agregar un cuarto, ampliar una ventana o tapiar una puerta sin tener que demoler el edificio completo ni desalojar lo que ya vive adentro (los datos). Quitar una restricción es como retirar una reja que ya no hace falta: se desmonta esa pieza puntual, sin tocar el resto de la estructura."));
b.push(el.callout("Error común", "Intentar eliminar (`DROP COLUMN`) una columna que todavía es usada por una vista, un procedimiento almacenado o una clave foránea de otra tabla: el motor rechaza el cambio porque rompería esos objetos dependientes. Antes de un `DROP COLUMN`, hay que revisar qué depende de esa columna."));
b.push(el.callout("Buena práctica", "Haz un respaldo (Lección 1.6) antes de una modificación estructural importante, y prueba primero el `ALTER TABLE` contra un entorno de pruebas o una copia de la base. Un cambio de estructura no se deshace con un simple 'deshacer'."));
b.push(el.callout("Listo para la certificación", "Si el examen pide 'quitar una clave externa' o 'eliminar una restricción', la instrucción base sigue siendo `ALTER TABLE` — la variación es la cláusula que sigue (`DROP CONSTRAINT` / `DROP FOREIGN KEY`), no la instrucción con la que empieza. Palabras como `DELETE FOREIGN KEY` o `ALTER FOREIGN KEY` no son sintaxis válida en ningún motor."));

/* ===== 2.1.4 ===== */
b.push(el.h1("2.1.4  DROP TABLE, y su diferencia con TRUNCATE y DELETE"));
b.push(el.p("Existen tres comandos que, a primera vista, parecen 'lo mismo': todos hacen que una tabla se quede sin datos. Pero su alcance es muy distinto, y confundirlos es uno de los errores más costosos que se pueden cometer contra una base de datos en producción."));
b.push(el.h2("DROP TABLE: elimina la tabla completa"));
b.push(el.p("**DROP TABLE** borra la tabla **por completo**: su estructura (columnas, tipos, restricciones) y todos sus datos desaparecen del catálogo de la base de datos. Después de un DROP, la tabla ya no existe; para volver a tenerla hay que ejecutar un `CREATE TABLE` nuevo y, si se quieren recuperar los datos, restaurarlos desde un respaldo."));
b.push(el.code([
  "DROP TABLE promociones;",
]));
b.push(el.h2("TRUNCATE TABLE: vacía la tabla, mantiene su estructura"));
b.push(el.p("**TRUNCATE TABLE** elimina **todas las filas** de una tabla de un solo golpe, pero conserva la tabla, sus columnas y sus restricciones: la tabla queda vacía, lista para recibir datos nuevos, sin necesidad de volver a crearla."));
b.push(el.code([
  "TRUNCATE TABLE promociones;",
]));
b.push(el.h2("DELETE: borra filas, con o sin condición"));
b.push(el.p("**DELETE** (que se estudia a fondo en la Unidad 4) borra filas de una tabla usando DML, no DDL. A diferencia de TRUNCATE, admite una cláusula `WHERE` para borrar solo algunas filas, y su ejecución es fila por fila (más lenta en tablas grandes), pero también más flexible."));
b.push(el.code([
  "DELETE FROM promociones WHERE descuento_pct < 5;",
]));
b.push(el.table(
  ["Comando", "Qué elimina", "¿Admite WHERE?", "¿Sigue existiendo la tabla?"],
  [
    ["DROP TABLE", "La tabla completa: estructura + datos", "No aplica", "No"],
    ["TRUNCATE TABLE", "Todas las filas", "No", "Sí, vacía"],
    ["DELETE", "Las filas indicadas (o todas, si no hay WHERE)", "Sí", "Sí"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "DROP TABLE es como demoler un archivero completo, mueble incluido. TRUNCATE es vaciar todas las carpetas del archivero pero dejarlo en su lugar, listo para usarse. DELETE es sacar una a una solo las carpetas que cumplen cierto criterio."));
b.push(el.callout("Error común", "Ejecutar `DROP TABLE` pensando que solo se borrarán los datos (como haría un DELETE), y descubrir después que la tabla y su definición ya no existen. Es uno de los comandos más peligrosos del lenguaje DDL: no pide confirmación y, salvo que exista un respaldo, no se puede deshacer."));
b.push(el.callout("Listo para la certificación", "El examen espera que reconozcas la diferencia exacta entre DROP, TRUNCATE y DELETE frente a un escenario descrito en palabras ('quiero vaciar la tabla pero seguir usándola', 'quiero eliminar solo las ventas de 2023', etc.) y elijas el comando correcto."));

/* ===== 2.1.5 ===== */
b.push(el.h1("2.1.5  Definir claves y restricciones al crear la tabla"));
b.push(el.p("Ya viste por separado la clave primaria (Lección 1.2) y la clave foránea (Lección 1.4). Ahora toca reunir esas piezas, junto con una restricción nueva —UNIQUE—, dentro de la sintaxis real de CREATE TABLE."));
b.push(el.h2("PRIMARY KEY: identidad de la fila"));
b.push(el.p("Se puede declarar junto a la columna (clave simple) o al final, como una línea aparte (necesaria para claves compuestas, Lección 1.2.3):"));
b.push(el.code([
  "-- Clave primaria simple, en la misma columna",
  "id_cliente INTEGER PRIMARY KEY,",
  "",
  "-- Clave primaria compuesta, declarada aparte",
  "PRIMARY KEY (id_vehiculo, id_promocion)",
]));
b.push(el.h2("FOREIGN KEY: enlace con otra tabla"));
b.push(el.p("Se declara indicando la columna local y, con `REFERENCES`, la tabla y columna a la que apunta (repaso de la Lección 1.4):"));
b.push(el.code([
  "id_sucursal INTEGER,",
  "FOREIGN KEY (id_sucursal) REFERENCES sucursales(id_sucursal)",
]));
b.push(el.h2("UNIQUE: valores que no se pueden repetir"));
b.push(el.p("La restricción **UNIQUE** obliga a que **no haya dos filas con el mismo valor** en esa columna, pero — a diferencia de la clave primaria — una tabla puede tener varias columnas UNIQUE, y (en la mayoría de motores) sí se permite un valor `NULL` en una columna UNIQUE, ya que NULL no se considera igual a ningún otro valor, ni siquiera a otro NULL."));
b.push(el.p("Un buen candidato en AutoPrisma es el correo del cliente: dos clientes distintos no deberían compartir el mismo email, aunque cada uno tenga su propio `id_cliente` autoincremental como clave primaria."));
b.push(el.code([
  "CREATE TABLE clientes (",
  "    id_cliente  INTEGER      PRIMARY KEY,",
  "    nombre      VARCHAR(80)  NOT NULL,",
  "    ciudad      VARCHAR(50)  NOT NULL,",
  "    email       VARCHAR(100) UNIQUE",
  ");",
]));
b.push(el.h2("Las tres restricciones juntas"));
b.push(el.p("El CREATE TABLE de `promociones` de la Lección 2.1.1, ahora con una restricción UNIQUE agregada para no repetir descripciones de campaña, muestra las tres trabajando en conjunto:"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "    id_promocion   INTEGER      PRIMARY KEY,",
  "    descripcion    VARCHAR(100) NOT NULL UNIQUE,",
  "    descuento_pct  DECIMAL(5,2) NOT NULL,",
  "    id_vehiculo    INTEGER,",
  "    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo)",
  ");",
]));
b.push(el.table(
  ["Restricción", "¿Cuántas por tabla?", "¿Permite NULL?", "Propósito"],
  [
    ["PRIMARY KEY", "Una (puede ser compuesta)", "No", "Identificar de forma única cada fila."],
    ["UNIQUE", "Varias", "Sí, normalmente un NULL por columna", "Evitar valores repetidos en una columna que no es la clave primaria."],
    ["FOREIGN KEY", "Varias", "Sí (si la columna lo permite)", "Enlazar con la clave primaria de otra tabla."],
    ["CHECK", "Varias", "No aplica (se ignora si el valor es NULL)", "Validar que el valor cumpla una condición arbitraria, más allá de PK/FK/UNIQUE."],
  ]
));
b.push(el.callout("Error común", "Pensar que PRIMARY KEY y UNIQUE son intercambiables. Una tabla solo puede tener **una** clave primaria, y esta nunca admite NULL; en cambio puede tener **varias** columnas UNIQUE, que sí suelen admitir un valor nulo."));
b.push(el.h2("CHECK: validar una condición, no solo unicidad"));
b.push(el.p("PRIMARY KEY, FOREIGN KEY y UNIQUE resuelven identidad, enlace y no-repetición, pero ninguna valida que un valor tenga sentido de negocio. Para eso existe la restricción **CHECK**: obliga a que cada fila cumpla una condición booleana antes de aceptarse. Por ejemplo, para impedir que un vehículo se guarde con un precio negativo o en cero:"));
b.push(el.code([
  "CREATE TABLE vehiculos (",
  "    id_vehiculo  INTEGER       PRIMARY KEY,",
  "    precio       DECIMAL(10,2) NOT NULL CHECK (precio > 0),",
  "    ...",
  ");",
]));
b.push(el.p("En general, cuando el objetivo ITS o el examen preguntan de forma abstracta '¿qué funcionalidad garantiza que los valores de una columna sean válidos?', la respuesta es, en términos generales, **una restricción** (constraint) — y CHECK es la más flexible de todas, porque no se limita a unicidad ni a existencia en otra tabla, sino a cualquier condición que se pueda expresar como una comparación."));
b.push(el.h2("Nombrar una restricción explícitamente: CONSTRAINT"));
b.push(el.p("Hasta aquí, cada restricción se declaró de forma **inline** (pegada a la columna) o **sin nombre propio** (como `PRIMARY KEY (id_vehiculo, id_promocion)` al final). En ambos casos el motor le asigna un nombre automático interno. La palabra clave **CONSTRAINT**, dentro de un `CREATE TABLE`, permite ponerle **un nombre elegido por quien diseña la tabla** a cualquier restricción — y es indispensable si después se necesita eliminarla con `ALTER TABLE ... DROP CONSTRAINT` (tema 2.1.3), porque sin un nombre conocido no hay forma de referirse a ella:"));
b.push(el.code([
  "CREATE TABLE promociones (",
  "    id_promocion   INTEGER      NOT NULL,",
  "    id_vehiculo    INTEGER,",
  "    descuento_pct  DECIMAL(5,2) NOT NULL,",
  "    CONSTRAINT pk_promociones PRIMARY KEY (id_promocion),",
  "    CONSTRAINT fk_promociones_vehiculo FOREIGN KEY (id_vehiculo)",
  "        REFERENCES vehiculos(id_vehiculo)",
  ");",
]));
b.push(el.p("La sintaxis general es siempre la misma: `CONSTRAINT nombre_elegido tipo_de_restricción (...)`. Nada cambia en el comportamiento de PRIMARY KEY/FOREIGN KEY/UNIQUE/CHECK al nombrarlas así — solo se vuelve más fácil referirse a ellas después."));
b.push(el.callout("Buena práctica", "Nombra tus restricciones con un prefijo que indique el tipo — `pk_`, `fk_`, `uq_`, `chk_` — seguido de la tabla (y, si aplica, la columna). Así, un mensaje de error o un `ALTER TABLE ... DROP CONSTRAINT` identifica de inmediato qué restricción es, en vez de depender del nombre genérico que asigna el motor por defecto."));
b.push(el.callout("Listo para la certificación", "El examen puede pedir identificar qué palabras clave son válidas dentro de un `CREATE TABLE` (por ejemplo, entre PRIMARY KEY, CONSTRAINT, INSERT INTO, ORDER BY). PRIMARY KEY y CONSTRAINT sí pertenecen ahí — INSERT INTO agrega datos (DML) y ORDER BY ordena resultados de una consulta, ninguna de las dos define estructura. Practica leer un CREATE TABLE completo — con PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK y CONSTRAINT nombrado mezclados — y decir para cada columna qué restricciones tiene y qué efecto produce esa combinación."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("**CREATE TABLE** crea una tabla nueva definiendo su nombre, columnas, tipos de dato y restricciones."));
b.push(el.li("**NOT NULL** obliga a que una columna siempre tenga valor; sin esa restricción, la columna admite **NULL** (ausencia de dato)."));
b.push(el.li("**ALTER TABLE** modifica la estructura de una tabla existente: `ADD COLUMN`, `DROP COLUMN` y `ALTER COLUMN`/`MODIFY COLUMN` (según el motor), sin perder los datos que ya tiene."));
b.push(el.li("**DROP TABLE** elimina la tabla completa (estructura y datos); **TRUNCATE TABLE** vacía las filas manteniendo la tabla; **DELETE** borra filas de forma selectiva con WHERE."));
b.push(el.li("Al crear una tabla se pueden declarar **PRIMARY KEY**, **FOREIGN KEY** y **UNIQUE** para garantizar identidad, enlaces entre tablas y ausencia de valores repetidos."));

build({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.1 — CREATE, ALTER y DROP de tablas",
  objective: "Objetivo ITS 2.1 · Construir y analizar consultas que creen, alteren y eliminen tablas",
  runningHead: "Unidad 2 · Lección 2.1 — CREATE, ALTER y DROP de tablas",
  intro: "Diseñar una base de datos en papel (Unidad 1) es solo la mitad del trabajo: hay que convertir ese diseño en objetos reales dentro del motor. Esta lección presenta el lenguaje DDL (Data Definition Language) a través de sus tres comandos fundamentales sobre tablas — CREATE TABLE, ALTER TABLE y DROP TABLE —, la diferencia entre NULL y NOT NULL, la distinción crítica entre DROP, TRUNCATE y DELETE, y cómo declarar claves primarias, foráneas y restricciones UNIQUE en la sintaxis ANSI SQL correcta. Todos los ejemplos usan la concesionaria AutoPrisma, y cada tema cuenta con una actividad interactiva de práctica con SQL real.",
  objectives: [
    "Escribir sentencias CREATE TABLE con la sintaxis ANSI SQL correcta.",
    "Distinguir cuándo una columna debe declararse NOT NULL y cuándo debe admitir NULL.",
    "Modificar la estructura de una tabla existente con ALTER TABLE (agregar, modificar y eliminar columnas).",
    "Explicar la diferencia entre DROP TABLE, TRUNCATE TABLE y DELETE, y elegir el comando correcto según el escenario.",
    "Declarar PRIMARY KEY, FOREIGN KEY y UNIQUE al crear una tabla.",
  ],
  keywords: [
    { t: "DDL (Data Definition Language)", d: "Familia de comandos SQL que definen la estructura de los objetos de la base de datos: CREATE, ALTER, DROP." },
    { t: "CREATE TABLE", d: "Sentencia que crea una tabla nueva, vacía, con sus columnas, tipos y restricciones." },
    { t: "NULL", d: "Marca que representa la ausencia de valor en una columna; no equivale a cero ni a cadena vacía." },
    { t: "NOT NULL", d: "Restricción que obliga a que una columna siempre reciba un valor." },
    { t: "ALTER TABLE", d: "Sentencia que modifica la estructura de una tabla existente sin perder sus datos." },
    { t: "ADD COLUMN / DROP COLUMN", d: "Cláusulas de ALTER TABLE para agregar o eliminar una columna de una tabla existente." },
    { t: "DROP TABLE", d: "Sentencia que elimina una tabla por completo: estructura y datos." },
    { t: "TRUNCATE TABLE", d: "Sentencia que vacía todas las filas de una tabla conservando su estructura." },
    { t: "UNIQUE", d: "Restricción que impide valores repetidos en una columna, sin convertirla en clave primaria." },
  ],
}, b, out);
