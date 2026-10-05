const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "2.3.1", title: "¿Qué son y por qué usarlos?",
    questions: [
      { type: "mc", stem: "¿Cuál de las siguientes opciones describe mejor qué es un procedimiento almacenado?",
        options: [
          { t: "Una tabla virtual que guarda un SELECT y no almacena filas propias." },
          { t: "Un bloque de sentencias SQL guardado con un nombre en la base de datos, que se ejecuta con EXEC.", ok: true },
          { t: "Un índice que acelera las búsquedas sobre una columna." },
          { t: "Una restricción que impide insertar valores duplicados." },
        ] },
      { type: "ms", stem: "¿Cuáles de las siguientes son razones válidas para usar un procedimiento almacenado?",
        options: [
          { t: "Permite reutilizar la misma lógica SQL sin reescribirla cada vez.", ok: true },
          { t: "Garantiza que distintas personas obtengan resultados consistentes con la misma lógica.", ok: true },
          { t: "Puede recibir parámetros distintos en cada llamada.", ok: true },
          { t: "Elimina por completo la necesidad de usar WHERE en cualquier consulta." },
        ] },
      { type: "match", stem: "Relaciona cada término con su definición.",
        pairs: [
          { l: "Procedimiento almacenado", r: "Bloque de sentencias SQL guardado con un nombre, que se ejecuta con EXEC." },
          { l: "EXEC", r: "Sentencia que invoca (ejecuta) un procedimiento almacenado." },
          { l: "Vista", r: "Objeto que guarda un SELECT y se consulta como si fuera una tabla." },
        ] },
    ],
  },
  {
    code: "2.3.2", title: "Parámetros de entrada y de salida",
    questions: [
      { type: "mc", stem: "En CREATE PROCEDURE sp_x @id INT AS BEGIN ... END;, ¿qué representa el parámetro @id?",
        options: [
          { t: "Un valor que el procedimiento calcula y entrega al terminar." },
          { t: "Un valor que quien llama al procedimiento le proporciona para usarlo dentro de su cuerpo.", ok: true },
          { t: "El nombre de la tabla que va a consultar el procedimiento." },
          { t: "El tipo de dato que va a devolver el procedimiento." },
        ] },
      { type: "sort", stem: "Clasifica cada parámetro según su dirección.",
        cats: ["Entrada", "OUTPUT"],
        items: [
          { t: "@id_sucursal INT", cat: "Entrada" },
          { t: "@total_disponibles INT OUTPUT", cat: "OUTPUT" },
          { t: "@id_vehiculo INT", cat: "Entrada" },
          { t: "@precio DECIMAL(10,2) OUTPUT", cat: "OUTPUT" },
        ] },
      { type: "cloze", stem: "Completa la idea sobre la dirección de los parámetros.",
        paragraph: "Un parámetro de {1} recibe su valor desde quien llama al procedimiento. Un parámetro {2}, en cambio, es el propio procedimiento quien le asigna un valor con la sentencia {3}, disponible para quien llamó después de que el EXEC termina.",
        bank: ["entrada", "OUTPUT", "SET"],
        answers: ["entrada", "OUTPUT", "SET"] },
    ],
  },
  {
    code: "2.3.3", title: "Valores de retorno",
    questions: [
      { type: "mc", stem: "¿Qué sentencia usa una función para entregar su valor final?",
        options: [
          { t: "SET" },
          { t: "OUTPUT" },
          { t: "RETURN", ok: true },
          { t: "EXEC" },
        ] },
      { type: "ms", stem: "¿Cuáles de las siguientes afirmaciones sobre RETURN son correctas?",
        options: [
          { t: "Es exclusivo de las funciones, no de los procedimientos.", ok: true },
          { t: "Termina la ejecución de la función de inmediato.", ok: true },
          { t: "Puede combinarse con parámetros OUTPUT dentro de la misma función." },
          { t: "Se declara junto con RETURNS <tipo> en CREATE FUNCTION.", ok: true },
        ] },
      { type: "cloze", stem: "Completa la idea sobre cómo una función entrega su resultado.",
        paragraph: "Una función se declara con CREATE FUNCTION y la cláusula {1}, que indica el tipo de dato que va a devolver. Dentro de su cuerpo, la sentencia {2} entrega el valor final y {3} de inmediato la ejecución de la función.",
        bank: ["RETURNS", "RETURN", "termina"],
        answers: ["RETURNS", "RETURN", "termina"] },
    ],
  },
  {
    code: "2.3.4", title: "Procedimiento vs. función: cuándo usar cada uno",
    questions: [
      { type: "mc", stem: "¿Cuál de las siguientes tareas se resuelve mejor con una FUNCIÓN en lugar de un procedimiento?",
        options: [
          { t: "Obtener la lista completa de vehículos disponibles de una sucursal." },
          { t: "Calcular el precio con descuento de cada vehículo dentro de un SELECT.", ok: true },
          { t: "Ejecutar una operación que entrega dos parámetros OUTPUT." },
          { t: "Invocar una acción aparte con EXEC." },
        ] },
      { type: "sort", stem: "Clasifica cada característica según a cuál objeto pertenece.",
        cats: ["Procedimiento", "Función"],
        items: [
          { t: "Se invoca con EXEC, como sentencia independiente.", cat: "Procedimiento" },
          { t: "Se usa dentro de un SELECT o un WHERE, como si fuera un valor.", cat: "Función" },
          { t: "Puede declarar parámetros OUTPUT.", cat: "Procedimiento" },
          { t: "Siempre entrega exactamente un valor, mediante RETURN.", cat: "Función" },
        ] },
      { type: "match", stem: "Relaciona cada necesidad con el objeto más adecuado para resolverla.",
        pairs: [
          { l: "Necesito el listado completo de vehículos de una sucursal, como una acción aparte.", r: "Procedimiento almacenado" },
          { l: "Necesito calcular un precio con descuento para usarlo dentro de un SELECT.", r: "Función" },
          { l: "Necesito que el objeto entregue un dato adicional por un parámetro OUTPUT.", r: "Procedimiento almacenado" },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.3 — Preguntas",
  objective: "Objetivo ITS 2.3 · Construir y analizar procedimientos almacenados y funciones",
  runningHead: "Unidad 2 · Lección 2.3 — Preguntas",
}, topics, out);
