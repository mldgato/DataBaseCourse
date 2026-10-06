[curious] Tres sentencias distintas eliminan datos en SQL, y es fácil confundirlas porque las tres quitan cosas. Pero actúan a niveles completamente diferentes: filas específicas, todos los datos, o la tabla entera.

[warmly] Empecemos con DELETE. Elimina filas específicas, o todas si no usas WHERE. Admite WHERE, y la tabla sigue existiendo, con las filas que quedaron. Es DML, porque modifica datos fila por fila, sin tocar la estructura.

Después, TRUNCATE TABLE. Elimina todas las filas de una vez. No admite WHERE, así que no puedes elegir cuáles. La tabla sigue existiendo, pero vacía. Es DDL.

Y por último, DROP TABLE. Elimina la tabla completa: filas y estructura. No admite WHERE. Y la tabla deja de existir: después de un DROP, ni siquiera puedes hacer un SELECT sobre ella. También es DDL.

[warmly] Veámoslo con las ventas de AutoPrisma. DELETE FROM ventas, WHERE precio de venta menor que ciento cuarenta y cinco mil: quita solo algunas filas. TRUNCATE TABLE ventas: vacía toda la tabla, pero la tabla sigue existiendo. DROP TABLE ventas: elimina la tabla por completo.

Es como un archivero. DELETE es sacar algunas carpetas específicas. TRUNCATE es vaciar el archivero completo, pero dejarlo en su lugar, listo para usarse de nuevo. Y DROP es deshacerte del archivero entero.

[warmly] ¿Cuándo usar cada una? Si necesitas quitar solo algunas filas que cumplen una condición, usa DELETE con WHERE. Si necesitas vaciar toda la tabla, pero conservarla para seguir usándola, usa TRUNCATE. Y si ya no necesitas ni la tabla ni su estructura, usa DROP.

Hay una diferencia práctica adicional. En una tabla real muy grande, TRUNCATE suele ser mucho más rápido que un DELETE sin WHERE, porque no revisa fila por fila. Y ninguna de las dos puede completarse si otra tabla todavía tiene filas que referencian, por clave foránea, las que intentas quitar. Eso lo veremos en el siguiente tema.

Un error común: usar DROP TABLE cuando en realidad querías vaciar la tabla, o quitar solo algunas filas. DROP es especialmente delicado, porque para recuperar la estructura tendrías que volver a crear la tabla entera con CREATE TABLE.

Y una buena práctica: si la duda es quiero vaciar la tabla pero seguir usándola, la respuesta casi siempre es TRUNCATE, no DROP y volver a crear la tabla. Es más simple y no arriesgas perder las restricciones, como claves primarias o foráneas, que habría que declarar de nuevo.

[softly] En resumen, DELETE quita filas con WHERE, TRUNCATE vacía la tabla y DROP la elimina por completo. En el siguiente tema veremos qué pasa cuando otras tablas dependen de las filas que quieres eliminar.
