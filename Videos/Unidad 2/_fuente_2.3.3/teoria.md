# 2.3.3 Valores de retorno

Además de los parámetros OUTPUT (tema 2.3.2), existe una segunda forma de que un objeto almacenado entregue un resultado: la sentencia RETURN, que es exclusiva de las funciones (no de los procedimientos). Entender esta diferencia es la base para decidir, en el tema 2.3.4, cuándo conviene un procedimiento y cuándo una función.

## RETURN: el valor que entrega una función

Una función siempre calcula y entrega exactamente un valor, mediante la sentencia RETURN, que además termina inmediatamente la ejecución de la función. A diferencia de un procedimiento, una función se declara con RETURNS (indicando el tipo de dato que va a devolver) y no admite parámetros OUTPUT: toda su salida es ese único valor de RETURN. En SQL Server, además, el nombre de la función se escribe con el esquema delante (por defecto dbo), tanto al crearla como al usarla.

CREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2))RETURNS DECIMAL(10,2)ASBEGIN    RETURN @precio - (@precio * @pct / 100);END;

dbo.fn_precio_con_descuento recibe un precio y un porcentaje de descuento, y regresa el precio final calculado. A diferencia de un procedimiento (que se invoca aparte, con EXEC), una función se usa dentro de una consulta, exactamente donde iría cualquier otro valor:

SELECT dbo.fn_precio_con_descuento(200000, 10) AS precio_final;-- precio_final: 180000

Y, lo que resulta más útil todavía, se puede aplicar fila por fila dentro de un SELECT sobre una tabla, usando una columna como argumento:

SELECT marca, modelo, precio,       dbo.fn_precio_con_descuento(precio, 15) AS precio_ofertaFROM vehiculosWHERE disponible = 1;

Cada fila del resultado recibe su propio precio_oferta, calculado a partir del precio de esa misma fila — algo que un procedimiento, por no poder usarse dentro de un SELECT, no puede hacer.

## RETURN también puede venir de una subconsulta

El valor que sigue a RETURN no tiene que ser una operación aritmética: también puede ser el resultado de una subconsulta que devuelva un único valor (una fila, una columna), por ejemplo para 'traducir' un id en el dato que representa:

CREATE FUNCTION dbo.fn_nombre_sucursal (@id_sucursal INT)RETURNS VARCHAR(60)ASBEGIN    RETURN (SELECT nombre FROM sucursales WHERE id_sucursal = @id_sucursal);END;

SELECT id_vehiculo, marca, dbo.fn_nombre_sucursal(id_sucursal) AS sucursalFROM vehiculos;

## RETURN de una función frente a SET de un parámetro OUTPUT

RETURN (en una función)

SET sobre un parámetro OUTPUT (en un procedimiento)

¿Cuántos valores entrega?

Exactamente uno, siempre.

Uno por cada parámetro OUTPUT declarado (puede ser ninguno, uno o varios).

¿Cómo se usa el resultado?

Directamente dentro de una consulta, como si fuera un valor o una columna.

Se recupera aparte, después del EXEC, leyendo la variable que se pasó con OUTPUT.

¿Detiene la ejecución?

Sí: RETURN termina la función de inmediato.

No: SET solo asigna el valor; el procedimiento puede seguir con más sentencias.

Error común

Intentar declarar un parámetro OUTPUT en una función, o usar RETURNS en un procedimiento. RETURN + RETURNS son exclusivos de las funciones (el valor final que entregan); OUTPUT es exclusivo de los procedimientos. Combinarlos es un error de sintaxis, no solo de estilo.

Listo para la certificación

El objetivo ITS 2.3 menciona 'valores de retorno' de forma general. Ante un ejercicio, identifica primero si el objeto es CREATE PROCEDURE o CREATE FUNCTION: eso determina si la salida se espera con SET sobre un parámetro OUTPUT o con RETURN.
