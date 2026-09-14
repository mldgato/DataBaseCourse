const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 4.2.1 ===== */
b.push(el.h1("4.2.1  UPDATE de una tabla con WHERE"));
b.push(el.p("La Lección 4.1 agregó filas nuevas con INSERT. **UPDATE** hace lo opuesto en un sentido importante: no crea filas, **modifica los valores de filas que ya existen**. Es la operación detrás de cualquier corrección de datos: cambiar un precio, corregir un correo mal escrito, actualizar un puesto."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "UPDATE <tabla>",
  "SET <columna1> = <valor1> [, <columna2> = <valor2>, ...]",
  "WHERE <condición>;",
]));
b.push(el.p("SET indica qué columnas cambian y a qué valor; WHERE indica **cuáles filas** reciben ese cambio — exactamente el mismo WHERE que ya se domina desde la Lección 3.2 (comparaciones, AND/OR/NOT, BETWEEN, IN, LIKE...). Ejemplo: corregir el precio de un vehículo específico."));
b.push(el.code([
  "UPDATE vehiculos",
  "SET precio = 270000",
  "WHERE id_vehiculo = 2;",
]));
b.push(el.table(
  ["id_vehiculo", "marca", "modelo", "precio (antes)", "precio (después)"],
  [["2", "Toyota", "Hilux", "280000", "270000"]]
));
b.push(el.p("El motor confirma con un mensaje ('1 fila actualizada en...'), igual que INSERT confirma cuántas filas insertó."));
b.push(el.h2("Un UPDATE puede afectar varias filas a la vez"));
b.push(el.p("Si el WHERE coincide con varias filas, **todas** reciben el cambio en una sola sentencia — no hace falta repetir el UPDATE fila por fila. Ejemplo: dar un aumento de comisión a todos los vendedores."));
b.push(el.code([
  "UPDATE empleados",
  "SET comision_pct = comision_pct + 0.5",
  "WHERE puesto = 'Vendedor';",
]));
b.push(el.p("Nótese el lado derecho de SET: `comision_pct + 0.5` **lee el valor actual de la columna en esa misma fila** y calcula el nuevo valor a partir de él — no hay que escribir el valor final a mano para cada empleado. AutoPrisma tiene 5 vendedores; el motor confirma '5 filas actualizadas', y cada una queda con su propia comisión original + 0.5 (Ana pasa de 4.0 a 4.5, Bruno de 3.5 a 4.0, y así con cada uno) — el único empleado que NO cambia es Diego Mena, el Gerente, porque su fila no cumple `puesto = 'Vendedor'`."));
b.push(el.callout("Ejemplo cotidiano", "Es como corregir una lista de precios con un marcador: en vez de reescribir toda la lista, se tacha el precio viejo de los artículos que cambiaron y se escribe el nuevo encima — los artículos que no cambiaron se quedan intactos."));
b.push(el.h2("Varias columnas en un solo SET"));
b.push(el.code([
  "UPDATE vehiculos",
  "SET precio = 130000, disponible = 1",
  "WHERE id_vehiculo = 7;",
]));
b.push(el.p("Cada columna de la lista de SET se separa con coma; todas cambian en la misma fila, en la misma sentencia."));
b.push(el.h2("Si el WHERE no coincide con ninguna fila"));
b.push(el.p("Un UPDATE cuyo WHERE no coincide con ninguna fila **no es un error**: el motor simplemente reporta '0 filas actualizadas', y la tabla queda exactamente igual. Es una situación normal (por ejemplo, buscar por un id que no existe), distinta de un error de sintaxis."));
b.push(el.callout("Error común", "Escribir el valor nuevo directamente en SET cuando en realidad se quería una operación relativa al valor actual (`SET precio = 100` en vez de `SET precio = precio - 100` para aplicar un descuento). Antes de escribir el valor, preguntarse: ¿es un valor absoluto nuevo, o depende del valor que ya tenía la fila?"));
b.push(el.callout("Buena práctica", "Antes de ejecutar un UPDATE con una condición compleja, correr primero un SELECT con el MISMO WHERE (`SELECT * FROM vehiculos WHERE id_vehiculo = 2`) para confirmar visualmente qué filas se van a modificar, antes de modificarlas de verdad."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.2 se centra en actualizar datos de UNA sola tabla con la sintaxis UPDATE...SET...WHERE. Revisa que sepas leer un UPDATE y predecir, sin ejecutarlo, cuántas y cuáles filas cambiarían."));

/* ===== 4.2.2 ===== */
b.push(el.h1("4.2.2  El peligro del UPDATE sin WHERE"));
b.push(el.p("WHERE en un UPDATE es **opcional** en la sintaxis — el motor lo acepta perfectamente sin él. Pero omitirlo tiene una consecuencia drástica: **SET se aplica a TODAS las filas de la tabla, sin excepción**. Es, probablemente, el error más costoso que se puede cometer con DML, y por eso el objetivo ITS 4.2 lo señala explícitamente."));
b.push(el.h2("Qué pasa exactamente"));
b.push(el.code([
  "-- Sin WHERE: esto cambia 'disponible' en LOS 8 VEHÍCULOS de AutoPrisma,",
  "-- no solo en el que el autor de la consulta tenía en mente",
  "UPDATE vehiculos",
  "SET disponible = 0;",
]));
b.push(el.table(
  ["disponible", "cuántos vehículos"],
  [["0", "8 (los 8 — todos, incluidos los que sí estaban disponibles antes)"]]
));
b.push(el.p("La intención original pudo haber sido marcar como no disponible solo un vehículo recién vendido — pero al olvidar el WHERE, el UPDATE 'tiene éxito' (no lanza ningún error; sintácticamente es una sentencia perfectamente válida) y sobrescribe el estado de disponibilidad de TODO el inventario. El motor no puede adivinar la intención: solo ejecuta exactamente lo que la sentencia dice."));
b.push(el.callout("Ejemplo cotidiano", "Es como corregir 'a mano alzada' sin apuntar: si el marcador del ejemplo anterior (4.2.1) se pasa por TODA la lista de precios en vez de solo la fila que se quería corregir, se borra y reescribe el precio de cada artículo — incluidos los que estaban bien."));
b.push(el.h2("Por qué no hay una alerta o confirmación"));
b.push(el.p("UPDATE sin WHERE no es un error de sintaxis: gramaticalmente es una sentencia completa y válida (`UPDATE tabla SET columna = valor`), así que el motor no tiene ninguna razón interna para rechazarla o pedir confirmación. La responsabilidad de verificar el alcance de un UPDATE es siempre de quien lo escribe, no del motor."));
b.push(el.h2("Cómo protegerse en la práctica"));
b.push(el.li("1.  **Escribir primero el SELECT equivalente**, con el mismo WHERE que tendrá el UPDATE, y revisar cuántas y cuáles filas devuelve antes de convertirlo en UPDATE."));
b.push(el.li("2.  **Contar las filas afectadas** después de ejecutar (el mensaje 'N filas actualizadas') y comparar ese número con lo esperado — si se esperaban 5 y salieron 8, algo está mal en el WHERE."));
b.push(el.li("3.  **Usar transacciones**, en un motor real (no en este simulador, que no las soporta): envolver el UPDATE entre `BEGIN TRAN` y, según el resultado, `COMMIT` (confirma el cambio) o `ROLLBACK` (lo deshace por completo) — permite verificar el resultado ANTES de que el cambio quede definitivo."));
b.push(el.code([
  "-- Patrón de seguridad en un motor real (SQL Server), NO disponible en este simulador:",
  "BEGIN TRAN;",
  "UPDATE vehiculos SET disponible = 0 WHERE id_vehiculo = 2;",
  "-- revisar el resultado con un SELECT...",
  "COMMIT;   -- si el resultado es correcto",
  "-- ROLLBACK;  -- si algo salió mal, deshace el UPDATE por completo",
]));
b.push(el.p("Este simulador didáctico no implementa transacciones (cada UPDATE se aplica de inmediato y de forma permanente sobre los datos de la actividad) — pero sí garantiza que un UPDATE es **todo o nada**: si alguna fila afectada viola una restricción (NOT NULL, PK, FK), NINGUNA fila se modifica, ni siquiera las que sí eran válidas. Es una protección distinta de las transacciones (que protegen contra cambios ya aplicados pero indeseados), pero relacionada: ambas evitan que la base de datos quede en un estado a medias."));
b.push(el.h2("WHERE sin condición NO es lo mismo que 'sin querer'"));
b.push(el.p("Hay casos legítimos de UPDATE sin WHERE — por ejemplo, reiniciar un contador en todas las filas de una tabla de configuración. La diferencia entre un UPDATE sin WHERE intencional y uno accidental no está en la sintaxis (son idénticos), sino en si quien lo escribió **verificó conscientemente** que quería afectar toda la tabla."));
b.push(el.callout("Error común", "Ejecutar un UPDATE con un WHERE que 'se ve bien' pero en realidad no filtra nada — por ejemplo, una condición con un error de tipeo en el nombre de columna que el motor interpreta de otra forma, o simplemente olvidar la cláusula WHERE por completo al copiar y pegar una sentencia."));
b.push(el.callout("Buena práctica", "Escribir siempre el WHERE de un UPDATE ANTES que el SET, mentalmente (aunque el orden en el código sea SET primero) — decidir primero 'qué filas' y después 'qué cambia', nunca al revés."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.2 pide explícitamente reconocer el riesgo de un UPDATE sin WHERE. Ante cualquier sentencia UPDATE en un examen, lo primero es revisar si tiene WHERE — y si no lo tiene, confirmar que ese alcance total es realmente la intención antes de decidir qué hace la sentencia."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("UPDATE modifica los valores de filas que ya existen; no crea filas nuevas (eso es INSERT) ni las elimina (eso es DELETE, Lección 4.3)."));
b.push(el.li("`UPDATE tabla SET col1 = valor1 [, col2 = valor2...] WHERE condición`: SET indica qué cambia, WHERE indica en cuáles filas."));
b.push(el.li("El WHERE de un UPDATE admite las mismas condiciones que el de un SELECT (comparaciones, AND/OR/NOT, BETWEEN, IN, LIKE...)."));
b.push(el.li("El lado derecho de SET puede ser una expresión que lea el valor actual de la fila (p. ej. `comision_pct = comision_pct + 0.5`), no solo un valor absoluto."));
b.push(el.li("Un UPDATE puede afectar varias filas en una sola sentencia; un WHERE que no coincide con ninguna fila no es un error, solo actualiza 0 filas."));
b.push(el.li("WHERE es OPCIONAL en la sintaxis, pero omitirlo aplica SET a TODAS las filas de la tabla, sin excepción — el motor no lo rechaza ni advierte."));
b.push(el.li("Antes de ejecutar un UPDATE con condición, conviene correr primero el SELECT equivalente para verificar qué filas se van a modificar."));
b.push(el.li("En un motor real, las transacciones (BEGIN TRAN / COMMIT / ROLLBACK) permiten revisar el resultado antes de confirmarlo; este simulador no las implementa, pero sí garantiza que un UPDATE es todo o nada frente a violaciones de restricciones."));

build({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.2 — Actualizar datos (UPDATE)",
  objective: "Objetivo ITS 4.2 · Construir y analizar sentencias UPDATE",
  runningHead: "Unidad 4 · Lección 4.2 — UPDATE",
  intro: "Esta lección enseña a modificar datos que ya existen con UPDATE: la sintaxis SET...WHERE, cómo afectar una o varias filas en una sola sentencia, y — como parte central del objetivo ITS 4.2 — el riesgo real de omitir el WHERE, que aplica el cambio a toda la tabla sin excepción. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los dos temas cuenta con una actividad interactiva donde las sentencias UPDATE se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Escribir sentencias UPDATE con SET y WHERE para modificar una o varias filas de una tabla.",
    "Usar en SET expresiones que dependen del valor actual de la fila, no solo valores absolutos.",
    "Reconocer que WHERE es opcional y que omitirlo afecta TODAS las filas de la tabla.",
    "Aplicar la práctica de verificar con un SELECT equivalente antes de ejecutar un UPDATE.",
    "Explicar el papel de las transacciones (BEGIN TRAN/COMMIT/ROLLBACK) como protección adicional en un motor real.",
  ],
  keywords: [
    { t: "UPDATE", d: "Sentencia DML que modifica los valores de columnas en filas que ya existen." },
    { t: "SET", d: "Cláusula de UPDATE que indica qué columnas cambian y a qué valor." },
    { t: "UPDATE sin WHERE", d: "Aplica el cambio de SET a TODAS las filas de la tabla; válido en sintaxis, pero de alto riesgo si no es intencional." },
    { t: "Transacción (BEGIN TRAN/COMMIT/ROLLBACK)", d: "Mecanismo de un motor real para revisar el efecto de un cambio antes de confirmarlo (COMMIT) o deshacerlo por completo (ROLLBACK)." },
    { t: "Todo o nada", d: "Garantía de este simulador: si una fila afectada por un UPDATE viola una restricción, ninguna fila se modifica." },
  ],
}, b, out);
