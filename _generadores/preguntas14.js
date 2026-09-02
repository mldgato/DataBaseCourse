const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "1.4.1", title: "Claves foráneas: conectar tablas",
    questions: [
      { type: "mc", stem: "¿Qué es una clave foránea?",
        options: [
          { t: "La columna que identifica de forma única cada fila de su propia tabla." },
          { t: "Una columna que apunta a la clave primaria de otra tabla.", ok: true },
          { t: "Una copia de seguridad de la clave primaria." },
          { t: "Una columna que no admite valores repetidos." },
        ] },
      { type: "ms", stem: "En AutoPrisma, ¿cuáles de estas columnas son **claves foráneas**?",
        options: [
          { t: "ventas.id_vehiculo (apunta a vehiculos)", ok: true },
          { t: "empleados.id_sucursal (apunta a sucursales)", ok: true },
          { t: "ventas.id_venta (identifica la venta)" },
          { t: "ventas.id_cliente (apunta a clientes)", ok: true },
        ] },
      { type: "cloze", stem: "Completa la definición de las tablas de una relación.",
        paragraph: "La tabla que contiene la clave primaria referenciada es la tabla {1}; la que contiene la clave {2} es la tabla {3}.",
        bank: ["padre", "foránea", "hija", "vacía"],
        answers: ["padre", "foránea", "hija"] },
    ],
  },
  {
    code: "1.4.2", title: "Tipos de relación: 1:1, 1:N y N:M",
    questions: [
      { type: "mc", stem: "Una sucursal tiene muchos empleados, pero cada empleado pertenece a una sola sucursal. ¿Qué tipo de relación es?",
        options: [
          { t: "1:1 (uno a uno)" },
          { t: "1:N (uno a muchos)", ok: true },
          { t: "N:M (muchos a muchos)" },
          { t: "No es una relación." },
        ] },
      { type: "mc", stem: "¿Cómo se implementa una relación N:M (muchos a muchos)?",
        options: [
          { t: "Con una sola clave foránea en una de las tablas." },
          { t: "Con una tabla puente que tiene una clave foránea hacia cada tabla.", ok: true },
          { t: "Repitiendo los datos en ambas tablas." },
          { t: "No se puede implementar." },
        ] },
      { type: "cloze", stem: "Completa las reglas de implementación.",
        paragraph: "En una relación 1:N, la clave foránea va en el lado {1}. Una relación N:M se resuelve con una {2}, que la convierte en dos relaciones {3}.",
        bank: ["'muchos'", "tabla puente", "1:N", "'uno'"],
        answers: ["'muchos'", "tabla puente", "1:N"] },
    ],
  },
  {
    code: "1.4.3", title: "Diagramas entidad-relación (ERD)",
    questions: [
      { type: "mc", stem: "¿Qué representa un diagrama entidad-relación (ERD)?",
        options: [
          { t: "El código SQL de todas las consultas." },
          { t: "Las entidades como cajas y las relaciones entre ellas como líneas.", ok: true },
          { t: "El historial de cambios de la base de datos." },
          { t: "Los permisos de cada usuario." },
        ] },
      { type: "mc", stem: "En un ERD, ¿cómo se suele marcar la clave primaria de una entidad?",
        options: [
          { t: "En rojo y con mayúsculas." },
          { t: "Subrayada o con las siglas PK.", ok: true },
          { t: "Con un signo de interrogación." },
          { t: "No se marca." },
        ] },
      { type: "cloze", stem: "Completa la lectura de la cardinalidad.",
        paragraph: "En la notación de pata de gallo, una barra significa {1} y una pata ramificada significa {2}. La línea entre sucursal y empleado se lee: una sucursal tiene {2} empleados.",
        bank: ["'uno'", "'muchos'"],
        answers: ["'uno'", "'muchos'"] },
    ],
  },
  {
    code: "1.4.4", title: "Integridad referencial: evitar datos huérfanos",
    questions: [
      { type: "mc", stem: "¿Qué garantiza la integridad referencial?",
        options: [
          { t: "Que todas las tablas tengan el mismo número de filas." },
          { t: "Que toda clave foránea apunte a una fila que realmente existe (o sea NULL).", ok: true },
          { t: "Que los datos estén cifrados." },
          { t: "Que no haya claves primarias repetidas." },
        ] },
      { type: "mc", stem: "Intentas registrar una venta con id_cliente = 99, pero no existe el cliente 99. ¿Qué hace la base de datos con integridad referencial?",
        options: [
          { t: "Crea automáticamente el cliente 99." },
          { t: "Rechaza la operación para evitar un dato huérfano.", ok: true },
          { t: "Guarda la venta sin cliente." },
          { t: "Borra la tabla clientes." },
        ] },
      { type: "cloze", stem: "Relaciona cada acción ON DELETE con su efecto al borrar el padre.",
        paragraph: "La acción {1} bloquea el borrado si hay filas hijas; la acción {2} borra también las filas hijas; y la acción {3} deja la clave foránea de las hijas en NULL.",
        bank: ["RESTRICT", "CASCADE", "SET NULL"],
        answers: ["RESTRICT", "CASCADE", "SET NULL"] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.4 — Preguntas de evaluación",
  objective: "Objetivo ITS 1.4 · Diseñar relaciones entre tablas",
  runningHead: "Unidad 1 · Lección 1.4 — Preguntas",
}, topics, out);
