# 3.1.6 INNER JOIN

Hasta ahora, cada SELECT ha leído una sola tabla. Pero la información de AutoPrisma vive repartida en varias tablas relacionadas (Unidad 1): un vehículo pertenece a una sucursal, una venta involucra un vehículo, un cliente y un empleado. JOIN es la operación que combina filas de dos (o más) tablas relacionadas en un solo resultado.

## INNER JOIN: solo las coincidencias

INNER JOIN combina las filas de dos tablas únicamente cuando existe una coincidencia entre ellas, según la condición indicada en ON. Si una fila de una tabla no tiene ninguna fila correspondiente en la otra, esa fila no aparece en el resultado.

SELECT v.marca, v.modelo, s.nombre AS sucursalFROM vehiculos vINNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal;

Ejemplo cotidiano

Es como cruzar dos listas de invitados para una fiesta: una lista tiene nombres y otra tiene qué mesa les toca. Un INNER JOIN solo muestra a quienes aparecen en AMBAS listas — si alguien está en una lista pero no en la otra, no sale en el cruce.

## Anatomía de un JOIN

Parte

Función

`FROM vehiculos v`

Tabla izquierda del JOIN, con su alias `v`.

`INNER JOIN sucursales s`

Tabla derecha del JOIN, con su alias `s`.

`ON v.id_sucursal = s.id_sucursal`

Condición de coincidencia: la clave foránea de una tabla contra la clave primaria de la otra.

Los alias (v, s) no son obligatorios, pero se vuelven casi indispensables en cuanto hay más de una tabla: permiten escribir v.marca en vez de vehiculos.marca, y son obligatorios cuando dos tablas comparten un nombre de columna (como id_sucursal aquí).

## Combinar tres tablas

Un JOIN no se limita a dos tablas: se pueden encadenar varios INNER JOIN para combinar tantas tablas relacionadas como haga falta.

SELECT ve.fecha, c.nombre AS cliente, v.marca, v.modelo, ve.precio_ventaFROM ventas veINNER JOIN clientes c ON ve.id_cliente = c.id_clienteINNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;

Error común

Olvidar la cláusula ON. Sin ON, el motor no sabe cómo relacionar las filas de ambas tablas y la consulta falla (o, en motores que sí lo permiten sin condición, produce un CROSS JOIN accidental — tema 3.1.9 — con muchas más filas de las esperadas).

Listo para la certificación

INNER JOIN es la base de todos los demás tipos de JOIN de esta lección. Practica identificar, en un enunciado, cuál es la clave foránea y cuál la clave primaria que deben coincidir en el ON.
