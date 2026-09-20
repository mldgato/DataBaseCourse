[curious] Ya sabes que las vistas sirven para dos cosas: seguridad y simplificación. Ahora veamos tres casos concretos de AutoPrisma, para que aprendas a reconocer cuándo una vista es la solución natural.

[warmly] Caso uno: limitar columnas por seguridad. El equipo de atención al cliente necesita consultar el historial de ventas para responder a los clientes, pero no debería ver la comisión de cada vendedor, ni datos internos de los empleados. En vez de darles acceso directo a las tablas de ventas y empleados, se les da acceso a una vista que solo muestra lo necesario: la fecha, el cliente, la marca, el modelo y el precio de venta.

Quien consulta esa vista nunca ve el vendedor ni la comisión, aunque esas columnas sí existan en las tablas reales. La vista actúa como una ventana que solo deja ver una parte de la información.

Caso dos: limitar filas por seguridad. De forma parecida, una vista puede filtrar filas en lugar de columnas. Por ejemplo, una vista que solo muestre las ventas de la sucursal Centro, con un WHERE sobre el nombre de la sucursal. Así, el personal de esa sucursal no ve las cifras de las otras.

[warmly] Caso tres: simplificar un reporte que se repite. La gerencia pide, cada mes, un reporte por sucursal. En lugar de que cada persona reescriba el JOIN entre vehículos y sucursales, se guarda como vista una sola vez, con el nombre de la sucursal, la marca y el precio. A partir de ahí, cualquier reporte mensual parte simplemente de SELECT asterisco FROM esa vista, sin reconstruir el cruce.

Resumamos los tres casos. La vista de historial de ventas oculta columnas internas. La vista de ventas de la sucursal Centro oculta filas de otras sucursales. Y la vista de resumen por sucursal evita repetir un JOIN usado en varios reportes. Los dos primeros son casos de seguridad; el tercero, de simplificación.

Y una buena práctica: antes de dar acceso directo a una tabla completa, pregúntate si esa persona necesita ver todas las columnas y todas las filas. Si la respuesta es no, una vista bien diseñada suele ser más segura y más simple que gestionar permisos columna por columna.

[softly] Con esto cerramos la lección de vistas. En la siguiente lección conocerás otro objeto muy útil: los procedimientos almacenados y las funciones.
