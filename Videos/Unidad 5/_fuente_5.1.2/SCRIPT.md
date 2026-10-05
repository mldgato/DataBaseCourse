[curious] Un error en tiempo de ejecución es distinto de uno de sintaxis. La sentencia está bien escrita y el motor la entiende perfectamente, pero no puede completarse por una razón relacionada con el estado actual de la base de datos: un objeto que ya existe, un objeto que no existe, u otro objeto que todavía depende de él.

[warmly] A diferencia de un error de sintaxis, aquí el motor sí revisa primero el estado real de la base de datos, y solo entonces falla.

Caso uno: el objeto ya existe. Intentamos un CREATE TABLE vehiculos, con su identificador y su marca. La sentencia es perfecta, pero la tabla vehiculos ya existe en AutoPrisma. El motor no puede crear una segunda tabla con el mismo nombre. Lo mismo vale para vistas, procedimientos, funciones e índices: cada objeto necesita un nombre único dentro de su tipo. La solución casi siempre es una de tres: usar otro nombre, eliminar primero el objeto existente con DROP, si de verdad ya no se necesita, o usar ALTER TABLE, si lo que querías era modificar la tabla y no crear otra.

Caso dos: el objeto no existe. Escribimos ALTER TABLE vehiculo, sin la ese final, para agregar la columna garantía en meses. El motor no puede adivinar que querías decir vehiculos. En SQL Server, el mensaje es el doscientos ocho: Invalid object name. El error más frecuente aquí es un nombre mal escrito: un plural olvidado, una letra de más o de menos.

[warmly] Caso tres, el más importante: las dependencias. No puedes eliminar una tabla mientras otra tenga una clave foránea que la referencie, haya filas o no. Es una regla sobre la estructura, no sobre los datos.

Piensa en AutoPrisma. Sucursales es la tabla abuela: empleados y vehículos la referencian, y ventas referencia a vehículos y a empleados. Un DROP TABLE ventas sí funciona, porque nadie la referencia. Pero DROP TABLE vehiculos falla mientras ventas exista, DROP TABLE empleados también, y DROP TABLE sucursales falla mientras empleados y vehículos la referencien.

La solución: eliminar siempre de nieta a abuela. Primero ventas. Después vehículos y empleados. Y al final, sucursales.

Es como tirar los cimientos de un edificio: primero retiras los pisos de arriba, y solo al final tocas la base.

Un error común: creer que un DROP TABLE bloqueado es un error de sintaxis, y revisar comas y paréntesis, cuando la sentencia está perfecta. El problema es de estado, no de forma.

Y una buena práctica: antes de eliminar una tabla, pregúntate qué otras tablas tienen una clave foránea que apunte a ella.

[softly] En resumen, si el motor entendió la sentencia pero no pudo aplicarla, es un error de ejecución: el objeto ya existe, no existe, o tiene dependencias. En la siguiente lección veremos los errores en las consultas de recuperación de datos.
