const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 1.4.1 ===== */
b.push(el.h1("1.4.1  Claves foráneas: conectar tablas"));
b.push(el.p("En la Lección 1.1 aprendiste a repartir la información en varias tablas para no repetir datos. Pero si las tablas están separadas, ¿cómo se vuelven a relacionar? La respuesta es la **clave foránea**: el mecanismo que enlaza una tabla con otra."));
b.push(el.h2("¿Qué es una clave foránea?"));
b.push(el.p("Una **clave foránea** (en inglés, *foreign key* o FK) es una columna que **apunta a la clave primaria de otra tabla**. Guarda el identificador de una fila que vive en esa otra tabla, creando así un enlace entre ambas."));
b.push(el.p("En AutoPrisma, la tabla `ventas` no repite los datos del vehículo: solo guarda su `id_vehiculo`, que es una clave foránea hacia la clave primaria `id_vehiculo` de la tabla `vehiculos`. Del mismo modo, `ventas.id_cliente` apunta a `clientes` y `ventas.id_empleado` a `empleados`."));
b.push(el.callout("Ejemplo cotidiano", "Cuando dejas tu abrigo en el guardarropa, te dan un **ticket con un número**. Ese número no es el abrigo: es una **referencia** al perchero donde cuelga. La clave foránea es ese ticket: no guarda el vehículo, guarda el número que permite encontrarlo en su tabla."));
b.push(el.h2("Tabla padre y tabla hija"));
b.push(el.p("A la tabla que contiene la clave primaria referenciada se le llama **tabla padre** (o referenciada); a la que contiene la clave foránea, **tabla hija** (o referenciante). En el enlace `ventas.id_vehiculo → vehiculos.id_vehiculo`, `vehiculos` es la padre y `ventas` la hija."));
b.push(el.h2("Cómo se declara en SQL"));
b.push(el.p("Al crear la tabla hija, se indica la clave foránea con `FOREIGN KEY ... REFERENCES`:"));
b.push(el.code([
  "CREATE TABLE ventas (",
  "    id_venta     INTEGER  PRIMARY KEY,",
  "    id_vehiculo  INTEGER,",
  "    id_cliente   INTEGER,",
  "    id_empleado  INTEGER,",
  "    fecha        DATE,",
  "    precio_venta DECIMAL(10,2),",
  "    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo),",
  "    FOREIGN KEY (id_cliente)  REFERENCES clientes(id_cliente),",
  "    FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado)",
  ");",
]));
b.push(el.callout("Error común", "Que la clave foránea y la clave primaria que referencia tengan **tipos de dato distintos**, o que la columna referenciada **no sea clave primaria ni única**. Una clave foránea siempre debe apuntar a una columna que identifique de forma única una fila en la tabla padre."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 1.4 pide **diseñar relaciones usando claves primarias y foráneas, diagramas ERD e integridad referencial**. La clave foránea es la pieza central: conecta las tablas."));

/* ===== 1.4.2 ===== */
b.push(el.h1("1.4.2  Tipos de relación: 1:1, 1:N y N:M"));
b.push(el.p("No todas las relaciones entre tablas son iguales. Según cuántas filas de una tabla pueden asociarse con cuántas de la otra, existen tres tipos. Reconocerlos es clave para diseñar bien."));
b.push(el.h2("Uno a muchos (1:N) — la más común"));
b.push(el.p("Una fila de la tabla A se relaciona con **muchas** filas de la tabla B, pero cada fila de B se relaciona con **una sola** de A. En AutoPrisma, una **sucursal** tiene **muchos** empleados, pero cada empleado pertenece a **una** sucursal. La clave foránea va **en el lado 'muchos'**: `empleados.id_sucursal`."));
b.push(el.p("Otros ejemplos 1:N: un cliente realiza muchas ventas; un vehículo puede aparecer en muchas ventas (a lo largo del tiempo)."));
b.push(el.h2("Uno a uno (1:1) — poco frecuente"));
b.push(el.p("Cada fila de A se relaciona con **como máximo una** fila de B, y viceversa. Es poco común, porque a menudo esos datos podrían estar en la misma tabla. Ejemplo de la vida real: una persona y su pasaporte. En un sistema, un empleado y su credencial de acceso podrían modelarse 1:1. La clave foránea puede ir en cualquiera de las dos tablas (normalmente en la que 'depende' de la otra)."));
b.push(el.h2("Muchos a muchos (N:M) — necesita una tabla puente"));
b.push(el.p("Muchas filas de A se relacionan con muchas de B. Por ejemplo, si AutoPrisma tuviera **promociones**: una promoción puede incluir muchos vehículos, y un vehículo puede estar en muchas promociones. Una relación N:M **no se puede representar con una sola clave foránea**; se resuelve creando una **tabla puente** (o intermedia) que tiene una clave foránea hacia cada tabla:"));
b.push(el.code([
  "CREATE TABLE vehiculo_promocion (",
  "    id_vehiculo  INTEGER,",
  "    id_promocion INTEGER,",
  "    PRIMARY KEY (id_vehiculo, id_promocion),",
  "    FOREIGN KEY (id_vehiculo)  REFERENCES vehiculos(id_vehiculo),",
  "    FOREIGN KEY (id_promocion) REFERENCES promociones(id_promocion)",
  ");",
]));
b.push(el.p("Así, una relación N:M se convierte en **dos relaciones 1:N** a través de la tabla puente, cuya clave primaria suele ser compuesta (Lección 1.2)."));
b.push(el.table(
  ["Tipo", "Significado", "Cómo se implementa", "Ejemplo AutoPrisma"],
  [
    ["1:1", "Una fila ↔ una fila", "Clave foránea en una de las dos tablas", "Empleado ↔ credencial"],
    ["1:N", "Una fila ↔ muchas filas", "Clave foránea en el lado 'muchos'", "Sucursal → empleados"],
    ["N:M", "Muchas ↔ muchas", "Tabla puente con dos claves foráneas", "Vehículos ↔ promociones"],
  ]
));

/* ===== 1.4.3 ===== */
b.push(el.h1("1.4.3  Diagramas entidad-relación (ERD)"));
b.push(el.p("Cuando un diseño tiene varias tablas relacionadas, describirlo solo con palabras se vuelve confuso. Un **diagrama entidad-relación** (ERD) lo muestra de un vistazo."));
b.push(el.h2("¿Qué es un ERD?"));
b.push(el.p("Un **ERD** (Entity-Relationship Diagram) es un dibujo que representa las **entidades** como cajas y las **relaciones** entre ellas como líneas. Es el plano de la base de datos: permite ver qué tablas existen y cómo se conectan antes de escribir una sola línea de SQL."));
b.push(el.h2("Cómo leer un ERD"));
b.push(el.li("Cada **caja** es una entidad (una tabla). Su nombre va arriba y sus atributos (columnas) debajo."));
b.push(el.li("La **clave primaria** suele ir marcada (subrayada o con las siglas PK)."));
b.push(el.li("Una **línea** entre dos cajas representa una relación."));
b.push(el.li("Los **símbolos en los extremos** indican la **cardinalidad**: cuántas filas participan. En la notación de 'pata de gallo' (*crow's foot*), una barra ` | ` significa 'uno' y una pata ramificada ` < ` significa 'muchos'."));
b.push(el.p("Por ejemplo, entre `sucursales` y `empleados` la línea tendría un 'uno' del lado de la sucursal y 'muchos' del lado del empleado: se lee *\"una sucursal tiene muchos empleados\"*."));
b.push(el.h2("Cómo dibujar un ERD (método)"));
b.push(el.num("Dibuja una **caja por cada entidad** (tabla).", 1));
b.push(el.num("Escribe dentro sus **atributos** y marca la **clave primaria**.", 2));
b.push(el.num("Traza una **línea** por cada relación entre entidades.", 3));
b.push(el.num("Anota la **cardinalidad** en los extremos (1:1, 1:N o N:M).", 4));
b.push(el.num("Coloca las **claves foráneas** en el lado que corresponda.", 5));
b.push(el.p("El ERD de AutoPrisma tendría cinco cajas (`sucursales`, `empleados`, `clientes`, `vehiculos`, `ventas`), con `ventas` en el centro, conectada por líneas 1:N a `vehiculos`, `clientes` y `empleados`, y `empleados`/`vehiculos` conectados 1:N a `sucursales`."));
b.push(el.callout("Buena práctica", "Dibuja el ERD **antes** de crear las tablas. Es mucho más barato descubrir un error de diseño en un diagrama que cuando la base ya tiene datos cargados."));

/* ===== 1.4.4 ===== */
b.push(el.h1("1.4.4  Integridad referencial: evitar datos huérfanos"));
b.push(el.p("Declarar claves foráneas no solo conecta tablas: también activa una protección automática llamada **integridad referencial**, que impide que los enlaces queden rotos."));
b.push(el.h2("¿Qué es la integridad referencial?"));
b.push(el.p("La **integridad referencial** es la regla que garantiza que **toda clave foránea apunte a una fila que realmente existe** en la tabla padre (o que sea `NULL` si se permite). Gracias a ella, no puede haber **datos huérfanos**: filas hijas que referencian a un padre inexistente."));
b.push(el.callout("Ejemplo cotidiano", "No puede existir un ticket de guardarropa para un abrigo que nadie dejó. Del mismo modo, la base de datos **rechaza** registrar una venta con `id_cliente = 99` si no existe el cliente 99."));
b.push(el.h2("Qué protege, en la práctica"));
b.push(el.li("**Al insertar** una fila hija: la clave foránea debe corresponder a un padre existente, o la operación se rechaza."));
b.push(el.li("**Al borrar o modificar** una fila padre que tiene hijos: la base de datos aplica la regla definida en la relación (ver abajo)."));
b.push(el.h2("Qué hacer al borrar el padre: ON DELETE"));
b.push(el.p("Cuando intentas borrar una fila padre que tiene hijos, se aplica la acción configurada en la clave foránea:"));
b.push(el.table(
  ["Acción", "Qué hace al borrar el padre"],
  [
    ["RESTRICT / NO ACTION", "Bloquea el borrado mientras existan filas hijas (comportamiento por defecto y más seguro)."],
    ["CASCADE", "Borra también, en cascada, las filas hijas relacionadas."],
    ["SET NULL", "Conserva las filas hijas pero deja su clave foránea en NULL."],
  ]
));
b.push(el.sp(80));
b.push(el.callout("Error común", "Intentar borrar una fila padre que aún tiene hijos (por ejemplo, borrar un cliente con ventas registradas) cuando la relación usa RESTRICT: la base de datos **rechaza** el borrado. Primero hay que borrar o reasignar los hijos, o definir la acción CASCADE/SET NULL según convenga."));
b.push(el.callout("Actividad interactiva", "Tema 1.4.4 — el alumno decide qué ocurre en distintos escenarios de inserción y borrado, y relaciona cada acción ON DELETE con su efecto."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Una **clave foránea** es una columna que apunta a la clave primaria de otra tabla; conecta la tabla **hija** con la **padre**."));
b.push(el.li("Hay tres tipos de relación: **1:1**, **1:N** (la más común; la FK va en el lado 'muchos') y **N:M** (requiere una **tabla puente**)."));
b.push(el.li("Un **ERD** representa las tablas como cajas y las relaciones como líneas con su cardinalidad; es el plano del diseño."));
b.push(el.li("La **integridad referencial** impide **datos huérfanos**: toda clave foránea debe apuntar a una fila existente."));
b.push(el.li("Al borrar un padre con hijos se aplica **ON DELETE** (RESTRICT, CASCADE o SET NULL)."));

build({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.4 — Relaciones entre tablas",
  objective: "Objetivo ITS 1.4 · Diseñar relaciones entre tablas",
  runningHead: "Unidad 1 · Lección 1.4 — Relaciones entre tablas",
  intro: "Las tablas de una base de datos relacional no viven aisladas: se conectan entre sí para reconstruir la información sin repetirla. Esta lección desarrolla cómo establecer esas conexiones con claves primarias y foráneas, cómo distinguir los tipos de relación (1:1, 1:N y N:M), cómo leer y dibujar diagramas entidad-relación (ERD) y cómo la integridad referencial evita datos huérfanos. Todos los ejemplos usan la concesionaria **AutoPrisma**, y cada tema cuenta con una **actividad interactiva** y con preguntas de evaluación (en el documento de preguntas de la lección).",
  objectives: [
    "Establecer relaciones entre tablas usando claves primarias y foráneas.",
    "Distinguir los tipos de relación (1:1, 1:N y N:M) y resolver una relación N:M con una tabla puente.",
    "Leer y dibujar diagramas entidad-relación (ERD), incluyendo la cardinalidad.",
    "Explicar la integridad referencial y anticipar el efecto de las acciones ON DELETE.",
  ],
  keywords: [
    { t: "Clave foránea (FK)", d: "Columna que apunta a la clave primaria de otra tabla, creando un enlace entre ambas." },
    { t: "Tabla padre / hija", d: "La padre contiene la clave primaria referenciada; la hija contiene la clave foránea." },
    { t: "Relación 1:1", d: "Cada fila de una tabla se asocia con como máximo una fila de la otra." },
    { t: "Relación 1:N", d: "Una fila de una tabla se asocia con muchas de la otra; la clave foránea va en el lado 'muchos'." },
    { t: "Relación N:M", d: "Muchas filas se asocian con muchas; se implementa con una tabla puente." },
    { t: "Tabla puente", d: "Tabla intermedia que resuelve una relación N:M con una clave foránea hacia cada tabla." },
    { t: "ERD", d: "Diagrama entidad-relación: representa entidades como cajas y relaciones como líneas con su cardinalidad." },
    { t: "Cardinalidad", d: "Número de filas que participan en cada lado de una relación (uno o muchos)." },
    { t: "Integridad referencial", d: "Regla que obliga a que toda clave foránea apunte a una fila existente (o sea NULL)." },
    { t: "Dato huérfano", d: "Fila hija cuya clave foránea apunta a un padre que no existe; la integridad referencial lo impide." },
    { t: "ON DELETE (CASCADE / RESTRICT / SET NULL)", d: "Acción que se aplica a las filas hijas cuando se borra la fila padre." },
  ],
}, b, out);
