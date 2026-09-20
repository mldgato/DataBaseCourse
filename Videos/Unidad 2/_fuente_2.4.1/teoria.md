# 2.4.1 ¿Qué es un índice y por qué acelera las búsquedas?

Hasta ahora, cada SELECT sobre una tabla de AutoPrisma se ha resuelto revisando sus filas. Mientras las tablas son pequeñas, esto no se nota; pero conforme una tabla como ventas crece a miles o millones de filas, cada búsqueda que revisa fila por fila (lo que se llama un table scan) se vuelve cada vez más lenta. Un índice es la estructura que resuelve este problema.

## Definición

Un índice es una estructura adicional, guardada junto a una tabla, construida a partir de una o varias de sus columnas, cuyo único propósito es acelerar la recuperación de datos. Internamente, la mayoría de los motores organiza un índice como un árbol B (B-tree): una estructura ordenada que permite encontrar un valor específico sin tener que revisar todas las filas una por una.

Ejemplo cotidiano

Un índice de base de datos funciona igual que el índice alfabético al final de un libro. Si buscas el tema 'claves foráneas' sin índice, tendrías que hojear el libro completo, página por página. Con el índice, buscas la palabra, encuentras el número de página y vas directo ahí. La tabla es el libro; el índice es esa lista ordenada al final.

## Ejemplo con AutoPrisma

Buscar un cliente por su nombre en la tabla clientes sin ningún índice obliga al motor a revisar cada fila, comparando el nombre de cada una contra lo buscado:

SELECT id_cliente, nombre, emailFROM clientesWHERE nombre = 'Luis Toc';

Con pocas filas (como en los ejemplos de este curso) la diferencia es imperceptible. Pero en la tabla ventas de una concesionaria real, con años de historial, un índice sobre las columnas que se filtran con frecuencia (por ejemplo, fecha o id_cliente) puede ser la diferencia entre una consulta instantánea y una que tarda varios segundos.

## El costo de un índice: no es gratis

Un índice acelera las lecturas (SELECT), pero tiene un costo:

1.  Espacio de almacenamiento: el índice es una estructura adicional que ocupa espacio en disco, aparte de los datos de la tabla.

2.  Costo en escrituras: cada vez que se inserta, actualiza o elimina una fila, el motor también debe actualizar todos los índices de esa tabla para que sigan reflejando los datos correctos. Más índices significa más trabajo en cada INSERT/UPDATE/DELETE.

Por eso, la decisión de crear un índice no es 'entre más, mejor': se crean sobre las columnas que realmente se consultan con frecuencia (en WHERE, JOIN u ORDER BY), no sobre todas las columnas de una tabla.

Sin índice sobre la columna

Con índice sobre la columna

Buscar por esa columna (WHERE)

Revisa todas las filas (table scan).

Encuentra la fila directamente, sin revisar todas.

Insertar una fila nueva

Solo escribe la fila.

Escribe la fila y además actualiza el índice.

Espacio en disco

Solo el de los datos.

El de los datos más el de la estructura del índice.

Error común

Pensar que agregar un índice a cada columna de cada tabla siempre mejora el desempeño. En realidad, cada índice adicional hace más lentas las operaciones de escritura (INSERT/UPDATE/DELETE) y ocupa más espacio; los índices se agregan de forma selectiva, sobre las columnas que de verdad se usan para filtrar o unir datos con frecuencia.

Listo para la certificación

El objetivo ITS 2.4 pide elegir entre índices clustered y non-clustered 'dado un escenario'. Antes de eso, ten claro el concepto base: un índice existe para acelerar la recuperación de datos, a cambio de espacio y de un pequeño costo en cada escritura.
