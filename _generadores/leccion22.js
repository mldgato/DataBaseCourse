const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 2.2.1 ===== */
b.push(el.h1("2.2.1  ¿Qué es una vista y para qué sirve?"));
b.push(el.p("Hasta ahora, cada vez que alguien necesita datos de AutoPrisma escribe su propio SELECT: uno para ver los vehículos disponibles, otro para el historial de ventas de un cliente, otro para el reporte de comisiones. Si esa misma consulta se repite todos los días, o si distintas personas la escriben cada una a su manera, aparecen dos problemas: se pierde tiempo reescribiendo la misma lógica, y no todos obtienen exactamente el mismo resultado. Una **vista** resuelve ambos problemas guardando la consulta una sola vez, con un nombre, para reutilizarla como si fuera una tabla."));
b.push(el.h2("Una vista es una tabla virtual"));
b.push(el.p("Una **vista** (view) es un objeto de la base de datos que se comporta como una tabla al momento de consultarla — se puede hacer `SELECT` sobre ella, incluirla en un `JOIN`, filtrarla con `WHERE` —, pero que **no almacena sus propios datos**. Lo que se guarda es la definición: el `SELECT` que produce esas columnas y esas filas. Cada vez que alguien consulta la vista, el motor ejecuta ese `SELECT` guardado contra las tablas reales y entrega el resultado al instante; por eso se dice que una vista es una **tabla virtual**."));
b.push(el.callout("Ejemplo cotidiano", "Piensa en una vista como en un plato ya preparado del menú de un restaurante: el cliente pide 'ensalada de la casa' sin necesitar saber la receta exacta ni combinar los ingredientes él mismo. La 'receta' (el SELECT) vive en la cocina (la base de datos); el cliente solo ve el resultado final, ya listo, cada vez que lo pide."));
b.push(el.h2("Por qué usar una vista en vez de repetir el SELECT"));
b.push(el.p("El objetivo ITS 2.2 pide explicar el **propósito de las vistas**, que se resume en dos razones principales:"));
b.push(el.num("**Seguridad y control de acceso**: una vista puede mostrar solo algunas columnas o solo algunas filas de una tabla, ocultando el resto. AutoPrisma puede dar acceso a una vista con los datos de ventas sin exponer, por ejemplo, el `id_empleado` o el `precio_venta` exacto a quien no debería verlos.", 1));
b.push(el.num("**Simplicidad y reutilización**: una consulta con varios JOIN y condiciones puede ser difícil de escribir bien cada vez. Al guardarla como vista, cualquier persona (o cualquier reporte) puede escribir simplemente `SELECT * FROM vista` en lugar de repetir la lógica completa, y si esa lógica cambia, se corrige en un solo lugar.", 2));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("Varias personas en AutoPrisma necesitan, todo el tiempo, la lista de vehículos disponibles con el nombre de su sucursal — sin tener que escribir el JOIN cada vez. Esa necesidad recurrente es la señal de que conviene una vista (que se crea formalmente en el tema 2.2.2):"));
b.push(el.code([
  "-- La consulta que hoy se repite una y otra vez:",
  "SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal",
  "FROM vehiculos v",
  "INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal",
  "WHERE v.disponible = 1;",
]));
b.push(el.table(
  ["Sin vista", "Con vista"],
  [
    ["Cada persona escribe (y puede escribir mal) el JOIN completo.", "Todos escriben `SELECT * FROM vw_vehiculos_disponibles`."],
    ["Si cambia la regla de 'disponible', hay que corregir cada consulta.", "Se corrige una sola vez, dentro de la definición de la vista."],
    ["Quien tenga acceso a la tabla ve todas sus columnas.", "La vista puede limitarse a las columnas que sí se deben mostrar."],
  ]
));
b.push(el.callout("Error común", "Pensar que una vista 'copia' o 'guarda' los datos en el momento de crearla. No es así: la vista no almacena filas, solo la definición del SELECT. Si los datos de las tablas base cambian, la próxima vez que se consulte la vista se reflejará ese cambio automáticamente."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.2 evalúa tanto la sintaxis de CREATE/ALTER/DROP VIEW como el 'propósito de las vistas'. Ante una pregunta de escenario ('¿por qué usarías una vista aquí?'), la respuesta casi siempre apunta a seguridad (limitar lo que se ve) o a simplicidad (reutilizar una consulta compleja)."));

/* ===== 2.2.2 ===== */
b.push(el.h1("2.2.2  CREATE VIEW"));
b.push(el.p("Crear una vista es, en esencia, ponerle un nombre a un SELECT para poder reutilizarlo. La sintaxis ANSI SQL es corta:"));
b.push(el.code([
  "CREATE VIEW nombre_vista AS",
  "    SELECT columna1, columna2, ...",
  "    FROM tabla",
  "    [WHERE condición]",
  "    [JOIN ...];",
]));
b.push(el.p("**CREATE VIEW** va seguido del nombre que tendrá la vista, la palabra clave **AS**, y luego cualquier `SELECT` válido — con `WHERE`, `JOIN`, alias de columna, todo lo que ya se conoce de la Unidad 1 y de esta unidad. El motor no ejecuta ese SELECT en el momento de crear la vista (no hay filas que 'guardar'); solo valida que la sintaxis sea correcta y memoriza la definición."));
b.push(el.h2("Ejemplo con AutoPrisma"));
b.push(el.p("Retomando el ejemplo del tema anterior, así se crea la vista de vehículos disponibles por sucursal:"));
b.push(el.code([
  "CREATE VIEW vw_vehiculos_disponibles AS",
  "    SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal",
  "    FROM vehiculos v",
  "    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal",
  "    WHERE v.disponible = 1;",
]));
b.push(el.p("A partir de este momento, `vw_vehiculos_disponibles` se consulta exactamente igual que una tabla:"));
b.push(el.code([
  "SELECT * FROM vw_vehiculos_disponibles",
  "ORDER BY precio DESC;",
]));
b.push(el.p("Una vista incluso puede usarse dentro de un JOIN, como si fuera una tabla más — por ejemplo, para cruzarla con `clientes` o con otra vista — porque el motor, al ejecutarla, simplemente resuelve primero el SELECT que la define y luego continúa con el resto de la consulta."));
b.push(el.h2("Convención de nombres"));
b.push(el.p("ANSI SQL no exige ningún prefijo especial para las vistas, pero es una práctica muy extendida (y la que sigue este curso) anteponer `vw_` al nombre, para que cualquiera que lea el SQL identifique de inmediato que ese objeto es una vista y no una tabla real — por ejemplo `vw_vehiculos_disponibles` en vez de solo `vehiculos_disponibles`."));
b.push(el.table(
  ["Elemento de la sentencia", "Función"],
  [
    ["`CREATE VIEW nombre`", "Declara la vista nueva y su nombre."],
    ["`AS`", "Separa el nombre de la vista de la consulta que la define."],
    ["`SELECT ...`", "Cualquier consulta válida: columnas, JOIN, WHERE, alias."],
    ["`;`", "Cierra la sentencia."],
  ]
));
b.push(el.callout("Error común", "Intentar crear una vista con el mismo nombre que una tabla ya existente, o crear dos veces una vista con el mismo nombre sin haberla eliminado antes. El motor rechaza la sentencia; para redefinir una vista que ya existe se usa ALTER VIEW (tema 2.2.3), no un segundo CREATE VIEW."));
b.push(el.callout("Buena práctica", "Antes de escribir el CREATE VIEW, prueba el SELECT por separado y confirma que devuelve exactamente las columnas y filas que quieres exponer. Es más fácil depurar un SELECT suelto que depurar una vista ya creada."));

/* ===== 2.2.3 ===== */
b.push(el.h1("2.2.3  ALTER VIEW y DROP VIEW"));
b.push(el.p("Las necesidades de un reporte cambian: quizás la vista de vehículos disponibles ahora también debe mostrar el año del vehículo, o quizás una vista ya no le sirve a nadie y conviene retirarla. Para esto existen **ALTER VIEW** y **DROP VIEW**, con una lógica muy parecida a la ya vista para tablas (Lección 2.1)."));
b.push(el.h2("ALTER VIEW: redefinir una vista existente"));
b.push(el.p("**ALTER VIEW** reemplaza por completo la consulta que define una vista que ya existe. La sintaxis es igual a CREATE VIEW, cambiando solo la palabra clave inicial:"));
b.push(el.code([
  "ALTER VIEW vw_vehiculos_disponibles AS",
  "    SELECT v.marca, v.modelo, v.anio, v.precio, s.nombre AS sucursal",
  "    FROM vehiculos v",
  "    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal",
  "    WHERE v.disponible = 1;",
]));
b.push(el.p("Después de este ALTER VIEW, cualquier consulta que use `vw_vehiculos_disponibles` obtiene automáticamente la nueva definición (con la columna `anio` incluida), sin que nadie tenga que tocar los reportes que ya la usaban — esa es, precisamente, una de las ventajas de centralizar la lógica en una vista."));
b.push(el.h2("DROP VIEW: eliminar una vista"));
b.push(el.p("**DROP VIEW** elimina la definición de la vista. A diferencia de un `DROP TABLE`, aquí no hay ningún dato que se pierda — la vista nunca almacenó filas —, pero cualquier consulta o reporte que dependiera de esa vista dejará de funcionar en cuanto se elimine."));
b.push(el.code([
  "DROP VIEW vw_vehiculos_disponibles;",
]));
b.push(el.p("Algunos motores admiten `DROP VIEW IF EXISTS nombre;` para evitar un error si la vista ya no existía (por ejemplo, dentro de un script que se puede volver a ejecutar sin fallar)."));
b.push(el.table(
  ["Situación", "Comando"],
  [
    ["La vista ya no da la información correcta y hay que cambiar su SELECT", "ALTER VIEW nombre AS ..."],
    ["La vista ya no es necesaria para nadie", "DROP VIEW nombre;"],
    ["Se quiere eliminar una vista sin saber con certeza si existe", "DROP VIEW IF EXISTS nombre;"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "ALTER VIEW es como corregir la receta de ese plato del menú sin cambiarle el nombre: el cliente sigue pidiendo 'ensalada de la casa', pero a partir de ahora recibe la versión mejorada. DROP VIEW es sencillamente quitar ese plato del menú."));
b.push(el.callout("Error común", "Confundir DROP VIEW con DROP TABLE y temer 'perder datos' al eliminar una vista. Como la vista no guarda filas propias, eliminarla nunca borra información de las tablas base; solo deja de existir el 'atajo' con nombre hacia esa consulta."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 2.2 pide poder 'construir y analizar' sentencias que creen, alteren y eliminen vistas. Practica leer un CREATE VIEW o ALTER VIEW y predecir, sin ejecutarlo, qué columnas y filas devolvería un SELECT posterior sobre esa vista."));

/* ===== 2.2.4 ===== */
b.push(el.h1("2.2.4  Casos de uso: seguridad y simplificación"));
b.push(el.p("Ya se explicaron las dos razones principales para usar vistas (tema 2.2.1); este tema las profundiza con ejemplos concretos de AutoPrisma, para reconocerlas en un escenario del examen."));
b.push(el.h2("Caso 1: limitar columnas por seguridad"));
b.push(el.p("El equipo de atención al cliente de AutoPrisma necesita consultar el historial de ventas para responder preguntas de los clientes, pero **no** debería ver la comisión que gana cada vendedor ni datos internos de empleados. En vez de darles acceso directo a las tablas `ventas` y `empleados`, se les da acceso a una vista que solo expone lo necesario:"));
b.push(el.code([
  "CREATE VIEW vw_historial_ventas AS",
  "    SELECT ve.fecha, c.nombre AS cliente, v.marca, v.modelo, ve.precio_venta",
  "    FROM ventas ve",
  "    INNER JOIN clientes c ON ve.id_cliente = c.id_cliente",
  "    INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;",
]));
b.push(el.p("Quien consulta `vw_historial_ventas` nunca ve `id_empleado` ni `comision_pct`, aunque esas columnas sí existan en las tablas reales: la vista actúa como una 'ventana' que solo deja ver una parte de la información."));
b.push(el.h2("Caso 2: limitar filas por seguridad"));
b.push(el.p("De forma parecida, una vista puede filtrar **filas** en lugar de columnas. Por ejemplo, una vista que solo muestre las ventas de la sucursal Centro, para que el personal de esa sucursal no vea las cifras de las otras:"));
b.push(el.code([
  "CREATE VIEW vw_ventas_centro AS",
  "    SELECT ve.id_venta, ve.fecha, ve.precio_venta",
  "    FROM ventas ve",
  "    INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo",
  "    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal",
  "    WHERE s.nombre = 'AutoPrisma Centro';",
]));
b.push(el.h2("Caso 3: simplificar un reporte que se repite"));
b.push(el.p("La gerencia pide, cada mes, el total de ventas y el precio promedio por sucursal. En lugar de que cada persona reescriba el JOIN y el agrupamiento (que se estudiará a fondo en la Unidad 3), se guarda como vista una sola vez:"));
b.push(el.code([
  "CREATE VIEW vw_resumen_sucursal AS",
  "    SELECT s.nombre AS sucursal, v.marca, v.precio",
  "    FROM vehiculos v",
  "    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal;",
]));
b.push(el.p("A partir de aquí, cualquier reporte mensual simplemente parte de `SELECT * FROM vw_resumen_sucursal`, sin que cada persona tenga que reconstruir el cruce entre `vehiculos` y `sucursales`."));
b.push(el.table(
  ["Caso de uso", "¿Qué limita o simplifica la vista?"],
  [
    ["`vw_historial_ventas`", "Oculta columnas internas (comisiones, id_empleado)."],
    ["`vw_ventas_centro`", "Oculta filas de otras sucursales."],
    ["`vw_resumen_sucursal`", "Evita repetir un JOIN usado en varios reportes."],
  ]
));
b.push(el.callout("Buena práctica", "Antes de dar acceso directo a una tabla completa, pregúntate: ¿esta persona necesita ver TODAS las columnas y TODAS las filas? Si la respuesta es no, una vista bien diseñada suele ser más segura y más simple que gestionar permisos columna por columna."));
b.push(el.callout("Listo para la certificación", "Ante un enunciado de examen que describa una necesidad de negocio ('el equipo X no debe ver Y', 'todos necesitan este mismo reporte cada semana'), reconoce si la solución natural es una vista, y por cuál de las dos razones (seguridad o simplificación)."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Una **vista** es una tabla virtual: no almacena filas propias, guarda un SELECT que se ejecuta cada vez que se consulta la vista."));
b.push(el.li("Las vistas se usan por dos razones principales: **seguridad** (limitar qué columnas o filas puede ver alguien) y **simplificación** (reutilizar una consulta compleja sin reescribirla)."));
b.push(el.li("**CREATE VIEW nombre AS SELECT ...** crea una vista nueva a partir de cualquier SELECT válido."));
b.push(el.li("**ALTER VIEW** redefine por completo el SELECT de una vista existente; **DROP VIEW** la elimina (sin perder datos de las tablas base, porque la vista nunca los almacenó)."));
b.push(el.li("Una vista se consulta, se filtra y se combina en JOIN exactamente igual que una tabla real."));

build({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.2 — Vistas",
  objective: "Objetivo ITS 2.2 · Construir y analizar consultas que creen, alteren y eliminen vistas",
  runningHead: "Unidad 2 · Lección 2.2 — Vistas",
  intro: "Cuando la misma consulta se repite una y otra vez, o cuando alguien no debería ver todas las columnas ni todas las filas de una tabla, la solución en SQL es una vista: una tabla virtual que guarda un SELECT con un nombre, para reutilizarlo como si fuera una tabla más. Esta lección explica qué es una vista y para qué sirve, cómo crearla con CREATE VIEW, cómo redefinirla o eliminarla con ALTER VIEW y DROP VIEW, y los casos de uso típicos de seguridad y simplificación. Todos los ejemplos usan la concesionaria AutoPrisma, y cada tema cuenta con una actividad interactiva de práctica con SQL real.",
  objectives: [
    "Explicar qué es una vista y por qué se usa en lugar de repetir un SELECT.",
    "Crear una vista con CREATE VIEW a partir de un SELECT válido.",
    "Redefinir una vista existente con ALTER VIEW y eliminarla con DROP VIEW.",
    "Reconocer casos de uso de vistas para seguridad (limitar columnas o filas) y para simplificación de reportes.",
  ],
  keywords: [
    { t: "Vista (view)", d: "Objeto de base de datos que se comporta como una tabla al consultarse, pero cuya definición es un SELECT guardado, sin almacenar filas propias." },
    { t: "Tabla virtual", d: "Forma de describir una vista: no tiene datos propios, se calcula al vuelo ejecutando su SELECT." },
    { t: "CREATE VIEW", d: "Sentencia que crea una vista nueva a partir de un SELECT." },
    { t: "ALTER VIEW", d: "Sentencia que redefine por completo el SELECT de una vista existente." },
    { t: "DROP VIEW", d: "Sentencia que elimina una vista; nunca borra datos de las tablas base." },
    { t: "Vista con fines de seguridad", d: "Vista que limita qué columnas o filas puede ver un usuario, sin darle acceso directo a la tabla completa." },
    { t: "Vista con fines de simplificación", d: "Vista que guarda una consulta compleja (varios JOIN) para reutilizarla sin reescribirla." },
  ],
}, b, out);
