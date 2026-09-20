[curious] No todas las relaciones entre tablas son iguales. Según cuántas filas de una tabla pueden asociarse con cuántas de la otra, existen tres tipos: uno a muchos, uno a uno, y muchos a muchos. Reconocerlos es clave para diseñar bien.

[warmly] La más común es la relación de uno a muchos. Una fila de la tabla A se relaciona con muchas filas de la tabla B, pero cada fila de B se relaciona con una sola de A. En AutoPrisma, una sucursal tiene muchos empleados, pero cada empleado pertenece a una sola sucursal. La clave foránea va en el lado de los muchos: en la tabla empleados. Otros ejemplos: un cliente realiza muchas ventas, y un vehículo puede aparecer en muchas ventas, a lo largo del tiempo.

La relación de uno a uno es poco frecuente. Cada fila de A se relaciona con como máximo una fila de B, y viceversa. Es poco común porque a menudo esos datos podrían estar en la misma tabla. Un ejemplo de la vida real: una persona y su pasaporte. En un sistema, un empleado y su credencial de acceso podrían modelarse así. La clave foránea puede ir en cualquiera de las dos tablas, normalmente en la que depende de la otra.

[warmly] Y la relación de muchos a muchos necesita una tabla puente. Muchas filas de A se relacionan con muchas de B. Por ejemplo, si AutoPrisma tuviera promociones: una promoción puede incluir muchos vehículos, y un vehículo puede estar en muchas promociones. Una relación así no se puede representar con una sola clave foránea. Se resuelve creando una tabla puente, o intermedia, que tiene una clave foránea hacia cada tabla. En este caso, la tabla vehículo promoción guarda el identificador del vehículo y el de la promoción, y su clave primaria es la pareja de ambos: una clave compuesta. Así, una relación de muchos a muchos se convierte en dos relaciones de uno a muchos. Y esta tabla se declara igual en MySQL, SQL Server y Oracle.

Para resumir: en uno a uno, la clave foránea va en una de las dos tablas. En uno a muchos, va en el lado de los muchos. Y en muchos a muchos, se usa una tabla puente con dos claves foráneas.

[softly] En el siguiente tema veremos cómo dibujar estas relaciones en un diagrama entidad-relación.
