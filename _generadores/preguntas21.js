const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "2.1.1", title: "CREATE TABLE con sintaxis ANSI SQL",
    questions: [
      { type: "mc", stem: "¿Qué hace la sentencia CREATE TABLE?",
        options: [
          { t: "Inserta filas nuevas en una tabla existente." },
          { t: "Crea una tabla nueva y vacía, definiendo sus columnas y restricciones.", ok: true },
          { t: "Elimina una tabla y todos sus datos." },
          { t: "Modifica el tipo de dato de una columna existente." },
        ] },
      { type: "ms", stem: "¿Cuáles de los siguientes elementos pueden aparecer dentro de los paréntesis de un CREATE TABLE?",
        options: [
          { t: "El nombre y tipo de dato de cada columna.", ok: true },
          { t: "Restricciones como PRIMARY KEY o FOREIGN KEY.", ok: true },
          { t: "El nombre del motor de base de datos que se usará." },
          { t: "Restricciones como NOT NULL o UNIQUE.", ok: true },
        ] },
      { type: "cloze", stem: "Completa la estructura básica de CREATE TABLE.",
        paragraph: "CREATE TABLE crea una tabla {1}, cuyas columnas se separan con {2}; después de crearla, insertar datos es tarea de la sentencia {3}.",
        bank: ["vacía", "comas", "INSERT"],
        answers: ["vacía", "comas", "INSERT"] },
    ],
  },
  {
    code: "2.1.2", title: "NULL frente a NOT NULL",
    questions: [
      { type: "mc", stem: "¿Qué representa el valor NULL en una columna?",
        options: [
          { t: "El número cero." },
          { t: "Una cadena de texto vacía." },
          { t: "La ausencia de un valor conocido.", ok: true },
          { t: "El valor 'falso' en una columna booleana." },
        ] },
      { type: "mc", stem: "En AutoPrisma, clientes.email puede quedar sin capturar. ¿Cómo debe declararse esa columna?",
        options: [
          { t: "Con la restricción NOT NULL." },
          { t: "Sin la restricción NOT NULL, permitiendo NULL.", ok: true },
          { t: "Como clave primaria." },
          { t: "Como clave foránea." },
        ] },
      { type: "ms", stem: "¿Cuáles de estas columnas de AutoPrisma deberían declararse NOT NULL?",
        options: [
          { t: "vehiculos.precio", ok: true },
          { t: "clientes.email" },
          { t: "ventas.fecha", ok: true },
          { t: "vehiculos.marca", ok: true },
        ] },
    ],
  },
  {
    code: "2.1.3", title: "ALTER TABLE: agregar, modificar y eliminar columnas",
    questions: [
      { type: "mc", stem: "¿Qué cláusula de ALTER TABLE se usa para agregar una columna nueva a una tabla existente?",
        options: [
          { t: "ADD COLUMN", ok: true },
          { t: "DROP COLUMN" },
          { t: "CREATE COLUMN" },
          { t: "NEW COLUMN" },
        ] },
      { type: "mc", stem: "Al agregar una columna nueva con ALTER TABLE ADD COLUMN a una tabla que ya tiene filas, ¿qué valor reciben esas filas en la columna nueva (si no se define un DEFAULT)?",
        options: [
          { t: "Cero." },
          { t: "Una cadena vacía." },
          { t: "NULL.", ok: true },
          { t: "El motor rechaza la operación." },
        ] },
      { type: "cloze", stem: "Completa las cláusulas de ALTER TABLE según el motor.",
        paragraph: "Para eliminar una columna se usa {1}; en MySQL, para modificar el tipo de una columna existente se usa {2}, mientras que en SQL Server/ANSI se usa {3}.",
        bank: ["DROP COLUMN", "MODIFY COLUMN", "ALTER COLUMN"],
        answers: ["DROP COLUMN", "MODIFY COLUMN", "ALTER COLUMN"] },
    ],
  },
  {
    code: "2.1.4", title: "DROP TABLE, y su diferencia con TRUNCATE y DELETE",
    questions: [
      { type: "mc", stem: "¿Qué ocurre al ejecutar DROP TABLE sobre una tabla?",
        options: [
          { t: "Se borran solo las filas que cumplen una condición." },
          { t: "Se vacían las filas pero la tabla sigue existiendo." },
          { t: "Se elimina la tabla por completo: estructura y datos.", ok: true },
          { t: "No pasa nada hasta confirmar con COMMIT." },
        ] },
      { type: "mc", stem: "AutoPrisma quiere vaciar todas las filas de la tabla promociones pero seguir usando esa misma tabla después. ¿Qué comando es el más adecuado?",
        options: [
          { t: "DROP TABLE promociones;" },
          { t: "TRUNCATE TABLE promociones;", ok: true },
          { t: "ALTER TABLE promociones;" },
          { t: "CREATE TABLE promociones;" },
        ] },
      { type: "ms", stem: "¿Cuáles de estas afirmaciones sobre DELETE son correctas?",
        options: [
          { t: "Admite una cláusula WHERE para borrar solo algunas filas.", ok: true },
          { t: "Es un comando de DDL." },
          { t: "Es un comando de DML.", ok: true },
          { t: "Elimina la estructura de la tabla." },
        ] },
    ],
  },
  {
    code: "2.1.5", title: "Definir claves y restricciones al crear la tabla",
    questions: [
      { type: "mc", stem: "¿Cuál es la diferencia principal entre PRIMARY KEY y UNIQUE?",
        options: [
          { t: "Son exactamente lo mismo." },
          { t: "Una tabla solo puede tener una PRIMARY KEY (sin NULL); puede tener varias columnas UNIQUE (que sí pueden admitir NULL).", ok: true },
          { t: "UNIQUE solo se puede usar en claves foráneas." },
          { t: "PRIMARY KEY admite valores repetidos y UNIQUE no." },
        ] },
      { type: "mc", stem: "¿Qué cláusula se usa para enlazar una columna con la clave primaria de otra tabla al crear una tabla?",
        options: [
          { t: "UNIQUE" },
          { t: "NOT NULL" },
          { t: "FOREIGN KEY ... REFERENCES", ok: true },
          { t: "DEFAULT" },
        ] },
      { type: "cloze", stem: "Completa las restricciones que se pueden declarar en un CREATE TABLE.",
        paragraph: "La restricción {1} identifica de forma única cada fila; la restricción {2} impide valores repetidos en una columna que no es la clave primaria; y la restricción {3} enlaza una columna con la clave primaria de otra tabla.",
        bank: ["PRIMARY KEY", "UNIQUE", "FOREIGN KEY"],
        answers: ["PRIMARY KEY", "UNIQUE", "FOREIGN KEY"] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 2 · Gestión de Objetos con DDL",
  title: "Lección 2.1 — Preguntas de evaluación",
  objective: "Objetivo ITS 2.1 · Construir y analizar consultas que creen, alteren y eliminen tablas",
  runningHead: "Unidad 2 · Lección 2.1 — Preguntas",
}, topics, out);
