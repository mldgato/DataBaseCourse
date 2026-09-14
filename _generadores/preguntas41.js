const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "4.1.1", title: "INSERT INTO ... VALUES",
    questions: [
      {
        type: "mc", stem: "¿Cuál es la sintaxis correcta para insertar una fila en la tabla `sucursales`?",
        options: [
          { t: "`INSERT INTO sucursales (id_sucursal, nombre, ciudad) VALUES (4, 'AutoPrisma Oriente', 'Zacapa');`", ok: true },
          { t: "`INSERT sucursales VALUES SET (4, 'AutoPrisma Oriente', 'Zacapa');`" },
          { t: "`UPDATE sucursales VALUES (4, 'AutoPrisma Oriente', 'Zacapa');`" },
          { t: "`INSERT INTO sucursales SELECT (4, 'AutoPrisma Oriente', 'Zacapa');`" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre INSERT INTO ... VALUES son verdaderas?",
        options: [
          { t: "Un solo INSERT puede agregar varias filas separando cada grupo de valores con coma", ok: true },
          { t: "La lista de columnas es opcional, pero si se omite hay que respetar el orden exacto de la tabla", ok: true },
          { t: "Si se omite la lista de columnas, el motor la adivina por el tipo de dato" },
          { t: "Cada valor de la lista VALUES debe corresponder, en orden, a la lista de columnas indicada", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre columnas omitidas en un INSERT.",
        paragraph: "Si una columna no se incluye en la lista de columnas de un INSERT, su valor queda en {1}, siempre que esa columna no sea {2}.",
        bank: ["NULL", "NOT NULL", "cero", "PRIMARY KEY"],
        answers: ["NULL", "NOT NULL"],
      },
      {
        type: "mc", stem: "¿Cuántas filas inserta la siguiente sentencia? `INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct) VALUES (7,'Gloria Pu','Vendedor',1,3.8), (8,'Hugo Xol','Vendedor',3,4.2);`",
        options: [
          { t: "2", ok: true },
          { t: "1" },
          { t: "0 (es un error de sintaxis)" },
          { t: "8" },
        ],
      },
    ],
  },
  {
    code: "4.1.2", title: "INSERT INTO ... SELECT",
    questions: [
      {
        type: "mc", stem: "¿Qué hace `INSERT INTO vehiculos_disponibles SELECT id_vehiculo, marca, modelo, precio FROM vehiculos WHERE disponible = 1;`?",
        options: [
          { t: "Copia a `vehiculos_disponibles` las filas de `vehiculos` cuyo `disponible` es 1", ok: true },
          { t: "Elimina de `vehiculos` las filas donde `disponible` es 1" },
          { t: "Cambia el valor de `disponible` a 1 en todas las filas de `vehiculos`" },
          { t: "Crea la tabla `vehiculos_disponibles` si no existe" },
        ],
      },
      {
        type: "ms", stem: "¿Qué condiciones debe cumplir el SELECT de un INSERT INTO ... SELECT?",
        options: [
          { t: "Debe devolver el mismo número de columnas que espera el INSERT", ok: true },
          { t: "Sus columnas deben corresponder en tipo, en el mismo orden, a las columnas destino", ok: true },
          { t: "Sus columnas deben llamarse exactamente igual que las de la tabla destino" },
          { t: "Puede incluir WHERE, JOIN o GROUP BY antes de ser insertado", ok: true },
        ],
      },
      {
        type: "match", stem: "Empareja cada situación con la forma de INSERT más adecuada.",
        pairs: [
          { l: "Los datos ya existen en otra tabla y solo hay que copiarlos", r: "INSERT INTO ... SELECT" },
          { l: "Un dato nuevo se está capturando por primera vez, escrito a mano", r: "INSERT INTO ... VALUES" },
          { l: "Se quiere 'congelar' un reporte agregado (GROUP BY) como tabla fija", r: "INSERT INTO ... SELECT" },
        ],
      },
      {
        type: "mc", stem: "Una tabla destino tiene 2 columnas (`marca`, `cuantos`). ¿Qué pasa si el SELECT del INSERT devuelve 3 columnas?",
        options: [
          { t: "El motor rechaza la sentencia completa por número de columnas incorrecto", ok: true },
          { t: "Se insertan solo las primeras 2 columnas y la tercera se ignora" },
          { t: "Se crea una tercera columna automáticamente en la tabla destino" },
          { t: "El INSERT se ejecuta sin problema" },
        ],
      },
    ],
  },
  {
    code: "4.1.3", title: "Insertar respetando las restricciones",
    questions: [
      {
        type: "mc", stem: "¿Por qué falla `INSERT INTO sucursales (id_sucursal, nombre, ciudad) VALUES (1, 'Otra Sucursal', 'Guatemala');` si ya existe una sucursal con id_sucursal = 1?",
        options: [
          { t: "Viola la restricción PRIMARY KEY: el valor de la clave primaria no puede repetirse", ok: true },
          { t: "Viola una restricción NOT NULL" },
          { t: "Viola una restricción de clave foránea" },
          { t: "No falla; simplemente sobrescribe la fila existente" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles de estas sentencias provocarían un error al insertarse en AutoPrisma?",
        options: [
          { t: "`INSERT INTO empleados (id_empleado, id_sucursal, comision_pct) VALUES (9, 1, 5.0);` (faltan nombre y puesto, ambas NOT NULL)", ok: true },
          { t: "`INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct) VALUES (9, 'Nuevo', 'Vendedor', 99, 5.0);` (id_sucursal 99 no existe)", ok: true },
          { t: "`INSERT INTO sucursales (id_sucursal, nombre, ciudad) VALUES (4, 'AutoPrisma Oriente', 'Zacapa');` (id_sucursal 4 no existe todavía)" },
          { t: "`INSERT INTO clientes (id_cliente, nombre, ciudad) VALUES (6, 'Pedro Ical', 'Chiquimula');` (sin email)" },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre el orden correcto al insertar filas relacionadas.",
        paragraph: "Al insertar filas relacionadas por primera vez, hay que insertar primero la tabla {1} (la que es referenciada) y después la tabla {2} (la que contiene la clave foránea), para que la {3} nunca apunte a un valor inexistente.",
        bank: ["padre", "hijo", "clave foránea", "clave primaria"],
        answers: ["padre", "hijo", "clave foránea"],
      },
      {
        type: "sort", stem: "Clasifica cada restricción según lo que exige de un valor nuevo.",
        cats: ["Debe existir en otra tabla", "Debe ser único en su propia tabla"],
        items: [
          { t: "FOREIGN KEY", cat: "Debe existir en otra tabla" },
          { t: "PRIMARY KEY", cat: "Debe ser único en su propia tabla" },
          { t: "UNIQUE", cat: "Debe ser único en su propia tabla" },
        ],
      },
      {
        type: "mc", stem: "¿Qué significa que una columna de clave foránea (no NOT NULL) quede en NULL al insertar una fila?",
        options: [
          { t: "Que esa fila, por ahora, no está relacionada con ninguna fila de la otra tabla", ok: true },
          { t: "Que la tabla referenciada está vacía" },
          { t: "Que el INSERT fallará siempre" },
          { t: "Que el valor se autocompletará con el primer registro de la tabla referenciada" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.1 — Preguntas de evaluación",
  objective: "Objetivo ITS 4.1 · Construir y analizar sentencias INSERT",
  runningHead: "Unidad 4 · Lección 4.1 — Preguntas",
}, topics, out);
