const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 4.1.1 ===== */
b.push(el.h1("4.1.1  INSERT INTO ... VALUES"));
b.push(el.p("Hasta la Unidad 3, todas las consultas leían datos que ya existían en AutoPrisma. Esta unidad enseña a **modificar** esos datos: agregarlos, cambiarlos, quitarlos — lo que se conoce como **DML (Data Manipulation Language)**, en contraste con el **DDL (Data Definition Language)** de la Unidad 2 (que crea y modifica la estructura de las tablas, no sus filas). La primera y más básica operación de DML es **INSERT**: agregar una fila nueva a una tabla que ya existe."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "INSERT INTO <tabla> (<columna1>, <columna2>, ...)",
  "VALUES (<valor1>, <valor2>, ...);",
]));
b.push(el.p("La lista de columnas y la lista de valores se corresponden **en el mismo orden**: el primer valor va a la primera columna indicada, el segundo al segundo, y así sucesivamente. Ejemplo: agregar una cuarta sucursal a AutoPrisma."));
b.push(el.code([
  "INSERT INTO sucursales (id_sucursal, nombre, ciudad)",
  "VALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
]));
b.push(el.table(
  ["id_sucursal", "nombre", "ciudad"],
  [
    ["1", "AutoPrisma Centro", "Guatemala"],
    ["2", "AutoPrisma Norte", "Quetzaltenango"],
    ["3", "AutoPrisma Sur", "Escuintla"],
    ["4", "AutoPrisma Oriente", "Zacapa"],
  ]
));
b.push(el.p("`sucursales` tenía 3 filas; después del INSERT tiene 4. El motor del curso confirma cada INSERT con un mensaje ('1 fila insertada en...') — en un motor real, la confirmación suele ser un aviso similar ('(1 fila(s) afectada(s))')."));
b.push(el.h2("La lista de columnas es opcional (pero arriesgada de omitir)"));
b.push(el.p("Si se omite la lista de columnas, SQL asume que los valores vienen **en el mismo orden en que la tabla fue creada** — es decir, el orden de `sucursales` tal como aparece al hacer `SELECT * FROM sucursales`."));
b.push(el.code([
  "-- Equivalente al INSERT anterior, SIN lista de columnas:",
  "INSERT INTO sucursales VALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
]));
b.push(el.callout("Error común", "Omitir la lista de columnas y luego olvidar el orden exacto de la tabla (o que alguien la alteró con ALTER TABLE, Lección 2.1, agregando una columna en medio). El resultado no es un error de sintaxis: los valores simplemente quedan en la columna equivocada, sin ningún aviso. Por eso, en código de producción casi siempre es mejor **escribir la lista de columnas explícitamente**, aunque sea más texto — es una fila insertada correctamente, o un error claro; nunca una fila con los datos revueltos."));
b.push(el.h2("Varias filas en un solo INSERT"));
b.push(el.p("En vez de escribir un INSERT por cada fila, se pueden insertar varias filas de una vez separando cada grupo `(valores)` con una coma:"));
b.push(el.code([
  "INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)",
  "VALUES",
  "  (7, 'Gloria Pu', 'Vendedor', 1, 3.8),",
  "  (8, 'Hugo Xol', 'Vendedor', 3, 4.2);",
]));
b.push(el.p("Este único INSERT agrega dos empleados nuevos (Gloria a la sucursal 1, Hugo a la sucursal 3) en una sola sentencia — el motor confirma '2 filas insertadas'."));
b.push(el.callout("Buena práctica", "Cuando hay que cargar varias filas relacionadas (por ejemplo, los empleados nuevos de una contratación reciente), un solo INSERT multi-fila es más claro y, en un motor real, notablemente más rápido que repetir el INSERT fila por fila."));
b.push(el.h2("Columnas que se pueden omitir: quedan en NULL"));
b.push(el.p("No es obligatorio dar un valor para todas las columnas de la tabla — solo para las que se incluyan en la lista de columnas. Las columnas que NO se mencionan quedan en **NULL**, siempre que la tabla lo permita (Lección 2.1: columnas NOT NULL sí son obligatorias, tema 4.1.3)."));
b.push(el.code([
  "-- 'email' no se indica: el nuevo cliente queda sin correo registrado",
  "INSERT INTO clientes (id_cliente, nombre, ciudad)",
  "VALUES (6, 'Pedro Ical', 'Chiquimula');",
]));
b.push(el.table(
  ["id_cliente", "nombre", "ciudad", "email"],
  [["6", "Pedro Ical", "Chiquimula", "NULL"]]
));
b.push(el.p("Es exactamente el mismo caso que ya existía en AutoPrisma antes de esta lección: el cliente Iván Roca (id 4) tiene `email` en NULL porque nunca se le insertó ese valor."));
b.push(el.callout("Ejemplo cotidiano", "Es como llenar un formulario de registro con campos opcionales: si no llenas 'teléfono', el sistema no rechaza el formulario, simplemente guarda ese campo vacío — a menos que el formulario lo marque como obligatorio (NOT NULL)."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.1 menciona explícitamente `INSERT INTO VALUES` como una de las dos formas de construir un INSERT (la otra es `INSERT INTO SELECT`, tema 4.1.2). Repasa bien la sintaxis exacta: `INSERT INTO tabla (columnas) VALUES (valores)`, con paréntesis en ambas listas."));

/* ===== 4.1.2 ===== */
b.push(el.h1("4.1.2  INSERT INTO ... SELECT"));
b.push(el.p("El tema anterior insertó filas con valores escritos a mano, una por una. Pero, ¿qué pasa si los valores que se quieren insertar ya existen — en otra tabla, o como resultado de una consulta? Para eso existe la segunda forma de INSERT: **INSERT INTO ... SELECT**, que copia el resultado de un SELECT directamente a una tabla, sin escribir VALUES."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "INSERT INTO <tabla_destino> (<columnas>)",
  "<sentencia SELECT>;",
]));
b.push(el.p("La regla clave: el SELECT debe devolver **exactamente el mismo número de columnas** que la lista de columnas del INSERT (o que la tabla completa, si no se indica lista) — no necesitan llamarse igual, pero sí coincidir en cantidad y, en orden, en el tipo de dato esperado."));
b.push(el.h2("Ejemplo: copiar un subconjunto de filas a otra tabla"));
b.push(el.p("Supongamos que AutoPrisma quiere una tabla aparte solo con los vehículos que están disponibles para la venta ahora mismo, para compartirla con el equipo de marketing:"));
b.push(el.code([
  "CREATE TABLE vehiculos_disponibles (",
  "  id_vehiculo INT,",
  "  marca VARCHAR(50),",
  "  modelo VARCHAR(50),",
  "  precio DECIMAL(10,2)",
  ");",
  "",
  "INSERT INTO vehiculos_disponibles",
  "SELECT id_vehiculo, marca, modelo, precio",
  "FROM vehiculos",
  "WHERE disponible = 1;",
]));
b.push(el.table(
  ["id_vehiculo", "marca", "modelo", "precio"],
  [
    ["2", "Toyota", "Hilux", "280000"],
    ["4", "Honda", "CR-V", "245000"],
    ["6", "Kia", "Rio", "98000"],
    ["8", "Mazda", "CX-5", "260000"],
  ]
));
b.push(el.p("El WHERE del SELECT (Lección 3.2) filtra qué filas se copian: de los 8 vehículos de AutoPrisma, solo los 4 disponibles llegan a `vehiculos_disponibles`. `vehiculos` original no se toca — INSERT INTO...SELECT lee de una tabla y escribe en otra (o, con cuidado, en la misma, ver Error común más abajo)."));
b.push(el.h2("Ejemplo: guardar un resultado agregado como tabla"));
b.push(el.p("INSERT INTO ... SELECT también puede tomar el resultado de una consulta con GROUP BY (Lección 3.3) y guardarlo como una tabla fija — útil para 'congelar' un reporte en un momento dado, en vez de recalcularlo cada vez:"));
b.push(el.code([
  "CREATE TABLE reporte_marca (marca VARCHAR(50), cuantos INT);",
  "",
  "INSERT INTO reporte_marca",
  "SELECT marca, COUNT(*)",
  "FROM vehiculos",
  "GROUP BY marca;",
]));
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
b.push(el.p("Aquí el SELECT tiene dos columnas (`marca`, `COUNT(*)`) y la tabla destino también tiene dos (`marca`, `cuantos`) — los nombres no coinciden, y no hace falta que coincidan: lo que importa es la posición y la cantidad."));
b.push(el.callout("Error común", "Que el SELECT devuelva un número de columnas distinto al esperado por el INSERT (por ejemplo, olvidar una columna en el SELECT). El motor rechaza la sentencia completa con un error explícito de 'número de columnas no coincide' — no inserta nada a medias."));
b.push(el.callout("Buena práctica", "Antes de ejecutar un INSERT INTO...SELECT sobre una tabla real, correr primero el SELECT solo (sin el INSERT) y revisar el resultado. Es la forma más simple de confirmar qué filas se van a copiar antes de modificar la tabla destino."));
b.push(el.h2("VALUES o SELECT: ¿cuál usar?"));
b.push(el.table(
  ["Situación", "Forma de INSERT"],
  [
    ["Los datos no existen todavía en ninguna tabla (se están capturando por primera vez).", "`INSERT INTO ... VALUES`"],
    ["Los datos ya existen en otra tabla, o son el resultado de filtrar/combinar/agregar datos existentes.", "`INSERT INTO ... SELECT`"],
    ["Se está cargando un pequeño número de filas conocidas (una o pocas).", "`INSERT INTO ... VALUES`"],
    ["Se está copiando o resumiendo un volumen grande de filas de una sola vez.", "`INSERT INTO ... SELECT`"],
  ]
));
b.push(el.p("Las dos formas son mutuamente excluyentes dentro de una misma sentencia: un INSERT usa VALUES o usa SELECT, nunca ambos a la vez."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.1 distingue explícitamente `INSERT INTO SELECT` de `INSERT INTO VALUES`. La pregunta para reconocer cuál usar: ¿los valores ya existen en otra tabla/consulta (SELECT) o se están escribiendo a mano por primera vez (VALUES)?"));

/* ===== 4.1.3 ===== */
b.push(el.h1("4.1.3  Insertar respetando las restricciones"));
b.push(el.p("Las Lecciones 1.2, 1.4 y 2.1 definieron las restricciones de una tabla: clave primaria (PK, valor único e irrepetible), NOT NULL (columna obligatoria) y clave foránea (FK, un valor que debe existir en otra tabla). Este tema completa el objetivo 4.1 mostrando qué pasa cuando un INSERT las viola — y por qué esas restricciones también protegen los datos que se insertan, no solo los que ya existían."));
b.push(el.h2("NOT NULL: falta un valor obligatorio"));
b.push(el.p("Si se omite una columna marcada NOT NULL (y esa columna no tiene un valor por defecto), el INSERT se rechaza por completo — no se inserta una fila 'a medias'."));
b.push(el.code([
  "-- Falta 'nombre' y 'puesto', ambas NOT NULL en empleados",
  "INSERT INTO empleados (id_empleado, id_sucursal, comision_pct)",
  "VALUES (9, 1, 5.0);",
  "-- Error: la columna 'nombre' de 'empleados' es NOT NULL,",
  "-- pero no se le dio un valor (quedó en NULL).",
]));
b.push(el.h2("Clave primaria: no se puede repetir"));
b.push(el.p("Insertar una fila con un valor de PK que ya existe en la tabla se rechaza, por la misma razón por la que la PK existe: identificar cada fila de forma única (Lección 1.2)."));
b.push(el.code([
  "-- id_sucursal = 1 ya existe (AutoPrisma Centro)",
  "INSERT INTO sucursales (id_sucursal, nombre, ciudad)",
  "VALUES (1, 'Otra Sucursal', 'Guatemala');",
  "-- Error: ya existe una fila en 'sucursales' con esa clave",
  "-- primaria (id_sucursal = 1).",
]));
b.push(el.h2("Clave foránea: el valor referenciado debe existir"));
b.push(el.p("Insertar una fila cuya FK apunta a un valor que **no existe** en la tabla referenciada rompe la integridad referencial (Lección 1.4) — y por eso el motor lo rechaza."));
b.push(el.code([
  "-- No existe ninguna sucursal con id_sucursal = 99",
  "INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)",
  "VALUES (9, 'Nuevo', 'Vendedor', 99, 5.0);",
  "-- Error: el valor (99) para la clave foránea (id_sucursal)",
  "-- no existe en 'sucursales' (id_sucursal).",
]));
b.push(el.p("La solución no es 'forzar' el INSERT, sino insertar primero la fila que falta en la tabla referenciada (o corregir el valor de la FK):"));
b.push(el.code([
  "-- 1) Primero, la sucursal referenciada",
  "INSERT INTO sucursales (id_sucursal, nombre, ciudad)",
  "VALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
  "",
  "-- 2) Ahora sí, el empleado que la referencia",
  "INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)",
  "VALUES (9, 'Nuevo', 'Vendedor', 4, 5.0);",
]));
b.push(el.callout("Ejemplo cotidiano", "Es como intentar registrar a un estudiante en un curso que no existe en el catálogo de la universidad: el sistema no lo deja hasta que ese curso se dé de alta primero. El orden importa — primero el 'padre' (sucursales), después el 'hijo' que lo referencia (empleados)."));
b.push(el.h2("Resumen de las cuatro validaciones"));
b.push(el.table(
  ["Restricción", "¿Qué exige?", "Error si se viola"],
  [
    ["NOT NULL", "Un valor real (no NULL) para esa columna.", "Falta un valor obligatorio."],
    ["PRIMARY KEY", "Un valor que no exista ya en esa(s) columna(s).", "Clave primaria duplicada."],
    ["UNIQUE", "Un valor que no exista ya en esa columna (NULL sí se permite repetir).", "Valor duplicado en columna UNIQUE."],
    ["FOREIGN KEY", "Un valor que exista en la tabla referenciada (o NULL, si la relación es opcional).", "El valor no existe en la tabla referenciada."],
  ]
));
b.push(el.p("Una FK en NULL sí está permitida (a menos que esa misma columna también sea NOT NULL): significa 'esta fila, por ahora, no está relacionada con ninguna fila de la otra tabla' — por ejemplo, un vehículo sin sucursal asignada todavía, si `id_sucursal` no fuera NOT NULL en `vehiculos`."));
b.push(el.h2("Ejemplo integrador: registrar una venta"));
b.push(el.p("`ventas` es la tabla con más restricciones de todo el esquema de AutoPrisma: su PK (`id_venta`) y **tres** claves foráneas (`id_vehiculo`, `id_cliente`, `id_empleado`), todas NOT NULL. Registrar una venta nueva obliga a que las tres referencias ya existan:"));
b.push(el.code([
  "-- Vehículo 2, cliente 3 y empleado 1 ya existen: el INSERT se acepta",
  "INSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta)",
  "VALUES (6, 2, 3, 1, '2025-04-02', 275000);",
  "",
  "-- id_cliente = 40 no existe: el INSERT se rechaza, aunque el resto de valores sean válidos",
  "INSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta)",
  "VALUES (7, 2, 40, 1, '2025-04-03', 275000);",
]));
b.push(el.p("Este es el caso típico de un INSERT que 'se ve bien' a simple vista (ningún dato absurdo, ningún tipo de dato equivocado) pero que el motor rechaza igual, porque una sola de sus tres claves foráneas no tiene dónde apoyarse. Revisar las FK de una tabla antes de escribir el INSERT evita este tipo de rechazo."));
b.push(el.callout("Error común", "Pensar que estas validaciones son un obstáculo a evitar. En realidad son la razón por la que, después de miles de INSERT, la base de datos de AutoPrisma sigue siendo consistente: ninguna venta puede apuntar a un vehículo inexistente, ningún empleado a una sucursal inexistente."));
b.push(el.callout("Buena práctica", "Al cargar datos relacionados por primera vez (por ejemplo, una sucursal nueva con sus empleados), insertar siempre en el orden de las dependencias: primero las tablas 'padre' (sin FK hacia las demás, o cuyas FK ya están satisfechas), después las tablas 'hijo' que las referencian."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.1 pide 'construir y analizar' sentencias INSERT — analizar incluye reconocer POR QUÉ un INSERT específico fallaría (NOT NULL, PK duplicada, FK inexistente) con solo leer la sentencia y el esquema de la tabla, sin necesidad de ejecutarla."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("INSERT agrega filas nuevas a una tabla que ya existe (DML), a diferencia de CREATE TABLE (DDL, Unidad 2) que crea la tabla misma."));
b.push(el.li("`INSERT INTO tabla (columnas) VALUES (valores)`: la lista de columnas es opcional, pero omitirla exige respetar el orden exacto de la tabla — mejor escribirla siempre."));
b.push(el.li("Un solo INSERT puede agregar varias filas a la vez separando cada `(valores)` con coma."));
b.push(el.li("Una columna omitida de la lista queda en NULL, salvo que sea NOT NULL (entonces el INSERT se rechaza)."));
b.push(el.li("`INSERT INTO tabla SELECT ...` copia el resultado de una consulta (incluida una con WHERE, JOIN o GROUP BY) directamente a otra tabla; el número de columnas del SELECT debe coincidir con el de la tabla destino."));
b.push(el.li("El motor valida NOT NULL, PRIMARY KEY (sin duplicados), UNIQUE (sin duplicados, NULL exceptuado) y FOREIGN KEY (el valor debe existir en la tabla referenciada, o ser NULL) antes de aceptar cualquier INSERT."));
b.push(el.li("Al insertar filas relacionadas por primera vez, el orden importa: primero la tabla referenciada (padre), después la que la referencia (hijo)."));

build({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.1 — Insertar datos (INSERT)",
  objective: "Objetivo ITS 4.1 · Construir y analizar sentencias INSERT",
  runningHead: "Unidad 4 · Lección 4.1 — INSERT",
  intro: "Esta lección abre la Unidad 4, dedicada a la manipulación de datos (DML): insertar, actualizar y eliminar filas en tablas que ya existen. La Lección 4.1 se enfoca en INSERT, en sus dos formas (VALUES y SELECT), y en las restricciones (NOT NULL, PRIMARY KEY, UNIQUE, FOREIGN KEY) que el motor valida antes de aceptar una fila nueva. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los tres temas cuenta con una actividad interactiva donde las sentencias INSERT se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Insertar una o varias filas nuevas con INSERT INTO ... VALUES, con y sin lista explícita de columnas.",
    "Copiar el resultado de una consulta (incluida una con WHERE, JOIN o GROUP BY) a otra tabla con INSERT INTO ... SELECT.",
    "Reconocer qué columnas quedan en NULL cuando se omiten en un INSERT.",
    "Explicar por qué un INSERT específico sería rechazado por NOT NULL, PRIMARY KEY, UNIQUE o FOREIGN KEY.",
    "Insertar filas relacionadas en el orden correcto, respetando la integridad referencial.",
  ],
  keywords: [
    { t: "DML", d: "Data Manipulation Language: sentencias que modifican los DATOS de una tabla (INSERT, UPDATE, DELETE), a diferencia del DDL que modifica su ESTRUCTURA." },
    { t: "INSERT INTO ... VALUES", d: "Forma de INSERT que agrega una o varias filas con valores escritos explícitamente." },
    { t: "INSERT INTO ... SELECT", d: "Forma de INSERT que copia el resultado de una consulta directamente a otra tabla." },
    { t: "Integridad referencial", d: "Garantía de que el valor de una clave foránea siempre existe en la tabla que referencia (o es NULL, si la relación es opcional)." },
    { t: "Tabla 'padre' / tabla 'hijo'", d: "En una relación por clave foránea, la tabla referenciada (padre) debe tener la fila antes de que la tabla que la referencia (hijo) pueda insertar la suya." },
  ],
}, b, out);
