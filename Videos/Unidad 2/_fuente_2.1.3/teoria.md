# 2.1.3 ALTER TABLE: agregar, modificar y eliminar columnas

Ninguna base de datos queda congelada el día que se crea. AutoPrisma puede necesitar, meses después, registrar el color del vehículo, ampliar el tamaño de un campo de texto o eliminar una columna que ya no se usa. Para modificar la estructura de una tabla que ya existe (sin perder los datos que contiene) se usa ALTER TABLE.

## Agregar una columna: ADD

Para añadir una columna nueva a una tabla existente:

ALTER TABLE vehiculosADD color VARCHAR(30);

Observa que en SQL Server no se escribe la palabra COLUMN después de ADD (a diferencia de DROP COLUMN y ALTER COLUMN, donde sí es obligatoria). Las filas que ya existían en vehiculos reciben automáticamente NULL en la columna nueva (a menos que se especifique un valor por DEFAULT), porque el motor no puede adivinar el color de vehículos que ya estaban registrados.

## Eliminar una columna: DROP COLUMN

Para quitar una columna que ya no hace falta:

ALTER TABLE vehiculosDROP COLUMN color;

Esta operación borra la columna y todos sus valores de forma permanente en cada fila de la tabla; el resto de columnas y filas no se ve afectado.

## Modificar una columna existente

Para cambiar el tipo de dato o las restricciones de una columna que ya existe, SQL Server usa ALTER COLUMN (la palabra COLUMN es obligatoria):

ALTER TABLE tablaALTER COLUMN columna NUEVO_TIPO;

Por ejemplo, si vehiculos.modelo se definió como VARCHAR(30) y algunos modelos necesitan más espacio:

ALTER TABLE vehiculosALTER COLUMN modelo VARCHAR(60);

## Eliminar una restricción o clave externa ya existente

ALTER TABLE no solo agrega, modifica o elimina columnas: también es la instrucción que se usa para quitar una restricción que ya está definida en la tabla — por ejemplo, una clave foránea (Lección 1.4/2.1.5) que ya no debe seguir aplicando. La sintaxis en SQL Server es:

ALTER TABLE tablaDROP CONSTRAINT nombre_restriccion;

Para poder escribirla, la restricción necesita un nombre — de ahí la importancia de nombrar las restricciones explícitamente con la palabra clave CONSTRAINT al crearlas (tema 2.1.5), en vez de dejar que el motor les asigne un nombre automático difícil de adivinar después.

Ejemplo cotidiano

ALTER TABLE es como remodelar una casa habitada: se puede agregar un cuarto, ampliar una ventana o tapiar una puerta sin tener que demoler el edificio completo ni desalojar lo que ya vive adentro (los datos). Quitar una restricción es como retirar una reja que ya no hace falta: se desmonta esa pieza puntual, sin tocar el resto de la estructura.

Error común

Intentar eliminar (DROP COLUMN) una columna que todavía es usada por una vista, un procedimiento almacenado o una clave foránea de otra tabla: el motor rechaza el cambio porque rompería esos objetos dependientes. Antes de un DROP COLUMN, hay que revisar qué depende de esa columna.

Buena práctica

Haz un respaldo (Lección 1.6) antes de una modificación estructural importante, y prueba primero el ALTER TABLE contra un entorno de pruebas o una copia de la base. Un cambio de estructura no se deshace con un simple 'deshacer'.

Listo para la certificación

Si el examen pide 'quitar una clave externa' o 'eliminar una restricción', la instrucción base sigue siendo ALTER TABLE — la cláusula que sigue es DROP CONSTRAINT nombre, y la instrucción con la que empieza es siempre ALTER TABLE. Palabras como DELETE FOREIGN KEY o ALTER FOREIGN KEY no son sintaxis válida en SQL Server.
