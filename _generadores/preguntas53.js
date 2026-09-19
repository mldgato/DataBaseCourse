const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "5.3.1", title: "Errores de sintaxis en INSERT / UPDATE / DELETE",
    questions: [
      {
        type: "mc", stem: "¿Qué falta en `INSERT INTO clientes (id_cliente, nombre, ciudad) (6, 'Diana Ríos', 'Antigua');`?",
        options: [
          { t: "La palabra VALUES (o SELECT) antes de la lista de valores", ok: true },
          { t: "El nombre de la tabla" },
          { t: "Un WHERE" },
          { t: "La palabra INTO" },
        ],
      },
      {
        type: "mc", stem: "¿Por qué falla `INSERT INTO clientes (id_cliente, nombre, ciudad, email) VALUES (6, 'Diana Ríos', 'Antigua');`?",
        options: [
          { t: "Se indicaron 4 columnas pero solo 3 valores", ok: true },
          { t: "Falta la palabra VALUES" },
          { t: "clientes no admite INSERT" },
          { t: "El valor 6 debe ir entre comillas" },
        ],
      },
      {
        type: "match", stem: "Empareja cada sentencia con la palabra clave que conecta con el nombre de la tabla.",
        pairs: [
          { l: "INSERT", r: "INTO" },
          { l: "DELETE", r: "FROM" },
          { l: "UPDATE", r: "(ninguna palabra conectora; va directo a SET)" },
        ],
      },
      {
        type: "cloze", stem: "Completa la idea sobre el error de UPDATE más frecuente.",
        paragraph: "El error de sintaxis más común en UPDATE es olvidar la palabra {1}, que separa el nombre de la tabla de la lista de columna = valor; sin ella, el motor {2} entiende la sentencia.",
        bank: ["SET", "WHERE", "no", "sí"],
        answers: ["SET", "no"],
      },
      {
        type: "mc", stem: "¿Cuál es la forma correcta de eliminar la venta 4?",
        options: [
          { t: "DELETE FROM ventas WHERE id_venta = 4;", ok: true },
          { t: "DELETE ventas WHERE id_venta = 4;" },
          { t: "DELETE FROM ventas SET id_venta = 4;" },
          { t: "REMOVE FROM ventas WHERE id_venta = 4;" },
        ],
      },
    ],
  },
  {
    code: "5.3.2", title: "Errores runtime (violación de FK, NOT NULL, tipo de dato)",
    questions: [
      {
        type: "mc", stem: "¿Por qué falla `INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct) VALUES (7, 'Gaby Ruiz', 'Vendedor', 9, 3);` en AutoPrisma?",
        options: [
          { t: "Porque no existe una sucursal con id_sucursal = 9", ok: true },
          { t: "Porque el id_empleado 7 ya existe" },
          { t: "Porque comision_pct no admite decimales" },
          { t: "Porque falta la columna email" },
        ],
      },
      {
        type: "mc", stem: "En SQL Server, ¿qué código de mensaje reportan tanto un INSERT con FK inexistente como un DELETE que dejaría una FK huérfana?",
        options: [
          { t: "Msg 547 (violación de FOREIGN KEY / REFERENCE constraint)", ok: true },
          { t: "Msg 515 (violación de NOT NULL)" },
          { t: "Msg 2627 (violación de PRIMARY KEY)" },
          { t: "Msg 102 (error de sintaxis)" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles de las siguientes son restricciones que un INSERT o UPDATE puede violar en tiempo de ejecución?",
        options: [
          { t: "FOREIGN KEY: el valor referenciado no existe", ok: true },
          { t: "NOT NULL: una columna obligatoria se quedó sin valor", ok: true },
          { t: "Tipo de dato: el valor no coincide con el tipo declarado de la columna", ok: true },
          { t: "ORDER BY: las columnas no están en el orden correcto" },
        ],
      },
      {
        type: "match", stem: "Empareja cada mensaje de error (en SQL Server) con la restricción que viola.",
        pairs: [
          { l: "Msg 547: conflicted with the FOREIGN KEY constraint", r: "Clave foránea (FOREIGN KEY)" },
          { l: "Msg 515: Cannot insert the value NULL into column 'ciudad'", r: "NOT NULL" },
          { l: "Un valor de texto en una columna INTEGER", r: "Tipo de dato" },
        ],
      },
      {
        type: "dragmatch", stem: "Arrastra cada situación hacia la restricción que viola.",
        pairs: [
          { l: "DELETE FROM sucursales WHERE id_sucursal = 1 (tiene empleados asignados)", r: "FOREIGN KEY" },
          { l: "INSERT INTO sucursales (id_sucursal, nombre) VALUES (4, 'AutoPrisma Este')", r: "NOT NULL (falta ciudad)" },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.3 — Preguntas de evaluación",
  objective: "Objetivo ITS 5.3 · Solucionar fallas en consultas de manipulación de datos",
  runningHead: "Unidad 5 · Lección 5.3 — Preguntas",
}, topics, out);
