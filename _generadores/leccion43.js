const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 4.3.1 ===== */
b.push(el.h1("4.3.1  DELETE con WHERE"));
b.push(el.p("INSERT agrega filas, UPDATE modifica filas que ya existen; **DELETE** las elimina por completo. Es la tercera y última operación DML del objetivo ITS 4, y también la más definitiva: una fila eliminada con DELETE desaparece de la tabla."));
b.push(el.h2("Sintaxis"));
b.push(el.code([
  "DELETE FROM <tabla>",
  "WHERE <condición>;",
]));
b.push(el.p("A diferencia de UPDATE, DELETE no tiene SET (no hay valores que cambiar, solo filas que desaparecen). El WHERE funciona exactamente igual que en SELECT y UPDATE: admite comparaciones, AND/OR/NOT, BETWEEN, IN, LIKE, todo lo aprendido desde la Lección 3.2."));
b.push(el.code([
  "-- Eliminar una venta específica",
  "DELETE FROM ventas",
  "WHERE id_venta = 4;",
]));
b.push(el.p("El motor confirma con un mensaje ('1 fila eliminada de...'), igual que INSERT y UPDATE confirman cuántas filas afectaron."));
b.push(el.h2("DELETE puede eliminar varias filas a la vez"));
b.push(el.code([
  "-- Eliminar todas las ventas por debajo de 145000",
  "DELETE FROM ventas",
  "WHERE precio_venta < 145000;",
]));
b.push(el.table(
  ["id_venta", "precio_venta (antes)", "¿se elimina?"],
  [
    ["1", "142000", "Sí"],
    ["2", "148000", "No"],
    ["3", "205000", "No"],
    ["4", "133000", "Sí"],
    ["5", "141000", "Sí"],
  ]
));
b.push(el.p("De las 5 ventas de AutoPrisma, 3 cumplen la condición y se eliminan; las otras 2 (con `precio_venta` de 148000 y 205000) permanecen intactas."));
b.push(el.callout("Ejemplo cotidiano", "Es como depurar un archivero: se revisa cada carpeta contra un criterio (¿tiene más de 5 años? ¿pertenece a un cliente dado de baja?) y se retiran del archivero solo las que cumplen — las demás se quedan donde están."));
b.push(el.h2("Si el WHERE no coincide con ninguna fila"));
b.push(el.p("Igual que con UPDATE, un DELETE cuyo WHERE no coincide con ninguna fila no es un error: el motor reporta '0 filas eliminadas' y la tabla queda intacta."));
b.push(el.callout("Error común", "Confundir DELETE con DROP o TRUNCATE (tema 4.3.2): DELETE elimina FILAS (la tabla sigue existiendo, vacía o no); DROP elimina la TABLA completa (estructura incluida)."));
b.push(el.callout("Buena práctica", "Igual que con UPDATE (Lección 4.2), antes de ejecutar un DELETE con una condición, correr primero el SELECT equivalente con el mismo WHERE para confirmar qué filas se eliminarían."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.3 se centra en DELETE de una sola tabla con WHERE. Practica leer una sentencia DELETE y predecir, sin ejecutarla, cuántas y cuáles filas desaparecerían."));

/* ===== 4.3.2 ===== */
b.push(el.h1("4.3.2  DELETE vs. TRUNCATE vs. DROP"));
b.push(el.p("Tres sentencias distintas eliminan datos en SQL, y es fácil confundirlas porque las tres 'quitan cosas' — pero actúan a niveles completamente diferentes: filas, todos los datos, o la tabla entera."));
b.push(el.h2("Comparación"));
b.push(el.table(
  ["Sentencia", "Qué elimina", "Admite WHERE", "¿La tabla sigue existiendo?", "Tipo"],
  [
    ["DELETE FROM tabla [WHERE...]", "Filas específicas (o todas, sin WHERE)", "Sí", "Sí, con las filas que quedaron", "DML"],
    ["TRUNCATE TABLE tabla", "TODAS las filas de una vez", "No", "Sí, vacía", "DDL"],
    ["DROP TABLE tabla", "La tabla completa (filas + estructura)", "No", "No — deja de existir", "DDL"],
  ]
));
b.push(el.p("DELETE es DML (modifica datos) precisamente porque puede filtrar con WHERE, fila por fila, sin tocar la estructura. TRUNCATE y DROP son DDL (Lección 2.1): TRUNCATE vacía la tabla de un solo golpe (sin poder elegir filas), DROP la elimina por completo, estructura incluida — después de un DROP, ni siquiera se puede hacer `SELECT * FROM tabla`, porque la tabla ya no existe."));
b.push(el.code([
  "DELETE FROM ventas WHERE precio_venta < 145000;  -- quita solo algunas filas",
  "TRUNCATE TABLE ventas;                            -- vacía TODA la tabla, la tabla sigue existiendo",
  "DROP TABLE ventas;                                -- elimina la tabla por completo",
]));
b.push(el.h2("¿Cuándo usar cada una?"));
b.push(el.table(
  ["Necesito...", "Uso"],
  [
    ["Quitar solo algunas filas que cumplen una condición", "DELETE ... WHERE"],
    ["Vaciar toda la tabla, pero conservarla para seguir usándola", "TRUNCATE TABLE"],
    ["Eliminar la tabla por completo (ya no se necesita ni la estructura)", "DROP TABLE"],
  ]
));
b.push(el.callout("Ejemplo cotidiano", "DELETE es sacar algunas carpetas específicas de un archivero; TRUNCATE es vaciar el archivero completo pero dejarlo en su lugar, listo para volver a usarse; DROP es deshacerse del archivero entero."));
b.push(el.h2("Diferencia práctica adicional: velocidad e integridad referencial"));
b.push(el.p("Sobre una tabla real muy grande, TRUNCATE suele ser mucho más rápido que un DELETE sin WHERE (que técnicamente también elimina todas las filas), porque TRUNCATE no revisa fila por fila — de ahí que el objetivo ITS lo trate como una alternativa cuando se necesita vaciar TODA una tabla, no solo un subconjunto. En este simulador didáctico, ambas operaciones tienen el mismo costo (no hay diferencia de rendimiento real que demostrar), pero SÍ comparten una restricción real: ninguna de las dos puede completarse si otra tabla todavía tiene filas que referencian, por clave foránea, las filas que se intentan quitar — tema que se profundiza en 4.3.3."));
b.push(el.callout("Error común", "Usar DROP TABLE cuando en realidad se quería vaciar la tabla (TRUNCATE) o quitar solo algunas filas (DELETE). DROP es irreversible en un sentido adicional: hay que volver a crear la tabla entera con CREATE TABLE (Lección 2.1) para recuperar la estructura."));
b.push(el.callout("Buena práctica", "Si la duda es 'quiero vaciar la tabla pero seguir usándola', la respuesta casi siempre es TRUNCATE, no DROP + CREATE TABLE de nuevo — es más simple y no arriesga perder restricciones (PK, FK, NOT NULL) que había que volver a declarar."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.3 espera que se distinga con claridad DELETE (DML, con WHERE, elimina filas) de TRUNCATE y DROP (DDL, sin WHERE, actúan sobre toda la tabla o la tabla misma)."));

/* ===== 4.3.3 ===== */
b.push(el.h1("4.3.3  DELETE e integridad referencial"));
b.push(el.p("La Lección 1.4 introdujo la integridad referencial: una clave foránea garantiza que su valor siempre apunte a una fila que realmente existe. DELETE respeta esa garantía en el sentido inverso — **no se puede eliminar una fila si otra tabla todavía la referencia**, porque hacerlo dejaría esa clave foránea apuntando a nada."));
b.push(el.h2("El caso bloqueado"));
b.push(el.code([
  "-- La sucursal 1 tiene empleados asignados (id_sucursal = 1)",
  "DELETE FROM sucursales",
  "WHERE id_sucursal = 1;",
  "-- Error: todavía hay filas en 'empleados' que la referencian",
  "-- (empleados.id_sucursal → sucursales.id_sucursal).",
]));
b.push(el.p("Si el motor permitiera este DELETE, las filas de `empleados` con `id_sucursal = 1` quedarían con una clave foránea 'huérfana' — apuntando a una sucursal que ya no existe. Por eso el motor lo rechaza, igual que rechazaría un INSERT (Lección 4.1.3) o un UPDATE (Lección 4.2) que crearan esa misma situación desde el otro lado."));
b.push(el.h2("Cómo eliminar correctamente cuando hay referencias"));
b.push(el.p("La solución no es forzar el DELETE, sino resolver primero las filas que dependen de la que se quiere eliminar. Hay dos caminos, según lo que realmente se necesite:"));
b.push(el.li("1.  **Eliminar primero las filas dependientes** (de abajo hacia arriba: hijo antes que padre), si esas filas también deben desaparecer."));
b.push(el.li("2.  **Reasignar la clave foránea de las filas dependientes** a otro valor válido (con UPDATE), si esas filas deben conservarse pero con otra referencia."));
b.push(el.code([
  "-- Opción 1: eliminar en cascada, manualmente, de hijo a padre",
  "DELETE FROM ventas    WHERE id_vehiculo IN (SELECT id_vehiculo FROM vehiculos WHERE id_sucursal = 1);",
  "DELETE FROM vehiculos WHERE id_sucursal = 1;",
  "DELETE FROM empleados WHERE id_sucursal = 1;",
  "DELETE FROM sucursales WHERE id_sucursal = 1;   -- ahora sí funciona",
]));
b.push(el.p("El orden importa: primero la tabla más 'nieta' (`ventas`, que depende de `vehiculos`), después la 'hija' (`vehiculos` y `empleados`, que dependen de `sucursales`), y al final la 'abuela' (`sucursales`) — exactamente al revés del orden en que se insertarían esas mismas filas (Lección 4.1.3: primero el padre, después el hijo)."));
b.push(el.callout("Ejemplo cotidiano", "Es como cerrar una sucursal física de verdad: no se puede simplemente desaparecer el edificio si todavía hay empleados asignados a ella — primero hay que reubicar o dar de baja a los empleados, y solo entonces cerrar la sucursal."));
b.push(el.h2("ON DELETE CASCADE (mención, no implementado en el simulador)"));
b.push(el.p("Un motor real (SQL Server, MySQL) permite declarar una clave foránea con `ON DELETE CASCADE`: al eliminar la fila padre, el motor elimina automáticamente las filas hijas relacionadas, sin necesidad de hacerlo manualmente en varios DELETE. Es una decisión de diseño que se toma al crear la tabla (`CREATE TABLE`, Lección 2.1) y que este simulador didáctico no implementa — aquí, toda eliminación en cascada se hace explícitamente, un DELETE a la vez, precisamente para que quede claro qué se está eliminando y en qué orden."));
b.push(el.h2("Transacciones, otra vez"));
b.push(el.p("Igual que con UPDATE (Lección 4.2.2), en un motor real conviene envolver una secuencia de varios DELETE relacionados dentro de una transacción (`BEGIN TRAN` ... `COMMIT`/`ROLLBACK`): si algo sale mal a la mitad de la cascada manual, `ROLLBACK` deshace TODOS los DELETE ya ejecutados en esa transacción, no solo el último."));
b.push(el.callout("Error común", "Suponer que porque un DELETE 'no dio error de sintaxis' entonces sí eliminó la fila. Un DELETE bloqueado por integridad referencial SÍ lanza un error (visible), pero es fácil no leerlo con cuidado y asumir que la operación se completó."));
b.push(el.callout("Buena práctica", "Antes de intentar eliminar una fila de una tabla 'padre' (referenciada por otras), revisar primero con un SELECT si existen filas dependientes: `SELECT COUNT(*) FROM empleados WHERE id_sucursal = 1` — si el resultado es mayor que 0, hay que resolver esas filas antes."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 4.3 pide explícitamente entender la relación entre DELETE y la integridad referencial. Ante un DELETE que falla, la primera pregunta es: ¿qué otra tabla podría estar referenciando esta fila por clave foránea?"));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("DELETE FROM tabla [WHERE condición] elimina filas que ya existen; sin SET (no hay valores que cambiar, solo filas que desaparecen)."));
b.push(el.li("El WHERE de DELETE admite las mismas condiciones que SELECT y UPDATE; sin WHERE, elimina TODAS las filas de la tabla."));
b.push(el.li("Un WHERE que no coincide con ninguna fila no es un error: solo elimina 0 filas."));
b.push(el.li("DELETE (DML, con WHERE, quita filas) es distinto de TRUNCATE (DDL, vacía toda la tabla de un golpe) y de DROP (DDL, elimina la tabla por completo, estructura incluida)."));
b.push(el.li("No se puede eliminar una fila si otra tabla todavía la referencia por clave foránea — el motor lo rechaza para proteger la integridad referencial."));
b.push(el.li("Para eliminar una fila 'padre' con dependientes, hay que resolver primero las filas 'hijas' (eliminarlas o reasignar su FK), en orden de abajo hacia arriba — al revés del orden de INSERT."));
b.push(el.li("Un motor real permite ON DELETE CASCADE para automatizar la eliminación en cascada; este simulador la exige explícita, un DELETE a la vez."));

build({
  unit: "Unidad 4 · Manipulación de Datos con DML",
  title: "Lección 4.3 — Eliminar datos (DELETE)",
  objective: "Objetivo ITS 4.3 · Construir y analizar sentencias DELETE",
  runningHead: "Unidad 4 · Lección 4.3 — DELETE",
  intro: "Esta lección cierra la Unidad 4 (Manipulación de Datos con DML) enseñando a eliminar filas con DELETE: su sintaxis WHERE, en qué se diferencia de TRUNCATE y DROP, y — como parte central del objetivo ITS 4.3 — su relación con la integridad referencial, que impide eliminar una fila mientras otra tabla la siga referenciando por clave foránea. Todos los ejemplos usan la concesionaria AutoPrisma, y cada uno de los tres temas cuenta con una actividad interactiva donde las sentencias DELETE se escriben y se ejecutan de verdad, con resultados reales.",
  objectives: [
    "Escribir sentencias DELETE con WHERE para eliminar una o varias filas de una tabla.",
    "Reconocer que WHERE es opcional y que omitirlo elimina TODAS las filas de la tabla.",
    "Distinguir DELETE de TRUNCATE TABLE y de DROP TABLE, y elegir la correcta según la necesidad.",
    "Explicar por qué el motor rechaza un DELETE que dejaría una clave foránea huérfana.",
    "Resolver un DELETE bloqueado, eliminando o reasignando primero las filas dependientes en el orden correcto.",
  ],
  keywords: [
    { t: "DELETE", d: "Sentencia DML que elimina filas de una tabla; admite WHERE para elegir cuáles." },
    { t: "TRUNCATE TABLE", d: "Sentencia DDL que vacía TODAS las filas de una tabla de un solo golpe; la tabla sigue existiendo." },
    { t: "DROP TABLE", d: "Sentencia DDL que elimina la tabla por completo, estructura incluida." },
    { t: "Fila huérfana", d: "Una fila cuya clave foránea apunta a una fila que ya no existe — lo que la integridad referencial impide." },
    { t: "ON DELETE CASCADE", d: "Opción de un motor real (no implementada en este simulador) que elimina automáticamente las filas hijas al eliminar la fila padre." },
  ],
}, b, out);
