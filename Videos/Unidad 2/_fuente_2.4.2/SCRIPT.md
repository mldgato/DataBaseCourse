[curious] Existen dos tipos de índice, según cómo se relacionan con el orden físico de los datos: el clustered, o agrupado, y el non-clustered, o no agrupado. En este tema conocerás el primero, que tiene una particularidad que lo distingue de cualquier otro índice.

[warmly] Un índice clustered no es solo una estructura adicional junto a la tabla. Es la forma en que los datos mismos quedan ordenados físicamente en disco, según los valores de la columna que elegiste para el índice. Y como los datos solo pueden estar ordenados físicamente de una manera, una tabla puede tener, como máximo, un solo índice clustered.

Piensa en un directorio telefónico impreso, ordenado alfabéticamente por apellido. Ese orden es el índice clustered del directorio. No puedes tener el mismo directorio físico ordenado por apellido y, al mismo tiempo, por número de teléfono. Tendrías que reimprimirlo completo. Por eso, solo hay un orden físico posible.

Ahora, la relación con la clave primaria. En varios motores, como SQL Server, al definir una clave primaria, el motor crea automáticamente un índice clustered sobre esa columna, si la tabla todavía no tiene uno. En MySQL con InnoDB, la clave primaria siempre funciona como el índice clustered. Tiene sentido: la clave primaria es única y se usa con frecuencia para buscar filas específicas, así que ordenar la tabla por esa columna suele ser una buena elección.

[warmly] La sintaxis es sencilla. Escribes CREATE CLUSTERED INDEX, un nombre para el índice, por ejemplo, ix, guion bajo, id de venta, y luego ON, la tabla y, entre paréntesis, la columna. En este caso, la tabla de ventas y su columna de identificador de venta. La palabra clave CLUSTERED es la que indica este tipo de índice.

Y si intentas crear un segundo índice clustered sobre una tabla que ya tiene uno, el motor rechaza la sentencia. Por ejemplo, si ventas ya tiene un clustered sobre el identificador de venta, y escribes otro sobre la fecha, obtienes un error: la tabla ya tiene un índice clustered. No es un límite arbitrario: es una consecuencia directa de que los datos solo pueden tener un orden físico.

Resumamos con tres preguntas. ¿Cuántos clustered puede tener una tabla? Exactamente uno, o ninguno. ¿Qué determina? El orden físico en que se almacenan los datos. ¿Sobre qué columna suele crearse por defecto? Sobre la clave primaria, en varios motores.

Una buena práctica: elige con cuidado la columna. Suele convenir una que se consulte con frecuencia por rangos o en orden, como una fecha, o un número que crece de forma secuencial, porque el propio orden físico de la tabla favorece ese tipo de consulta.

[softly] En resumen, si algo dice que solo puede haber uno, o que define el orden físico de los datos, es un índice clustered. En el siguiente tema veremos el otro tipo: el non-clustered.
