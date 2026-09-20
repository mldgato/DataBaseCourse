# 2.4.4 Cuándo usar cada uno y sintaxis CREATE INDEX

Con clustered (2.4.2) y non-clustered (2.4.3) ya explicados por separado, este tema cierra la lección con la sintaxis completa de CREATE INDEX y una guía para decidir, ante un escenario, cuál tipo conviene.

## Sintaxis completa

CREATE [UNIQUE] [CLUSTERED | NONCLUSTERED] INDEX nombre_indice    ON tabla (columna1 [ASC|DESC], columna2 [ASC|DESC], ...);

Elemento

Función

`UNIQUE` (opcional)

El índice además exige que no se repitan valores en esa columna (o combinación).

`CLUSTERED` / `NONCLUSTERED`

Elige el tipo. Si no se indica ninguno, el motor lo trata como NONCLUSTERED por defecto.

`nombre_indice`

Nombre del índice; debe ser único dentro de la base de datos.

`ON tabla (columnas)`

Tabla y columna(s) sobre las que se construye el índice, con dirección ASC (por defecto) o DESC.

Para eliminar un índice se usa DROP INDEX, indicando también la tabla:

DROP INDEX ix_marca ON vehiculos;

## Guía de decisión

?  ¿La columna se usa para dar el orden 'natural' de la tabla, se consulta por rangos o secuencialmente, o es la clave primaria? → CLUSTERED (recuerda: solo puede haber uno).

?  ¿La columna se filtra o se une (JOIN) con frecuencia, pero no necesita definir el orden físico de toda la tabla? → NONCLUSTERED (se pueden crear varios, uno por cada necesidad de búsqueda).

?  ¿La columna casi no se usa en WHERE/JOIN/ORDER BY? → Probablemente no necesita ningún índice: el costo en escrituras y espacio no se justifica.

## Ejemplo completo con AutoPrisma

La tabla ventas crece constantemente. Se consulta muy seguido por rango de fecha (reportes mensuales) y, por separado, se filtra por id_cliente (historial de un cliente) y por id_empleado (comisiones de un vendedor):

-- Un solo índice clustered: define el orden físico, ideal para rangos de fechaCREATE CLUSTERED INDEX ix_ventas_fecha    ON ventas (fecha);-- Índices non-clustered adicionales, uno por cada búsqueda frecuenteCREATE NONCLUSTERED INDEX ix_ventas_cliente    ON ventas (id_cliente);CREATE NONCLUSTERED INDEX ix_ventas_empleado    ON ventas (id_empleado);

Error común

Escribir CREATE INDEX sin CLUSTERED ni NONCLUSTERED pensando que no se crea ningún índice 'de verdad'. Omitir la palabra clave simplemente hace que el motor use NONCLUSTERED por defecto — el índice sí se crea.

Listo para la certificación

El objetivo ITS 2.4 pide, dado un escenario, elegir entre clustered y non-clustered, y conocer la sintaxis de CREATE INDEX. Practica leyendo la descripción de una necesidad de negocio (qué tan seguido se consulta una columna, si define el orden de la tabla o no) y decidiendo el tipo de índice antes de ver la sintaxis.
