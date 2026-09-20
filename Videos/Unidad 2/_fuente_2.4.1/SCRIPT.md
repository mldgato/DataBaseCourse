[curious] Hasta ahora, cada SELECT sobre una tabla de AutoPrisma se ha resuelto revisando sus filas. Mientras las tablas son pequeñas, no se nota. Pero cuando una tabla como ventas crece a miles, o a millones de filas, cada búsqueda que revisa fila por fila se vuelve cada vez más lenta. A ese recorrido completo se le llama, en inglés, table scan. Y la estructura que resuelve este problema se llama índice.

[warmly] Un índice es una estructura adicional, guardada junto a una tabla, construida a partir de una o varias de sus columnas, cuyo único propósito es acelerar la recuperación de datos. Internamente, la mayoría de los motores lo organiza como un árbol B: una estructura ordenada que permite encontrar un valor específico sin revisar todas las filas una por una.

Piensa en el índice alfabético al final de un libro. Si buscas el tema claves foráneas sin índice, tendrías que hojear el libro página por página. Con el índice, buscas la palabra, encuentras el número de página, y vas directo ahí. La tabla es el libro, y el índice es esa lista ordenada al final.

Veamos un caso de AutoPrisma. Buscar un cliente por su nombre, sin ningún índice, obliga al motor a revisar cada fila. Con pocas filas, la diferencia es imperceptible. Pero en la tabla de ventas de una concesionaria real, con años de historial, un índice sobre las columnas que se filtran con frecuencia, como la fecha o el cliente, puede ser la diferencia entre una consulta instantánea y una que tarda varios segundos.

[warmly] Pero un índice no es gratis. Acelera las lecturas, con un costo doble. Primero, espacio de almacenamiento: es una estructura adicional que ocupa espacio en disco, aparte de los datos. Segundo, costo en las escrituras: cada vez que insertas, actualizas o eliminas una fila, el motor también debe actualizar todos los índices de esa tabla. Más índices significa más trabajo en cada INSERT, UPDATE y DELETE.

Comparémoslo. Al buscar, sin índice se revisan todas las filas; con índice, se encuentra la fila directamente. Al insertar, sin índice solo se escribe la fila; con índice, también se actualiza el índice. Y en espacio, sin índice solo ocupan los datos; con índice, los datos más la estructura.

Por eso, la decisión no es entre más, mejor. Un error común es pensar que agregar un índice a cada columna siempre mejora el desempeño. En realidad, cada índice adicional hace más lentas las escrituras y ocupa más espacio. Los índices se crean de forma selectiva, sobre las columnas que de verdad se usan en WHERE, en JOIN o en ORDER BY.

[softly] En resumen, un índice existe para acelerar la recuperación de datos, a cambio de espacio y de un pequeño costo en cada escritura. En el siguiente tema conocerás el primer tipo: el índice clustered.
