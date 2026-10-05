[warmly] Hasta ahora, cada SELECT ha leído una sola tabla. Pero la información de AutoPrisma vive repartida en varias tablas relacionadas: un vehículo pertenece a una sucursal, y una venta involucra un vehículo, un cliente y un empleado. JOIN es la operación que combina filas de dos o más tablas relacionadas en un solo resultado.

[warmly] Empecemos con INNER JOIN: solo las coincidencias. Combina las filas de dos tablas únicamente cuando existe una coincidencia entre ellas, según la condición indicada en ON. Si una fila no tiene ninguna correspondiente en la otra tabla, esa fila no aparece en el resultado.

Veamos un ejemplo. SELECT v punto marca, v punto modelo, s punto nombre AS sucursal. FROM vehiculos v. INNER JOIN sucursales s. ON v punto id de sucursal, igual a, s punto id de sucursal. Cada vehículo aparece junto al nombre de su sucursal.

Es como cruzar dos listas de invitados: una tiene nombres y otra tiene qué mesa les toca. Un INNER JOIN solo muestra a quienes aparecen en ambas listas.

[warmly] Veamos la anatomía del JOIN. FROM vehiculos v es la tabla izquierda, con su alias v. INNER JOIN sucursales s es la tabla derecha, con su alias s. Y ON es la condición de coincidencia: la clave foránea de una tabla contra la clave primaria de la otra. Los alias no son obligatorios, pero se vuelven casi indispensables con más de una tabla: permiten escribir v punto marca, en vez de vehiculos punto marca, y son obligatorios cuando dos tablas comparten un nombre de columna.

Un JOIN no se limita a dos tablas. Se pueden encadenar varios INNER JOIN. Por ejemplo, desde ventas, unimos clientes por el id del cliente, y vehículos por el id del vehículo. Así, cada venta muestra su fecha, el nombre del cliente, la marca, el modelo y el precio de venta.

Un error común: olvidar la cláusula ON. Sin ella, el motor no sabe cómo relacionar las filas y la consulta falla. O peor, en algunos motores produce un producto cartesiano accidental, con muchas más filas de las esperadas.

[softly] En resumen, INNER JOIN devuelve solo las coincidencias, ON dice cómo relacionar las tablas, y se pueden encadenar tantas como haga falta. En el siguiente tema veremos LEFT y RIGHT JOIN.
