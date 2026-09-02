const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "1.6.1", title: "Respaldos (backup) y restauración (restore)",
    questions: [
      { type: "mc", stem: "¿Qué es un respaldo (backup)?",
        options: [
          { t: "Una copia de la base de datos para poder recuperarla si se pierde.", ok: true },
          { t: "Un permiso para leer datos." },
          { t: "Una técnica para ocultar datos al mostrarlos." },
          { t: "Un registro de quién accede a la base." },
        ] },
      { type: "mc", stem: "¿Cuál es un error común relacionado con los respaldos?",
        options: [
          { t: "Hacer copias en dos medios distintos." },
          { t: "Hacer respaldos pero nunca probar la restauración.", ok: true },
          { t: "Respaldar los datos más críticos con más frecuencia." },
          { t: "Guardar una copia fuera del sitio." },
        ] },
      { type: "cloze", stem: "Completa los términos.",
        paragraph: "Hacer una copia de la base de datos se llama {1}; volver a poner los datos a partir de esa copia se llama {2}.",
        bank: ["respaldo", "restauración", "auditoría"],
        answers: ["respaldo", "restauración"] },
    ],
  },
  {
    code: "1.6.2", title: "Principio de mínimo privilegio",
    questions: [
      { type: "mc", stem: "¿Qué establece el principio de mínimo privilegio?",
        options: [
          { t: "Que todos los usuarios tengan acceso total por comodidad." },
          { t: "Que cada usuario reciba solo los permisos que necesita para su tarea.", ok: true },
          { t: "Que solo el administrador pueda leer datos." },
          { t: "Que nadie pueda modificar la base de datos." },
        ] },
      { type: "mc", stem: "Un vendedor de AutoPrisma necesita registrar ventas. Según el mínimo privilegio, ¿qué NO debería poder hacer?",
        options: [
          { t: "Insertar filas en la tabla ventas." },
          { t: "Consultar los vehículos disponibles." },
          { t: "Borrar tablas o cambiar sueldos.", ok: true },
          { t: "Leer la lista de clientes." },
        ] },
    ],
  },
  {
    code: "1.6.3", title: "Control de acceso: GRANT, WITH GRANT OPTION y REVOKE",
    questions: [
      { type: "mc", stem: "¿Qué hace la instrucción GRANT?",
        options: [
          { t: "Quita un permiso a un usuario." },
          { t: "Otorga un permiso a un usuario o rol.", ok: true },
          { t: "Crea una copia de seguridad." },
          { t: "Cifra una columna." },
        ] },
      { type: "mc", stem: "¿Qué añade WITH GRANT OPTION a un permiso otorgado?",
        options: [
          { t: "Que el permiso caduca en 30 días." },
          { t: "Que quien recibe el permiso puede otorgárselo a otros.", ok: true },
          { t: "Que el permiso solo funciona de noche." },
          { t: "Que se cifra automáticamente." },
        ] },
      { type: "cloze", stem: "Completa las instrucciones de control de acceso.",
        paragraph: "Para dar un permiso se usa {1}; para quitarlo se usa {2}. Ambas pertenecen a la familia de comandos {3}.",
        bank: ["GRANT", "REVOKE", "DCL", "DDL"],
        answers: ["GRANT", "REVOKE", "DCL"] },
    ],
  },
  {
    code: "1.6.4", title: "Roles: para qué sirven",
    questions: [
      { type: "mc", stem: "¿Qué es un rol en una base de datos?",
        options: [
          { t: "Una copia de seguridad de los permisos." },
          { t: "Un conjunto de permisos con un nombre, que se asigna a varios usuarios.", ok: true },
          { t: "Una tabla especial del sistema." },
          { t: "Un tipo de dato." },
        ] },
      { type: "ms", stem: "¿Cuáles son ventajas de usar roles?",
        options: [
          { t: "Consistencia: todos los del mismo puesto tienen los mismos permisos.", ok: true },
          { t: "Mantenimiento fácil: cambiar el rol cambia los permisos de todos.", ok: true },
          { t: "Menos errores al asignar permisos.", ok: true },
          { t: "Hacen innecesarios los respaldos." },
        ] },
    ],
  },
  {
    code: "1.6.5", title: "Cifrado, hashing y enmascaramiento",
    questions: [
      { type: "mc", stem: "¿Qué técnica se debe usar para guardar contraseñas?",
        options: [
          { t: "Cifrado, porque se pueden recuperar." },
          { t: "Hashing, porque es de un solo sentido y no se revierte.", ok: true },
          { t: "Enmascaramiento, para mostrarlas parcialmente." },
          { t: "Ninguna: se guardan en texto claro." },
        ] },
      { type: "cloze", stem: "Relaciona cada técnica con su caso de uso.",
        paragraph: "Para datos confidenciales que necesitas volver a leer se usa {1}. Para contraseñas se usa {2}. Para mostrar una tarjeta como ****1234 se usa {3}.",
        bank: ["cifrado", "hashing", "enmascaramiento"],
        answers: ["cifrado", "hashing", "enmascaramiento"] },
      { type: "mc", stem: "¿Cuál es la diferencia clave entre cifrado y hashing?",
        options: [
          { t: "No hay diferencia." },
          { t: "El cifrado es reversible con la clave; el hashing es de un solo sentido.", ok: true },
          { t: "El hashing necesita una clave y el cifrado no." },
          { t: "El cifrado solo sirve para contraseñas." },
        ] },
    ],
  },
  {
    code: "1.6.6", title: "Auditoría",
    questions: [
      { type: "mc", stem: "¿En qué consiste la auditoría de una base de datos?",
        options: [
          { t: "En hacer copias de seguridad periódicas." },
          { t: "En registrar quién hizo qué y cuándo.", ok: true },
          { t: "En cifrar todas las tablas." },
          { t: "En eliminar los datos antiguos." },
        ] },
      { type: "mc", stem: "Si desaparece una fila de la tabla ventas, ¿qué permite averiguar el registro de auditoría?",
        options: [
          { t: "Cómo recuperar la fila automáticamente." },
          { t: "Qué usuario la borró y cuándo.", ok: true },
          { t: "El precio de la venta perdida." },
          { t: "Nada; la auditoría no registra borrados." },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.6 — Preguntas de evaluación",
  objective: "Objetivo ITS 1.6 · Identificar medidas de protección de datos",
  runningHead: "Unidad 1 · Lección 1.6 — Preguntas",
}, topics, out);
