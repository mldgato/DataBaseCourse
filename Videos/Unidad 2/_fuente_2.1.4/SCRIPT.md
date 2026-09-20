[curious] Hay tres comandos que, a primera vista, parecen lo mismo: todos hacen que una tabla se quede sin datos. Pero su alcance es muy distinto, y confundirlos es uno de los errores más costosos que se pueden cometer en una base de datos en producción. Se llaman DROP TABLE, TRUNCATE TABLE y DELETE.

[warmly] Para entenderlos, imagina un archivero lleno de carpetas. DROP TABLE es demoler el archivero completo, mueble incluido. TRUNCATE es vaciar todas las carpetas, pero dejar el archivero en su lugar, listo para usarse. Y DELETE es sacar, una a una, solo las carpetas que cumplen cierto criterio.

Empecemos por DROP TABLE. Este comando borra la tabla por completo: su estructura, es decir, las columnas, los tipos y las restricciones, y también todos sus datos. Desaparece del catálogo de la base de datos. Escribimos DROP TABLE promociones, y la tabla promociones deja de existir. Para volver a tenerla, hay que ejecutar un CREATE TABLE nuevo y, si quieres recuperar los datos, restaurarlos desde un respaldo.

Sigamos con TRUNCATE TABLE. Elimina todas las filas de una tabla de un solo golpe, pero conserva la tabla, sus columnas y sus restricciones. La tabla queda vacía, lista para recibir datos nuevos, sin necesidad de crearla otra vez. Escribimos TRUNCATE TABLE promociones. No admite una condición: siempre vacía todo.

[warmly] Y por último, DELETE. Se estudia a fondo en la unidad de manipulación de datos, porque forma parte del lenguaje DML, no del DDL. A diferencia de TRUNCATE, admite una cláusula WHERE para borrar solo algunas filas. Por ejemplo: DELETE FROM promociones WHERE el descuento sea menor que cinco. Su ejecución es fila por fila, así que en tablas grandes es más lenta, pero también es mucho más flexible.

Veamos la comparación. DROP TABLE elimina la tabla completa, estructura y datos, no admite WHERE, y después la tabla ya no existe. TRUNCATE TABLE elimina todas las filas, tampoco admite WHERE, y la tabla sigue existiendo, vacía. DELETE elimina las filas indicadas, o todas si no escribes WHERE, sí admite WHERE, y la tabla sigue existiendo.

Ahora, la pregunta de siempre: ¿cuál uso? Si quieres vaciar la tabla pero seguir usándola, TRUNCATE. Si quieres eliminar solo las ventas de un año, DELETE con su condición. Y si la tabla ya no hace falta en absoluto, DROP TABLE.

Un error común: ejecutar DROP TABLE pensando que solo se borrarán los datos, como haría un DELETE, y descubrir después que la tabla y su definición ya no existen. Es uno de los comandos más peligrosos del lenguaje: no pide confirmación y, salvo que exista un respaldo, no se puede deshacer. Por eso, antes de un DROP o un TRUNCATE, confirma dos veces en qué base de datos estás.

[softly] En resumen: DROP borra la tabla, TRUNCATE vacía la tabla, y DELETE borra las filas que tú elijas. En el siguiente tema veremos cómo definir claves y restricciones desde el momento en que creas una tabla.
