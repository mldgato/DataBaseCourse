# 1.4.2 Tipos de relación: 1:1, 1:N y N:M

No todas las relaciones entre tablas son iguales. Según cuántas filas de una tabla pueden asociarse con cuántas de la otra, existen tres tipos. Reconocerlos es clave para diseñar bien.

## Uno a muchos (1:N) — la más común

Una fila de la tabla A se relaciona con muchas filas de la tabla B, pero cada fila de B se relaciona con una sola de A. En AutoPrisma, una sucursal tiene muchos empleados, pero cada empleado pertenece a una sucursal. La clave foránea va en el lado 'muchos': empleados.id_sucursal.

Otros ejemplos 1:N: un cliente realiza muchas ventas; un vehículo puede aparecer en muchas ventas (a lo largo del tiempo).

## Uno a uno (1:1) — poco frecuente

Cada fila de A se relaciona con como máximo una fila de B, y viceversa. Es poco común, porque a menudo esos datos podrían estar en la misma tabla. Ejemplo de la vida real: una persona y su pasaporte. En un sistema, un empleado y su credencial de acceso podrían modelarse 1:1. La clave foránea puede ir en cualquiera de las dos tablas (normalmente en la que 'depende' de la otra).

## Muchos a muchos (N:M) — necesita una tabla puente

Muchas filas de A se relacionan con muchas de B. Por ejemplo, si AutoPrisma tuviera promociones: una promoción puede incluir muchos vehículos, y un vehículo puede estar en muchas promociones. Una relación N:M no se puede representar con una sola clave foránea; se resuelve creando una tabla puente (o intermedia) que tiene una clave foránea hacia cada tabla:

CREATE TABLE vehiculo_promocion (    id_vehiculo  INTEGER,    id_promocion INTEGER,    PRIMARY KEY (id_vehiculo, id_promocion),    FOREIGN KEY (id_vehiculo)  REFERENCES vehiculos(id_vehiculo),    FOREIGN KEY (id_promocion) REFERENCES promociones(id_promocion));

Así, una relación N:M se convierte en dos relaciones 1:N a través de la tabla puente, cuya clave primaria suele ser compuesta (Lección 1.2).

Tipo

Significado

Cómo se implementa

Ejemplo AutoPrisma

1:1

Una fila ↔ una fila

Clave foránea en una de las dos tablas

Empleado ↔ credencial

1:N

Una fila ↔ muchas filas

Clave foránea en el lado 'muchos'

Sucursal → empleados

N:M

Muchas ↔ muchas

Tabla puente con dos claves foráneas

Vehículos ↔ promociones
