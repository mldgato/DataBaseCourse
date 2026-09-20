[curious] Ya conoces el índice clustered y el non-clustered por separado. Este tema cierra la lección con dos cosas: la sintaxis completa de CREATE INDEX, y una guía para decidir, ante un escenario, cuál tipo conviene.

[warmly] La sintaxis completa es esta: CREATE, opcionalmente UNIQUE, opcionalmente CLUSTERED o NONCLUSTERED, la palabra INDEX y el nombre del índice. Luego ON, la tabla y, entre paréntesis, una o varias columnas, cada una con dirección ascendente, que es la de por defecto, o descendente.

UNIQUE, si lo escribes, exige además que no se repitan valores en esa columna. CLUSTERED o NONCLUSTERED elige el tipo, y si no indicas ninguno, el motor usa NONCLUSTERED por defecto. El nombre debe ser único dentro de la base de datos. Ten en cuenta que la palabra CLUSTERED es propia de SQL Server. En MySQL, el índice clustered lo define la clave primaria.

Para eliminar un índice se usa DROP INDEX, con el nombre del índice y la tabla. Por ejemplo, DROP INDEX ix_marca, ON vehiculos.

[warmly] Ahora, la guía de decisión, con tres preguntas. Primera: ¿la columna se usa para dar el orden natural de la tabla, se consulta por rangos o de forma secuencial, o es la clave primaria? Entonces, CLUSTERED. Y recuerda: solo puede haber uno.

Segunda: ¿la columna se filtra, o se une con un JOIN, con frecuencia, pero no necesita definir el orden físico de toda la tabla? Entonces, NONCLUSTERED. Y se pueden crear varios, uno por cada necesidad de búsqueda.

Tercera: ¿la columna casi no se usa en WHERE, en JOIN ni en ORDER BY? Probablemente no necesita ningún índice. El costo en escrituras y en espacio no se justifica.

Veamos un ejemplo completo con AutoPrisma. La tabla de ventas crece constantemente. Se consulta muy seguido por rango de fecha, para los reportes mensuales, y por separado, se filtra por cliente, para el historial de cada uno, y por empleado, para las comisiones de cada vendedor. Entonces, un solo índice clustered sobre la fecha, que define el orden físico y es ideal para rangos. Y dos índices non-clustered adicionales: uno sobre el cliente, y otro sobre el empleado.

Un error común: escribir CREATE INDEX sin CLUSTERED ni NONCLUSTERED, pensando que no se crea ningún índice de verdad. Omitir la palabra clave solo hace que el motor use NONCLUSTERED por defecto. El índice sí se crea.

[softly] Con esto termina la unidad de gestión de objetos con DDL. Ya sabes crear y modificar tablas, vistas, procedimientos, funciones e índices. En la siguiente unidad aprenderás a recuperar datos con SELECT.
