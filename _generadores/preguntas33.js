const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "3.3.1", title: "COUNT, SUM, AVG, MIN, MAX",
    questions: [
      {
        type: "mc", stem: "AutoPrisma tiene 5 clientes, pero uno de ellos (Iván Roca) no tiene correo registrado. ¿Qué devuelve `SELECT COUNT(email) FROM clientes`?",
        options: [
          { t: "4", ok: true },
          { t: "5" },
          { t: "0" },
          { t: "NULL" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre las funciones de agregación son verdaderas?",
        options: [
          { t: "SUM, AVG, MIN y MAX ignoran los valores NULL al calcular", ok: true },
          { t: "COUNT(*) cuenta filas, sin importar los valores NULL", ok: true },
          { t: "SUM de un conjunto vacío es 0" },
          { t: "COUNT(*) de un conjunto vacío es 0", ok: true },
        ],
      },
      {
        type: "match", stem: "Empareja cada función de agregación con lo que calcula.",
        pairs: [
          { l: "COUNT(*)", r: "Cuenta filas" },
          { l: "SUM(precio)", r: "Suma los valores de precio" },
          { l: "AVG(precio)", r: "Promedio de los valores de precio" },
          { l: "MAX(precio)", r: "El valor más grande de precio" },
        ],
      },
    ],
  },
  {
    code: "3.3.2", title: "GROUP BY",
    questions: [
      {
        type: "mc", stem: "¿Qué hace `GROUP BY marca` en una consulta con `COUNT(*)`?",
        options: [
          { t: "Junta las filas que comparten el mismo valor de marca y calcula COUNT(*) por cada grupo", ok: true },
          { t: "Ordena las filas alfabéticamente por marca" },
          { t: "Elimina las filas con marca repetida" },
          { t: "Filtra las filas donde marca no es NULL" },
        ],
      },
      {
        type: "mc", stem: "¿Cuál de estas consultas es INCORRECTA (le falta algo en GROUP BY)?",
        options: [
          { t: "`SELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca;`", ok: true },
          { t: "`SELECT marca, COUNT(*) FROM vehiculos GROUP BY marca;`" },
          { t: "`SELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca, modelo;`" },
          { t: "`SELECT COUNT(*) FROM vehiculos;`" },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre la regla de GROUP BY.",
        paragraph: "Toda columna del SELECT que NO esté dentro de una {1} debe aparecer también en {2}, porque dentro de un grupo puede haber varias filas con valores distintos en las demás columnas.",
        bank: ["función de agregación", "GROUP BY", "ORDER BY", "WHERE"],
        answers: ["función de agregación", "GROUP BY"],
      },
      {
        type: "sort", stem: "AutoPrisma tiene estas marcas de vehículos: Toyota, Toyota, Honda, Honda, Kia, Kia, Nissan, Mazda. Clasifica cada marca según si, al agrupar con `GROUP BY marca`, su grupo tiene 2 o más vehículos, o solo 1.",
        cats: ["Grupo con 2 o más", "Grupo con solo 1"],
        items: [
          { t: "Toyota", cat: "Grupo con 2 o más" },
          { t: "Honda", cat: "Grupo con 2 o más" },
          { t: "Kia", cat: "Grupo con 2 o más" },
          { t: "Nissan", cat: "Grupo con solo 1" },
          { t: "Mazda", cat: "Grupo con solo 1" },
        ],
      },
    ],
  },
  {
    code: "3.3.3", title: "HAVING (vs. WHERE)",
    questions: [
      {
        type: "mc", stem: "¿Cuál es la diferencia principal entre WHERE y HAVING?",
        options: [
          { t: "WHERE filtra filas antes de agrupar; HAVING filtra grupos después de agrupar", ok: true },
          { t: "WHERE y HAVING hacen exactamente lo mismo" },
          { t: "HAVING filtra filas antes de agrupar; WHERE filtra grupos después de agrupar" },
          { t: "WHERE solo funciona con texto; HAVING solo funciona con números" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones son verdaderas?",
        options: [
          { t: "HAVING puede usar funciones de agregación como COUNT(*) o SUM(...)", ok: true },
          { t: "WHERE puede usar funciones de agregación" },
          { t: "El orden lógico es: FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY", ok: true },
          { t: "HAVING siempre debe ir antes de GROUP BY" },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre por qué WHERE no puede filtrar por una agregación.",
        paragraph: "Escribir `WHERE COUNT(*) >= 2` es un error, porque en el momento en que WHERE se evalúa todavía no se han formado los {1}; la condición correcta para eso va en {2}.",
        bank: ["grupos", "HAVING", "alias", "ORDER BY"],
        answers: ["grupos", "HAVING"],
      },
    ],
  },
  {
    code: "3.3.4", title: "Taller: reportes con agregación",
    questions: [
      {
        type: "order", stem: "Ordena las cláusulas de una consulta con agregación en su orden lógico correcto (de arriba hacia abajo).",
        items: ["FROM / JOIN", "WHERE", "GROUP BY", "HAVING", "ORDER BY"],
      },
      {
        type: "mc", stem: "Al diseñar un reporte con agregación, ¿qué se identifica primero según el método de la lección?",
        options: [
          { t: "La métrica (qué se va a medir) y la dimensión (por qué columna se va a agrupar)", ok: true },
          { t: "El nombre de la tabla más grande de la base de datos" },
          { t: "El color de la tabla en el reporte final" },
          { t: "El número total de columnas de la tabla" },
        ],
      },
      {
        type: "dragmatch", stem: "Arrastra cada pregunta hacia la cláusula SQL que responde.",
        pairs: [
          { l: "¿Qué se va a medir?", r: "Función de agregación (SUM, COUNT...)" },
          { l: "¿Por qué dimensión se agrupa?", r: "GROUP BY" },
          { l: "¿Hay un filtro sobre los datos originales?", r: "WHERE" },
          { l: "¿Hay un filtro sobre el resultado ya agrupado?", r: "HAVING" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.3 — Preguntas de evaluación",
  objective: "Objetivo ITS 3.3 · Construir y analizar consultas que agregan datos",
  runningHead: "Unidad 3 · Lección 3.3 — Preguntas",
}, topics, out);
