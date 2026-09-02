const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "1.5.1", title: "¿Por qué normalizar? Redundancia y anomalías",
    questions: [
      { type: "mc", stem: "¿Cuál es el objetivo principal de la normalización?",
        options: [
          { t: "Cifrar los datos de la base." },
          { t: "Reducir la redundancia y evitar las anomalías.", ok: true },
          { t: "Acelerar las copias de seguridad." },
          { t: "Aumentar el número de tablas por gusto." },
        ] },
      { type: "ms", stem: "¿Cuáles son las tres anomalías que provoca la redundancia?",
        options: [
          { t: "Anomalía de inserción.", ok: true },
          { t: "Anomalía de actualización.", ok: true },
          { t: "Anomalía de borrado.", ok: true },
          { t: "Anomalía de cifrado." },
        ] },
      { type: "cloze", stem: "Relaciona cada anomalía con su síntoma.",
        paragraph: "Cambiar el correo de un cliente en muchas filas es una anomalía de {1}. No poder registrar un vehículo hasta que se venda es una anomalía de {2}. Perder los datos de un cliente al borrar su única venta es una anomalía de {3}.",
        bank: ["actualización", "inserción", "borrado"],
        answers: ["actualización", "inserción", "borrado"] },
    ],
  },
  {
    code: "1.5.2", title: "Primera Forma Normal (1FN)",
    questions: [
      { type: "mc", stem: "¿Qué exige la Primera Forma Normal (1FN)?",
        options: [
          { t: "Que cada celda tenga un solo valor, sin grupos repetidos, y que haya clave primaria.", ok: true },
          { t: "Que la clave primaria sea compuesta." },
          { t: "Que no existan claves foráneas." },
          { t: "Que todas las columnas sean de texto." },
        ] },
      { type: "mc", stem: "Una columna `productos` guarda \"Corolla, Llantas, Seguro\" en una sola celda. ¿Qué regla viola?",
        options: [
          { t: "La 3FN, por dependencia transitiva." },
          { t: "La 1FN, porque la celda no es atómica (guarda una lista).", ok: true },
          { t: "Ninguna: es una buena práctica." },
          { t: "La 2FN, por dependencia parcial." },
        ] },
      { type: "cloze", stem: "Completa la solución para alcanzar la 1FN.",
        paragraph: "Para cumplir la 1FN, cada celda debe tener un {1} valor. Los grupos repetidos se colocan en {2} separadas, normalmente en una tabla de {3}.",
        bank: ["solo", "filas", "detalle", "columnas"],
        answers: ["solo", "filas", "detalle"] },
    ],
  },
  {
    code: "1.5.3", title: "Segunda Forma Normal (2FN)",
    questions: [
      { type: "mc", stem: "¿Qué elimina la Segunda Forma Normal (2FN)?",
        options: [
          { t: "Las dependencias transitivas." },
          { t: "Las dependencias parciales respecto a una clave compuesta.", ok: true },
          { t: "Las claves foráneas." },
          { t: "Los valores nulos." },
        ] },
      { type: "mc", stem: "En `detalle_venta(id_venta, id_vehiculo, modelo_vehiculo, cantidad)` con clave (id_venta, id_vehiculo), ¿qué columna viola la 2FN?",
        options: [
          { t: "cantidad (depende de toda la clave)." },
          { t: "modelo_vehiculo (depende solo de id_vehiculo, parte de la clave).", ok: true },
          { t: "id_venta." },
          { t: "Ninguna: ya está en 2FN." },
        ] },
      { type: "cloze", stem: "Completa la condición de la 2FN.",
        paragraph: "La 2FN solo aplica cuando la clave es {1}. Si una columna depende de {2} de la clave, hay una dependencia {3} que debe eliminarse.",
        bank: ["compuesta", "una parte", "parcial", "toda"],
        answers: ["compuesta", "una parte", "parcial"] },
    ],
  },
  {
    code: "1.5.4", title: "Tercera Forma Normal (3FN)",
    questions: [
      { type: "mc", stem: "¿Qué elimina la Tercera Forma Normal (3FN)?",
        options: [
          { t: "Las dependencias parciales." },
          { t: "Las dependencias transitivas entre columnas que no son clave.", ok: true },
          { t: "Los grupos repetidos." },
          { t: "Las claves primarias." },
        ] },
      { type: "mc", stem: "En `empleados(id_empleado, nombre, id_sucursal, ciudad_sucursal)`, ¿por qué `ciudad_sucursal` viola la 3FN?",
        options: [
          { t: "Porque es de tipo texto." },
          { t: "Porque depende de id_sucursal (que no es clave), no directamente del empleado.", ok: true },
          { t: "Porque se repite el nombre del empleado." },
          { t: "No la viola: está bien colocada." },
        ] },
      { type: "cloze", stem: "Completa la regla de oro de la 3FN.",
        paragraph: "Cada columna que no es clave debe depender de la {1}, toda la {1} y {2} la {1}.",
        bank: ["clave", "nada más que"],
        answers: ["clave", "nada más que"] },
    ],
  },
  {
    code: "1.5.5", title: "Taller: normalizar paso a paso hasta 3FN",
    questions: [
      { type: "cloze", stem: "Ordena los pasos de la normalización.",
        paragraph: "Primero se aplica la {1} (eliminar grupos repetidos), luego la {2} (eliminar dependencias parciales) y por último la {3} (eliminar dependencias transitivas).",
        bank: ["1FN", "2FN", "3FN"],
        answers: ["1FN", "2FN", "3FN"] },
      { type: "mc", stem: "Tras normalizar hasta 3FN, ¿qué característica tiene el diseño resultante?",
        options: [
          { t: "Cada hecho se guarda una sola vez, sin redundancia ni anomalías.", ok: true },
          { t: "Toda la información vuelve a estar en una sola tabla." },
          { t: "Se pierden las relaciones entre tablas." },
          { t: "Aumenta la repetición de datos." },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.5 — Preguntas de evaluación",
  objective: "Objetivo ITS 1.5 · Normalizar una base de datos hasta 3FN",
  runningHead: "Unidad 1 · Lección 1.5 — Preguntas",
}, topics, out);
