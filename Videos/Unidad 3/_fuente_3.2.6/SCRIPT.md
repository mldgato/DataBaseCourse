[curious] Imagina que quieres los vehículos de marca Kia o Mazda. Puedes escribir dos comparaciones unidas por OR. Pero cuando la condición es que la columna sea igual a alguno de estos valores, existe una forma mucho más corta y clara: el operador IN.

[warmly] Estas dos consultas son equivalentes. WHERE marca igual a Kia, OR marca igual a Mazda. O simplemente: WHERE marca IN, entre paréntesis, Kia, coma, Mazda. La lista puede tener tantos valores como haga falta, separados por coma. Con texto, cada valor va entre comillas simples; con números, sin comillas.

Con dos valores, la diferencia es mínima. Pero cuando la lista crece a cinco, diez o más valores, IN sigue siendo una sola línea clara, en vez de una cadena larga de comparaciones con OR.

Si antepones NOT, obtienes lo contrario: las filas cuyo valor no está en la lista. Por ejemplo, las sucursales cuya ciudad NOT IN, entre paréntesis, Guatemala.

[warmly] Es como preguntar si este color está entre los que tengo disponibles en mi clóset, en lugar de preguntar uno por uno: ¿es azul?, ¿es rojo?, ¿es verde? IN compara contra toda una lista de una sola vez.

Ahora viene lo poderoso: IN también acepta una subconsulta, es decir, un SELECT completo entre paréntesis que produce la lista de forma dinámica. Es muy útil cuando los valores dependen de otra tabla y pueden cambiar.

Un ejemplo. Queremos las sucursales que tienen al menos un vehículo disponible. Escribimos: SELECT nombre FROM sucursales, WHERE identificador de sucursal IN, y entre paréntesis, un SELECT del identificador de sucursal FROM vehículos WHERE disponible igual a uno.

El motor lo resuelve en dos pasos. Primero calcula la subconsulta como si fuera independiente, y obtiene, por ejemplo, las sucursales uno, dos y tres. Después evalúa la consulta externa usando ese resultado como si fuera una lista escrita a mano. Pensar en dos pasos separados te ayuda a leer subconsultas más complejas sin perderte.

[warmly] Dos advertencias importantes. La primera, un error común: la subconsulta dentro de IN debe devolver una sola columna. Si selecciona varias, el motor no sabe contra cuál comparar y lo rechaza.

La segunda, una buena práctica con NOT IN. Si la subconsulta pudiera devolver algún valor nulo, conviene filtrarlo explícitamente, agregando IS NOT NULL dentro de la subconsulta. En muchos motores reales, un solo nulo en la lista hace que NOT IN deje de encontrar filas, de una forma poco intuitiva.

Y una regla práctica: ante una lista larga de condiciones unidas por OR sobre la misma columna, reescríbela como un solo IN. Queda más corta y más clara.

[softly] En resumen, IN compara contra una lista de valores o contra el resultado de una subconsulta, y NOT IN hace lo contrario. En el siguiente tema veremos TOP.
