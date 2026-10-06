# 3.2.7 TOP / LIMIT

A veces no se quiere el resultado completo, sino solo las primeras N filas — el vehículo más caro, los 3 clientes más recientes. En SQL Server esto se hace con la cláusula TOP, que corta el resultado a un número fijo de filas. El examen de certificación evalúa T-SQL (SQL Server), así que TOP es la única sintaxis que se practica y se evalúa en este curso.

## TOP: limitar el número de filas

-- Los 2 vehículos más carosSELECT TOP 2 marca, modelo, precioFROM vehiculosORDER BY precio DESC;

TOP va inmediatamente después de SELECT (y después de DISTINCT, si lo hay), antes de la lista de columnas. También se acepta con paréntesis: SELECT TOP (2) ....

## TOP combinado con WHERE y ORDER BY

-- El vehículo disponible más baratoSELECT TOP 1 marca, modelo, precioFROM vehiculosWHERE disponible = 1ORDER BY precio ASC;

El orden de las cláusulas siempre es el mismo: primero WHERE filtra, luego ORDER BY ordena lo que sobrevivió al filtro, y TOP corta ese resultado ya filtrado y ordenado.

## El orden con ORDER BY es lo que le da sentido

Sin ORDER BY, 'las primeras N filas' no tiene un significado confiable (como se vio en el tema 3.2.3, el orden sin ORDER BY no está garantizado). Por eso TOP casi siempre se combina con ORDER BY: primero se define el criterio de orden, y luego se corta a las N filas que quedaron primero según ese criterio.

Se quiere...

ORDER BY necesario

Los 3 vehículos más caros

`SELECT TOP 3 ...` + `ORDER BY precio DESC`

Las 5 ventas más antiguas

`SELECT TOP 5 ...` + `ORDER BY fecha ASC`

El cliente cuyo nombre es primero alfabéticamente

`SELECT TOP 1 ...` + `ORDER BY nombre ASC`

## Una nota sobre otros motores

El estándar ANSI SQL no define una única sintaxis para limitar filas, y cada motor eligió la suya. Este curso practica únicamente T-SQL, por eso solo se escribe TOP. Si en algún otro material ves la palabra LIMIT al final de una consulta, es la misma idea en otro motor: en SQL Server esa forma no es válida.

Ejemplo cotidiano

Es como pedir 'el top 3 de la tabla de posiciones': primero hace falta un criterio de orden (más puntos primero), y después sí tiene sentido hablar de 'los primeros 3'. Sin el orden, 'los primeros 3' sería arbitrario.

Error común

Escribir la limitación al final de la consulta (como LIMIT 5) en lugar de al inicio. En SQL Server TOP va inmediatamente después de SELECT: SELECT TOP 5 marca FROM vehiculos ORDER BY precio DESC;. Otra forma de equivocarse es olvidar ORDER BY: sin él, 'las primeras N filas' no tiene un significado confiable.

Listo para la certificación

El objetivo oficial ITS 3.2 lista textualmente 'TOP (LIMIT)': TOP es la palabra clave que usa T-SQL/SQL Server, el motor del examen, y LIMIT aparece entre paréntesis como la variante de otros motores. Practica escribiendo TOP; si ves LIMIT en una pregunta, es la misma idea en otro motor y no es la sintaxis correcta en SQL Server.
