# 3.2.5 BETWEEN

Filtrar por un rango de valores — precios entre dos cifras, fechas entre dos días, años entre dos límites — se puede escribir con dos comparaciones unidas por AND, pero SQL ofrece una forma más corta y legible: BETWEEN.

## Sintaxis

-- Estas dos consultas son equivalentes:SELECT marca, precio FROM vehiculosWHERE precio >= 140000 AND precio <= 160000;SELECT marca, precio FROM vehiculosWHERE precio BETWEEN 140000 AND 160000;

BETWEEN siempre incluye ambos límites: un vehículo de precio exactamente 140000 o exactamente 160000 sí aparece en el resultado (es lo mismo que decir 'entre 140000 y 160000, inclusive').

marca

precio

Toyota (Corolla)

145000

Honda (Civic)

150000

De los ocho vehículos, solo estos dos caen dentro del rango 140000-160000 (ambos límites incluidos); el resto queda fuera por estar por debajo o por encima.

## BETWEEN con fechas

-- Ventas registradas durante febrero de 2025SELECT id_venta, fecha, precio_ventaFROM ventasWHERE fecha BETWEEN '2025-02-01' AND '2025-02-28';

## BETWEEN con años

-- Vehículos de modelo 2022 o 2023SELECT marca, modelo, anioFROM vehiculosWHERE anio BETWEEN 2022 AND 2023;

## NOT BETWEEN

-- Vehículos fuera de ese rango de precio (por debajo o por encima)SELECT marca, precio FROM vehiculosWHERE precio NOT BETWEEN 140000 AND 160000;

Ejemplo cotidiano

Es como un filtro de 'rango de precio' en una tienda en línea, con un deslizador de mínimo y máximo: BETWEEN es exactamente esa idea, con dos límites y todo lo que cae adentro (incluidos los extremos).

Error común

Escribir el límite mayor primero: BETWEEN 160000 AND 140000 no produce un error de sintaxis, pero tampoco selecciona nada, porque ningún valor puede ser a la vez mayor o igual a 160000 y menor o igual a 140000. El orden correcto es siempre valor menor, luego valor mayor.

Listo para la certificación

BETWEEN es 'azúcar sintáctico': todo lo que hace se puede escribir también con >= y <= unidos por AND. Reconocer esa equivalencia ayuda a leer preguntas donde una opción usa BETWEEN y otra usa comparaciones explícitas para describir exactamente lo mismo.

## BETWEEN combinado con otras condiciones

-- Toyotas con precio entre 140000 y 300000SELECT marca, modelo, precio FROM vehiculosWHERE marca = 'Toyota' AND precio BETWEEN 140000 AND 300000;

BETWEEN es, en sí mismo, una sola condición: se combina con AND, OR y NOT exactamente igual que cualquier comparación simple.
