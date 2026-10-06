# 3.2.6 IN / NOT IN

Cuando la condición es 'que la columna sea igual a alguno de estos valores', escribir varias comparaciones con OR funciona, pero IN lo expresa de forma mucho más corta y clara, sobre todo cuando la lista de valores crece.

## Sintaxis: lista de valores

-- Estas dos consultas son equivalentes:SELECT marca, modelo FROM vehiculosWHERE marca = 'Kia' OR marca = 'Mazda';SELECT marca, modelo FROM vehiculosWHERE marca IN ('Kia', 'Mazda');

La lista dentro de los paréntesis puede tener tantos valores como haga falta, separados por coma. Con texto, cada valor va entre comillas simples; con números, sin comillas.

marca

modelo

Kia

Sportage

Kia

Rio

Mazda

CX-5

Con una lista de solo dos valores, la diferencia entre IN y una cadena de OR es mínima; la ventaja de IN se nota más cuando la lista crece a cinco, diez o más valores — la consulta sigue siendo una sola línea clara, en vez de una cadena larga de columna = valor OR columna = valor OR ....

## NOT IN

-- Sucursales que NO están en GuatemalaSELECT nombre, ciudad FROM sucursalesWHERE ciudad NOT IN ('Guatemala');

## IN con una subconsulta

En vez de escribir la lista de valores a mano, IN también acepta una subconsulta (un SELECT completo entre paréntesis) que produce esa lista de forma dinámica — muy útil cuando los valores dependen de otra tabla y pueden cambiar:

-- Sucursales que tienen al menos un vehículo disponibleSELECT nombreFROM sucursalesWHERE id_sucursal IN (    SELECT id_sucursal FROM vehiculos WHERE disponible = 1);

La subconsulta (SELECT id_sucursal FROM vehiculos WHERE disponible = 1) se ejecuta primero y produce una lista de identificadores de sucursal; la consulta externa después revisa, para cada sucursal, si su id_sucursal aparece en esa lista.

Conceptualmente, el motor resuelve esta consulta en dos pasos: primero calcula la subconsulta como si fuera independiente (obteniendo, por ejemplo, {1, 2, 3}), y después evalúa la consulta externa usando ese resultado como si fuera una lista literal escrita a mano. Pensar en dos pasos separados ayuda a leer subconsultas más complejas sin perderse.

## IN con lista numérica

-- Vehículos de las sucursales 1 y 3SELECT marca, id_sucursal FROM vehiculosWHERE id_sucursal IN (1, 3)ORDER BY id_sucursal;

Ejemplo cotidiano

Es como preguntar '¿este color está entre los que tengo disponibles en mi clóset?' en vez de preguntar uno por uno '¿es azul? ¿es rojo? ¿es verde?'. IN compara contra toda una lista de una sola vez.

Error común

Olvidar que una subconsulta dentro de IN debe devolver una sola columna (aquí, solo id_sucursal). Si la subconsulta selecciona varias columnas, el motor no sabe contra cuál de ellas comparar y lo rechaza como un error.

Buena práctica

Si la subconsulta de un NOT IN pudiera devolver algún NULL entre sus valores, conviene filtrarlo explícitamente (por ejemplo, agregando WHERE columna IS NOT NULL dentro de la subconsulta). En muchos motores reales, un solo NULL en la lista de NOT IN hace que la condición completa deje de encontrar filas, de forma poco intuitiva — un detalle que vale la pena conocer aunque este simulador didáctico lo trate de forma más simple.

Listo para la certificación

IN y NOT IN aparecen explícitamente en el objetivo ITS 3.2. Ante una lista larga de condiciones unidas por OR sobre la misma columna, reconoce que se puede (y generalmente conviene) reescribir como un solo IN.
