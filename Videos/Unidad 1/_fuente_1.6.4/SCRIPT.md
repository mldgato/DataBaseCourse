[curious] Supón que AutoPrisma contrata a treinta vendedores. ¿Vas a ejecutar GRANT, uno por uno, para cada permiso de cada persona? Serían decenas de instrucciones, y un solo descuido dejaría a alguien con más acceso del debido. Los roles resuelven justamente ese problema.

[warmly] Un rol es un conjunto de permisos con un nombre. En lugar de otorgar cada permiso a cada usuario, otorgas los permisos al rol una sola vez, y luego asignas ese rol a los usuarios que lo necesiten.

Piensa en un puesto de trabajo. En vez de decidir permiso por permiso para cada persona, defines el puesto de vendedor, con ciertos accesos, y se los das a todos los vendedores de golpe. Si un día cambian los accesos del puesto, los cambias una sola vez, y todos quedan actualizados.

[warmly] Veamos cómo se hace, en dos pasos. Primero, creas el rol, y le das sus permisos una sola vez. Por ejemplo: GRANT SELECT, INSERT ON ventas TO rol vendedor. El rol vendedor ahora puede consultar e insertar en la tabla ventas. Segundo, asignas el rol a cada persona, con ALTER ROLE: ALTER ROLE rol vendedor, ADD MEMBER ana. Repites esa misma línea por cada persona que necesite el rol: bruno, elsa, y así con cualquier otra.

Ahora, ¿qué ventajas tiene esto? Primera: consistencia. Todos los que tienen el mismo puesto tienen exactamente los mismos permisos, ni más ni menos. Segunda: mantenimiento fácil. Si cambias los permisos del rol, cambian para todos a la vez. Y tercera: menos errores. No tienes que recordar la lista de permisos de cada persona.

Y si Bruno cambia de puesto, no revisas permiso por permiso: simplemente le quitas un rol, y le asignas otro. Para eso, ALTER ROLE también tiene su forma opuesta a ADD MEMBER: DROP MEMBER.

Los roles existen en MySQL, SQL Server y Oracle, con la instrucción CREATE ROLE para crearlos en los tres. Eso sí: en MySQL puedes asignar un rol a varias personas de una sola vez, con GRANT y una lista separada por comas; en SQL Server, en cambio, ALTER ROLE solo acepta una persona a la vez, por eso necesitas una línea por cada una, como acabamos de ver. Los detalles cambian un poco, pero la idea de fondo es la misma en los tres motores.

[softly] En el siguiente tema veremos cómo proteger los propios datos, aunque alguien logre acceder a ellos: el cifrado, el hash y el enmascaramiento.
