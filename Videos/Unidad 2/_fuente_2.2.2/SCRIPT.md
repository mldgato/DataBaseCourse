[curious] Crear una vista es, en esencia, ponerle un nombre a un SELECT para poder reutilizarlo. Y la sintaxis en ANSI SQL es muy corta.

[warmly] Escribes CREATE VIEW, el nombre que tendrá la vista, la palabra clave AS, y luego cualquier SELECT válido. Con WHERE, con JOIN, con alias de columna: todo lo que ya conoces. Y termina con punto y coma.

Algo importante: el motor no ejecuta ese SELECT en el momento de crear la vista. No hay filas que guardar. Solo valida que la sintaxis sea correcta y memoriza la definición.

Retomemos el ejemplo del tema anterior: la vista de vehículos disponibles por sucursal. Escribimos CREATE VIEW, seguido del nombre, vehículos disponibles, y AS. Después, el SELECT: la marca, el modelo, el precio, y el nombre de la sucursal con el alias sucursal, desde vehículos, con un INNER JOIN a sucursales, donde el vehículo esté disponible.

[warmly] A partir de este momento, la vista se consulta exactamente igual que una tabla. Por ejemplo: SELECT asterisco FROM la vista, ORDER BY precio descendente. Y hasta puedes usarla dentro de un JOIN, como si fuera una tabla más, para cruzarla con clientes, o con otra vista. El motor, simplemente, resuelve primero el SELECT que la define, y luego continúa con el resto de la consulta.

Ahora, una convención de nombres. ANSI SQL no exige ningún prefijo para las vistas, pero es una práctica muy extendida, y la que sigue este curso, anteponer las letras V y W, seguidas de un guion bajo, al nombre. Así, cualquiera que lea el SQL identifica de inmediato que ese objeto es una vista y no una tabla real.

Un error común es intentar crear una vista con el mismo nombre que una tabla ya existente, o crear dos veces una vista con el mismo nombre sin haberla eliminado antes. El motor rechaza la sentencia. Para redefinir una vista que ya existe, se usa ALTER VIEW, no un segundo CREATE VIEW. Lo veremos en el siguiente tema.

Y una buena práctica: antes de escribir el CREATE VIEW, prueba el SELECT por separado, y confirma que devuelve exactamente las columnas y filas que quieres mostrar. Es más fácil depurar un SELECT suelto, que una vista ya creada.

[softly] En resumen, CREATE VIEW, un nombre, AS, y un SELECT. En el siguiente tema veremos cómo modificar y eliminar vistas con ALTER VIEW y DROP VIEW.
