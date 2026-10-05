const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 2.3.1 ===== */
b.push(el.h1("2.3.1  ¿Qué son y por qué usarlos?"));
b.push(el.p("En la Lección 2.2 se resolvió un problema muy concreto: cuando el mismo SELECT se repite una y otra vez, conviene guardarlo con un nombre (una vista) en lugar de reescribirlo cada vez. Un **procedimiento almacenado** resuelve un problema parecido, pero un paso más allá: en vez de guardar solo una consulta de lectura, guarda **una o varias sentencias SQL completas**, con un nombre, listas para ejecutarse con una sola instrucción — y que además pueden recibir información distinta cada vez que se ejecutan."));
b.push(el.h2("Definición"));
b.push(el.p("Un **procedimiento almacenado** (stored procedure) es un bloque de sentencias SQL, escrito con anterioridad y guardado dentro de la base de datos con un nombre propio, que se ejecuta cuando alguien lo invoca explícitamente con la sentencia **EXEC** (o **EXECUTE**). Una **función** almacenada (stored function) es muy parecida, pero con una diferencia central que se explicará a fondo en 2.3.3 y 2.3.4: una función siempre **calcula y entrega un único valor**, y se usa dentro de una consulta en lugar de invocarse aparte."));
b.push(el.callout("Ejemplo cotidiano", "Piensa en un procedimiento almacenado como en una máquina expendedora. No necesitas saber cómo funciona por dentro el mecanismo que suelta el producto: presionas un botón (EXEC), le indicas qué quieres (los parámetros, tema 2.3.2) y la máquina hace internamente todos los pasos necesarios. Cada vez que alguien más presiona el mismo botón, obtiene el mismo comportamiento, sin tener que repetir ni entender la mecánica interna."));
b.push(el.h2("Por qué usar procedimientos almacenados"));
b.push(el.p("El objetivo ITS 2.3 pide explicar el **propósito de los procedimientos almacenados**, que se resume en estas razones:"));
b.push(el.num("**Reutilización**: una operación que se ejecuta con frecuencia (por ejemplo, 'dame los vehículos disponibles de una sucursal') se escribe una sola vez y se invoca por su nombre las veces que haga falta, en vez de reescribir el SQL completo cada ocasión.", 1));
b.push(el.num("**Consistencia**: si diez personas distintas necesitan la misma lógica, las diez obtienen exactamente el mismo resultado, porque todas están llamando al mismo procedimiento — no diez versiones ligeramente distintas de un SELECT escrito a mano.", 2));
b.push(el.num("**Parámetros**: a diferencia de una vista (que siempre devuelve la misma definición), un procedimiento puede recibir datos distintos en cada llamada — por ejemplo, un id de sucursal diferente — y adaptar su comportamiento sin que nadie tenga que tocar el código SQL guardado.", 3));
b.push(el.num("**Centralizar la lógica de negocio**: cuando una operación necesita varios pasos relacionados, guardarlos juntos en un procedimiento evita que cada aplicación o cada persona tenga que repetir (y mantener sincronizados) esos mismos pasos por su cuenta.", 4));
b.push(el.num("**Rendimiento**: en un motor real, un procedimiento almacenado se compila una sola vez y su plan de ejecución se guarda para reutilizarse en las siguientes llamadas, en vez de que el motor tenga que analizar el SQL desde cero cada vez. Además, como una aplicación envía una sola instrucción (`EXEC`) en lugar de varias sentencias SQL sueltas, se reduce el tráfico de red entre la aplicación y el servidor de base de datos.", 5));
b.push(el.callout("Listo para la certificación", "Si una pregunta del examen presenta 'mejorar el rendimiento' como ventaja de un procedimiento almacenado, es la reutilización del plan de ejecución compilado (y el menor tráfico de red al enviar una sola llamada) lo que la sustenta — no confundirlo con 'minimizar espacio de almacenamiento' (un procedimiento no reduce el tamaño de los datos) ni con 'omitir mayúsculas/minúsculas' (no tiene relación con esto)."));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("El equipo de ventas de AutoPrisma consulta constantemente los vehículos disponibles de una sucursal específica, cambiando solo el número de sucursal según a quién atienden. Sin procedimientos, cada persona escribe algo como esto, cambiando el valor a mano cada vez:"));
b.push(el.code([
  "SELECT id_vehiculo, marca, modelo, precio",
  "FROM vehiculos",
  "WHERE id_sucursal = 1 AND disponible = 1;",
]));
b.push(el.p("Guardando esa lógica como procedimiento (la sintaxis exacta se explica en el tema 2.3.2), cualquier persona la ejecuta con una sola línea, indicando solo el dato que cambia:"));
b.push(el.code([
  "EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;",
]));
b.push(el.table(
  ["Sin procedimiento", "Con procedimiento almacenado"],
  [
    ["Cada persona escribe (y puede escribir mal) el SELECT completo.", "Todos ejecutan `EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1`."],
    ["Si la regla de 'disponible' cambia, hay que corregir cada copia del SQL.", "Se corrige una sola vez, dentro de la definición del procedimiento."],
    ["No hay forma de adaptar la consulta a un dato distinto sin editar el SQL.", "El parámetro `@id_sucursal` cambia el resultado sin tocar el código guardado."],
  ]
));
b.push(el.callout("Error común", "Confundir un procedimiento almacenado con una vista. Una vista se consulta como si fuera una tabla (`SELECT * FROM vista`) y siempre representa la misma definición; un procedimiento se **invoca** con EXEC, puede recibir parámetros distintos en cada llamada, y en un motor real puede incluir varios pasos (no solo una lectura), no únicamente un SELECT."));
b.push(el.callout("Buena práctica", "Así como las vistas de este curso usan el prefijo `vw_`, es una convención muy extendida anteponer `sp_` al nombre de un procedimiento almacenado (de 'stored procedure') y `fn_` al de una función, para que cualquiera que lea el SQL identifique de inmediato qué tipo de objeto está usando. (En SQL Server, `sp_` también lo usan los procedimientos del sistema; en proyectos reales muchos equipos prefieren `usp_` para evitar confusiones. En este curso se usa `sp_` por claridad.)"));

