const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "5.2.1", title: "Errores de sintaxis en SELECT / JOIN",
    questions: [
      {
        type: "mc", stem: "¿Qué está mal en `SELECT id_sucursal, COUNT(*) AS n FROM empleados ORDER BY id_sucursal GROUP BY id_sucursal;`?",
        options: [
          { t: "ORDER BY está antes que GROUP BY; GROUP BY debe ir primero", ok: true },
          { t: "COUNT(*) no puede usarse con AS" },
          { t: "Falta un WHERE" },
          { t: "id_sucursal no puede repetirse en la consulta" },
        ],
      },
      {
        type: "mc", stem: "¿Cuál de las siguientes es el orden correcto en el que deben ESCRIBIRSE las cláusulas de un SELECT?",
        options: [
          { t: "SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY", ok: true },
          { t: "SELECT, FROM, GROUP BY, WHERE, HAVING, ORDER BY" },
          { t: "FROM, SELECT, WHERE, GROUP BY, HAVING, ORDER BY" },
          { t: "SELECT, FROM, WHERE, HAVING, GROUP BY, ORDER BY" },
        ],
      },
      {
        type: "mc", stem: "¿Cuál es el problema en `SELECT e.nombre FROM empleados e INNER JOIN sucursales s;`?",
        options: [
          { t: "El INNER JOIN necesita una cláusula ON", ok: true },
          { t: "INNER JOIN no admite alias" },
          { t: "Falta un WHERE antes del JOIN" },
          { t: "sucursales no puede usarse en un JOIN" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles de las siguientes sentencias tienen un error de SINTAXIS (el motor no logra entenderlas)?",
        options: [
          { t: "SELECT nombre WHERE precio > 200000 FROM vehiculos;", ok: true },
          { t: "SELECT * FROM ventas WHERE precio_venta > 200000;" },
          { t: "SELECT marca, modelo, FROM vehiculos;", ok: true },
          { t: "SELECT nombre FROM empleados e, sucursales s WHERE e.id_sucursal = s.id_sucursal;" },
        ],
      },
    ],
  },
  {
    code: "5.2.2", title: "Errores lógicos / runtime (columna ambigua, GROUP BY inválido)",
    questions: [
      {
        type: "mc", stem: "¿Por qué `SELECT nombre FROM empleados e JOIN sucursales s ON e.id_sucursal = s.id_sucursal;` produce un error?",
        options: [
          { t: "Porque 'nombre' existe tanto en empleados como en sucursales, y no se indica de cuál tabla viene", ok: true },
          { t: "Porque JOIN no admite SELECT con una sola columna" },
          { t: "Porque falta un WHERE" },
          { t: "Porque 'nombre' no existe en ninguna de las dos tablas" },
        ],
      },
      {
        type: "mc", stem: "¿Cómo se corrige una columna ambigua como 'nombre' en un JOIN entre empleados y sucursales?",
        options: [
          { t: "Calificándola con el alias de la tabla que se necesita, por ejemplo e.nombre", ok: true },
          { t: "Quitando el JOIN de la consulta" },
          { t: "Cambiando JOIN por WHERE" },
          { t: "Agregando la columna al GROUP BY" },
        ],
      },
      {
        type: "mc", stem: "¿Por qué falla `SELECT id_sucursal, nombre, COUNT(*) FROM empleados GROUP BY id_sucursal;`?",
        options: [
          { t: "Porque 'nombre' no está en el GROUP BY ni dentro de una función de agregación", ok: true },
          { t: "Porque COUNT(*) no puede combinarse con GROUP BY" },
          { t: "Porque 'nombre' es una columna ambigua" },
          { t: "Porque falta un alias para la tabla empleados" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles son formas correctas de corregir una columna que no está agrupada ni agregada en un GROUP BY?",
        options: [
          { t: "Agregarla también al GROUP BY, si tiene sentido agrupar por ella", ok: true },
          { t: "Envolverla en una función de agregación como MIN() si solo se necesita un valor representativo", ok: true },
          { t: "Quitar por completo la cláusula GROUP BY de la consulta" },
          { t: "Calificarla con el alias de su tabla (tabla.columna)" },
        ],
      },
      {
        type: "sort", stem: "Clasifica cada mensaje de error según su causa.",
        cats: ["Columna ambigua", "GROUP BY inválido"],
        items: [
          { t: "\"La columna 'nombre' es ambigua (existe en varias tablas)\"", cat: "Columna ambigua" },
          { t: "\"La columna 'puesto' debe aparecer en GROUP BY o estar dentro de una función de agregación\"", cat: "GROUP BY inválido" },
          { t: "\"La columna 'ciudad' es ambigua (existe en varias tablas)\"", cat: "Columna ambigua" },
          { t: "\"La columna 'modelo' debe aparecer en GROUP BY o estar dentro de una función de agregación\"", cat: "GROUP BY inválido" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.2 — Preguntas de evaluación",
  objective: "Objetivo ITS 5.2 · Solucionar fallas en consultas de recuperación de datos",
  runningHead: "Unidad 5 · Lección 5.2 — Preguntas",
}, topics, out);
