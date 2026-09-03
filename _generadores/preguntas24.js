const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "2.4.1", title: "¿Qué es un índice y por qué acelera las búsquedas?",
    questions: [
      { type: "mc", stem: "¿Qué es un índice en una base de datos?",
        options: [
          { t: "Una copia completa de la tabla, guardada en otro orden." },
          { t: "Una estructura adicional construida sobre una o más columnas, para acelerar la recuperación de datos.", ok: true },
          { t: "Una restricción que impide insertar valores duplicados." },
          { t: "Un procedimiento almacenado que se ejecuta automáticamente." },
        ] },
      { type: "ms", stem: "¿Cuáles son costos reales de agregar un índice a una tabla?",
        options: [
          { t: "Ocupa espacio adicional en disco.", ok: true },
          { t: "Hace más lentas las operaciones de INSERT, UPDATE y DELETE sobre esa tabla.", ok: true },
          { t: "Impide que la tabla se pueda consultar con SELECT." },
          { t: "El motor debe actualizarlo cada vez que cambian los datos indexados.", ok: true },
        ] },
      { type: "cloze", stem: "Completa la idea sobre el costo de un índice.",
        paragraph: "Un índice acelera las {1} de datos, pero tiene un costo: ocupa {2} adicional en disco y hace más lenta cada operación de {3} sobre la tabla.",
        bank: ["búsquedas", "espacio", "escritura"],
        answers: ["búsquedas", "espacio", "escritura"] },
    ],
  },
  {
    code: "2.4.2", title: "Índice clustered",
    questions: [
      { type: "mc", stem: "¿Cuántos índices clustered puede tener una tabla, como máximo?",
        options: [
          { t: "Uno.", ok: true },
          { t: "Dos." },
          { t: "Tantos como columnas tenga la tabla." },
          { t: "Ninguno; los índices clustered no existen." },
        ] },
      { type: "match", stem: "Relaciona cada término con su definición.",
        pairs: [
          { l: "Índice clustered", r: "Índice que define el orden físico de almacenamiento de los datos de la tabla." },
          { l: "Máximo de índices clustered por tabla", r: "Uno." },
          { l: "Columna típica para el índice clustered", r: "La clave primaria, en varios motores, si la tabla aún no tiene uno." },
        ] },
      { type: "cloze", stem: "Completa la idea sobre el índice clustered.",
        paragraph: "Un índice {1} determina el {2} de los datos en la tabla; por eso, una tabla puede tener como máximo {3} índice de este tipo.",
        bank: ["clustered", "orden físico", "un"],
        answers: ["clustered", "orden físico", "un"] },
    ],
  },
  {
    code: "2.4.3", title: "Índice non-clustered",
    questions: [
      { type: "mc", stem: "¿Qué es un localizador de fila (row locator) en un índice non-clustered?",
        options: [
          { t: "El nombre que se le da al índice." },
          { t: "Un puntero que indica dónde está la fila real de datos.", ok: true },
          { t: "La clave primaria de la tabla." },
          { t: "El tipo de dato de la columna indexada." },
        ] },
      { type: "ms", stem: "¿Cuáles afirmaciones sobre los índices non-clustered son correctas?",
        options: [
          { t: "Una tabla puede tener varios índices non-clustered.", ok: true },
          { t: "Reordenan físicamente los datos de la tabla." },
          { t: "Guardan un puntero hacia la fila real de datos.", ok: true },
          { t: "Pueden declararse como UNIQUE.", ok: true },
        ] },
      { type: "sort", stem: "Clasifica cada característica según a cuál tipo de índice pertenece.",
        cats: ["Clustered", "Non-clustered"],
        items: [
          { t: "Reordena físicamente los datos de la tabla.", cat: "Clustered" },
          { t: "Es una estructura aparte, con punteros hacia las filas.", cat: "Non-clustered" },
          { t: "Solo puede haber uno por tabla.", cat: "Clustered" },
          { t: "Se pueden crear varios por la misma tabla.", cat: "Non-clustered" },
        ] },
    ],
  },
  {
    code: "2.4.4", title: "Cuándo usar cada uno y sintaxis CREATE INDEX",
    questions: [
      { type: "mc", stem: "¿Cuál es la sintaxis correcta para crear un índice non-clustered llamado ix_marca sobre la columna marca de la tabla vehiculos?",
        options: [
          { t: "CREATE INDEX ix_marca NONCLUSTERED ON vehiculos (marca);" },
          { t: "CREATE NONCLUSTERED INDEX ix_marca ON vehiculos (marca);", ok: true },
          { t: "CREATE TABLE ix_marca NONCLUSTERED (marca);" },
          { t: "ALTER TABLE vehiculos ADD INDEX ix_marca (marca);" },
        ] },
      { type: "sort", stem: "AutoPrisma consulta la tabla ventas muy seguido por rango de fecha, y por separado filtra por id_cliente y por id_empleado. Clasifica cada decisión de indexación.",
        cats: ["Razonable", "No razonable"],
        items: [
          { t: "Crear un índice clustered sobre fecha, la columna de consulta por rangos.", cat: "Razonable" },
          { t: "Crear índices non-clustered separados sobre id_cliente e id_empleado.", cat: "Razonable" },
          { t: "Crear tres índices clustered, uno por cada columna.", cat: "No razonable" },
        ] },
      { type: "match", stem: "Relaciona cada situación con el tipo de índice más adecuado.",
        pairs: [
          { l: "Columna que define el orden de consulta por rangos (por ejemplo, fecha).", r: "Clustered" },
          { l: "Columna que se filtra con frecuencia, sin necesidad de reordenar toda la tabla.", r: "Non-clustered" },
          { l: "CREATE INDEX sin indicar CLUSTERED ni NONCLUSTERED.", r: "Non-clustered (es el valor por defecto)" },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.4 — Preguntas",
  objective: "Objetivo ITS 2.4 · Dado un escenario, elegir entre índices clustered y non-clustered",
  runningHead: "Unidad 2 · Lección 2.4 — Preguntas",
}, topics, out);
