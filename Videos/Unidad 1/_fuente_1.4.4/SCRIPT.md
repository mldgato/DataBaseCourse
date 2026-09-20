[curious] ¿Qué pasaría si registráramos una venta para un cliente que no existe? Tendríamos una venta huérfana, apuntando a la nada. Declarar una clave foránea no solo conecta las tablas: también activa una protección automática que evita justamente eso. Se llama integridad referencial.

[warmly] La integridad referencial es la regla que garantiza que toda clave foránea apunte a una fila que realmente existe en la tabla padre, o que sea nula, si se permite. Gracias a ella no puede haber datos huérfanos: filas hijas que hacen referencia a un padre inexistente.

Volvamos al guardarropa. No puede existir un ticket para un abrigo que nadie dejó. De la misma forma, la base de datos rechaza registrar una venta para el cliente número noventa y nueve, si ese cliente no existe.

¿Qué protege exactamente? Dos momentos. Primero, al insertar una fila hija: la clave foránea debe corresponder a un padre existente, o la operación se rechaza. Segundo, al borrar o modificar una fila padre que ya tiene hijos: aquí la base de datos aplica la regla que definiste en la relación.

[warmly] Y esa regla se llama ON DELETE. Cuando intentas borrar una fila padre que tiene hijos, hay tres comportamientos posibles. El primero es RESTRICT, o NO ACTION: bloquea el borrado mientras existan filas hijas. Es el comportamiento por defecto y el más seguro. El segundo es CASCADE: borra también, en cascada, todas las filas hijas relacionadas. Es cómodo, pero hay que usarlo con cuidado, porque un solo borrado puede eliminar muchas filas. Y el tercero es SET NULL: conserva las filas hijas, pero deja su clave foránea en nulo, como una venta que ya no sabe a qué cliente pertenece.

Estas opciones se escriben al final de la declaración de la clave foránea, con la misma sintaxis en MySQL, SQL Server y Oracle, con pequeñas variaciones. Por ejemplo, en Oracle no existe RESTRICT como palabra clave; el comportamiento por defecto ya es bloquear.

Un error muy común: intentar borrar un cliente que ya tiene ventas registradas, cuando la relación usa RESTRICT. La base de datos rechaza el borrado, y lo hace para protegerte. La solución: primero borrar o reasignar las ventas del cliente, o definir la acción CASCADE o SET NULL, si el negocio lo justifica.

Y con esto cerramos la lección de relaciones. Ya sabes conectar tablas con claves foráneas, reconocer los tipos de relación, dibujarlas en un diagrama, y protegerlas con integridad referencial.

[softly] En la siguiente lección daremos el paso final del diseño: la normalización, para que cada dato viva en un solo lugar.
