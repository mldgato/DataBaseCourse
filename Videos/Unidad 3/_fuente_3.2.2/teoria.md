# 3.2.2 AND, OR, NOT

Una sola condición en WHERE rara vez alcanza para expresar lo que hace falta. AND, OR y NOT permiten combinar varias condiciones simples en una condición más completa, igual que en el lenguaje natural ('marca Toyota y disponible', 'ciudad Guatemala o ciudad Mixco').

Cada condición simple (como marca = 'Toyota') se evalúa, para cada fila, como verdadera o falsa. AND, OR y NOT combinan esos resultados verdadero/falso siguiendo reglas exactas, igual que en la lógica booleana:

A

B

A AND B

A OR B

NOT A

verdadero

verdadero

verdadero

verdadero

falso

verdadero

falso

falso

verdadero

falso

falso

verdadero

falso

verdadero

verdadero

falso

falso

falso

falso

verdadero

## AND: se deben cumplir todas las condiciones

SELECT marca, modelo, precio, disponibleFROM vehiculosWHERE marca = 'Toyota' AND disponible = 1;

Con AND, una fila solo aparece en el resultado si ambas condiciones son verdaderas para esa fila. Si un Toyota no está disponible, la fila se descarta; si un Honda sí está disponible, también se descarta (no es Toyota).

AND no está limitado a dos condiciones: se pueden encadenar tantas como haga falta, y todas deben cumplirse.

-- Vehículos Toyota, disponibles, Y de la sucursal 1SELECT marca, modelo, precioFROM vehiculosWHERE marca = 'Toyota' AND disponible = 1 AND id_sucursal = 1;

## OR: basta con que se cumpla una condición

SELECT nombre, ciudadFROM clientesWHERE ciudad = 'Guatemala' OR ciudad = 'Mixco';

Con OR, una fila aparece si al menos una de las condiciones es verdadera. Un cliente de Guatemala aparece, uno de Mixco también, uno de Escuintla no aparece porque no cumple ninguna de las dos.

## NOT: invierte una condición

SELECT marca, modeloFROM vehiculosWHERE NOT disponible = 1;

NOT hace que una condición verdadera se vuelva falsa y viceversa. NOT disponible = 1 selecciona los vehículos donde esa condición es falsa, es decir, donde disponible no es 1.

NOT también se puede aplicar a una condición compuesta completa, no solo a una comparación simple — para eso hacen falta paréntesis, como se ve en el siguiente tema:

-- Vehículos que NO son (Toyota disponible)SELECT marca, modelo, disponibleFROM vehiculosWHERE NOT (marca = 'Toyota' AND disponible = 1);

## Precedencia y paréntesis

Cuando se combinan AND y OR en la misma condición, SQL evalúa AND antes que OR (igual que la multiplicación se evalúa antes que la suma en aritmética). Por eso, mezclarlos sin paréntesis puede dar un resultado distinto del que se esperaba:

-- Sin paréntesis: AND se evalúa primero.-- Se lee como: (marca = 'Kia') OR (marca = 'Honda' AND disponible = 1)SELECT marca, disponible FROM vehiculosWHERE marca = 'Kia' OR marca = 'Honda' AND disponible = 1;-- Con paréntesis: la intención queda explícita y sin ambigüedad.SELECT marca, disponible FROM vehiculosWHERE (marca = 'Kia' OR marca = 'Honda') AND disponible = 1;

Consulta

¿Qué selecciona?

`marca = 'Kia' OR marca = 'Honda' AND disponible = 1`

Todos los Kia (sin importar disponibilidad) + los Honda que sí están disponibles.

`(marca = 'Kia' OR marca = 'Honda') AND disponible = 1`

Los Kia o Honda que además están disponibles.

Ejemplo cotidiano

Es como la frase 'quiero pastel o helado y refresco': sin más contexto, es ambiguo si el refresco va con las dos opciones o solo con el helado. Los paréntesis en SQL cumplen el mismo papel que decir la frase completa sin ambigüedad: '(quiero pastel o helado) y refresco'.

## Un segundo ejemplo, con tres condiciones

La regla 'AND antes que OR' se aplica sin importar cuántas condiciones haya. En una expresión con tres condiciones y una mezcla de AND/OR, conviene identificar primero cada bloque unido por AND, y después ver cómo esos bloques se combinan con OR:

-- Se lee como: (marca = 'Kia' AND disponible = 1) OR (marca = 'Mazda' AND disponible = 1) OR id_sucursal = 3SELECT marca, disponible, id_sucursal FROM vehiculosWHERE marca = 'Kia' AND disponible = 1   OR marca = 'Mazda' AND disponible = 1   OR id_sucursal = 3;

Aquí hay tres 'bloques' separados por OR: marca = 'Kia' AND disponible = 1, marca = 'Mazda' AND disponible = 1, y simplemente id_sucursal = 3 (que no tiene AND, así que es su propio bloque). Basta con que se cumpla cualquiera de los tres.

Error común

Confiar en la precedencia de memoria en vez de usar paréntesis. Aunque el resultado sea el correcto, una consulta con paréntesis explícitos es más fácil de leer y de mantener — y elimina cualquier duda sobre qué se quiso decir.

Listo para la certificación

El objetivo ITS 3.2 lista explícitamente AND, OR y NOT. Es común que una pregunta muestre una condición sin paréntesis y pida identificar exactamente qué filas selecciona — recuerda que AND liga más fuerte que OR.
