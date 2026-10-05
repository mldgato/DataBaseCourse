# 3.1.2 Alias de columna y columnas calculadas

Un SELECT no está limitado a devolver columnas tal como existen en la tabla: puede calcular nuevos valores a partir de ellas (columnas calculadas) y puede renombrar cualquier columna del resultado (alias), sin que ninguna de las dos cosas modifique la tabla original.

## Alias de columna: AS

Un alias le da un nombre distinto a una columna dentro del resultado, con la palabra clave AS. Es puramente cosmético para el resultado — no cambia el nombre real de la columna en la tabla:

SELECT nombre AS cliente, ciudad AS ciudad_clienteFROM clientes;

## Columnas calculadas

Una columna calculada (o columna computada) es una expresión — típicamente aritmética — que se evalúa para cada fila y aparece como una columna más en el resultado. SQL admite los operadores +, -, *, /, con paréntesis para agrupar:

SELECT marca, modelo, precio, precio * 1.16 AS precio_con_ivaFROM vehiculos;

Aquí precio_con_iva no existe como columna en la tabla vehiculos: se calcula al vuelo, multiplicando precio por 1.16, una vez por cada fila del resultado.

Ejemplo cotidiano

Es como cuando un mesero suma el precio de varios platillos y añade la propina en la cuenta: el total con propina no está guardado en ningún lado de antemano, se calcula en el momento a partir de números que sí existen (el precio de cada platillo).

## Siempre usa AS en una columna calculada

Si una columna calculada no lleva alias, el motor le asigna un nombre genérico y poco útil al resultado (por ejemplo, algo como col1). Por eso es una práctica casi obligatoria ponerle siempre un alias descriptivo a cualquier columna calculada:

-- Sin alias: el resultado tiene un nombre de columna poco claroSELECT precio * 1.16 FROM vehiculos;-- Con alias: el resultado es legible e inmediatamente reutilizableSELECT precio * 1.16 AS precio_con_iva FROM vehiculos;

Expresión

Significado

`precio * 1.16`

Precio con 16% agregado (por ejemplo, impuesto).

`precio - (precio * 0.10)`

Precio con 10% de descuento.

`(precio_venta - precio) `

Diferencia entre el precio de venta y el precio de lista (ganancia o pérdida).

Error común

Pensar que una columna calculada modifica los datos guardados en la tabla. No es así: precio * 1.16 AS precio_con_iva no cambia el valor de precio en vehiculos; solo aparece calculado en el resultado de ESTA consulta.

Listo para la certificación

El objetivo ITS 3.1 menciona explícitamente 'column alias' y 'computed columns'. Ante una consulta con una expresión aritmética en el SELECT, identifica qué columnas reales intervienen y qué alias tendrá el resultado.
