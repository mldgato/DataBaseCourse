# 1.4.4 Integridad referencial: evitar datos huérfanos

Declarar claves foráneas no solo conecta tablas: también activa una protección automática llamada integridad referencial, que impide que los enlaces queden rotos.

## ¿Qué es la integridad referencial?

La integridad referencial es la regla que garantiza que toda clave foránea apunte a una fila que realmente existe en la tabla padre (o que sea NULL si se permite). Gracias a ella, no puede haber datos huérfanos: filas hijas que referencian a un padre inexistente.

Ejemplo cotidiano

No puede existir un ticket de guardarropa para un abrigo que nadie dejó. Del mismo modo, la base de datos rechaza registrar una venta con id_cliente = 99 si no existe el cliente 99.

## Qué protege, en la práctica

- Al insertar una fila hija: la clave foránea debe corresponder a un padre existente, o la operación se rechaza.

- Al borrar o modificar una fila padre que tiene hijos: la base de datos aplica la regla definida en la relación (ver abajo).

## Qué hacer al borrar el padre: ON DELETE

Cuando intentas borrar una fila padre que tiene hijos, se aplica la acción configurada en la clave foránea:

Acción

Qué hace al borrar el padre

RESTRICT / NO ACTION

Bloquea el borrado mientras existan filas hijas (comportamiento por defecto y más seguro).

CASCADE

Borra también, en cascada, las filas hijas relacionadas.

SET NULL

Conserva las filas hijas pero deja su clave foránea en NULL.

Error común

Intentar borrar una fila padre que aún tiene hijos (por ejemplo, borrar un cliente con ventas registradas) cuando la relación usa RESTRICT: la base de datos rechaza el borrado. Primero hay que borrar o reasignar los hijos, o definir la acción CASCADE/SET NULL según convenga.

Actividad interactiva

Tema 1.4.4 — el alumno decide qué ocurre en distintos escenarios de inserción y borrado, y relaciona cada acción ON DELETE con su efecto.
