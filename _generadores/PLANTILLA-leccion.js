/* PLANTILLA para generar el Word de TEORÍA de una lección.
   Copia este archivo como leccionXY.js, rellena el contenido y ejecútalo:
     cd _generadores && npm install docx   (solo la primera vez)
     node leccionXY.js "../Unidad N - .../Teoría/Lección X.Y - Título.docx"
   Reglas de estilo: EXTENSO (~40-50k caracteres), SIN emojis. Escenario: AutoPrisma.
   Cada tema: varios párrafos + ejemplo trabajado + tabla/código + "Error común"/"Buena práctica".
   Cierra con "Resumen de la lección". (Las palabras clave y objetivos van en el meta, al inicio.) */
const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== Tema X.Y.1 ===== */
b.push(el.h1("X.Y.1  Título del primer tema"));
b.push(el.p("Párrafo introductorio. Usa **negrita** para términos y `código` para SQL o identificadores."));
b.push(el.h2("Un subtítulo"));
b.push(el.p("Explicación más detallada, con ejemplos de la concesionaria **AutoPrisma**."));
b.push(el.callout("Ejemplo cotidiano", "Una analogía de la vida diaria que aclare el concepto."));
b.push(el.li("Viñeta uno."));
b.push(el.li("Viñeta dos."));
b.push(el.code([
  "SELECT * FROM vehiculos;",
]));
b.push(el.table(
  ["Columna", "Valor", "Nota"],
  [["a", "1", "..."], ["b", "2", "..."]],
));
b.push(el.callout("Error común", "Qué suele equivocarse la gente y por qué."));
b.push(el.callout("Listo para la certificación", "Cómo se relaciona con el objetivo ITS."));

/* ===== Tema X.Y.2 ===== */
b.push(el.h1("X.Y.2  Título del segundo tema"));
b.push(el.p("..."));
b.push(el.num("Paso uno del método.", 1));
b.push(el.num("Paso dos del método.", 2));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("Idea clave 1."));
b.push(el.li("Idea clave 2."));

build({
  unit: "Unidad N · Nombre de la unidad",
  title: "Lección X.Y — Título de la lección",
  objective: "Objetivo ITS X.Y · Descripción del objetivo",
  runningHead: "Unidad N · Lección X.Y — Título corto",
  intro: "Descripción de la lección (2-4 frases). Todos los ejemplos usan la concesionaria **AutoPrisma**, y cada tema cuenta con una **actividad interactiva** y preguntas de evaluación.",
  objectives: [
    "Capacidad 1 que logrará el participante.",
    "Capacidad 2.",
    "Capacidad 3.",
  ],
  keywords: [
    { t: "Término 1", d: "Definición breve y clara." },
    { t: "Término 2", d: "Definición." },
  ],
}, b, out);
