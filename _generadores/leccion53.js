const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 5.3.1 ===== */
b.push(el.h1("5.3.1  Errores de sintaxis en INSERT / UPDATE / DELETE"));
b.push(el.p("Esta última lección del curso aplica el troubleshooting a la manipulación de datos (Unidad 4): INSERT, UPDATE y DELETE. Empieza, igual que 5.1 y 5.2, por los errores de sintaxis — la sentencia está mal formada y el motor no llega a intentar modificar ninguna fila."));
b.push(el.h2("Errores de sintaxis en INSERT"));
b.push(el.h3("Falta VALUES (o SELECT)"));
b.push(el.code([
  "INSERT INTO clientes (id_cliente, nombre, ciudad)",
  "(6, 'Diana Ríos', 'Antigua');",
  "-- Error: después de la lista de columnas se esperaba VALUES o SELECT.",
]));
b.push(el.p("Toda sentencia INSERT necesita indicar explícitamente el origen de los valores con la palabra `VALUES` (para valores literales) o con una subconsulta `SELECT` (Lección 4.1.2) — nunca solo una lista de valores entre paréntesis sin esa palabra."));
b.push(el.h3("El número de valores no coincide con el número de columnas"));
b.push(el.code([
  "INSERT INTO clientes (id_cliente, nombre, ciudad, email)",
  "VALUES (6, 'Diana Ríos', 'Antigua');",
  "-- Error: VALUES tiene 3 valor(es), pero se esperaban 4",
  "-- (según la lista de columnas indicada).",
]));
b.push(el.p("Se indicaron 4 columnas (`id_cliente, nombre, ciudad, email`) pero solo 3 valores — falta el valor para `email` (que podría ser `NULL` si de verdad no se conoce, como en el cliente Iván Roca de AutoPrisma)."));
b.push(el.h2("Errores de sintaxis en UPDATE"));
b.push(el.h3("Falta SET"));
b.push(el.code([
  "UPDATE vehiculos",
  "WHERE id_vehiculo = 1",
  "disponible = 0;",
  "-- Error: se esperaba SET después de UPDATE vehiculos.",
]));
b.push(el.p("Es el error de sintaxis más común en UPDATE: escribir directamente `columna = valor` sin la palabra `SET` que lo introduce, o —como en este ejemplo— poner el WHERE antes que el SET, invirtiendo el orden obligatorio `UPDATE tabla SET ... WHERE ...`."));
b.push(el.h3("Usar '=' donde se necesita otra cosa"));
b.push(el.code([
  "UPDATE vehiculos SET disponible == 0 WHERE id_vehiculo = 1;",
  "-- Error: '==' no es un operador reconocido; en SQL la asignación",
  "-- y la comparación usan el mismo símbolo '=' (no hace falta duplicarlo).",
]));
b.push(el.h2("Errores de sintaxis en DELETE"));
b.push(el.h3("Falta FROM"));
b.push(el.code([
  "DELETE ventas WHERE id_venta = 4;",
  "-- Error: se esperaba FROM después de DELETE.",
]));
b.push(el.p("A diferencia de UPDATE (que no lleva FROM) e INSERT (que lleva INTO), DELETE exige la palabra `FROM` entre `DELETE` y el nombre de la tabla: `DELETE FROM tabla`, nunca `DELETE tabla`."));
b.push(el.table(
  ["Sentencia", "Palabra que conecta con la tabla", "Error típico si se omite"],
  [
    ["INSERT", "INTO", "\"Se esperaba INTO después de INSERT.\""],
    ["UPDATE", "(ninguna, va directo)", "UPDATE tabla SET ... — sin palabra conectora"],
    ["DELETE", "FROM", "\"Se esperaba FROM después de DELETE.\""],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como llenar un formulario en el orden equivocado: firmar antes de escribir el nombre, o escribir la fecha en el espacio del correo electrónico. El formulario en sí tiene espacios correctos para cada dato — SQL exige la misma disciplina de orden."));
b.push(el.callout("Error común", "En INSERT, contar mal los valores frente a las columnas cuando la lista es larga — sobre todo al copiar y pegar una fila existente como plantilla y olvidar ajustar el número de valores tras agregar o quitar una columna."));
b.push(el.callout("Buena práctica", "Ante cualquier error de sintaxis en DML, verificar primero la palabra conectora esperada según el tipo de sentencia (INTO para INSERT, SET para UPDATE, FROM para DELETE) — es el punto de fallo más común y el más rápido de revisar."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.3 pide reconocer errores de sintaxis en sentencias que insertan, actualizan o eliminan datos. Practica leyendo una sentencia DML incompleta e identificando, sin ejecutarla, qué palabra clave falta."));

/* ===== 5.3.2 ===== */
b.push(el.h1("5.3.2  Errores runtime (violación de FK, NOT NULL, tipo de dato)"));
b.push(el.p("Una sentencia DML puede estar perfectamente escrita y aun así fallar al ejecutarse, porque violaría una restricción de la tabla: una clave foránea que no existe, una columna obligatoria sin valor, o un tipo de dato incompatible. Estos son los errores en tiempo de ejecución más importantes del curso, porque son también los más comunes en un entorno de trabajo real — y los que el examen de certificación presenta tal como los reporta un motor real."));
b.push(el.h2("Violación de clave foránea (FOREIGN KEY)"));
b.push(el.p("Ya se estudió desde dos ángulos: al INSERTAR una fila hija con una FK que no existe (Lección 4.1.3), y al intentar ELIMINAR una fila padre todavía referenciada (Lección 4.3.3). Esta lección los junta y los conecta con el formato de error de un motor real."));
b.push(el.h3("Caso A: INSERT con una clave foránea que no existe"));
b.push(el.code([
  "INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)",
  "VALUES (7, 'Gaby Ruiz', 'Vendedor', 9, 3);",
  "-- En este simulador:",
  "-- \"El valor (9) para la clave foránea (id_sucursal) no existe en 'sucursales'",
  "--  (id_sucursal). Inserta primero la fila referenciada, o revisa el valor.\"",
]));
b.push(el.p("AutoPrisma solo tiene sucursales 1, 2 y 3 (Unidad 1). No existe la sucursal 9, así que la fila nueva de `empleados` quedaría con una clave foránea apuntando a nada — el motor la rechaza antes de insertarla."));
b.push(el.h3("Caso B: DELETE de una fila padre todavía referenciada"));
b.push(el.code([
  "DELETE FROM sucursales WHERE id_sucursal = 1;",
  "-- En este simulador:",
  "-- \"No se puede eliminar esta fila de 'sucursales': todavía hay filas en",
  "--  'empleados' que la referencian (empleados.id_sucursal → sucursales.id_sucursal).",
  "--  Elimina primero esas filas, o actualiza su clave foránea.\"",
]));
b.push(el.h2("Cómo se ve el mismo error en un motor real"));
b.push(el.p("El examen de certificación muestra estos errores en el formato de un motor como SQL Server, con un código de mensaje. Reconocer el patrón —qué tabla, qué columna, qué dirección de la relación— es lo que se evalúa, no memorizar el número exacto:"));
b.push(el.table(
  ["Situación", "En este simulador", "En SQL Server (motor real)"],
  [
    ["INSERT/UPDATE con FK que no existe", "\"El valor (...) para la clave foránea (...) no existe en '...'\"", "Msg 547, Level 16: The INSERT statement conflicted with the FOREIGN KEY constraint. The conflict occurred in database, table 'sucursales', column 'id_sucursal'."],
    ["DELETE de una fila todavía referenciada", "\"No se puede eliminar esta fila: todavía hay filas en '...' que la referencian\"", "Msg 547, Level 16: The DELETE statement conflicted with the REFERENCE constraint. The conflict occurred in database, table 'empleados', column 'id_sucursal'."],
  ]
));
b.push(el.p("En SQL Server, ambos casos comparten el mismo número (**Msg 547**), porque los dos son, en el fondo, la misma regla —la integridad referencial— vista desde dos direcciones distintas: no crear una fila hija huérfana, y no dejar huérfana una fila hija que ya existe. La palabra clave para distinguirlos en el mensaje es el verbo (INSERT/UPDATE vs. DELETE) y qué tabla aparece nombrada: la tabla que causa el conflicto."));
b.push(el.h2("Violación de NOT NULL"));
b.push(el.code([
  "INSERT INTO sucursales (id_sucursal, nombre)",
  "VALUES (4, 'AutoPrisma Este');",
  "-- En este simulador:",
  "-- \"La columna 'ciudad' de 'sucursales' es NOT NULL, pero no se le dio",
  "--  un valor (quedó en NULL).\"",
  "-- En SQL Server: Msg 515, Level 16: Cannot insert the value NULL into",
  "-- column 'ciudad', table 'sucursales'; column does not allow nulls.",
]));
b.push(el.p("`ciudad` es una columna obligatoria de `sucursales` (Unidad 1, Lección 1.3) y no se incluyó en la lista de columnas del INSERT, así que su valor quedaría en NULL — violando la restricción NOT NULL."));
b.push(el.h2("Error de tipo de dato"));
b.push(el.code([
  "INSERT INTO vehiculos (id_vehiculo, marca, modelo, anio, precio, id_sucursal, disponible)",
  "VALUES (9, 'Toyota', 'Yaris', 'dos mil veinticuatro', 120000, 1, 1);",
  "-- El valor 'dos mil veinticuatro' no es un número: anio espera un entero (INTEGER).",
]));
b.push(el.p("Cada columna tiene un tipo de dato declarado en su CREATE TABLE (Unidad 1, Lección 1.3): intentar guardar texto en una columna numérica —o un texto que no tiene el formato esperado en una columna de fecha— produce un error de tipo, ya sea al momento de escribir el valor o, en algunos motores, de forma silenciosa con datos incorrectos (por eso la certificación insiste en revisar SIEMPRE el tipo antes de insertar o actualizar)."));
b.push(el.table(
  ["Restricción violada", "Pista en el mensaje", "Solución"],
  [
    ["FOREIGN KEY", "menciona 'clave foránea' o 'FOREIGN KEY constraint' + el nombre de la tabla referenciada", "Insertar primero la fila padre, o corregir el valor de la FK."],
    ["NOT NULL", "menciona 'NOT NULL' o 'cannot insert the value NULL' + el nombre de la columna", "Incluir un valor válido para esa columna en el INSERT/UPDATE."],
    ["Tipo de dato", "el valor no tiene el formato esperado (texto en vez de número, por ejemplo)", "Corregir el valor para que coincida con el tipo declarado de la columna."],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "Es como un formulario en línea bien diseñado: aunque se llenen todos los campos (sintaxis correcta), el sistema igual rechaza un correo sin arroba, un teléfono con letras, o una referencia a un pedido que no existe — cada validación revisa algo distinto del CONTENIDO, no de la forma del formulario."));
b.push(el.callout("Error común", "Ante un error de FOREIGN KEY, revisar solo el INSERT/UPDATE que se acaba de escribir y no la tabla referenciada. La causa casi siempre está del otro lado: falta insertar primero la fila padre, o la fila padre tiene un identificador distinto al que se está usando."));
b.push(el.callout("Buena práctica", "Antes de un INSERT con clave foránea, confirmar con un SELECT rápido que el valor referenciado existe: `SELECT * FROM sucursales WHERE id_sucursal = 9` — si no devuelve filas, el INSERT fallará por la misma razón."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 5.3 —y el examen mismo— presentan errores de FOREIGN KEY, NOT NULL y tipo de dato en el formato de un motor real (Msg NNNN en SQL Server). Ante cualquiera de estos mensajes, identifica primero la RESTRICCIÓN violada (¿FK, NOT NULL o tipo?) y después la tabla/columna exacta que menciona el mensaje."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("INSERT necesita VALUES o SELECT después de la lista de columnas, y el número de valores debe coincidir exactamente con el número de columnas indicadas."));
b.push(el.li("UPDATE necesita la palabra SET (no solo columna = valor) y respeta el orden UPDATE tabla SET ... WHERE ..."));
b.push(el.li("DELETE necesita la palabra FROM entre DELETE y el nombre de la tabla."));
b.push(el.li("Una violación de FOREIGN KEY ocurre al insertar/actualizar una fila con una FK que no existe, o al eliminar una fila padre todavía referenciada; en SQL Server, ambos casos usan el código Msg 547."));
b.push(el.li("Una violación de NOT NULL ocurre al dejar sin valor una columna obligatoria; en SQL Server, Msg 515."));
b.push(el.li("Un error de tipo de dato ocurre cuando el valor no coincide con el tipo declarado de la columna (texto en una columna numérica, por ejemplo)."));
b.push(el.li("Ante cualquier error runtime de DML, el método es: identificar la restricción violada (FK, NOT NULL, tipo) y después la tabla/columna exacta que el mensaje señala."));

build({
  unit: "Unidad 5 · Solución de Problemas",
  title: "Lección 5.3 — Errores en manipulación de datos",
  objective: "Objetivo ITS 5.3 · Solucionar fallas en consultas de manipulación de datos",
  runningHead: "Unidad 5 · Lección 5.3 — Errores en DML",
  intro: "Esta lección cierra la Unidad 5 y el curso completo, aplicando el troubleshooting a la manipulación de datos (Unidad 4): INSERT, UPDATE y DELETE. Primero los errores de sintaxis más comunes de cada sentencia (falta VALUES, falta SET, falta FROM), y después los errores en TIEMPO DE EJECUCIÓN más importantes: violación de clave foránea (tanto al insertar una fila hija huérfana como al eliminar una fila padre todavía referenciada), violación de NOT NULL, y error de tipo de dato. Cada caso se presenta tanto en el formato amistoso de este simulador como en el formato de un motor real (SQL Server), porque el examen de certificación evalúa la capacidad de leer e interpretar mensajes de error reales.",
  objectives: [
    "Reconocer los errores de sintaxis más comunes de INSERT, UPDATE y DELETE: palabra conectora faltante (INTO/SET/FROM) y desajuste entre columnas y valores.",
    "Explicar por qué una violación de clave foránea puede ocurrir tanto al insertar/actualizar como al eliminar, y en qué dirección va cada una.",
    "Interpretar un mensaje de error real (formato SQL Server, con código Msg) e identificar la restricción violada: FOREIGN KEY, NOT NULL o tipo de dato.",
    "Aplicar un método sistemático para diagnosticar un error runtime de DML: identificar la restricción y después la tabla/columna exacta señalada.",
  ],
  keywords: [
    { t: "Palabra conectora", d: "Palabra clave obligatoria entre la sentencia y la tabla: INTO (INSERT), SET (UPDATE, entre tabla y columnas), FROM (DELETE)." },
    { t: "Violación de FOREIGN KEY", d: "Error runtime al insertar/actualizar una FK que no existe, o al eliminar una fila padre todavía referenciada." },
    { t: "Violación de NOT NULL", d: "Error runtime al dejar sin valor una columna declarada obligatoria." },
    { t: "Error de tipo de dato", d: "Error al intentar guardar un valor que no coincide con el tipo declarado de la columna." },
    { t: "Msg 547 / Msg 515", d: "Códigos de error de SQL Server para violación de FOREIGN KEY y de NOT NULL, respectivamente." },
  ],
}, b, out);
