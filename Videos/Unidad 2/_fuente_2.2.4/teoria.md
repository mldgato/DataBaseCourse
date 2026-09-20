# 2.2.4 Casos de uso: seguridad y simplificación

Ya se explicaron las dos razones principales para usar vistas (tema 2.2.1); este tema las profundiza con ejemplos concretos de AutoPrisma, para reconocerlas en un escenario del examen.

## Caso 1: limitar columnas por seguridad

El equipo de atención al cliente de AutoPrisma necesita consultar el historial de ventas para responder preguntas de los clientes, pero no debería ver la comisión que gana cada vendedor ni datos internos de empleados. En vez de darles acceso directo a las tablas ventas y empleados, se les da acceso a una vista que solo expone lo necesario:

CREATE VIEW vw_historial_ventas AS    SELECT ve.fecha, c.nombre AS cliente, v.marca, v.modelo, ve.precio_venta    FROM ventas ve    INNER JOIN clientes c ON ve.id_cliente = c.id_cliente    INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo;

Quien consulta vw_historial_ventas nunca ve id_empleado ni comision_pct, aunque esas columnas sí existan en las tablas reales: la vista actúa como una 'ventana' que solo deja ver una parte de la información.

## Caso 2: limitar filas por seguridad

De forma parecida, una vista puede filtrar filas en lugar de columnas. Por ejemplo, una vista que solo muestre las ventas de la sucursal Centro, para que el personal de esa sucursal no vea las cifras de las otras:

CREATE VIEW vw_ventas_centro AS    SELECT ve.id_venta, ve.fecha, ve.precio_venta    FROM ventas ve    INNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculo    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal    WHERE s.nombre = 'AutoPrisma Centro';

## Caso 3: simplificar un reporte que se repite

La gerencia pide, cada mes, el total de ventas y el precio promedio por sucursal. En lugar de que cada persona reescriba el JOIN y el agrupamiento (que se estudiará a fondo en la Unidad 3), se guarda como vista una sola vez:

CREATE VIEW vw_resumen_sucursal AS    SELECT s.nombre AS sucursal, v.marca, v.precio    FROM vehiculos v    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal;

A partir de aquí, cualquier reporte mensual simplemente parte de SELECT * FROM vw_resumen_sucursal, sin que cada persona tenga que reconstruir el cruce entre vehiculos y sucursales.

Caso de uso

¿Qué limita o simplifica la vista?

`vw_historial_ventas`

Oculta columnas internas (comisiones, id_empleado).

`vw_ventas_centro`

Oculta filas de otras sucursales.

`vw_resumen_sucursal`

Evita repetir un JOIN usado en varios reportes.

Buena práctica

Antes de dar acceso directo a una tabla completa, pregúntate: ¿esta persona necesita ver TODAS las columnas y TODAS las filas? Si la respuesta es no, una vista bien diseñada suele ser más segura y más simple que gestionar permisos columna por columna.

Listo para la certificación

Ante un enunciado de examen que describa una necesidad de negocio ('el equipo X no debe ver Y', 'todos necesitan este mismo reporte cada semana'), reconoce si la solución natural es una vista, y por cuál de las dos razones (seguridad o simplificación).
