const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 1.5.1 ===== */
b.push(el.h1("1.5.1  ¿Por qué normalizar? Redundancia y anomalías"));
b.push(el.p("La **normalización** es el proceso de organizar las tablas de una base de datos para **reducir la redundancia** (datos repetidos) y **evitar las anomalías** que esa repetición provoca. En el fondo, es lo que ya venías haciendo al separar la información en tablas relacionadas; ahora le pondremos reglas precisas."));
b.push(el.h2("El problema: una tabla que lo guarda todo junto"));
b.push(el.p("Imagina que AutoPrisma registra sus ventas en **una sola tabla** que repite, en cada fila, los datos del cliente, del vehículo y de la sucursal:"));
b.push(el.table(
  ["id_venta", "cliente", "email_cliente", "modelo", "sucursal", "ciudad_suc"],
  [
    ["1", "María Gómez", "maria@correo.com", "Corolla", "Centro", "Guatemala"],
    ["2", "María Gómez", "maria@correo.com", "Hilux", "Centro", "Guatemala"],
    ["3", "Luis Toc", "luis@correo.com", "Civic", "Norte", "Quetzaltenango"],
  ]
));
b.push(el.sp(80));
b.push(el.p("Los datos de María y de la sucursal Centro se **repiten** en varias filas. Esa redundancia es la raíz de tres problemas, llamados **anomalías**."));
b.push(el.h2("Las tres anomalías"));
b.push(el.h3("Anomalía de actualización"));
b.push(el.p("Si María cambia de correo, hay que corregirlo en **todas** sus filas. Si se olvida una, la tabla se contradice: el mismo cliente aparece con dos correos distintos."));
b.push(el.h3("Anomalía de inserción"));
b.push(el.p("No puedes registrar un **vehículo nuevo** en el inventario hasta que se venda, porque la fila solo existe cuando hay una venta. Datos que deberían existir por sí solos quedan atrapados."));
b.push(el.h3("Anomalía de borrado"));
b.push(el.p("Si borras la **única venta** de un cliente, **pierdes también** sus datos de contacto, aunque siga siendo cliente. Borrar una cosa elimina, sin querer, otra."));
b.push(el.callout("Ejemplo cotidiano", "Es como una hoja de cálculo donde reescribes el nombre y teléfono de tu médico en cada cita. Si cambia de teléfono, tienes que corregir decenas de filas; y si borras la última cita, pierdes su contacto. Organizar la información en fichas separadas resuelve todo eso."));
b.push(el.p("La **solución** es separar la información en tablas relacionadas por claves, de modo que cada hecho se guarde **una sola vez**. La normalización nos dice **cómo** hacerlo por pasos, llamados **formas normales** (1FN, 2FN, 3FN)."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 1.5 pide conocer **las razones para normalizar** y **cómo normalizar hasta la tercera forma normal (3FN)**. Las tres formas se aplican en orden: primero 1FN, luego 2FN y por último 3FN."));

/* ===== 1.5.2 ===== */
b.push(el.h1("1.5.2  Primera Forma Normal (1FN): eliminar grupos repetidos"));
b.push(el.p("Una tabla está en **Primera Forma Normal (1FN)** cuando cumple tres condiciones: cada celda contiene **un solo valor** (atomicidad), **no hay grupos de datos repetidos**, y cada fila es **única** (tiene clave primaria)."));
b.push(el.h2("El problema: varios valores en una celda"));
b.push(el.p("Observa esta tabla de pedidos, que guarda varios productos en una sola celda:"));
b.push(el.table(
  ["id_pedido", "cliente", "productos"],
  [
    ["1", "María Gómez", "Corolla, Llantas, Seguro"],
    ["2", "Luis Toc", "Civic, Alarma"],
  ]
));
b.push(el.sp(80));
b.push(el.p("La columna `productos` **viola la 1FN**: guarda una lista. No se puede buscar fácilmente \"todos los pedidos con Seguro\", ni contar productos, ni relacionarlos. Lo mismo ocurre con los llamados **grupos repetidos**, como tener columnas `producto1`, `producto2`, `producto3`."));
b.push(el.h2("La solución: un valor por celda, una fila por dato"));
b.push(el.p("Se coloca **un producto por fila** (normalmente en una tabla de detalle), de modo que cada celda tenga un único valor:"));
b.push(el.table(
  ["id_pedido", "producto"],
  [
    ["1", "Corolla"],
    ["1", "Llantas"],
    ["1", "Seguro"],
    ["2", "Civic"],
    ["2", "Alarma"],
  ]
));
b.push(el.sp(80));
b.push(el.callout("Buena práctica", "Si te encuentras separando valores con comas dentro de una celda, o numerando columnas (`tel1`, `tel2`…), es señal de que falta la 1FN: esos datos deben ir en filas separadas, cada uno en su propia celda."));

/* ===== 1.5.3 ===== */
b.push(el.h1("1.5.3  Segunda Forma Normal (2FN): eliminar dependencias parciales"));
b.push(el.p("Una tabla está en **Segunda Forma Normal (2FN)** cuando ya está en 1FN **y**, además, **cada columna que no es clave depende de la clave primaria completa**, no solo de una parte de ella."));
b.push(el.h2("Cuándo aplica"));
b.push(el.p("La 2FN solo tiene sentido cuando la clave primaria es **compuesta** (formada por varias columnas). Si una columna depende **solo de una parte** de esa clave, hay una **dependencia parcial**, que hay que eliminar."));
b.push(el.h2("El problema: una dependencia parcial"));
b.push(el.p("Considera una tabla de detalle de venta con clave compuesta `(id_venta, id_vehiculo)`:"));
b.push(el.table(
  ["id_venta (PK)", "id_vehiculo (PK)", "modelo_vehiculo", "cantidad"],
  [
    ["1", "1", "Corolla", "1"],
    ["1", "7", "Sentra", "1"],
    ["2", "3", "Civic", "1"],
  ]
));
b.push(el.sp(80));
b.push(el.p("`modelo_vehiculo` depende **solo de `id_vehiculo`**, no de la venta. Es una **dependencia parcial**: el modelo del vehículo 1 siempre es \"Corolla\", sin importar la venta. Por eso se repite y puede volverse inconsistente."));
b.push(el.h2("La solución: mover la columna a su tabla"));
b.push(el.p("`modelo_vehiculo` pertenece a la tabla `vehiculos` (donde `id_vehiculo` es la clave primaria completa). Se elimina de `detalle_venta`, que queda solo con lo que depende de **toda** la clave (como `cantidad`)."));
b.push(el.callout("Regla práctica", "Si la clave es compuesta y una columna se puede determinar conociendo **solo una parte** de la clave, esa columna está en el lugar equivocado: muévela a la tabla donde esa parte sea la clave primaria completa."));

/* ===== 1.5.4 ===== */
b.push(el.h1("1.5.4  Tercera Forma Normal (3FN): eliminar dependencias transitivas"));
b.push(el.p("Una tabla está en **Tercera Forma Normal (3FN)** cuando ya está en 2FN **y**, además, **ninguna columna que no es clave depende de otra columna que tampoco es clave**. Es decir, toda columna depende **directamente** de la clave primaria."));
b.push(el.h2("El problema: una dependencia transitiva"));
b.push(el.p("Observa esta tabla de empleados, con clave primaria `id_empleado`:"));
b.push(el.table(
  ["id_empleado (PK)", "nombre", "id_sucursal", "ciudad_sucursal"],
  [
    ["1", "Ana López", "1", "Guatemala"],
    ["2", "Bruno Díaz", "1", "Guatemala"],
    ["3", "Carla Ruiz", "2", "Quetzaltenango"],
  ]
));
b.push(el.sp(80));
b.push(el.p("`ciudad_sucursal` no depende del empleado, sino de `id_sucursal`, que **tampoco es la clave**. El empleado determina la sucursal, y la sucursal determina la ciudad: es una **dependencia transitiva** (`id_empleado → id_sucursal → ciudad_sucursal`). Por eso la ciudad se repite en cada empleado de la misma sucursal."));
b.push(el.h2("La solución: mover el dato a su entidad"));
b.push(el.p("`ciudad_sucursal` pertenece a la tabla `sucursales` (donde `id_sucursal` es la clave). Se elimina de `empleados`, que conserva solo lo que depende **directamente** del empleado. Así, la ciudad de cada sucursal se guarda **una sola vez**."));
b.push(el.callout("La regla de oro de la 3FN", "Cada columna que no es clave debe depender de \"**la clave, toda la clave y nada más que la clave**\". Si depende de otra columna que no es clave, hay una dependencia transitiva que romper."));

/* ===== 1.5.5 ===== */
b.push(el.h1("1.5.5  Taller: normalizar paso a paso hasta 3FN"));
b.push(el.p("Reunamos todo. Partimos de una tabla totalmente **desnormalizada** y la llevamos, en tres pasos, hasta la 3FN."));
b.push(el.h2("Punto de partida (sin normalizar)"));
b.push(el.p("Una única tabla `ventas_todo` que mezcla venta, cliente, sucursal y varios vehículos por venta en una sola celda:"));
b.push(el.code([
  "ventas_todo ( id_venta, cliente, email_cliente,",
  "              vehiculos, sucursal, ciudad_sucursal )",
  "-- ej.: (1, 'María Gómez', 'maria@correo.com',",
  "--       'Corolla, Sentra', 'Centro', 'Guatemala')",
]));
b.push(el.h2("Paso 1 — Aplicar 1FN (grupos repetidos)"));
b.push(el.p("La celda `vehiculos` guarda una lista. Se separa **un vehículo por fila** para que cada celda tenga un solo valor."));
b.push(el.h2("Paso 2 — Aplicar 2FN (dependencias parciales)"));
b.push(el.p("Al haber varias filas por venta, la clave se vuelve compuesta. Los datos que dependen solo de la venta (cliente, sucursal) se separan de los que dependen del vehículo. Nace una tabla de **detalle** y se separan `ventas`, `clientes` y `vehiculos`."));
b.push(el.h2("Paso 3 — Aplicar 3FN (dependencias transitivas)"));
b.push(el.p("`ciudad_sucursal` depende de la sucursal, no de la venta. Se mueve a la tabla `sucursales`. El resultado es el diseño limpio que ya conoces:"));
b.push(el.code([
  "clientes    ( id_cliente PK, nombre, email )",
  "sucursales  ( id_sucursal PK, nombre, ciudad )",
  "vehiculos   ( id_vehiculo PK, modelo, ... , id_sucursal )",
  "ventas      ( id_venta PK, id_cliente, fecha )",
  "detalle_venta ( id_venta, id_vehiculo, PRIMARY KEY(id_venta, id_vehiculo) )",
]));
b.push(el.p("Cada hecho se guarda **una sola vez**, las anomalías desaparecen y las tablas se conectan por claves foráneas (Lección 1.4)."));
b.push(el.callout("Actividad interactiva", "Tema 1.5.5 — el alumno lleva una tabla desnormalizada de 1FN a 2FN y a 3FN, decidiendo en cada paso qué separar."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("**Normalizar** = organizar tablas para reducir **redundancia** y evitar **anomalías** (inserción, actualización, borrado)."));
b.push(el.li("**1FN:** un valor por celda, sin grupos repetidos, con clave primaria."));
b.push(el.li("**2FN:** en 1FN y sin **dependencias parciales** (toda columna depende de la clave completa; aplica a claves compuestas)."));
b.push(el.li("**3FN:** en 2FN y sin **dependencias transitivas** (ninguna columna no clave depende de otra columna no clave)."));
b.push(el.li("Regla de la 3FN: cada columna depende de **la clave, toda la clave y nada más que la clave**."));

build({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.5 — Normalización",
  objective: "Objetivo ITS 1.5 · Normalizar una base de datos hasta la tercera forma normal (3FN)",
  runningHead: "Unidad 1 · Lección 1.5 — Normalización",
  intro: "Guardar los datos de cualquier manera funciona… hasta que empiezan las contradicciones. La normalización es el método para organizar las tablas de forma que cada dato viva en un solo lugar, evitando la redundancia y las anomalías. Esta lección explica por qué normalizar y cómo hacerlo paso a paso hasta la tercera forma normal (3FN), aplicando 1FN, 2FN y 3FN. Todos los ejemplos usan la concesionaria **AutoPrisma**, y cada tema cuenta con una **actividad interactiva** y con preguntas de evaluación (en el documento de preguntas de la lección).",
  objectives: [
    "Explicar las razones para normalizar: la redundancia y las anomalías de inserción, actualización y borrado.",
    "Llevar una tabla a Primera Forma Normal (1FN) eliminando grupos repetidos y valores no atómicos.",
    "Llevar una tabla a Segunda Forma Normal (2FN) eliminando dependencias parciales.",
    "Llevar una tabla a Tercera Forma Normal (3FN) eliminando dependencias transitivas.",
    "Normalizar una tabla desnormalizada paso a paso hasta 3FN.",
  ],
  keywords: [
    { t: "Normalización", d: "Proceso de organizar las tablas para reducir la redundancia y evitar anomalías." },
    { t: "Redundancia", d: "Repetición innecesaria del mismo dato en varias filas." },
    { t: "Anomalía de inserción", d: "Imposibilidad de guardar un dato porque depende de la existencia de otro." },
    { t: "Anomalía de actualización", d: "Necesidad de cambiar el mismo dato en muchas filas, con riesgo de inconsistencia." },
    { t: "Anomalía de borrado", d: "Pérdida involuntaria de un dato al borrar otro que estaba en la misma fila." },
    { t: "Forma normal", d: "Nivel de organización de una tabla; se aplican en orden: 1FN, 2FN, 3FN." },
    { t: "Primera Forma Normal (1FN)", d: "Un valor por celda, sin grupos repetidos y con clave primaria." },
    { t: "Grupo repetido", d: "Conjunto de valores repetidos en una celda o en columnas numeradas; viola la 1FN." },
    { t: "Segunda Forma Normal (2FN)", d: "En 1FN y sin dependencias parciales respecto a una clave compuesta." },
    { t: "Dependencia parcial", d: "Cuando una columna depende solo de parte de una clave primaria compuesta." },
    { t: "Tercera Forma Normal (3FN)", d: "En 2FN y sin dependencias transitivas entre columnas no clave." },
    { t: "Dependencia transitiva", d: "Cuando una columna no clave depende de otra columna que tampoco es clave." },
  ],
}, b, out);
