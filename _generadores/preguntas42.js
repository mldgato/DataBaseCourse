const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "4.2.1", title: "UPDATE de una tabla con WHERE",
    questions: [
      {
        type: "mc", stem: "¿Cuál es la sintaxis correcta para cambiar el precio del vehículo con id_vehiculo = 2 a 270000?",
        options: [
          { t: "`UPDATE vehiculos SET precio = 270000 WHERE id_vehiculo = 2;`", ok: true },
          { t: "`UPDATE vehiculos VALUES precio = 270000 WHERE id_vehiculo = 2;`" },
          { t: "`SET vehiculos UPDATE precio = 270000 WHERE id_vehiculo = 2;`" },
          { t: "`UPDATE vehiculos WHERE id_vehiculo = 2 SET precio = 270000;`" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre UPDATE son verdaderas?",
        options: [
          { t: "Un solo UPDATE puede afectar varias filas si el WHERE coincide con varias", ok: true },
          { t: "El lado derecho de SET puede ser una expresión que use el valor actual de la fila (p. ej. comision_pct + 0.5)", ok: true },
          { t: "UPDATE siempre crea una fila nueva además de modificar la existente" },
          { t: "Un WHERE que no coincide con ninguna fila es un error de sintaxis" },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre la sintaxis de UPDATE.",
        paragraph: "En una sentencia UPDATE, la cláusula {1} indica qué columnas cambian y a qué valor, mientras que la cláusula {2} indica en cuáles filas se aplica ese cambio.",
        bank: ["SET", "WHERE", "FROM", "VALUES"],
        answers: ["SET", "WHERE"],
      },
      {
        type: "mc", stem: "¿Cuántas filas actualiza `UPDATE empleados SET comision_pct = comision_pct + 0.5 WHERE puesto = 'Vendedor';` en AutoPrisma (5 vendedores, 1 gerente)?",
        options: [
          { t: "5", ok: true },
          { t: "6" },
          { t: "1" },
          { t: "0" },
        ],
      },
    ],
  },
  {
    code: "4.2.2", title: "El peligro del UPDATE sin WHERE",
    questions: [
      {
        type: "mc", stem: "¿Qué ocurre al ejecutar `UPDATE vehiculos SET disponible = 0;` (sin WHERE) en AutoPrisma?",
        options: [
          { t: "Se actualiza 'disponible' en los 8 vehículos de la tabla, sin excepción", ok: true },
          { t: "El motor rechaza la sentencia por no tener WHERE" },
          { t: "No cambia nada, porque falta la condición" },
          { t: "Solo se actualiza la primera fila de la tabla" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre UPDATE sin WHERE son verdaderas?",
        options: [
          { t: "Es sintácticamente válido: el motor no lo rechaza ni pide confirmación", ok: true },
          { t: "Aplica SET a TODAS las filas de la tabla", ok: true },
          { t: "Siempre es un error del alumno, nunca una intención legítima" },
          { t: "Correr primero el SELECT equivalente ayuda a verificar el alcance antes de ejecutar el UPDATE", ok: true },
        ],
      },
      {
        type: "match", stem: "Empareja cada instrucción de transacción (SQL Server) con lo que hace.",
        pairs: [
          { l: "BEGIN TRAN", r: "Inicia una transacción, antes de aplicar cambios" },
          { l: "COMMIT", r: "Confirma los cambios de forma definitiva" },
          { l: "ROLLBACK", r: "Deshace por completo los cambios de la transacción" },
        ],
      },
      {
        type: "sort", stem: "Clasifica cada práctica según si ayuda a prevenir un UPDATE accidental o no tiene relación con eso.",
        cats: ["Ayuda a prevenirlo", "No tiene relación"],
        items: [
          { t: "Correr primero el SELECT equivalente con el mismo WHERE", cat: "Ayuda a prevenirlo" },
          { t: "Usar BEGIN TRAN / COMMIT / ROLLBACK en un motor real", cat: "Ayuda a prevenirlo" },
          { t: "Revisar el mensaje de 'N filas actualizadas' tras ejecutar", cat: "Ayuda a prevenirlo" },
          { t: "Elegir un nombre de tabla más corto", cat: "No tiene relación" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.2 — Preguntas de evaluación",
  objective: "Objetivo ITS 4.2 · Construir y analizar sentencias UPDATE",
  runningHead: "Unidad 4 · Lección 4.2 — Preguntas",
}, topics, out);
