/* PLANTILLA para generar el Word de PREGUNTAS de una lección.
   Copia como preguntasXY.js, rellena y ejecuta:
     node preguntasXY.js "../Unidad N - .../Preguntas/Lección X.Y - Preguntas.docx"
   Regla: 2 a 5 preguntas POR TEMA (según el contenido). Mezcla los tres tipos.
   Marca la(s) opción(es) correcta(s) con ok:true. SIN emojis. */
const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "X.Y.1", title: "Título del primer tema",
    questions: [
      { type: "mc", stem: "Enunciado de opción múltiple (una correcta).",
        options: [
          { t: "Opción incorrecta." },
          { t: "Opción correcta.", ok: true },
          { t: "Otra incorrecta." },
        ] },
      { type: "ms", stem: "Enunciado de **selección múltiple** (varias correctas).",
        options: [
          { t: "Correcta A.", ok: true },
          { t: "Correcta B.", ok: true },
          { t: "Incorrecta." },
        ] },
      { type: "cloze", stem: "Instrucción para arrastrar y soltar.",
        paragraph: "El {1} hace tal cosa y el {2} hace tal otra.",
        bank: ["palabra1", "palabra2", "distractor"],
        answers: ["palabra1", "palabra2"] },
    ],
  },
  {
    code: "X.Y.2", title: "Título del segundo tema",
    questions: [
      { type: "mc", stem: "Otro enunciado.",
        options: [ { t: "a" }, { t: "b", ok: true }, { t: "c" } ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad N · Nombre de la unidad",
  title: "Lección X.Y — Preguntas de evaluación",
  objective: "Objetivo ITS X.Y · Descripción",
  runningHead: "Unidad N · Lección X.Y — Preguntas",
}, topics, out);
