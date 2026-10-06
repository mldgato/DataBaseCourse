[curious] Una clave foránea garantiza que su valor siempre apunte a una fila que realmente existe. DELETE respeta esa garantía en sentido inverso: no puedes eliminar una fila si otra tabla todavía la referencia, porque dejarías esa clave foránea apuntando a nada.

[warmly] Veamos el caso bloqueado. La sucursal uno tiene empleados asignados. Si escribes DELETE FROM sucursales, WHERE identificador de sucursal igual a uno, el motor responde con un error: todavía hay filas en empleados que la referencian.

Si lo permitiera, esos empleados quedarían con una clave foránea huérfana, apuntando a una sucursal que ya no existe. Por eso lo rechaza, igual que rechazaría un INSERT o un UPDATE que crearan esa misma situación desde el otro lado.

[warmly] La solución no es forzar el DELETE, sino resolver primero las filas que dependen de la que quieres eliminar. Hay dos caminos. Eliminar primero las filas dependientes, el hijo antes que el padre, si esas filas también deben desaparecer. O reasignar su clave foránea a otro valor válido, con un UPDATE, si deben conservarse.

Veamos el primer camino, una eliminación en cascada manual. Primero, DELETE FROM ventas de los vehículos de la sucursal uno. Segundo, DELETE FROM vehículos de esa sucursal. Tercero, DELETE FROM empleados de esa sucursal. Y al final, ahora sí, DELETE FROM sucursales.

El orden importa: primero la tabla más nieta, ventas; después las hijas, vehículos y empleados; y al final la abuela, sucursales. Es exactamente al revés del orden de inserción, donde primero va el padre y después el hijo.

Es como cerrar una sucursal física de verdad. No puedes desaparecer el edificio si todavía hay empleados asignados: primero los reubicas o das de baja, y solo entonces cierras la sucursal.

[warmly] Una mención: SQL Server permite declarar una clave foránea con ON DELETE CASCADE, y entonces el motor elimina solo las filas hijas. Es una decisión de diseño al crear la tabla, y el simulador del curso no la implementa: aquí cada eliminación es explícita, para que veas qué se elimina y en qué orden. Y en un motor real, conviene envolver esa cascada en una transacción, para poder deshacerla toda con ROLLBACK si algo falla.

Un error común es suponer que un DELETE eliminó la fila solo porque no vio un error de sintaxis. Uno bloqueado por integridad referencial sí lanza un error visible, pero es fácil no leerlo con cuidado.

Y una buena práctica: antes de eliminar una fila de una tabla padre, revisa con un SELECT COUNT si existen filas dependientes. Si el resultado es mayor que cero, resuélvelas primero.

[softly] En resumen, no puedes eliminar una fila referenciada: elimina primero a los hijos, o reasígnalos. Con esto cerramos la Unidad cuatro. En la siguiente aprenderás a identificar y corregir errores en tus sentencias.
