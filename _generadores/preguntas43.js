const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "4.3.1", title: "DELETE con WHERE",
    questions: [
      {
        type: "mc", stem: "¿Cuál es la sintaxis correcta para eliminar la venta con id_venta = 4?",
        options: [
          { t: "`DELETE FROM ventas WHERE id_venta = 4;`", ok: true },
          { t: "`DELETE ventas SET id_venta = 4;`" },
          { t: "`REMOVE FROM ventas WHERE id_venta = 4;`" },
          { t: "`DELETE FROM ventas VALUES (4);`" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre DELETE son verdaderas?",
        options: [
          { t: "DELETE puede eliminar varias filas en una sola sentencia si el WHERE coincide con varias", ok: true },
          { t: "DELETE no tiene una cláusula SET, porque no cambia valores, solo elimina filas", ok: true },
          { t: "Un WHERE que no coincide con ninguna fila es un error de sintaxis" },
          { t: "El WHERE de DELETE admite las mismas condiciones que el de SELECT (comparaciones, AND/OR, BETWEEN, IN, LIKE...)", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre DELETE sin WHERE.",
        paragraph: "Si un DELETE no incluye la cláusula {1}, se eliminan {2} las filas de la tabla, sin excepción.",
        bank: ["WHERE", "TODAS", "ALGUNAS", "SET"],
        answers: ["WHERE", "TODAS"],
      },
      {
        type: "mc", stem: "De las 5 ventas de AutoPrisma (precio_venta: 142000, 148000, 205000, 133000, 141000), ¿cuántas elimina `DELETE FROM ventas WHERE precio_venta < 145000;`?",
        options: [
          { t: "3", ok: true },
          { t: "2" },
          { t: "5" },
          { t: "0" },
        ],
      },
    ],
  },
  {
    code: "4.3.2", title: "DELETE vs. TRUNCATE vs. DROP",
    questions: [
      {
        type: "mc", stem: "¿Cuál de las tres sentencias elimina la tabla por completo, incluida su estructura?",
        options: [
          { t: "DROP TABLE", ok: true },
          { t: "DELETE FROM" },
          { t: "TRUNCATE TABLE" },
          { t: "Ninguna de las tres" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones son verdaderas?",
        options: [
          { t: "DELETE es DML; TRUNCATE y DROP son DDL", ok: true },
          { t: "TRUNCATE TABLE admite WHERE para elegir qué filas vaciar" },
          { t: "Después de un DROP TABLE, hay que volver a crear la tabla con CREATE TABLE para recuperar la estructura", ok: true },
          { t: "DELETE es la única de las tres que puede eliminar solo un subconjunto de filas", ok: true },
        ],
      },
      {
        type: "match", stem: "Empareja cada necesidad con la sentencia correcta.",
        pairs: [
          { l: "Quitar solo algunas filas que cumplen una condición", r: "DELETE ... WHERE" },
          { l: "Vaciar toda la tabla pero seguir usándola", r: "TRUNCATE TABLE" },
          { l: "Eliminar la tabla por completo", r: "DROP TABLE" },
        ],
      },
      {
        type: "sort", stem: "Clasifica cada sentencia según si es DML o DDL.",
        cats: ["DML", "DDL"],
        items: [
          { t: "DELETE FROM tabla WHERE ...", cat: "DML" },
          { t: "INSERT INTO tabla ...", cat: "DML" },
          { t: "TRUNCATE TABLE tabla", cat: "DDL" },
          { t: "DROP TABLE tabla", cat: "DDL" },
        ],
      },
    ],
  },
  {
    code: "4.3.3", title: "DELETE e integridad referencial",
    questions: [
      {
        type: "mc", stem: "¿Por qué falla `DELETE FROM sucursales WHERE id_sucursal = 1;` si esa sucursal tiene empleados asignados?",
        options: [
          { t: "Porque dejaría la clave foránea id_sucursal de esos empleados apuntando a una sucursal que ya no existiría", ok: true },
          { t: "Porque el motor no permite DELETE en tablas con más de una columna" },
          { t: "Porque falta un WHERE en la sentencia" },
          { t: "Porque la tabla sucursales no tiene clave primaria" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles son formas correctas de resolver un DELETE bloqueado por integridad referencial?",
        options: [
          { t: "Eliminar primero las filas dependientes (de hijo a padre)", ok: true },
          { t: "Reasignar con UPDATE la clave foránea de las filas dependientes a otro valor válido", ok: true },
          { t: "Forzar el DELETE ejecutándolo varias veces seguidas" },
          { t: "Usar ON DELETE CASCADE al declarar la clave foránea, en un motor real", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre el orden al eliminar filas relacionadas.",
        paragraph: "Al eliminar filas relacionadas por clave foránea, hay que eliminar primero las filas {1} (las que referencian) y al final la fila {2} (la referenciada) — exactamente al revés del orden usado para {3}.",
        bank: ["hijas", "padre", "INSERT", "SELECT"],
        answers: ["hijas", "padre", "INSERT"],
      },
      {
        type: "order", stem: "Ordena los pasos para eliminar la sucursal 1 de AutoPrisma, que tiene vehículos, empleados y ventas asociadas.",
        items: [
          "Eliminar las ventas de los vehículos de esa sucursal",
          "Eliminar los vehículos de esa sucursal",
          "Eliminar los empleados de esa sucursal",
          "Eliminar la sucursal",
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.3 — Preguntas de evaluación",
  objective: "Objetivo ITS 4.3 · Construir y analizar sentencias DELETE",
  runningHead: "Unidad 4 · Lección 4.3 — Preguntas",
}, topics, out);
