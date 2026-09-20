# 2.4.3 Índice non-clustered

A diferencia del índice clustered (tema 2.4.2), un índice non-clustered no reordena físicamente la tabla: es una estructura separada, independiente del orden de los datos.

## Una estructura aparte, con punteros a las filas

Un índice non-clustered guarda, ordenados, los valores de la columna (o columnas) indexadas junto con un localizador de fila (row locator): un puntero que indica dónde está la fila real que tiene ese valor. Al buscar por esa columna, el motor primero encuentra el valor dentro del índice (rápido, porque está ordenado) y luego sigue el localizador hasta la fila completa.

Ejemplo cotidiano

Es exactamente el índice alfabético al final de un libro (tema 2.4.1): la palabra 'normalización' no está junto al texto completo del tema, está en una lista aparte, ordenada, con el número de página donde sí está el contenido. El libro (la tabla) no se reordena; el índice solo apunta hacia él.

## Se permiten varios por tabla

Como un índice non-clustered no determina el orden físico de los datos (a diferencia del clustered), una misma tabla puede tener varios índices non-clustered a la vez — uno por cada columna o combinación de columnas que se consulte con frecuencia.

## Sintaxis

CREATE NONCLUSTERED INDEX ix_marca    ON vehiculos (marca);

También se puede crear un índice sobre varias columnas a la vez, y marcarlo como UNIQUE si se quiere que el motor rechace valores repetidos en esa combinación:

CREATE UNIQUE NONCLUSTERED INDEX ix_email_cliente    ON clientes (email);

Nada impide crear varios índices non-clustered sobre la misma tabla, cada uno pensado para acelerar un tipo distinto de búsqueda:

CREATE NONCLUSTERED INDEX ix_marca ON vehiculos (marca);CREATE NONCLUSTERED INDEX ix_sucursal ON vehiculos (id_sucursal);CREATE NONCLUSTERED INDEX ix_disponible ON vehiculos (disponible);

Índice clustered

Índice non-clustered

¿Reordena físicamente los datos?

Sí — es el propio orden de la tabla.

No — es una estructura aparte con punteros.

¿Cuántos por tabla?

Uno como máximo.

Varios, sin ese límite.

¿Cómo llega hasta la fila completa?

Ya está ahí: la fila vive en ese orden.

Sigue un localizador (row locator) hasta la fila real.

Error común

Suponer que un índice non-clustered necesita menos cuidado porque 'se pueden crear varios'. Cada índice adicional sigue teniendo el mismo costo de escritura y espacio explicado en 2.4.1 — crear uno por cada columna de la tabla 'por si acaso' no es una buena práctica.

Listo para la certificación

Ante cualquier pregunta que mencione 'estructura separada con punteros a las filas' o 'se pueden crear varios', la respuesta es índice non-clustered.
