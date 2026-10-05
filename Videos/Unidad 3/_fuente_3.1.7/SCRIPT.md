[warmly] INNER JOIN descarta cualquier fila sin coincidencia. Pero a veces necesitamos justo lo contrario: ver todas las filas de una tabla, tengan o no coincidencia en la otra. Para eso existen LEFT JOIN y RIGHT JOIN.

[warmly] LEFT JOIN conserva todas las filas de la tabla que aparece a la izquierda del JOIN, tengan o no coincidencia en la tabla derecha. Cuando no hay coincidencia, las columnas de la tabla derecha aparecen como NULL.

Veamos un ejemplo. SELECT v punto marca, v punto modelo, ve punto fecha, ve punto precio de venta. FROM vehiculos v. LEFT JOIN ventas ve. ON v punto id del vehículo, igual a, ve punto id del vehículo. Esta consulta muestra todos los vehículos del inventario, incluso los que todavía no se han vendido. Para esos vehículos, la fecha y el precio de venta aparecen como NULL, en lugar de que el vehículo desaparezca del resultado, como pasaría con INNER JOIN.

[warmly] Ahora, RIGHT JOIN. Es exactamente el espejo: conserva todas las filas de la tabla de la derecha, y rellena con NULL las columnas de la tabla izquierda cuando no hay coincidencia. Si escribimos FROM ventas ve, RIGHT JOIN vehiculos v, con la misma condición, obtenemos exactamente el mismo resultado que el LEFT JOIN anterior. Porque intercambiar el orden de las tablas convierte un RIGHT JOIN en un LEFT JOIN. Por eso, en la práctica, casi todos usan LEFT JOIN y evitan RIGHT JOIN, simplemente reordenando las tablas.

Comparemos. En LEFT JOIN, la tabla que conserva todas sus filas es la de la izquierda, la del FROM, y los NULL aparecen en las columnas de la tabla derecha. En RIGHT JOIN, la que conserva todas es la de la derecha, y los NULL aparecen en las columnas de la izquierda.

Una buena práctica: si el objetivo es mostrar todo de una tabla, tenga o no relación, escribe esa tabla primero y usa LEFT JOIN. El resultado es el mismo, pero se lee más natural.

Y una pista para reconocerlo: cuando un enunciado dice mostrar todos los clientes, incluso los que no han comprado nada, esa frase, incluso los que no, es la señal de que necesitas un LEFT JOIN, y no un INNER JOIN.

[softly] En resumen, LEFT conserva la tabla izquierda, RIGHT conserva la derecha, y lo que no coincide se rellena con NULL. En el siguiente tema veremos FULL OUTER JOIN.
