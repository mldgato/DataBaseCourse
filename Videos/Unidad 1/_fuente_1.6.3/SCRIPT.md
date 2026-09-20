[curious] Ya sabes qué es el mínimo privilegio. Pero, ¿cómo se le dice a la base de datos que un vendedor puede consultar ventas, y nada más? Con tres instrucciones muy sencillas, que forman parte de un grupo llamado DCL: el lenguaje de control de datos.

[warmly] La primera es GRANT, que significa conceder. Otorga un permiso, o privilegio, sobre un objeto, a un usuario o a un rol. Los permisos más comunes son SELECT para consultar, INSERT para agregar filas, UPDATE para modificarlas, y DELETE para borrarlas.

Por ejemplo: GRANT SELECT, INSERT ON ventas TO vendedor1. Lo leemos así: concede el permiso de consultar y de insertar, sobre la tabla ventas, al usuario vendedor1. Y nada más. Este usuario no podrá modificar ni borrar ninguna venta, ni tocar ninguna otra tabla.

[warmly] La segunda es una opción que se agrega al final: WITH GRANT OPTION. Cuando la usas, el usuario no solo recibe el permiso: además, puede otorgárselo a otras personas. Por ejemplo: GRANT SELECT ON ventas TO gerente1 WITH GRANT OPTION. Ahora el gerente puede consultar las ventas, y también puede dar ese mismo permiso a quien él decida. Es muy útil para delegar, pero úsala con cuidado, porque pierdes control sobre quién termina con acceso.

Y la tercera es REVOKE, que significa revocar. Retira un permiso que se había otorgado antes. Por ejemplo: REVOKE INSERT ON ventas FROM vendedor1. Fíjate en un detalle: en GRANT se usa la palabra TO, hacia, y en REVOKE se usa FROM, desde. Si mañana el vendedor deja de registrar ventas, se le quita el permiso de insertar, pero conserva el de consultar.

Un recordatorio para no confundirte: GRANT da, REVOKE quita, y WITH GRANT OPTION permite que quien recibe el permiso lo reparta. Para aplicar el mínimo privilegio, otorga lo justo con GRANT, y revoca con REVOKE lo que ya no haga falta.

Estas sentencias existen en MySQL, SQL Server y Oracle, con la misma forma básica. Eso sí, antes de conceder permisos, el usuario o el rol ya debe existir. Y en SQL Server existe además una sentencia adicional, DENY, que prohíbe de forma explícita un permiso.

[softly] En el siguiente tema veremos los roles, una forma más cómoda de agrupar permisos.
