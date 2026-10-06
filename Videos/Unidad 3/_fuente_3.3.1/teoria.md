# 3.3.1 COUNT, SUM, AVG, MIN, MAX

Hasta ahora, cada fila del resultado de un SELECT correspondía a una fila real de una tabla (o a la combinación de varias). Las funciones de agregación cambian esa lógica: en vez de mostrar cada fila por separado, resumen muchas filas en un solo valor — un total, un promedio, un conteo. Son la herramienta detrás de casi cualquier reporte: 'cuántas ventas', 'cuánto se vendió en total', 'cuál es el precio promedio'.

## Las cinco funciones de agregación

Función

Qué calcula

`COUNT(...)`

Cuenta filas (o valores no NULL de una columna).

`SUM(...)`

Suma los valores numéricos (ignora NULL).

`AVG(...)`

Promedio de los valores numéricos (ignora NULL).

`MIN(...)`

El valor más pequeño.

`MAX(...)`

El valor más grande.

Sin ninguna otra cláusula, una función de agregación colapsa toda la tabla (o todo lo que quedó después de WHERE) en un solo valor — el resultado tiene una sola fila:

-- ¿Cuántos vehículos hay en total?SELECT COUNT(*) AS total_vehiculos FROM vehiculos;-- ¿Cuál es el precio promedio de todos los vehículos?SELECT AVG(precio) AS precio_promedio FROM vehiculos;

## COUNT(*) frente a COUNT(columna)

COUNT(*) cuenta filas, sin importar si tienen NULL en alguna columna. COUNT(columna) cuenta solo las filas donde esa columna específica no es NULL — la diferencia importa exactamente en los mismos casos donde importó NULL en la Lección 3.2:

-- AutoPrisma tiene 5 clientes, pero uno (Iván Roca) no tiene email registradoSELECT COUNT(*) AS total_clientes FROM clientes;        -- 5SELECT COUNT(email) AS clientes_con_email FROM clientes; -- 4

Ejemplo cotidiano

Es como contar cuántas personas hay en una sala (COUNT(*), siempre da el total de personas) frente a contar cuántas de ellas traen paraguas (COUNT(paraguas), solo cuenta a las que sí tienen uno).

## Funciones de agregación combinadas con WHERE

Una función de agregación se puede combinar con WHERE (Lección 3.2): WHERE filtra las filas primero, y la agregación se calcula solo sobre las que sobrevivieron al filtro.

-- Precio máximo entre los vehículos DISPONIBLESSELECT MAX(precio) AS precio_maximo_disponibleFROM vehiculosWHERE disponible = 1;

## Varias funciones de agregación en el mismo SELECT

Un mismo SELECT puede combinar varias funciones de agregación a la vez, cada una con su propio alias:

SELECT COUNT(*) AS total, SUM(precio) AS suma, AVG(precio) AS promedio,       MIN(precio) AS minimo, MAX(precio) AS maximoFROM vehiculos;

total

suma

promedio

minimo

maximo

8

1523000

190375

98000

280000

## Las funciones ignoran NULL (excepto COUNT(*))

SUM, AVG, MIN y MAX simplemente no toman en cuenta los valores NULL al calcular — no los tratan como cero ni como ningún otro valor, los excluyen del cálculo. Si TODOS los valores de la columna fueran NULL (o no hay ninguna fila), el resultado de SUM/AVG/MIN/MAX es NULL; el de COUNT(*) es 0.

Consulta sobre una tabla o filtro vacío

Resultado

`COUNT(*)`

0

`SUM(...)`, `AVG(...)`, `MIN(...)`, `MAX(...)`

NULL

## MIN y MAX también funcionan con texto y fechas

A diferencia de SUM y AVG (que solo tienen sentido con números), MIN y MAX también funcionan con texto (orden alfabético) y con fechas guardadas como texto en formato AAAA-MM-DD (orden cronológico):

-- La fecha de la venta más antigua y de la más recienteSELECT MIN(fecha) AS primera_venta, MAX(fecha) AS ultima_ventaFROM ventas;

Error común

Escribir COUNT(columna) esperando el total de filas, sin darse cuenta de que esa columna admite NULL. Si la intención es 'cuántas filas hay en total', la forma correcta es siempre COUNT(*).

Buena práctica

Usar siempre un alias (AS) en una función de agregación. Sin alias, el nombre de columna por defecto es el nombre de la función en mayúsculas (por ejemplo COUNT), que rara vez es un nombre claro para un reporte.

Listo para la certificación

El objetivo ITS 3.3 lista explícitamente MIN, MAX, COUNT y AVG (AVERAGE), además de SUM. Ante una pregunta con datos que incluyen NULL, recuerda que las funciones de agregación los ignoran — no los tratan como cero.
