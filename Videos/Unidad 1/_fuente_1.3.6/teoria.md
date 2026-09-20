# 1.3.6 Impacto en el almacenamiento y elección del tipo correcto

Elegir el tipo de dato no es solo cuestión de que “funcione”: también afecta al espacio que ocupa la base de datos y a su rendimiento. Un tipo bien elegido ahorra almacenamiento y acelera las consultas.

## El impacto del almacenamiento

Cada tipo reserva una cantidad de espacio. Un SMALLINT ocupa menos que un BIGINT; un VARCHAR(50) ocupa menos que un VARCHAR(500) mal dimensionado. En una tabla de pocas filas la diferencia es imperceptible, pero en una de millones de filas, elegir tipos innecesariamente grandes puede significar gigabytes desperdiciados y consultas más lentas.

## Un método para elegir el tipo

1.  ¿Qué clase de valor es? Texto, número, fecha o sí/no. Eso define la familia de tipo.

2.  ¿Qué rango o tamaño necesita? Un año cabe en SMALLINT; un nombre, en VARCHAR(80).

3.  ¿Necesita exactitud? El dinero exige DECIMAL; una medida aproximada admite FLOAT.

4.  Elige el tipo más pequeño que cubra con holgura la necesidad, sin quedarse corto.

## Escenario resuelto: los tipos de la tabla vehiculos

Aplicando el método a la tabla vehiculos de AutoPrisma, los tipos adecuados serían:

CREATE TABLE vehiculos (    id_vehiculo  INTEGER       PRIMARY KEY,    marca        VARCHAR(40)   NOT NULL,    modelo       VARCHAR(40)   NOT NULL,    anio         SMALLINT,    precio       DECIMAL(10,2),    id_sucursal  INTEGER,    disponible   BOOLEAN);

Fíjate en cada decisión: identificadores en INTEGER, textos en VARCHAR con un tamaño razonable, el año en SMALLINT, el precio en DECIMAL para exactitud monetaria y la disponibilidad en BOOLEAN. Cada columna con el tipo que mejor la representa.

Actividad interactiva

Tema 1.3.6 — el alumno elige el tipo de dato adecuado para cada columna de una tabla nueva, aplicando el método.
