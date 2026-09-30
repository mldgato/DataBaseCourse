# 1.6.4 Roles: para qué sirven

Otorgar permisos uno por uno a decenas de usuarios es tedioso y propenso a errores. Los roles resuelven ese problema.

## ¿Qué es un rol?

Un rol es un conjunto de permisos con un nombre. En lugar de otorgar cada permiso a cada usuario, se otorgan los permisos al rol una sola vez y luego se asigna el rol a los usuarios que lo necesiten.

Ejemplo cotidiano

Un rol es como un puesto de trabajo. En vez de decidir permiso por permiso para cada persona, defines el puesto "vendedor" con ciertos accesos y se los das a todos los vendedores de golpe. Si cambian los accesos del puesto, los cambias una vez.

-- 1. Crear el rolCREATE ROLE rol_vendedor;-- 2. Darle permisos una sola vezGRANT SELECT, INSERT ON ventas TO rol_vendedor;-- 3. Asignar el rol a cada usuario (una sentencia por usuario)ALTER ROLE rol_vendedor ADD MEMBER ana;ALTER ROLE rol_vendedor ADD MEMBER bruno;ALTER ROLE rol_vendedor ADD MEMBER elsa;

Error común

En SQL Server, un rol no existe hasta que lo creas con CREATE ROLE, y asignarlo a un usuario se hace con ALTER ROLE ... ADD MEMBER usuario — una sentencia por usuario, sin lista separada por comas. La forma GRANT rol TO usuario1, usuario2; es sintaxis de MySQL, no de T-SQL: escribirla en SQL Server produce un error de sintaxis.

## Ventajas de usar roles

- Consistencia: todos los del mismo puesto tienen exactamente los mismos permisos.

- Mantenimiento fácil: cambiar los permisos del rol los cambia para todos a la vez.

- Menos errores: no hay que recordar la lista de permisos para cada persona.
