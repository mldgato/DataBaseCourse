# 2.1.4 DROP TABLE, y su diferencia con TRUNCATE y DELETE

Existen tres comandos que, a primera vista, parecen 'lo mismo': todos hacen que una tabla se quede sin datos. Pero su alcance es muy distinto, y confundirlos es uno de los errores más costosos que se pueden cometer contra una base de datos en producción.

## DROP TABLE: elimina la tabla completa

DROP TABLE borra la tabla por completo: su estructura (columnas, tipos, restricciones) y todos sus datos desaparecen del catálogo de la base de datos. Después de un DROP, la tabla ya no existe; para volver a tenerla hay que ejecutar un CREATE TABLE nuevo y, si se quieren recuperar los datos, restaurarlos desde un respaldo.

DROP TABLE promociones;

## TRUNCATE TABLE: vacía la tabla, mantiene su estructura

TRUNCATE TABLE elimina todas las filas de una tabla de un solo golpe, pero conserva la tabla, sus columnas y sus restricciones: la tabla queda vacía, lista para recibir datos nuevos, sin necesidad de volver a crearla.

TRUNCATE TABLE promociones;

## DELETE: borra filas, con o sin condición

DELETE (que se estudia a fondo en la Unidad 4) borra filas de una tabla usando DML, no DDL. A diferencia de TRUNCATE, admite una cláusula WHERE para borrar solo algunas filas, y su ejecución es fila por fila (más lenta en tablas grandes), pero también más flexible.

DELETE FROM promociones WHERE descuento_pct < 5;

Comando

Qué elimina

¿Admite WHERE?

¿Sigue existiendo la tabla?

DROP TABLE

La tabla completa: estructura + datos

No aplica

No

TRUNCATE TABLE

Todas las filas

No

Sí, vacía

DELETE

Las filas indicadas (o todas, si no hay WHERE)

Sí

Sí

Ejemplo cotidiano

DROP TABLE es como demoler un archivero completo, mueble incluido. TRUNCATE es vaciar todas las carpetas del archivero pero dejarlo en su lugar, listo para usarse. DELETE es sacar una a una solo las carpetas que cumplen cierto criterio.

Error común

Ejecutar DROP TABLE pensando que solo se borrarán los datos (como haría un DELETE), y descubrir después que la tabla y su definición ya no existen. Es uno de los comandos más peligrosos del lenguaje DDL: no pide confirmación y, salvo que exista un respaldo, no se puede deshacer.

Listo para la certificación

El examen espera que reconozcas la diferencia exacta entre DROP, TRUNCATE y DELETE frente a un escenario descrito en palabras ('quiero vaciar la tabla pero seguir usándola', 'quiero eliminar solo las ventas de 2023', etc.) y elijas el comando correcto.
