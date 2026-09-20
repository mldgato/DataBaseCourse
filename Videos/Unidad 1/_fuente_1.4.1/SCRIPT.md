[curious] En la lección uno punto uno aprendiste a repartir la información en varias tablas para no repetir datos. Pero si las tablas están separadas, ¿cómo se vuelven a relacionar? La respuesta es la clave foránea: el mecanismo que enlaza una tabla con otra.

[warmly] Una clave foránea, en inglés foreign key, o FK, es una columna que apunta a la clave primaria de otra tabla. Guarda el identificador de una fila que vive en esa otra tabla, y así crea un enlace entre ambas. En AutoPrisma, la tabla ventas no repite los datos del vehículo: solo guarda su identificador, que es una clave foránea hacia la clave primaria de la tabla vehículos. Del mismo modo, el cliente de la venta apunta a la tabla clientes, y el empleado, a la tabla empleados.

Piensa en el guardarropa. Cuando dejas tu abrigo, te dan un ticket con un número. Ese número no es el abrigo: es una referencia al perchero donde cuelga. La clave foránea es ese ticket: no guarda el vehículo, guarda el número que permite encontrarlo en su tabla.

Ahora, dos nombres importantes. A la tabla que contiene la clave primaria referenciada se le llama tabla padre. A la que contiene la clave foránea, tabla hija. En el enlace de ventas hacia vehículos, vehículos es la tabla padre, y ventas es la hija.

[warmly] ¿Cómo se declara en SQL? Al crear la tabla hija, se indica con FOREIGN KEY, seguido de la columna entre paréntesis, y la palabra REFERENCES, con la tabla padre y su clave primaria. Por ejemplo, la tabla ventas declara tres claves foráneas: una hacia vehículos, otra hacia clientes y otra hacia empleados. Esta sintaxis es la misma en MySQL, SQL Server y Oracle. Eso sí, en MySQL la tabla debe usar el motor InnoDB para que la relación se respete.

Un error común: que la clave foránea y la clave primaria que referencia tengan tipos de dato distintos, o que la columna referenciada no sea clave primaria ni única. Una clave foránea siempre debe apuntar a una columna que identifique de forma única una fila en la tabla padre.

[softly] En el siguiente tema veremos los distintos tipos de relación entre tablas.
