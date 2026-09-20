[curious] Elegir el tipo de dato no es solo cuestión de que funcione. También afecta al espacio que ocupa la base de datos y a su rendimiento. Un tipo bien elegido ahorra almacenamiento y acelera las consultas.

[warmly] Cada tipo reserva una cantidad de espacio. Un SMALLINT ocupa menos que un BIGINT. Un VARCHAR de cincuenta ocupa menos que un VARCHAR de quinientos mal dimensionado. En una tabla de pocas filas la diferencia es imperceptible. Pero en una de millones de filas, elegir tipos innecesariamente grandes puede significar gigabytes desperdiciados y consultas más lentas.

Para elegir bien, sigue un método de cuatro preguntas. Primera: ¿qué clase de valor es? Texto, número, fecha o sí y no. Eso define la familia del tipo. Segunda: ¿qué rango o tamaño necesita? Un año cabe en un SMALLINT; un nombre, en un VARCHAR de ochenta. Tercera: ¿necesita exactitud? El dinero exige DECIMAL; una medida aproximada admite FLOAT. Y cuarta: elige el tipo más pequeño que cubra con holgura la necesidad, sin quedarte corto.

[warmly] Apliquemos el método a la tabla vehículos de AutoPrisma. El identificador del vehículo, la clave primaria: un entero. La marca y el modelo: texto, VARCHAR de cuarenta, y no pueden quedar vacíos. El año: un SMALLINT. El precio: DECIMAL de diez y dos, por la exactitud monetaria. La sucursal a la que pertenece: un entero, igual que su identificador. Y la disponibilidad: un booleano. Según el motor, será BIT en SQL Server, TINYINT en MySQL, o un NUMBER de un dígito en Oracle.

Fíjate en cada decisión: identificadores enteros, textos en VARCHAR con un tamaño razonable, el año en un SMALLINT, el precio en DECIMAL, y la disponibilidad como booleano. Cada columna con el tipo que mejor la representa.

[softly] Con esto cierras la lección de tipos de datos. En la siguiente lección aprenderás cómo se relacionan las tablas entre sí, con las claves foráneas.