/* ===== 2.3.2 ===== */
b.push(el.h1("2.3.2  Parámetros de entrada y de salida"));
b.push(el.p("Lo que hace útil a un procedimiento almacenado, más allá de guardar SQL con un nombre, es que puede recibir información distinta en cada llamada — y, si hace falta, devolver un resultado adicional por fuera del resultado normal de un SELECT. Eso se logra con **parámetros**, que se declaran justo después del nombre al crear el procedimiento. En SQL Server **todo parámetro empieza con el símbolo @** y puede ser de **entrada** (por defecto) o de **salida** (con la palabra clave **OUTPUT**)."));
b.push(el.h2("Parámetros de entrada: información que entra al procedimiento"));
b.push(el.p("Un parámetro de **entrada** es un valor que quien hace el EXEC le pasa al procedimiento para que lo use dentro de su cuerpo — típicamente dentro de un WHERE, igual que si fuera una variable. Es la dirección más común y, si no se escribe ninguna palabra clave después del tipo de dato, **la entrada es la que se asume por defecto**."));
b.push(el.code([
  "CREATE PROCEDURE sp_vehiculos_disponibles_por_sucursal @id_sucursal INT",
  "AS",
  "BEGIN",
  "    SELECT id_vehiculo, marca, modelo, precio",
  "    FROM vehiculos",
  "    WHERE id_sucursal = @id_sucursal AND disponible = 1;",
  "END;",
]));
b.push(el.p("`@id_sucursal` se comporta, dentro del cuerpo del procedimiento, como si fuera el valor que se escribió al llamarlo. Al ejecutar `EXEC sp_vehiculos_disponibles_por_sucursal 1;` (o, con el nombre del parámetro, `EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;`), el motor sustituye `@id_sucursal` por `1` y corre el SELECT como si se hubiera escrito `WHERE id_sucursal = 1`. Observa que, en T-SQL, **la palabra AS separa la declaración de los parámetros del cuerpo** del procedimiento."));
b.push(el.callout("Buena práctica", "En SQL Server el símbolo @ ya distingue a un parámetro de una columna: `@id_sucursal` es el valor que llegó al procedimiento e `id_sucursal` es la columna de la tabla. Aprovéchalo: usa el mismo nombre base para ambos, y la intención de cada uno queda clara dentro del WHERE."));
b.push(el.h2("Parámetros OUTPUT: información que sale del procedimiento"));
b.push(el.p("Un parámetro **OUTPUT** (salida) funciona al revés: el procedimiento le asigna un valor internamente (con **SET**), y ese valor queda disponible para quien hizo la llamada **después** de que el EXEC termina. Se declara escribiendo la palabra **OUTPUT** después del tipo de dato. Se usa cuando el procedimiento necesita entregar un dato adicional, distinto de un conjunto de filas."));
b.push(el.code([
  "CREATE PROCEDURE sp_precio_vehiculo",
  "    @id_vehiculo INT,",
  "    @precio DECIMAL(10,2) OUTPUT",
  "AS",
  "BEGIN",
  "    SET @precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = @id_vehiculo);",
  "END;",
]));
b.push(el.p("Al llamarlo, en la posición del parámetro de salida va una **variable** que se declara antes con **DECLARE**, y se vuelve a escribir la palabra **OUTPUT** en la llamada. Esa variable es donde el motor va a depositar el resultado, y se lee después con un SELECT:"));
b.push(el.code([
  "DECLARE @resultado DECIMAL(10,2);",
  "EXEC sp_precio_vehiculo 3, @resultado OUTPUT;",
  "SELECT @resultado AS precio;",
  "-- @resultado queda con el valor de la columna precio del vehículo 3",
]));
b.push(el.h2("Un parámetro OUTPUT también puede traer un valor de entrada"));
b.push(el.p("En T-SQL no existe una palabra clave aparte para 'entrada y salida a la vez': un parámetro **OUTPUT** recibe como valor inicial el que tenga la variable al momento del EXEC, y el procedimiento puede modificarlo, dejando un valor distinto disponible al terminar. Se usa con menos frecuencia — normalmente cuando un mismo dato necesita 'ida y vuelta', por ejemplo un contador que el procedimiento incrementa."));
b.push(el.table(
  ["Dirección", "¿De dónde viene el valor?", "¿A dónde va el valor?", "Uso típico"],
  [
    ["Entrada (por defecto)", "Lo da quien llama, en el EXEC.", "Solo se usa dentro del procedimiento.", "Filtrar o adaptar la lógica interna (un WHERE, por ejemplo)."],
    ["OUTPUT", "El procedimiento lo calcula internamente (y la variable puede traer un valor inicial).", "Queda disponible para quien llamó, al terminar, en la variable que se pasó con OUTPUT.", "Entregar un dato adicional fuera del resultado normal."],
  ]
));
b.push(el.callout("Error común", "Olvidar la palabra OUTPUT: si no se escribe después del tipo al crear el procedimiento, el parámetro es de entrada y el valor que se asigne dentro nunca llega a quien llamó. Y si se olvida en la llamada (`EXEC sp_precio_vehiculo 3, @resultado;`), la variable se pasa solo como entrada y queda vacía (NULL): **OUTPUT debe escribirse en los dos lugares**."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.3 menciona explícitamente 'parámetros de entrada y de salida'. Ante una sentencia CREATE PROCEDURE, identifica cada parámetro (empieza con @) y si lleva la palabra OUTPUT (salida) o no (entrada), y explica qué dirección tiene y por qué."));

/* ===== 2.3.3 ===== */
b.push(el.h1("2.3.3  Valores de retorno"));
b.push(el.p("Además de los parámetros OUTPUT (tema 2.3.2), existe una segunda forma de que un objeto almacenado entregue un resultado: la sentencia **RETURN**, que es exclusiva de las **funciones** (no de los procedimientos). Entender esta diferencia es la base para decidir, en el tema 2.3.4, cuándo conviene un procedimiento y cuándo una función."));
b.push(el.h2("RETURN: el valor que entrega una función"));
b.push(el.p("Una **función** siempre calcula y entrega **exactamente un valor**, mediante la sentencia **RETURN**, que además termina inmediatamente la ejecución de la función. A diferencia de un procedimiento, una función se declara con **RETURNS** (indicando el tipo de dato que va a devolver) y **no admite parámetros OUTPUT**: toda su salida es ese único valor de RETURN. En SQL Server, además, el nombre de la función se escribe con el esquema delante (por defecto **dbo**), tanto al crearla como al usarla."));
b.push(el.code([
  "CREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2))",
  "RETURNS DECIMAL(10,2)",
  "AS",
  "BEGIN",
  "    RETURN @precio - (@precio * @pct / 100);",
  "END;",
]));
b.push(el.p("`dbo.fn_precio_con_descuento` recibe un precio y un porcentaje de descuento, y **regresa** el precio final calculado. A diferencia de un procedimiento (que se invoca aparte, con EXEC), una función se usa **dentro de una consulta**, exactamente donde iría cualquier otro valor:"));
b.push(el.code([
  "SELECT dbo.fn_precio_con_descuento(200000, 10) AS precio_final;",
  "-- precio_final: 180000",
]));
b.push(el.p("Y, lo que resulta más útil todavía, se puede aplicar **fila por fila** dentro de un SELECT sobre una tabla, usando una columna como argumento:"));
b.push(el.code([
  "SELECT marca, modelo, precio,",
  "       dbo.fn_precio_con_descuento(precio, 15) AS precio_oferta",
  "FROM vehiculos",
  "WHERE disponible = 1;",
]));
b.push(el.p("Cada fila del resultado recibe su propio `precio_oferta`, calculado a partir del `precio` de esa misma fila — algo que un procedimiento, por no poder usarse dentro de un SELECT, no puede hacer."));
b.push(el.h2("RETURN también puede venir de una subconsulta"));
b.push(el.p("El valor que sigue a RETURN no tiene que ser una operación aritmética: también puede ser el resultado de una subconsulta que devuelva un único valor (una fila, una columna), por ejemplo para 'traducir' un id en el dato que representa:"));
b.push(el.code([
  "CREATE FUNCTION dbo.fn_nombre_sucursal (@id_sucursal INT)",
  "RETURNS VARCHAR(60)",
  "AS",
  "BEGIN",
  "    RETURN (SELECT nombre FROM sucursales WHERE id_sucursal = @id_sucursal);",
  "END;",
]));
b.push(el.code([
  "SELECT id_vehiculo, marca, dbo.fn_nombre_sucursal(id_sucursal) AS sucursal",
  "FROM vehiculos;",
]));
b.push(el.h2("RETURN de una función frente a SET de un parámetro OUTPUT"));
b.push(el.table(
  ["", "RETURN (en una función)", "SET sobre un parámetro OUTPUT (en un procedimiento)"],
  [
    ["¿Cuántos valores entrega?", "Exactamente uno, siempre.", "Uno por cada parámetro OUTPUT declarado (puede ser ninguno, uno o varios)."],
    ["¿Cómo se usa el resultado?", "Directamente dentro de una consulta, como si fuera un valor o una columna.", "Se recupera aparte, después del EXEC, leyendo la variable que se pasó con OUTPUT."],
    ["¿Detiene la ejecución?", "Sí: RETURN termina la función de inmediato.", "No: SET solo asigna el valor; el procedimiento puede seguir con más sentencias."],
  ]
));
b.push(el.callout("Error común", "Intentar declarar un parámetro OUTPUT en una función, o usar RETURNS en un procedimiento. RETURN + RETURNS son exclusivos de las funciones (el valor final que entregan); OUTPUT es exclusivo de los procedimientos. Combinarlos es un error de sintaxis, no solo de estilo."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.3 menciona 'valores de retorno' de forma general. Ante un ejercicio, identifica primero si el objeto es CREATE PROCEDURE o CREATE FUNCTION: eso determina si la salida se espera con SET sobre un parámetro OUTPUT o con RETURN."));

/* ===== 2.3.4 ===== */
b.push(el.h1("2.3.4  Procedimiento vs. función: cuándo usar cada uno"));
b.push(el.p("Con los temas anteriores ya se explicaron por separado los procedimientos (2.3.1–2.3.2) y el RETURN de las funciones (2.3.3). Este tema cierra la lección comparando ambos objetos directamente, para reconocer sin dudar cuál conviene ante una necesidad concreta — algo que el examen evalúa explícitamente."));
b.push(el.h2("La diferencia central"));
b.push(el.p("Un **procedimiento** se **invoca** como una acción independiente, con EXEC, y puede (opcionalmente) recibir parámetros OUTPUT para entregar datos adicionales por fuera del resultado normal. Una **función** se **usa** como si fuera un valor, directamente dentro de una expresión — en la lista de un SELECT, en un WHERE — y siempre entrega exactamente un valor mediante RETURN."));
b.push(el.table(
  ["", "Procedimiento almacenado (PROCEDURE)", "Función (FUNCTION)"],
  [
    ["¿Cómo se ejecuta?", "Con EXEC nombre argumentos;, como sentencia independiente.", "Dentro de una consulta: SELECT dbo.nombre(argumentos) ..."],
    ["¿Qué puede devolver?", "Uno o varios conjuntos de filas (SELECT dentro de su cuerpo) y/o parámetros OUTPUT.", "Exactamente un valor, mediante RETURN."],
    ["¿Admite parámetros OUTPUT?", "Sí.", "No — toda su salida es el valor de RETURN."],
    ["¿Se puede usar dentro de un SELECT o WHERE?", "No.", "Sí, como si fuera una columna o un valor."],
    ["Caso típico", "Ejecutar una operación con varios pasos, o que necesita entregar datos adicionales por OUTPUT.", "Calcular o traducir un valor que se necesita fila por fila dentro de una consulta."],
  ]
));
b.push(el.h2("El mismo problema, resuelto de las dos formas"));
b.push(el.p("Para verlo con un solo ejemplo: AutoPrisma necesita, unas veces, la lista completa de vehículos de una sucursal (con toda su información) y, otras veces, solo aplicar un descuento al precio de un vehículo dentro de un reporte más grande. Cada necesidad encaja naturalmente con un tipo distinto de objeto:"));
b.push(el.code([
  "-- Necesidad 1: obtener FILAS (una acción independiente) -> PROCEDIMIENTO",
  "CREATE PROCEDURE sp_vehiculos_disponibles_por_sucursal @id_sucursal INT",
  "AS",
  "BEGIN",
  "    SELECT id_vehiculo, marca, modelo, precio",
  "    FROM vehiculos",
  "    WHERE id_sucursal = @id_sucursal AND disponible = 1;",
  "END;",
  "",
  "EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;",
]));
b.push(el.code([
  "-- Necesidad 2: calcular UN VALOR dentro de una consulta más grande -> FUNCIÓN",
  "CREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2))",
  "RETURNS DECIMAL(10,2)",
  "AS",
  "BEGIN",
  "    RETURN @precio - (@precio * @pct / 100);",
  "END;",
  "",
  "SELECT marca, modelo, precio,",
  "       dbo.fn_precio_con_descuento(precio, 10) AS precio_oferta",
  "FROM vehiculos",
  "WHERE id_sucursal = 1 AND disponible = 1;",
]));
b.push(el.p("Nótese que la segunda necesidad **no** se puede resolver con un procedimiento: no hay forma de escribir `SELECT marca, sp_algo(precio) FROM vehiculos`, porque un procedimiento no es un valor que se pueda colocar dentro de una lista de SELECT. Y la primera necesidad tampoco se resuelve bien con una función, porque una función debe entregar un único valor, no un conjunto de filas con varias columnas."));
b.push(el.h2("Guía rápida de decisión"));
b.push(el.q("¿Necesito obtener uno o varios resultados como una acción aparte (posiblemente con parámetros OUTPUT)? → **Procedimiento**, invocado con EXEC."));
b.push(el.q("¿Necesito calcular o traducir un solo valor para usarlo dentro de un SELECT, un WHERE o cualquier otra expresión? → **Función**, invocada como parte de la consulta."));
b.push(el.callout("Ejemplo cotidiano", "Un procedimiento es como pedirle a alguien 'tráeme la lista completa de pendientes de hoy': es una acción aparte que entrega uno o varios resultados. Una función es como preguntarle 'esto en pesos, ¿cuánto es en dólares?' dentro de otra conversación: esperas un solo número, y lo usas de inmediato como parte de lo que estabas diciendo."));
b.push(el.h2("Un tercer objeto que NO es ni procedimiento ni función: el desencadenador (trigger)"));
b.push(el.p("El examen de certificación a veces incluye, como opción incorrecta, un cuarto objeto de base de datos: el **desencadenador** (*trigger*). A diferencia de un procedimiento (se invoca a mano con EXEC) o una función (se usa dentro de una expresión), un desencadenador **se ejecuta automáticamente** cuando ocurre un evento sobre una tabla — típicamente un INSERT, UPDATE o DELETE — sin que nadie lo llame de forma explícita. Este curso no profundiza en desencadenadores porque no forman parte de los sub-objetivos ITS 201, pero conviene reconocer la diferencia para no confundirlos en el examen: si la pregunta dice 'se ejecuta manualmente cuando lo necesito', es un procedimiento; si dice 'se ejecuta solo, en automático, cuando pasa algo en la tabla', es un desencadenador — nunca la respuesta correcta cuando se pide algo invocado a propósito."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.3 pide 'construir y analizar procedimientos almacenados y funciones'. Ante cualquier escenario del examen, la primera pregunta que conviene hacerse es: ¿esto se invoca aparte (procedimiento) o se necesita como un valor dentro de otra consulta (función)? Esa sola pregunta resuelve la mayoría de los casos."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Un **procedimiento almacenado** guarda una o varias sentencias SQL con un nombre, para ejecutarlas con **EXEC** en lugar de reescribirlas cada vez; una **función** guarda lógica que siempre entrega **un único valor**."));
b.push(el.li("Todo parámetro empieza con **@** y tiene una dirección: de **entrada** (por defecto) o de salida con **OUTPUT** (el procedimiento lo calcula con SET y lo entrega al terminar en una variable declarada con DECLARE)."));
b.push(el.li("**RETURN** es exclusivo de las funciones: entrega exactamente un valor y termina la ejecución de inmediato; se declara junto con **RETURNS <tipo>**."));
b.push(el.li("Un procedimiento se invoca aparte con EXEC y puede devolver filas y/o parámetros OUTPUT; una función (con nombre `dbo.nombre`) se usa **dentro** de una consulta (SELECT, WHERE) como si fuera un valor, y no admite OUTPUT."));
b.push(el.li("Para decidir cuál usar: si la necesidad es obtener uno o varios resultados como acción independiente, procedimiento; si es calcular/traducir un solo valor para usarlo dentro de otra consulta, función."));

build({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.3 — Procedimientos almacenados y funciones",
  objective: "Objetivo ITS 2.3 · Construir y analizar procedimientos almacenados y funciones",
  runningHead: "Unidad 2 · Lección 2.3 — Procedimientos almacenados y funciones",
  intro: "Cuando una operación SQL se repite con frecuencia, o cuando distintas partes de un sistema necesitan la misma lógica pero con datos distintos cada vez, la solución es guardarla como un objeto invocable: un procedimiento almacenado o una función. Esta lección explica qué son y para qué sirven, cómo declarar parámetros de entrada y de salida (OUTPUT), cómo una función entrega un valor con RETURN, y cómo decidir entre crear un procedimiento o una función según la necesidad. Todos los ejemplos usan la concesionaria AutoPrisma, y cada tema cuenta con una actividad interactiva donde los procedimientos y funciones se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Explicar qué son los procedimientos almacenados y las funciones, y por qué se usan.",
    "Declarar y usar parámetros de entrada y de salida (OUTPUT) en un procedimiento.",
    "Usar RETURN para que una función entregue un valor de retorno, y usar ese valor dentro de una consulta.",
    "Decidir cuándo conviene crear un procedimiento almacenado y cuándo conviene crear una función.",
  ],
  keywords: [
    { t: "Procedimiento almacenado (stored procedure)", d: "Bloque de sentencias SQL guardado con un nombre en la base de datos, que se ejecuta con EXEC." },
    { t: "Función (stored function)", d: "Objeto almacenado que siempre calcula y entrega exactamente un valor mediante RETURN, usable dentro de una consulta." },
    { t: "EXEC", d: "Sentencia que invoca (ejecuta) un procedimiento almacenado; también se escribe EXECUTE." },
    { t: "Parámetro de entrada", d: "Parámetro (empieza con @) cuyo valor lo da quien llama al procedimiento/función; es la dirección por defecto." },
    { t: "Parámetro OUTPUT", d: "Parámetro de salida: el procedimiento le asigna un valor con SET, disponible para quien llamó al terminar en una variable pasada con OUTPUT." },
    { t: "Variable (DECLARE @x)", d: "Espacio con nombre (empieza con @) que se declara con DECLARE para guardar un valor, por ejemplo el que devuelve un parámetro OUTPUT." },
    { t: "RETURN", d: "Sentencia exclusiva de las funciones que entrega el valor final y termina su ejecución de inmediato." },
    { t: "RETURNS <tipo>", d: "Cláusula de CREATE FUNCTION que declara el tipo de dato del valor que la función va a devolver." },
  ],
}, b, out);
