# 1.6.3 Control de acceso: GRANT, WITH GRANT OPTION y REVOKE

El principio de mínimo privilegio se aplica, en la práctica, otorgando y quitando permisos con instrucciones SQL. Estas instrucciones forman la familia DCL (Data Control Language).

## GRANT: otorgar un permiso

GRANT concede un permiso (o privilegio) sobre un objeto a un usuario o rol. Los permisos típicos son SELECT, INSERT, UPDATE y DELETE.

GRANT SELECT, INSERT ON ventas TO vendedor1;

Esto permite a vendedor1 consultar e insertar en la tabla ventas, pero nada más.

## WITH GRANT OPTION: permitir re-otorgar

Si se añade WITH GRANT OPTION, el usuario no solo recibe el permiso, sino que además puede otorgárselo a otros. Se usa con cuidado, porque delega el control de los permisos.

GRANT SELECT ON ventas TO gerente1 WITH GRANT OPTION;

## REVOKE: quitar un permiso

REVOKE retira un permiso previamente otorgado.

REVOKE INSERT ON ventas FROM vendedor1;

Regla práctica

GRANT da, REVOKE quita, y WITH GRANT OPTION permite que quien recibe el permiso lo reparta. Para aplicar mínimo privilegio, otorga lo justo con GRANT y revoca con REVOKE lo que ya no haga falta.
