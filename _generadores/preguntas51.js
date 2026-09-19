const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "5.1.1", title: "Errores de sintaxis comunes en DDL",
    questions: [
      {
        type: "mc", stem: "¿Cuál es el problema en `CREATE TABLE promociones (id INTEGER PRIMARY KEY descripcion VARCHAR(80));`?",
        options: [
          { t: "Falta una coma entre `id INTEGER PRIMARY KEY` y `descripcion VARCHAR(80)`", ok: true },
          { t: "PRIMARY KEY no es una palabra reconocida" },
          { t: "VARCHAR necesita un segundo número entre paréntesis" },
          { t: "Le falta el nombre de la tabla" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles de las siguientes son causas típicas de un error de SINTAXIS en DDL?",
        options: [
          { t: "Una palabra clave mal escrita, como 'ALTER TABLA' en vez de 'ALTER TABLE'", ok: true },
          { t: "Un paréntesis que se abrió pero nunca se cerró", ok: true },
          { t: "Intentar crear una tabla con un nombre que ya existe" },
          { t: "Un tipo de dato mal formado, como DECIMAL(5,)", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa la idea sobre cuándo ocurre un error de sintaxis.",
        paragraph: "Un error de sintaxis ocurre {1} de que la sentencia toque la base de datos: el motor no logra {2} la estructura del texto.",
        bank: ["antes", "después", "entender", "ejecutar"],
        answers: ["antes", "entender"],
      },
      {
        type: "match", stem: "Empareja cada mensaje de este simulador con su equivalente típico en SQL Server.",
        pairs: [
          { l: "\"Sobra texto al final de la consulta cerca de '...'.\"", r: "Msg 102: Incorrect syntax near '...'." },
          { l: "\"Se esperaba 'TABLE'.\"", r: "Msg 156: Incorrect syntax near the keyword 'TABLA'." },
          { l: "\"Falta el paréntesis de cierre ')'.\"", r: "Msg 102: Incorrect syntax near ';'." },
        ],
      },
    ],
  },
  {
    code: "5.1.2", title: "Errores en tiempo de ejecución (objeto ya existe, dependencias)",
    questions: [
      {
        type: "mc", stem: "¿Por qué falla `CREATE TABLE vehiculos (id_vehiculo INTEGER PRIMARY KEY);` en AutoPrisma?",
        options: [
          { t: "Porque ya existe una tabla llamada 'vehiculos'", ok: true },
          { t: "Porque falta un punto y coma al final" },
          { t: "Porque INTEGER no es un tipo de dato válido" },
          { t: "Porque PRIMARY KEY necesita el nombre de otra tabla" },
        ],
      },
      {
        type: "mc", stem: "¿Por qué falla `DROP TABLE sucursales;` en AutoPrisma, aunque la sentencia esté perfectamente escrita?",
        options: [
          { t: "Porque las tablas empleados y vehiculos tienen una clave foránea que referencia a sucursales", ok: true },
          { t: "Porque sucursales no tiene clave primaria" },
          { t: "Porque DROP TABLE nunca puede usarse sobre tablas con datos" },
          { t: "Porque falta la palabra IF EXISTS" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre errores en tiempo de ejecución (runtime) en DDL son verdaderas?",
        options: [
          { t: "Ocurren con una sentencia que el motor SÍ logra entender", ok: true },
          { t: "Pueden deberse a que el objeto ya existe, a que no existe, o a que otro objeto depende de él", ok: true },
          { t: "Se detectan siempre antes de que el motor revise el estado de la base de datos" },
          { t: "No se puede eliminar una tabla mientras otra tabla tenga una FK que la referencie, sin importar si hay filas", ok: true },
        ],
      },
      {
        type: "order", stem: "Ordena el DROP TABLE de las cuatro tablas de AutoPrisma relacionadas con sucursales, de forma que ninguna falle por dependencias.",
        items: [
          "DROP TABLE ventas;",
          "DROP TABLE vehiculos;",
          "DROP TABLE empleados;",
          "DROP TABLE sucursales;",
        ],
      },
      {
        type: "sort", stem: "Clasifica cada situación según si es un error de SINTAXIS o de RUNTIME.",
        cats: ["Sintaxis", "Runtime"],
        items: [
          { t: "Escribir 'ALTER TABLA' en vez de 'ALTER TABLE'", cat: "Sintaxis" },
          { t: "Intentar CREATE TABLE con un nombre ya usado", cat: "Runtime" },
          { t: "Olvidar cerrar un paréntesis", cat: "Sintaxis" },
          { t: "Intentar DROP TABLE sobre una tabla referenciada por otra", cat: "Runtime" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.1 — Preguntas de evaluación",
  objective: "Objetivo ITS 5.1 · Solucionar fallas en consultas de gestión de objetos de datos",
  runningHead: "Unidad 5 · Lección 5.1 — Preguntas",
}, topics, out);
