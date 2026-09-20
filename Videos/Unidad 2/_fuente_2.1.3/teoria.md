# 2.1.3 ALTER TABLE: agregar, modificar y eliminar columnas

Ninguna base de datos queda congelada el día que se crea. AutoPrisma puede necesitar, meses después, registrar el color del vehículo, ampliar el tamaño de un campo de texto o eliminar una columna que ya no se usa. Para modificar la estructura de una tabla que ya existe (sin perder los datos que contiene) se usa ALTER TABLE.

## Agregar una columna: ADD COLUMN

Para añadir una columna nueva a una tabla existente:

ALTER TABLE vehiculosADD COLUMN color VARCHAR(30);

Las filas que ya existían en vehiculos reciben automáticamente NULL en la columna nueva (a menos que se especifique un valor por DEFAULT), porque el motor no puede adivinar el color de vehículos que ya estaban registrados.

## Eliminar una columna: DROP COLUMN

Para quitar una columna que ya no hace falta:

ALTER TABLE vehiculosDROP COLUMN color;

Esta operación borra la columna y todos sus valores de forma permanente en cada fila de la tabla; el resto de columnas y filas no se ve afectado.

## Modificar una columna existente

Para cambiar el tipo de dato o las restricciones de una columna que ya existe, ANSI SQL usa ALTER COLUMN, aunque en la práctica cada motor tiene su propia variante de sintaxis:

Motor

Sintaxis típica para modificar una columna

ANSI SQL / SQL Server

`ALTER TABLE t ALTER COLUMN col nuevo_tipo;`

MySQL

`ALTER TABLE t MODIFY COLUMN col nuevo_tipo;`

Oracle

`ALTER TABLE t MODIFY col nuevo_tipo;`

Por ejemplo, si vehiculos.modelo se definió como VARCHAR(30) y algunos modelos necesitan más espacio:

ALTER TABLE vehiculosALTER COLUMN modelo VARCHAR(60);

## Eliminar una restricción o clave externa ya existente

ALTER TABLE no solo agrega, modifica o elimina columnas: también es la instrucción que se usa para quitar una restricción que ya está definida en la tabla — por ejemplo, una clave foránea (Lección 1.4/2.1.5) que ya no debe seguir aplicando. La sintaxis ANSI general es:

ALTER TABLE tablaDROP CONSTRAINT nombre_restriccion;

Y en motores como MySQL, para el caso específico de una clave foránea, existe además la variante DROP FOREIGN KEY:

ALTER TABLE vehiculosDROP FOREIGN KEY fk_vehiculos_sucursal;

Para poder escribir cualquiera de las dos, la restricción necesita un nombre — de ahí la importancia de nombrar las restricciones explícitamente con la palabra clave CONSTRAINT al crearlas (tema 2.1.5), en vez de dejar que el motor les asigne un nombre automático difícil de adivinar después.

Ejemplo cotidiano

ALTER TABLE es como remodelar una casa habitada: se puede agregar un cuarto, ampliar una ventana o tapiar una puerta sin tener que demoler el edificio completo ni desalojar lo que ya vive adentro (los datos). Quitar una restricción es como retirar una reja que ya no hace falta: se desmonta esa pieza puntual, sin tocar el resto de la estructura.

Error común

Intentar eliminar (DROP COLUMN) una columna que todavía es usada por una vista, un procedimiento almacenado o una clave foránea de otra tabla: el motor rechaza el cambio porque rompería esos objetos dependientes. Antes de un DROP COLUMN, hay que revisar qué depende de esa columna.

Buena práctica

Haz un respaldo (Lección 1.6) antes de una modificación estructural importante, y prueba primero el ALTER TABLE contra un entorno de pruebas o una copia de la base. Un cambio de estructura no se deshace con un simple 'deshacer'.

Listo para la certificación

Si el examen pide 'quitar una clave externa' o 'eliminar una restricción', la instrucción base sigue siendo ALTER TABLE — la variación es la cláusula que sigue (DROP CONSTRAINT / DROP FOREIGN KEY), no la instrucción con la que empieza. Palabras como DELETE FOREIGN KEY o ALTER FOREIGN KEY no son sintaxis válida en ningún motor.
