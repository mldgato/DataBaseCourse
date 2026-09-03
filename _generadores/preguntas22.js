const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "2.2.1", title: "¿Qué es una vista y para qué sirve?",
    questions: [
      { type: "mc", stem: "¿Qué es una vista (view) en una base de datos?",
        options: [
          { t: "Una copia física de una tabla, guardada aparte." },
          { t: "Una tabla virtual que guarda un SELECT y no almacena filas propias.", ok: true },
          { t: "Un respaldo automático de una tabla." },
          { t: "Un índice que acelera las búsquedas." },
        ] },
      { type: "ms", stem: "¿Cuáles son razones válidas para crear una vista?",
        options: [
          { t: "Limitar qué columnas o filas puede ver un usuario.", ok: true },
          { t: "Reutilizar una consulta compleja sin reescribirla cada vez.", ok: true },
          { t: "Aumentar el espacio en disco que ocupan los datos." },
          { t: "Evitar tener que escribir el mismo JOIN una y otra vez.", ok: true },
        ] },
      { type: "cloze", stem: "Completa la idea central de una vista.",
        paragraph: "Una vista se comporta como una {1} al consultarse, pero no almacena sus propios {2}: guarda la definición de un {3} que se ejecuta cada vez que se consulta.",
        bank: ["tabla", "datos", "SELECT"],
        answers: ["tabla", "datos", "SELECT"] },
    ],
  },
  {
    code: "2.2.2", title: "CREATE VIEW",
    questions: [
      { type: "mc", stem: "¿Qué palabra clave separa el nombre de la vista de la consulta que la define en CREATE VIEW?",
        options: [
          { t: "FROM" },
          { t: "AS", ok: true },
          { t: "WHERE" },
          { t: "ON" },
        ] },
      { type: "mc", stem: "¿Cuándo ejecuta el motor el SELECT que define una vista?",
        options: [
          { t: "Una sola vez, en el momento del CREATE VIEW." },
          { t: "Cada vez que alguien consulta la vista.", ok: true },
          { t: "Solo cuando se hace un ALTER VIEW." },
          { t: "Nunca; la vista queda vacía hasta que se le hace INSERT." },
        ] },
      { type: "ms", stem: "¿Cuáles de estas operaciones se pueden hacer sobre una vista, igual que sobre una tabla?",
        options: [
          { t: "Incluirla en un JOIN.", ok: true },
          { t: "Filtrarla con WHERE.", ok: true },
          { t: "Consultarla con SELECT.", ok: true },
          { t: "Convertirla automáticamente en clave primaria de otra tabla." },
        ] },
      { type: "cloze", stem: "Completa la sintaxis de CREATE VIEW.",
        paragraph: "La sentencia empieza con {1}, seguida del nombre de la vista y la palabra clave {2}, y termina con cualquier {3} válido.",
        bank: ["CREATE VIEW", "AS", "SELECT"],
        answers: ["CREATE VIEW", "AS", "SELECT"] },
    ],
  },
  {
    code: "2.2.3", title: "ALTER VIEW y DROP VIEW",
    questions: [
      { type: "mc", stem: "¿Qué hace ALTER VIEW sobre una vista existente?",
        options: [
          { t: "Cambia su nombre." },
          { t: "Reemplaza por completo el SELECT que la define.", ok: true },
          { t: "Borra las tablas base de las que depende." },
          { t: "Agrega una fila nueva a la vista." },
        ] },
      { type: "mc", stem: "¿Qué ocurre con los datos de las tablas base al ejecutar DROP VIEW?",
        options: [
          { t: "Se eliminan junto con la vista." },
          { t: "No se ven afectados: la vista nunca almacenó datos propios.", ok: true },
          { t: "Se mueven a una tabla temporal." },
          { t: "Quedan bloqueados hasta crear una nueva vista." },
        ] },
      { type: "ms", stem: "¿Cuáles de estas afirmaciones sobre DROP VIEW son correctas?",
        options: [
          { t: "Admite la variante DROP VIEW IF EXISTS.", ok: true },
          { t: "Elimina la definición de la vista, no filas de una tabla.", ok: true },
          { t: "Es exactamente igual a DROP TABLE." },
          { t: "Puede romper reportes que dependían de esa vista.", ok: true },
        ] },
      { type: "cloze", stem: "Completa la diferencia entre ALTER VIEW y DROP VIEW.",
        paragraph: "{1} redefine el SELECT de una vista que ya existe; {2} elimina esa vista por completo, sin borrar {3} de las tablas base.",
        bank: ["ALTER VIEW", "DROP VIEW", "datos"],
        answers: ["ALTER VIEW", "DROP VIEW", "datos"] },
    ],
  },
  {
    code: "2.2.4", title: "Casos de uso: seguridad y simplificación",
    questions: [
      { type: "mc", stem: "AutoPrisma quiere que el equipo de atención al cliente vea el historial de ventas SIN ver la comisión de cada vendedor. ¿Qué solución es más adecuada?",
        options: [
          { t: "Darles acceso directo a la tabla ventas completa." },
          { t: "Crear una vista que excluya las columnas de comisión y datos internos de empleados.", ok: true },
          { t: "Borrar la columna de comisión de la tabla ventas." },
          { t: "Crear un índice sobre la tabla ventas." },
        ] },
      { type: "mc", stem: "Una vista que solo muestra las ventas de una sucursal específica, filtrando el resto, es un ejemplo de vista usada para:",
        options: [
          { t: "Limitar filas por seguridad.", ok: true },
          { t: "Acelerar las búsquedas con un índice." },
          { t: "Insertar datos automáticamente." },
          { t: "Definir una clave foránea." },
        ] },
      { type: "ms", stem: "¿Cuáles de estos son ejemplos válidos de vistas usadas para simplificar reportes?",
        options: [
          { t: "Una vista que reúne un JOIN de tres tablas usado en varios reportes mensuales.", ok: true },
          { t: "Una vista que resume ventas por sucursal para no repetir el mismo cruce cada vez.", ok: true },
          { t: "Una vista que borra filas antiguas de la tabla ventas." },
          { t: "Una vista que evita que cada persona reescriba el mismo INNER JOIN.", ok: true },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.2 — Preguntas de evaluación",
  objective: "Objetivo ITS 2.2 · Construir y analizar consultas que creen, alteren y eliminen vistas",
  runningHead: "Unidad 2 · Lección 2.2 — Preguntas",
}, topics, out);
