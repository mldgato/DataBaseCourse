const { buildQuestions } = require("./lib-preguntas.js");
const out = process.argv[2];

const topics = [
  {
    code: "3.2.1", title: "WHERE y operadores de comparación",
    questions: [
      {
        type: "mc", stem: "¿Qué cláusula de SQL se usa para filtrar las filas de un SELECT según una condición?",
        options: [
          { t: "WHERE", ok: true },
          { t: "ORDER BY" },
          { t: "FROM" },
          { t: "SELECT" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles de los siguientes son operadores de comparación válidos en ANSI SQL? (selecciona todos los que apliquen)",
        options: [
          { t: "`<>` (distinto de)", ok: true },
          { t: "`>=` (mayor o igual que)", ok: true },
          { t: "`==` (doble igual)" },
          { t: "`=` (igual a)", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre WHERE.",
        paragraph: "WHERE va después de {1} (y de los JOIN, si los hay). La comparación con NULL nunca debe hacerse con {2}, sino con IS NULL.",
        bank: ["FROM", "=", "ORDER BY", "LIKE"],
        answers: ["FROM", "="],
      },
    ],
  },
  {
    code: "3.2.2", title: "AND, OR, NOT",
    questions: [
      {
        type: "mc", stem: "Dada la condición `marca = 'Kia' OR marca = 'Honda' AND disponible = 1` (sin paréntesis), ¿qué selecciona?",
        options: [
          { t: "Todos los Kia (sin importar disponibilidad), más los Honda que sí están disponibles", ok: true },
          { t: "Solo los Kia y Honda que además están disponibles" },
          { t: "Solo los vehículos disponibles, sin importar la marca" },
          { t: "Ningún vehículo, porque la condición tiene un error de sintaxis" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre AND, OR y NOT son verdaderas?",
        options: [
          { t: "AND se evalúa antes que OR si no hay paréntesis", ok: true },
          { t: "Con AND, basta con que se cumpla una sola condición" },
          { t: "Con OR, basta con que se cumpla al menos una condición", ok: true },
          { t: "NOT invierte el resultado de una condición", ok: true },
        ],
      },
      {
        type: "match", stem: "Empareja cada operador lógico con su efecto.",
        pairs: [
          { l: "AND", r: "Exige que TODAS las condiciones sean verdaderas" },
          { l: "OR", r: "Exige que AL MENOS UNA condición sea verdadera" },
          { l: "NOT", r: "Invierte el resultado de una condición" },
        ],
      },
    ],
  },
  {
    code: "3.2.3", title: "ORDER BY",
    questions: [
      {
        type: "mc", stem: "Si no se escribe ASC ni DESC después de una columna en ORDER BY, ¿qué orden se asume?",
        options: [
          { t: "Ascendente (ASC)", ok: true },
          { t: "Descendente (DESC)" },
          { t: "El orden en que se insertaron las filas" },
          { t: "SQL rechaza la consulta por no especificarlo" },
        ],
      },
      {
        type: "order", stem: "AutoPrisma tiene estos precios de vehículos: 98000, 135000, 210000, 280000. Ordena las tarjetas para representar el resultado de `ORDER BY precio ASC` (de la más pequeña a la más grande).",
        items: ["98000", "135000", "210000", "280000"],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre ORDER BY con varias columnas.",
        paragraph: "En `ORDER BY id_sucursal ASC, precio DESC`, la columna {1} manda; la columna {2} solo se usa para desempatar filas que quedaron {3} según la primera.",
        bank: ["id_sucursal", "precio", "iguales", "distintas"],
        answers: ["id_sucursal", "precio", "iguales"],
      },
    ],
  },
  {
    code: "3.2.4", title: "LIKE y comodines",
    questions: [
      {
        type: "mc", stem: "¿Qué representa el comodín `%` en un patrón LIKE?",
        options: [
          { t: "Cualquier cantidad de caracteres, incluido ninguno", ok: true },
          { t: "Exactamente un carácter" },
          { t: "El símbolo de porcentaje literal" },
          { t: "El inicio obligatorio de la cadena" },
        ],
      },
      {
        type: "dragmatch", stem: "Arrastra cada patrón LIKE hacia lo que busca.",
        pairs: [
          { l: "'Toyota%'", r: "Empieza con 'Toyota'" },
          { l: "'%Civic'", r: "Termina en 'Civic'" },
          { l: "'%Sport%'", r: "Contiene 'Sport' en cualquier parte" },
          { l: "'_ia'", r: "Exactamente 3 caracteres, terminando en 'ia'" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre LIKE son verdaderas?",
        options: [
          { t: "`WHERE nombre LIKE 'Luis'` (sin comodines) es equivalente a `WHERE nombre = 'Luis'`", ok: true },
          { t: "El comodín `_` representa exactamente un carácter", ok: true },
          { t: "NOT LIKE selecciona las filas donde el patrón SÍ coincide" },
          { t: "LIKE solo puede usarse con columnas numéricas" },
        ],
      },
    ],
  },
  {
    code: "3.2.5", title: "BETWEEN",
    questions: [
      {
        type: "mc", stem: "`precio BETWEEN 140000 AND 160000` es equivalente a:",
        options: [
          { t: "`precio >= 140000 AND precio <= 160000`", ok: true },
          { t: "`precio > 140000 AND precio < 160000`" },
          { t: "`precio >= 140000 OR precio <= 160000`" },
          { t: "`precio = 140000 OR precio = 160000`" },
        ],
      },
      {
        type: "mc", stem: "Un vehículo cuesta exactamente 160000. ¿Aparece en el resultado de `WHERE precio BETWEEN 140000 AND 160000`?",
        options: [
          { t: "Sí, porque BETWEEN incluye ambos límites", ok: true },
          { t: "No, porque BETWEEN excluye el límite superior" },
          { t: "No, porque BETWEEN excluye ambos límites" },
          { t: "Depende del motor de base de datos" },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre el orden de los límites en BETWEEN.",
        paragraph: "En `BETWEEN valor1 AND valor2`, valor1 debe ser el {1} y valor2 el {2}; si se invierten, la consulta no produce un error de sintaxis pero {3} filas.",
        bank: ["menor", "mayor", "no selecciona ninguna", "selecciona todas las"],
        answers: ["menor", "mayor", "no selecciona ninguna"],
      },
    ],
  },
  {
    code: "3.2.6", title: "IN / NOT IN",
    questions: [
      {
        type: "mc", stem: "`marca IN ('Kia', 'Mazda')` es equivalente a:",
        options: [
          { t: "`marca = 'Kia' OR marca = 'Mazda'`", ok: true },
          { t: "`marca = 'Kia' AND marca = 'Mazda'`" },
          { t: "`marca <> 'Kia' OR marca <> 'Mazda'`" },
          { t: "`marca LIKE 'Kia%' OR marca LIKE 'Mazda%'`" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre IN son verdaderas?",
        options: [
          { t: "IN puede recibir una lista de valores literales", ok: true },
          { t: "IN puede recibir una subconsulta que devuelva una sola columna", ok: true },
          { t: "Una subconsulta dentro de IN puede devolver varias columnas sin problema" },
          { t: "NOT IN invierte la comparación de IN", ok: true },
        ],
      },
      {
        type: "sort", stem: "Clasifica cada marca de AutoPrisma según si cumple `marca IN ('Kia', 'Mazda')`.",
        cats: ["Cumple el IN", "No cumple el IN"],
        items: [
          { t: "Kia", cat: "Cumple el IN" },
          { t: "Mazda", cat: "Cumple el IN" },
          { t: "Toyota", cat: "No cumple el IN" },
          { t: "Honda", cat: "No cumple el IN" },
          { t: "Nissan", cat: "No cumple el IN" },
        ],
      },
    ],
  },
  {
    code: "3.2.7", title: "TOP / LIMIT",
    questions: [
      {
        type: "mc", stem: "¿Cuál sintaxis limita el resultado a 5 filas en SQL Server?",
        options: [
          { t: "`SELECT TOP 5 ...` al inicio de la consulta", ok: true },
          { t: "`... LIMIT 5` al final de la consulta" },
          { t: "`... WHERE ROWNUM = 5`" },
          { t: "`SELECT 5 ...` al inicio de la consulta" },
        ],
      },
      {
        type: "match", stem: "Empareja cada consulta de SQL Server con lo que devuelve.",
        pairs: [
          { l: "SELECT TOP 3 ... ORDER BY precio DESC", r: "Los 3 vehículos más caros" },
          { l: "SELECT TOP 1 ... ORDER BY precio ASC", r: "El vehículo más barato" },
          { l: "SELECT TOP 5 ... ORDER BY fecha ASC", r: "Las 5 ventas más antiguas" },
        ],
      },
      {
        type: "mc", stem: "¿Por qué TOP casi siempre se usa junto con ORDER BY?",
        options: [
          { t: "Porque sin un orden definido, 'las primeras N filas' no tiene un significado confiable", ok: true },
          { t: "Porque TOP no funciona sin ORDER BY (da error de sintaxis)" },
          { t: "Porque ORDER BY es obligatorio en cualquier SELECT" },
          { t: "No es cierto: TOP casi nunca se combina con ORDER BY" },
        ],
      },
    ],
  },
  {
    code: "3.2.8", title: "NULL / NOT NULL en filtros (IS NULL)",
    questions: [
      {
        type: "mc", stem: "¿Cuál es la forma correcta de filtrar los clientes que NO tienen correo registrado (columna `email`)?",
        options: [
          { t: "`WHERE email IS NULL`", ok: true },
          { t: "`WHERE email = NULL`" },
          { t: "`WHERE email = ''`" },
          { t: "`WHERE NOT email`" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre NULL son verdaderas?",
        options: [
          { t: "`WHERE columna = NULL` nunca selecciona ninguna fila", ok: true },
          { t: "NULL es lo mismo que la cadena de texto vacía `''`" },
          { t: "NULL es lo mismo que el número 0" },
          { t: "IS NOT NULL selecciona las filas que sí tienen un valor conocido", ok: true },
        ],
      },
      {
        type: "cloze", stem: "Completa el párrafo sobre por qué `= NULL` no funciona.",
        paragraph: "NULL representa un valor {1}, no un valor concreto. Por eso comparar con `=` nunca produce un resultado útil; la forma correcta de preguntar es con {2}.",
        bank: ["desconocido", "cero", "IS NULL", "LIKE"],
        answers: ["desconocido", "IS NULL"],
      },
    ],
  },
  {
    code: "3.2.9", title: "ANY y ALL",
    questions: [
      {
        type: "mc", stem: "AutoPrisma tiene dos Kia: uno de 210000 y uno de 98000. ¿A qué comparación simple equivale `precio > ANY (SELECT precio FROM vehiculos WHERE marca = 'Kia')`?",
        options: [
          { t: "`precio > 98000` (el valor más pequeño)", ok: true },
          { t: "`precio > 210000` (el valor más grande)" },
          { t: "`precio > 154000` (el promedio)" },
          { t: "No equivale a ninguna comparación simple" },
        ],
      },
      {
        type: "mc", stem: "Con los mismos dos Kia (210000 y 98000), ¿a qué comparación simple equivale `precio > ALL (...)`?",
        options: [
          { t: "`precio > 210000` (el valor más grande)", ok: true },
          { t: "`precio > 98000` (el valor más pequeño)" },
          { t: "`precio > 154000` (el promedio)" },
          { t: "No equivale a ninguna comparación simple" },
        ],
      },
      {
        type: "ms", stem: "¿Cuáles afirmaciones sobre ANY y ALL son verdaderas?",
        options: [
          { t: "`columna = ANY (subconsulta)` significa lo mismo que `columna IN (subconsulta)`", ok: true },
          { t: "ALL es la condición más fácil de cumplir; ANY es la más exigente" },
          { t: "Si la subconsulta no devuelve filas, ALL es verdadero y ANY es falso", ok: true },
          { t: "ANY exige cumplir la comparación contra al menos un valor de la subconsulta", ok: true },
        ],
      },
    ],
  },
];

buildQuestions({
  unit: "Unidad 3 · Recuperación de Datos",
  title: "Lección 3.2 — Preguntas de evaluación",
  objective: "Objetivo ITS 3.2 · Construir y analizar consultas que ordenan y filtran datos",
  runningHead: "Unidad 3 · Lección 3.2 — Preguntas",
}, topics, out);
