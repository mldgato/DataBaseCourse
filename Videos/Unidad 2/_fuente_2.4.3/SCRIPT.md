[curious] A diferencia del índice clustered, que es el propio orden de la tabla, un índice non-clustered no reordena físicamente los datos. Es una estructura separada, independiente del orden en que las filas están guardadas. Veamos cómo funciona.

[warmly] Un índice non-clustered guarda, ordenados, los valores de la columna indexada, junto con un localizador de fila: un puntero que indica dónde está la fila real que tiene ese valor. Al buscar por esa columna, el motor primero encuentra el valor dentro del índice, y es rápido, porque está ordenado. Y luego sigue el localizador hasta la fila completa.

Es exactamente el índice alfabético al final de un libro. La palabra normalización no está junto al texto completo del tema. Está en una lista aparte, ordenada, con el número de página donde sí está el contenido. El libro, es decir, la tabla, no se reordena. El índice solo apunta hacia él.

Y como no determina el orden físico de los datos, una misma tabla puede tener varios índices non-clustered a la vez: uno por cada columna, o combinación de columnas, que se consulte con frecuencia.

[warmly] La sintaxis. Escribes CREATE NONCLUSTERED INDEX, el nombre del índice, por ejemplo, ix guion bajo marca, y luego ON, la tabla y, entre paréntesis, la columna. En este caso, la marca de la tabla de vehículos. En MySQL y en Oracle, un CREATE INDEX normal ya crea un índice non-clustered.

También puedes marcarlo como UNIQUE, si quieres que el motor rechace valores repetidos. Por ejemplo, CREATE UNIQUE NONCLUSTERED INDEX sobre el correo de los clientes: dos clientes no podrán compartir el mismo correo.

Y nada impide crear varios sobre la misma tabla, cada uno pensado para acelerar un tipo distinto de búsqueda. En vehículos, uno sobre la marca, otro sobre la sucursal y otro sobre la disponibilidad.

Comparemos los dos tipos. El clustered reordena físicamente los datos, porque es el propio orden de la tabla. El non-clustered no: es una estructura aparte, con punteros. De clustered, una tabla tiene uno como máximo. De non-clustered, varios, sin ese límite. Y en el clustered, la fila ya está ahí; en el non-clustered, se sigue un localizador hasta la fila real.

Un error común: suponer que un non-clustered necesita menos cuidado porque se pueden crear varios. Cada índice adicional sigue teniendo el mismo costo de escritura y de espacio. Crear uno por cada columna, por si acaso, no es una buena práctica.

[softly] En resumen, si algo habla de una estructura separada con punteros a las filas, o dice que se pueden crear varios, es un índice non-clustered. En el siguiente tema veremos cuándo usar cada tipo, y la sintaxis completa de CREATE INDEX.
