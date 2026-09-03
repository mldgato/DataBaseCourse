const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "3.1.1", title: "SELECT básico: columnas y todas (*)",
    questions: [
      { type: "mc", stem: "¿Qué devuelve SELECT * FROM vehiculos?",
        options: [
          { t: "Solo la primera columna de la tabla." },
          { t: "Todas las columnas de la tabla, para todas sus filas.", ok: true },
          { t: "Solo las filas donde alguna columna tenga un asterisco." },
          { t: "Un error, porque * no es válido en SQL." },
        ] },
      { type: "ms", stem: "¿Cuáles afirmaciones sobre SELECT columna1, columna2 (sin *) son correctas?",
        options: [
          { t: "Devuelve solo las columnas indicadas, en ese orden.", ok: true },
          { t: "Es más predecible que SELECT * si la tabla cambia de columnas.", ok: true },
          { t: "Es obligatorio usarlo junto con WHERE." },
          { t: "El orden de FROM y SELECT en la sentencia no importa." },
        ] },
    ],
  },
  {
    code: "3.1.2", title: "Alias de columna y columnas calculadas",
    questions: [
      { type: "mc", stem: "¿Qué hace la palabra clave AS en un SELECT?",
        options: [
          { t: "Modifica el nombre real de la columna en la tabla." },
          { t: "Le da un nombre alternativo a una columna solo dentro del resultado.", ok: true },
          { t: "Crea una tabla nueva con ese nombre." },
          { t: "Ordena el resultado alfabéticamente." },
        ] },
      { type: "cloze", stem: "Completa la idea sobre columnas calculadas.",
        paragraph: "Una columna {1} se genera con una expresión, como una operación {2}, evaluada por cada fila; no modifica los {3} guardados en la tabla, solo aparece en el resultado de esa consulta.",
        bank: ["calculada", "aritmética", "datos"],
        answers: ["calculada", "aritmética", "datos"] },
    ],
  },
  {
    code: "3.1.3", title: "Concatenación: operador + y CONCAT()",
    questions: [
      { type: "mc", stem: "Un cliente tiene email = NULL. ¿Qué devuelve nombre + ' <' + email + '>' para ese cliente?",
        options: [
          { t: "NULL", ok: true },
          { t: "El nombre seguido de '<>' vacío." },
          { t: "Un error de sintaxis." },
          { t: "El nombre seguido de la palabra 'NULL' entre los signos < >." },
        ] },
      { type: "ms", stem: "¿Cuáles afirmaciones sobre CONCAT() son correctas?",
        options: [
          { t: "Admite dos o más argumentos en una sola llamada.", ok: true },
          { t: "Trata un valor NULL como cadena vacía.", ok: true },
          { t: "Si cualquier argumento es NULL, todo el resultado es NULL." },
          { t: "Es una alternativa al operador + para unir texto.", ok: true },
        ] },
    ],
  },
  {
    code: "3.1.4", title: "DISTINCT: eliminar duplicados",
    questions: [
      { type: "mc", stem: "¿Dónde se escribe la palabra clave DISTINCT en un SELECT?",
        options: [
          { t: "Una vez, justo después de SELECT.", ok: true },
          { t: "Antes de cada columna que se quiera sin duplicados." },
          { t: "Al final de la sentencia, después de FROM." },
          { t: "Dentro de la cláusula WHERE." },
        ] },
      { type: "sort", stem: "Clasifica cada consulta según cuántas filas devuelve sobre la tabla vehiculos (8 filas, 5 marcas distintas).",
        cats: ["Puede tener filas repetidas de marca", "Una fila por marca distinta"],
        items: [
          { t: "SELECT marca FROM vehiculos;", cat: "Puede tener filas repetidas de marca" },
          { t: "SELECT DISTINCT marca FROM vehiculos;", cat: "Una fila por marca distinta" },
          { t: "SELECT marca, modelo FROM vehiculos;", cat: "Puede tener filas repetidas de marca" },
        ] },
    ],
  },
  {
    code: "3.1.5", title: "NULLIF()",
    questions: [
      { type: "mc", stem: "¿Qué regresa NULLIF(5, 5)?",
        options: [
          { t: "5" },
          { t: "NULL", ok: true },
          { t: "0" },
          { t: "Un error." },
        ] },
      { type: "cloze", stem: "Completa la idea sobre el uso más común de NULLIF().",
        paragraph: "NULLIF(a, b) regresa {1} si a es igual a b; si no, regresa {2}. El uso más común es evitar una {3} entre cero, convirtiendo el divisor en NULL cuando vale 0.",
        bank: ["NULL", "a", "división"],
        answers: ["NULL", "a", "división"] },
    ],
  },
  {
    code: "3.1.6", title: "INNER JOIN",
    questions: [
      { type: "mc", stem: "¿Qué filas conserva un INNER JOIN entre dos tablas?",
        options: [
          { t: "Todas las filas de ambas tablas, coincidan o no." },
          { t: "Solo las filas que tienen coincidencia en ambas tablas, según ON.", ok: true },
          { t: "Solo las filas de la tabla que aparece primero en FROM." },
          { t: "Todas las combinaciones posibles entre ambas tablas." },
        ] },
      { type: "match", stem: "Relaciona cada parte de un INNER JOIN con su función.",
        pairs: [
          { l: "FROM vehiculos v", r: "Tabla izquierda del JOIN, con su alias." },
          { l: "INNER JOIN sucursales s", r: "Tabla derecha del JOIN, con su alias." },
          { l: "ON v.id_sucursal = s.id_sucursal", r: "Condición de coincidencia entre ambas tablas." },
        ] },
      { type: "ms", stem: "¿Cuáles afirmaciones sobre INNER JOIN son correctas?",
        options: [
          { t: "Se pueden encadenar varios INNER JOIN para combinar más de dos tablas.", ok: true },
          { t: "La cláusula ON es obligatoria para indicar la condición de coincidencia.", ok: true },
          { t: "Un vehículo sin sucursal asignada siempre aparecerá en el resultado con NULL." },
          { t: "Los alias no son obligatorios, pero ayudan a distinguir columnas con el mismo nombre.", ok: true },
        ] },
    ],
  },
  {
    code: "3.1.7", title: "LEFT JOIN y RIGHT JOIN",
    questions: [
      { type: "mc", stem: "En un LEFT JOIN, ¿de qué tabla se conservan TODAS las filas?",
        options: [
          { t: "De la tabla que aparece en FROM (la izquierda).", ok: true },
          { t: "De la tabla que aparece después de JOIN (la derecha)." },
          { t: "De ninguna: se comporta igual que INNER JOIN." },
          { t: "De ambas tablas siempre." },
        ] },
      { type: "sort", stem: "Clasifica cada afirmación según a cuál tipo de JOIN corresponde.",
        cats: ["LEFT JOIN", "RIGHT JOIN"],
        items: [
          { t: "Conserva todas las filas de la tabla en FROM.", cat: "LEFT JOIN" },
          { t: "Conserva todas las filas de la tabla después de JOIN.", cat: "RIGHT JOIN" },
          { t: "Las columnas de la tabla derecha se rellenan con NULL si no hay coincidencia.", cat: "LEFT JOIN" },
        ] },
      { type: "cloze", stem: "Completa la idea sobre LEFT JOIN.",
        paragraph: "Un LEFT JOIN conserva todas las filas de la tabla {1}. Cuando una fila no tiene coincidencia en la tabla derecha, sus columnas aparecen como {2}, en lugar de que la fila {3} del resultado.",
        bank: ["izquierda", "NULL", "desaparezca"],
        answers: ["izquierda", "NULL", "desaparezca"] },
    ],
  },
  {
    code: "3.1.8", title: "FULL OUTER JOIN",
    questions: [
      { type: "mc", stem: "¿Qué filas conserva un FULL OUTER JOIN?",
        options: [
          { t: "Solo las que coinciden en ambas tablas." },
          { t: "Todas las filas de ambas tablas, coincidan o no.", ok: true },
          { t: "Solo las filas de la tabla izquierda." },
          { t: "Solo las filas de la tabla derecha." },
        ] },
      { type: "ms", stem: "¿Cuáles afirmaciones sobre FULL OUTER JOIN son correctas?",
        options: [
          { t: "Combina el comportamiento de LEFT JOIN y RIGHT JOIN a la vez.", ok: true },
          { t: "Puede producir NULL en columnas de cualquiera de las dos tablas.", ok: true },
          { t: "Nunca produce valores NULL en el resultado." },
          { t: "Es equivalente a un INNER JOIN en cualquier caso." },
        ] },
    ],
  },
  {
    code: "3.1.9", title: "CROSS JOIN (producto cartesiano)",
    questions: [
      { type: "mc", stem: "Si empleados tiene 6 filas y sucursales tiene 3, ¿cuántas filas produce un CROSS JOIN entre ambas?",
        options: [
          { t: "9" },
          { t: "6" },
          { t: "18", ok: true },
          { t: "3" },
        ] },
      { type: "cloze", stem: "Completa la idea sobre CROSS JOIN.",
        paragraph: "Un CROSS JOIN combina cada fila de una tabla con {1} fila de la otra, sin ninguna cláusula {2}. También se le conoce como producto {3}.",
        bank: ["cada", "ON", "cartesiano"],
        answers: ["cada", "ON", "cartesiano"] },
    ],
  },
  {
    code: "3.1.10", title: "Self join (auto-combinación)",
    questions: [
      { type: "mc", stem: "¿Qué caracteriza a un self join?",
        options: [
          { t: "Combina una tabla con una vista." },
          { t: "Combina una tabla consigo misma, usando dos alias distintos.", ok: true },
          { t: "Es un tipo de JOIN distinto de INNER/LEFT/RIGHT/FULL." },
          { t: "Solo funciona con CROSS JOIN." },
        ] },
      { type: "dragmatch", stem: "Arrastra cada elemento hacia su explicación dentro de un self join.",
        pairs: [
          { l: "Dos alias distintos para la misma tabla", r: "Permiten distinguir a cuál 'copia' de la tabla se refiere cada columna." },
          { l: "Condición a.id <> b.id", r: "Evita que una fila se empareje consigo misma." },
        ] },
    ],
  },
  {
    code: "3.1.11", title: "Combinar resultados: UNION e INTERSECT",
    questions: [
      { type: "mc", stem: "¿Qué requisito deben cumplir dos SELECT para combinarse con UNION o INTERSECT?",
        options: [
          { t: "Deben usar la misma tabla en el FROM." },
          { t: "Deben devolver el mismo número de columnas.", ok: true },
          { t: "Deben tener exactamente el mismo WHERE." },
          { t: "No hay ningún requisito." },
        ] },
      { type: "order", stem: "Ordena los pasos para combinar dos consultas con UNION, del primero al último.",
        items: [
          "Escribir el primer SELECT completo",
          "Escribir la palabra clave UNION (o UNION ALL)",
          "Escribir el segundo SELECT, con el mismo número de columnas",
        ] },
      { type: "match", stem: "Relaciona cada operador con lo que hace.",
        pairs: [
          { l: "UNION", r: "Junta las filas de ambas consultas, eliminando duplicados." },
          { l: "UNION ALL", r: "Junta las filas de ambas consultas, sin eliminar duplicados." },
          { l: "INTERSECT", r: "Deja solo las filas presentes en ambas consultas a la vez." },
        ] },
    ],
  },
];

buildQuestions({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.1 — Preguntas",
  objective: "Objetivo ITS 3.1 · Construir y analizar consultas que seleccionan datos",
  runningHead: "Unidad 3 · Lección 3.1 — Preguntas",
}, topics, out);
