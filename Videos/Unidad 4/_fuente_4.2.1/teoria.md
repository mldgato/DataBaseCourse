# 4.2.1 UPDATE de una tabla con WHERE

La Lección 4.1 agregó filas nuevas con INSERT. UPDATE hace lo opuesto en un sentido importante: no crea filas, modifica los valores de filas que ya existen. Es la operación detrás de cualquier corrección de datos: cambiar un precio, corregir un correo mal escrito, actualizar un puesto.

## Sintaxis

UPDATE <tabla>SET <columna1> = <valor1> [, <columna2> = <valor2>, ...]WHERE <condición>;

SET indica qué columnas cambian y a qué valor; WHERE indica cuáles filas reciben ese cambio — exactamente el mismo WHERE que ya se domina desde la Lección 3.2 (comparaciones, AND/OR/NOT, BETWEEN, IN, LIKE...). Ejemplo: corregir el precio de un vehículo específico.

UPDATE vehiculosSET precio = 270000WHERE id_vehiculo = 2;

id_vehiculo

marca

modelo

precio (antes)

precio (después)

2

Toyota

Hilux

280000

270000

El motor confirma con un mensaje ('1 fila actualizada en...'), igual que INSERT confirma cuántas filas insertó.

## Un UPDATE puede afectar varias filas a la vez

Si el WHERE coincide con varias filas, todas reciben el cambio en una sola sentencia — no hace falta repetir el UPDATE fila por fila. Ejemplo: dar un aumento de comisión a todos los vendedores.

UPDATE empleadosSET comision_pct = comision_pct + 0.5WHERE puesto = 'Vendedor';

Nótese el lado derecho de SET: comision_pct + 0.5 lee el valor actual de la columna en esa misma fila y calcula el nuevo valor a partir de él — no hay que escribir el valor final a mano para cada empleado. AutoPrisma tiene 5 vendedores; el motor confirma '5 filas actualizadas', y cada una queda con su propia comisión original + 0.5 (Ana pasa de 4.0 a 4.5, Bruno de 3.5 a 4.0, y así con cada uno) — el único empleado que NO cambia es Diego Mena, el Gerente, porque su fila no cumple puesto = 'Vendedor'.

Ejemplo cotidiano

Es como corregir una lista de precios con un marcador: en vez de reescribir toda la lista, se tacha el precio viejo de los artículos que cambiaron y se escribe el nuevo encima — los artículos que no cambiaron se quedan intactos.

## Varias columnas en un solo SET

UPDATE vehiculosSET precio = 130000, disponible = 1WHERE id_vehiculo = 7;

Cada columna de la lista de SET se separa con coma; todas cambian en la misma fila, en la misma sentencia.

## Si el WHERE no coincide con ninguna fila

Un UPDATE cuyo WHERE no coincide con ninguna fila no es un error: el motor simplemente reporta '0 filas actualizadas', y la tabla queda exactamente igual. Es una situación normal (por ejemplo, buscar por un id que no existe), distinta de un error de sintaxis.

Error común

Escribir el valor nuevo directamente en SET cuando en realidad se quería una operación relativa al valor actual (SET precio = 100 en vez de SET precio = precio - 100 para aplicar un descuento). Antes de escribir el valor, preguntarse: ¿es un valor absoluto nuevo, o depende del valor que ya tenía la fila?

Buena práctica

Antes de ejecutar un UPDATE con una condición compleja, correr primero un SELECT con el MISMO WHERE (SELECT * FROM vehiculos WHERE id_vehiculo = 2) para confirmar visualmente qué filas se van a modificar, antes de modificarlas de verdad.

Listo para la certificación

El objetivo ITS 4.2 se centra en actualizar datos de UNA sola tabla con la sintaxis UPDATE...SET...WHERE. Revisa que sepas leer un UPDATE y predecir, sin ejecutarlo, cuántas y cuáles filas cambiarían.
