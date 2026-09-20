# 1.2.3 Claves compuestas (compound)

A veces ninguna columna por sí sola identifica una fila, pero la combinación de dos o más columnas sí lo hace. A esa clave primaria formada por varias columnas se le llama clave compuesta o *compound key*.

## Un ejemplo trabajado

Imagina que AutoPrisma amplía su modelo con una tabla detalle_venta, que registra cada vehículo incluido en una venta (porque una venta podría incluir más de un vehículo). La tabla se ve así:

id_venta

id_vehiculo

precio_linea

1

1

142000

1

7

133000

2

3

148000

Observa: id_venta se repite (la venta 1 tiene dos líneas) y id_vehiculo también podría repetirse en otras ventas. Ninguna de las dos columnas es única por sí sola. Pero la combinación (id_venta, id_vehiculo) no se repite nunca: no tiene sentido registrar dos veces el mismo vehículo en la misma venta. Por eso, la clave primaria es la pareja de columnas:

CREATE TABLE detalle_venta (    id_venta     INTEGER,    id_vehiculo  INTEGER,    precio_linea DECIMAL(10,2),    PRIMARY KEY (id_venta, id_vehiculo));

La regla de unicidad se aplica ahora a la combinación: puede repetirse un id_venta y puede repetirse un id_vehiculo, pero la pareja concreta (1, 7) solo puede aparecer una vez.

Relación con otros temas

Las claves compuestas aparecen con frecuencia en las llamadas “tablas puente”, que resuelven relaciones de muchos a muchos (Lección 1.4). Sus columnas suelen ser, además, claves foráneas hacia las tablas originales.

¿Cuándo evitarlas? Las claves compuestas son correctas, pero pueden volverse incómodas cuando otras tablas necesitan referenciarlas (habría que repetir todas sus columnas). Por eso, muchos diseñadores prefieren añadir una clave sustituta (id_detalle) y dejar la combinación como restricción UNIQUE. Ambas soluciones son válidas; la elección depende del contexto.
