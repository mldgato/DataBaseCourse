[curious] Supón que AutoPrisma contrata a treinta vendedores. ¿Vas a ejecutar GRANT, uno por uno, para cada permiso de cada persona? Serían decenas de instrucciones, y un solo descuido dejaría a alguien con más acceso del debido. Los roles resuelven justamente ese problema.

[warmly] Un rol es un conjunto de permisos con un nombre. En lugar de otorgar cada permiso a cada usuario, otorgas los permisos al rol una sola vez, y luego asignas ese rol a los usuarios que lo necesiten.

Piensa en un puesto de trabajo. En vez de decidir permiso por permiso para cada persona, defines el puesto de vendedor, con ciertos accesos, y se los das a todos los vendedores de golpe. Si un día cambian los accesos del puesto, los cambias una sola vez, y todos quedan actualizados.

[warmly] Veamos cómo se hace, en dos pasos. Primero, creas el rol, y le das sus permisos una sola vez. Por ejemplo: GRANT SELECT, INSERT ON ventas TO rol vendedor. El rol vendedor ahora puede consultar e insertar en la tabla ventas. Segundo, asignas el rol a las personas, con el mismo GRANT: GRANT rol vendedor TO ana, bruno, elsa. Con esta única línea, las tres personas reciben, de golpe, todo lo que el rol puede hacer.

Ahora, ¿qué ventajas tiene esto? Primera: consistencia. Todos los que tienen el mismo puesto tienen exactamente los mismos permisos, ni más ni menos. Segunda: mantenimiento fácil. Si cambias los permisos del rol, cambian para todos a la vez. Y tercera: menos errores. No tienes que recordar la lista de permisos de cada persona.

Y si Bruno cambia de puesto, no revisas permiso por permiso: simplemente le quitas un rol, y le asignas otro. Se aplica con REVOKE, tal como aprendimos.

Los roles existen en MySQL, SQL Server y Oracle, con la instrucción CREATE ROLE para crearlos. En MySQL, además, se activan para cada usuario con una instrucción adicional, y en SQL Server se usan con la instrucción ALTER ROLE, para agregar o quitar miembros. Los detalles cambian un poco, pero la idea es la misma en los tres.

[softly] En el siguiente tema veremos cómo proteger los propios datos, aunque alguien logre acceder a ellos: el cifrado, el hash y el enmascaramiento.
