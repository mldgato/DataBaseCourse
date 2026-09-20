[curious] Ya conoces las tres formas normales, cada una por separado. Ahora vamos a reunirlas. Partiremos de una tabla completamente desordenada, y la llevaremos, en tres pasos, hasta un diseño limpio.

[warmly] Este es el punto de partida: una única tabla llamada ventas todo, que mezcla en una sola fila la venta, el cliente, la sucursal y hasta varios vehículos en una misma celda. Por ejemplo, la venta uno: la cliente María Gómez, con su correo electrónico; los vehículos, Corolla y Sentra, juntos en una sola celda; la sucursal Centro, de Guatemala. Todo en un solo lugar, y todo mezclado.

El primer paso: aplicar la primera forma normal. La celda de vehículos guarda una lista, así que se separa un vehículo por fila, para que cada celda tenga un solo valor. Ahora la venta uno ocupa dos filas: una con el Corolla y otra con el Sentra.

[warmly] El segundo paso: aplicar la segunda forma normal. Al haber varias filas por venta, la clave se vuelve compuesta: el número de venta más el vehículo. Y aquí aparecen las dependencias parciales. Los datos que dependen solo de la venta, como el cliente y la sucursal, se separan de los que dependen del vehículo. Nace entonces una tabla de detalle, y se separan las tablas de ventas, de clientes y de vehículos.

El tercer paso: aplicar la tercera forma normal. La ciudad de la sucursal depende de la sucursal, no de la venta. Es una dependencia transitiva. Se mueve entonces a la tabla de sucursales.

[warmly] Y el resultado es el diseño limpio que ya conoces. Una tabla de clientes, con su clave primaria, nombre y correo. Una de sucursales, con nombre y ciudad. Una de vehículos, con modelo y su sucursal como clave foránea. Una de ventas, con el cliente y la fecha. Y una tabla de detalle de venta, con la clave compuesta formada por la venta y el vehículo.

Ahora cada hecho se guarda una sola vez, las anomalías desaparecen, y las tablas se conectan por claves foráneas, tal como vimos en la lección anterior. Nada de esto depende de un motor: aplica igual en MySQL, SQL Server y Oracle.

Con esto cierras la lección de normalización, y también todo el diseño de tablas: sabes qué guardar, cómo relacionarlo y cómo organizarlo sin repetir.

[softly] Solo falta un tema: proteger todo eso. En la siguiente lección hablaremos de la protección de los datos.
