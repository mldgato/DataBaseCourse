[curious] Ninguna base de datos queda congelada el día que se crea. AutoPrisma puede necesitar, meses después, registrar el color de los vehículos, ampliar un campo de texto, o eliminar una columna que ya no se usa. ¿Cómo cambiar la estructura de una tabla que ya existe, sin perder los datos? Con ALTER TABLE.

[warmly] Es como remodelar una casa habitada: puedes agregar un cuarto o tapiar una puerta, sin demoler el edificio ni desalojar a quienes viven adentro. Aquí, los que viven adentro son los datos.

Primera operación: agregar una columna con ADD. Escribimos ALTER TABLE vehiculos, y en la siguiente línea, ADD color VARCHAR de treinta caracteres. Fíjate que en SQL Server no se escribe la palabra COLUMN después de ADD. Las filas que ya existían reciben automáticamente NULL en la columna nueva, porque el motor no puede adivinar el color de vehículos ya registrados, a menos que especifiques un valor con la palabra DEFAULT.

Segunda operación: eliminar una columna con DROP COLUMN. ALTER TABLE vehiculos, DROP COLUMN color. Esto borra la columna y todos sus valores, de forma permanente. Las demás columnas y filas no se ven afectadas.

[warmly] Tercera operación: modificar una columna existente, por ejemplo, para cambiar su tipo de dato. En SQL Server se usa ALTER COLUMN, y aquí la palabra COLUMN sí es obligatoria. Por ejemplo, si el modelo de un vehículo necesita más espacio, escribimos ALTER TABLE vehiculos, ALTER COLUMN modelo VARCHAR de sesenta.

Y una cuarta operación: quitar una restricción que ya existe, como una clave foránea. La instrucción sigue siendo ALTER TABLE, seguida de DROP, la palabra constreint, que en inglés significa restricción, y el nombre de la restricción. Pero DELETE FOREIGN KEY o ALTER FOREIGN KEY no existen en SQL Server.

Para quitar una restricción necesitas su nombre. Por eso conviene nombrarlas al crearlas, con la palabra constreint, en lugar de dejar que el motor les asigne uno difícil de adivinar.

Un error común: intentar eliminar una columna que todavía es usada por una vista, un procedimiento almacenado, o una clave foránea de otra tabla. El motor rechaza el cambio, porque rompería esos objetos. Antes de un DROP COLUMN, revisa qué depende de esa columna.

Y una buena práctica: haz un respaldo antes de una modificación estructural importante, y prueba primero en una copia. Un cambio de estructura no se deshace con un simple deshacer.

[softly] En resumen, ALTER TABLE agrega, elimina y modifica columnas, y también quita restricciones, sin perder los datos. En el siguiente tema veremos tres formas de quitar datos o tablas: DROP, TRUNCATE y DELETE.
