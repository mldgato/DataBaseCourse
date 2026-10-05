# 3.1.7 LEFT JOIN y RIGHT JOIN

INNER JOIN (tema 3.1.6) descarta cualquier fila sin coincidencia. A veces, sin embargo, es exactamente lo contrario lo que se necesita: ver TODAS las filas de una tabla, tengan o no coincidencia en la otra. Para eso existen LEFT JOIN y RIGHT JOIN.

## LEFT JOIN: todas las filas de la tabla izquierda

LEFT JOIN (o LEFT OUTER JOIN) conserva todas las filas de la tabla que aparece a la izquierda del JOIN, tengan o no coincidencia en la tabla derecha. Cuando no hay coincidencia, las columnas de la tabla derecha aparecen como NULL.

SELECT v.marca, v.modelo, ve.fecha, ve.precio_ventaFROM vehiculos vLEFT JOIN ventas ve ON v.id_vehiculo = ve.id_vehiculo;

Esta consulta muestra a todos los vehículos del inventario, incluso los que todavía no se han vendido — para esos vehículos, fecha y precio_venta aparecen como NULL, en lugar de que el vehículo simplemente desaparezca del resultado (como pasaría con INNER JOIN).

## RIGHT JOIN: todas las filas de la tabla derecha

RIGHT JOIN es exactamente el espejo de LEFT JOIN: conserva todas las filas de la tabla de la derecha, y rellena con NULL las columnas de la tabla izquierda cuando no hay coincidencia.

SELECT v.marca, v.modelo, ve.fecha, ve.precio_ventaFROM ventas veRIGHT JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;

Nótese que esta consulta produce exactamente el mismo resultado que el LEFT JOIN anterior — porque intercambiar RIGHT JOIN con las tablas en el orden opuesto es equivalente a un LEFT JOIN. Por eso, en la práctica, la mayoría de las personas usa casi siempre LEFT JOIN y evita RIGHT JOIN, simplemente reordenando las tablas.

LEFT JOIN

RIGHT JOIN

¿Qué tabla conserva TODAS sus filas?

La de la izquierda (FROM).

La de la derecha (JOIN).

¿Dónde aparecen los NULL?

En las columnas de la tabla derecha, si no hay coincidencia.

En las columnas de la tabla izquierda, si no hay coincidencia.

Buena práctica

Si el objetivo es 'mostrar todo de la tabla X, tenga o no relación', casi siempre es más claro escribir esa tabla primero (FROM) y usar LEFT JOIN, en vez de escribirla después y usar RIGHT JOIN — el resultado es el mismo, pero se lee más natural.

Listo para la certificación

Ante un enunciado como 'mostrar TODOS los clientes, incluso los que no han comprado nada', la palabra clave 'incluso los que no...' es la señal de que se necesita LEFT JOIN (o RIGHT JOIN, según el orden de las tablas), no INNER JOIN.
