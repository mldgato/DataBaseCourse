[curious] Además de los parámetros OUT, existe una segunda forma de que un objeto almacenado entregue un resultado: la sentencia RETURN. Y es exclusiva de las funciones, no de los procedimientos. Entender esta diferencia es la base para decidir, en el siguiente tema, cuándo conviene cada uno.

[warmly] Una función siempre calcula y entrega exactamente un valor, mediante RETURN, que además termina de inmediato la ejecución. Se declara con la cláusula RETURNS, que indica el tipo de dato que va a devolver, y no admite parámetros OUT. Toda su salida es ese único valor.

Veamos una función de AutoPrisma. Recibe dos parámetros: un precio y un porcentaje de descuento, ambos decimales. Declara que devuelve un decimal, y su cuerpo tiene una sola línea: RETURN el precio, menos el precio por el porcentaje, dividido entre cien.

Y aquí está la gran diferencia con un procedimiento. Un procedimiento se invoca aparte, con CALL. Una función se usa dentro de una consulta, exactamente donde iría cualquier otro valor. Por ejemplo: SELECT la función, con un precio de doscientos mil y un diez por ciento, con el alias precio final. El resultado: ciento ochenta mil.

Y todavía más útil: puedes aplicarla fila por fila. En un SELECT sobre la tabla de vehículos, usas la columna del precio como argumento, con un quince por ciento, y cada fila recibe su propio precio de oferta, calculado a partir de su propio precio. Un procedimiento no puede hacer eso, porque no se puede usar dentro de un SELECT.

[warmly] El valor de RETURN también puede venir de una subconsulta que devuelva un único valor. Por ejemplo, una función que recibe el número de una sucursal y devuelve su nombre, con un RETURN de un SELECT del nombre. Así, en una consulta de vehículos, puedes mostrar el nombre de la sucursal en lugar del número.

Comparemos RETURN, en una función, con SET sobre un parámetro OUT, en un procedimiento. RETURN entrega exactamente un valor; con OUT, uno por cada parámetro declarado. El resultado de RETURN se usa directamente dentro de una consulta; el de OUT se recupera aparte, después del CALL. Y RETURN termina la función de inmediato; SET solo asigna el valor, y el procedimiento puede seguir.

Un error común: escribir RETURN dentro de un procedimiento, o declarar un parámetro OUT en una función. RETURN y RETURNS son exclusivos de las funciones; OUT e INOUT, de los procedimientos. Combinarlos es un error de sintaxis.

[softly] Ante un ejercicio, identifica primero si el objeto es un procedimiento o una función: eso te dice si la salida se espera con SET sobre un OUT, o con RETURN. En el siguiente tema compararemos los dos, para decidir cuándo usar cada uno.
