# 4.3.3 DELETE e integridad referencial

La Lección 1.4 introdujo la integridad referencial: una clave foránea garantiza que su valor siempre apunte a una fila que realmente existe. DELETE respeta esa garantía en el sentido inverso — no se puede eliminar una fila si otra tabla todavía la referencia, porque hacerlo dejaría esa clave foránea apuntando a nada.

## El caso bloqueado

-- La sucursal 1 tiene empleados asignados (id_sucursal = 1)DELETE FROM sucursalesWHERE id_sucursal = 1;-- Error: todavía hay filas en 'empleados' que la referencian-- (empleados.id_sucursal → sucursales.id_sucursal).

Si el motor permitiera este DELETE, las filas de empleados con id_sucursal = 1 quedarían con una clave foránea 'huérfana' — apuntando a una sucursal que ya no existe. Por eso el motor lo rechaza, igual que rechazaría un INSERT (Lección 4.1.3) o un UPDATE (Lección 4.2) que crearan esa misma situación desde el otro lado.

## Cómo eliminar correctamente cuando hay referencias

La solución no es forzar el DELETE, sino resolver primero las filas que dependen de la que se quiere eliminar. Hay dos caminos, según lo que realmente se necesite:

- 1.  Eliminar primero las filas dependientes (de abajo hacia arriba: hijo antes que padre), si esas filas también deben desaparecer.

- 2.  Reasignar la clave foránea de las filas dependientes a otro valor válido (con UPDATE), si esas filas deben conservarse pero con otra referencia.

-- Opción 1: eliminar en cascada, manualmente, de hijo a padreDELETE FROM ventas    WHERE id_vehiculo IN (SELECT id_vehiculo FROM vehiculos WHERE id_sucursal = 1);DELETE FROM vehiculos WHERE id_sucursal = 1;DELETE FROM empleados WHERE id_sucursal = 1;DELETE FROM sucursales WHERE id_sucursal = 1;   -- ahora sí funciona

El orden importa: primero la tabla más 'nieta' (ventas, que depende de vehiculos), después la 'hija' (vehiculos y empleados, que dependen de sucursales), y al final la 'abuela' (sucursales) — exactamente al revés del orden en que se insertarían esas mismas filas (Lección 4.1.3: primero el padre, después el hijo).

Ejemplo cotidiano

Es como cerrar una sucursal física de verdad: no se puede simplemente desaparecer el edificio si todavía hay empleados asignados a ella — primero hay que reubicar o dar de baja a los empleados, y solo entonces cerrar la sucursal.

## ON DELETE CASCADE (mención, no implementado en el simulador)

SQL Server permite declarar una clave foránea con ON DELETE CASCADE: al eliminar la fila padre, el motor elimina automáticamente las filas hijas relacionadas, sin necesidad de hacerlo manualmente en varios DELETE. Es una decisión de diseño que se toma al crear la tabla (CREATE TABLE, Lección 2.1) y que este simulador didáctico no implementa — aquí, toda eliminación en cascada se hace explícitamente, un DELETE a la vez, precisamente para que quede claro qué se está eliminando y en qué orden.

## Transacciones, otra vez

Igual que con UPDATE (Lección 4.2.2), en un motor real conviene envolver una secuencia de varios DELETE relacionados dentro de una transacción (BEGIN TRAN ... COMMIT/ROLLBACK): si algo sale mal a la mitad de la cascada manual, ROLLBACK deshace TODOS los DELETE ya ejecutados en esa transacción, no solo el último.

Error común

Suponer que porque un DELETE 'no dio error de sintaxis' entonces sí eliminó la fila. Un DELETE bloqueado por integridad referencial SÍ lanza un error (visible), pero es fácil no leerlo con cuidado y asumir que la operación se completó.

Buena práctica

Antes de intentar eliminar una fila de una tabla 'padre' (referenciada por otras), revisar primero con un SELECT si existen filas dependientes: SELECT COUNT(*) FROM empleados WHERE id_sucursal = 1 — si el resultado es mayor que 0, hay que resolver esas filas antes.

Listo para la certificación

El objetivo ITS 4.3 pide explícitamente entender la relación entre DELETE y la integridad referencial. Ante un DELETE que falla, la primera pregunta es: ¿qué otra tabla podría estar referenciando esta fila por clave foránea?
