# 2.2.2 CREATE VIEW

Crear una vista es, en esencia, ponerle un nombre a un SELECT para poder reutilizarlo. La sintaxis ANSI SQL es corta:

CREATE VIEW nombre_vista AS    SELECT columna1, columna2, ...    FROM tabla    [WHERE condición]    [JOIN ...];

CREATE VIEW va seguido del nombre que tendrá la vista, la palabra clave AS, y luego cualquier SELECT válido — con WHERE, JOIN, alias de columna, todo lo que ya se conoce de la Unidad 1 y de esta unidad. El motor no ejecuta ese SELECT en el momento de crear la vista (no hay filas que 'guardar'); solo valida que la sintaxis sea correcta y memoriza la definición.

## Ejemplo con AutoPrisma

Retomando el ejemplo del tema anterior, así se crea la vista de vehículos disponibles por sucursal:

CREATE VIEW vw_vehiculos_disponibles AS    SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal    FROM vehiculos v    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal    WHERE v.disponible = 1;

A partir de este momento, vw_vehiculos_disponibles se consulta exactamente igual que una tabla:

SELECT * FROM vw_vehiculos_disponiblesORDER BY precio DESC;

Una vista incluso puede usarse dentro de un JOIN, como si fuera una tabla más — por ejemplo, para cruzarla con clientes o con otra vista — porque el motor, al ejecutarla, simplemente resuelve primero el SELECT que la define y luego continúa con el resto de la consulta.

## Convención de nombres

ANSI SQL no exige ningún prefijo especial para las vistas, pero es una práctica muy extendida (y la que sigue este curso) anteponer vw_ al nombre, para que cualquiera que lea el SQL identifique de inmediato que ese objeto es una vista y no una tabla real — por ejemplo vw_vehiculos_disponibles en vez de solo vehiculos_disponibles.

Elemento de la sentencia

Función

`CREATE VIEW nombre`

Declara la vista nueva y su nombre.

`AS`

Separa el nombre de la vista de la consulta que la define.

`SELECT ...`

Cualquier consulta válida: columnas, JOIN, WHERE, alias.

`;`

Cierra la sentencia.

Error común

Intentar crear una vista con el mismo nombre que una tabla ya existente, o crear dos veces una vista con el mismo nombre sin haberla eliminado antes. El motor rechaza la sentencia; para redefinir una vista que ya existe se usa ALTER VIEW (tema 2.2.3), no un segundo CREATE VIEW.

Buena práctica

Antes de escribir el CREATE VIEW, prueba el SELECT por separado y confirma que devuelve exactamente las columnas y filas que quieres exponer. Es más fácil depurar un SELECT suelto que depurar una vista ya creada.
