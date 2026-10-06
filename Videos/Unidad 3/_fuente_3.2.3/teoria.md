# 3.2.3 ORDER BY

Sin ninguna instrucción adicional, un motor de base de datos no garantiza en qué orden llegan las filas de un SELECT — puede depender del orden físico de almacenamiento, de un índice usado internamente, o de otros factores invisibles para quien escribe la consulta. ORDER BY es la única forma confiable de pedir un orden específico en el resultado.

## Orden ascendente y descendente

-- Ascendente (ASC es el valor por defecto, se puede omitir)SELECT marca, modelo, precioFROM vehiculosORDER BY precio ASC;-- Descendente: del más caro al más baratoSELECT marca, modelo, precioFROM vehiculosORDER BY precio DESC;

ASC (ascendente, de menor a mayor) es el orden por defecto: si no se escribe nada después de la columna, se asume ASC. DESC (descendente, de mayor a menor) debe escribirse explícitamente.

## Ordenar por varias columnas

ORDER BY admite una lista de columnas separadas por coma. La primera columna manda; la segunda solo se usa para desempatar filas que quedaron iguales según la primera, y así sucesivamente:

SELECT id_sucursal, marca, precioFROM vehiculosORDER BY id_sucursal ASC, precio DESC;

Esta consulta agrupa visualmente los vehículos por sucursal (de menor a mayor número de sucursal) y, dentro de cada sucursal, los ordena del más caro al más barato. Cada columna del ORDER BY puede llevar su propia dirección — ASC y DESC no tienen que coincidir entre columnas.

id_sucursal

marca

precio

1

Toyota (Hilux)

280000

1

Toyota (Corolla)

145000

1

Nissan

135000

2

Mazda

260000

2

Honda (CR-V)

245000

2

Honda (Civic)

150000

## ORDER BY combinado con WHERE

ORDER BY se escribe siempre después de WHERE, cuando ambos están presentes — SQL exige ese orden de cláusulas. Primero se filtran las filas, y solo después se ordenan las que sobrevivieron al filtro:

-- Solo los vehículos disponibles, del más barato al más caroSELECT marca, modelo, precioFROM vehiculosWHERE disponible = 1ORDER BY precio ASC;

## ¿Dónde quedan los NULL?

Una columna con valores NULL (como clientes.email) también se puede usar en ORDER BY. La mayoría de los motores colocan los NULL al principio en orden ascendente y al final en orden descendente, tratándolos como 'el valor más pequeño posible' — aunque no es una regla universal entre todos los motores, así que si el orden exacto de los NULL importa, conviene revisarlo explícitamente.

Ejemplo cotidiano

Es como ordenar una lista de contactos por apellido: sin pedirlo explícitamente no hay garantía de que queden alfabéticos — podrían aparecer en el orden en que se guardaron. ORDER BY es el equivalente a decir 'ordénalos por apellido, de la A a la Z'.

Error común

Asumir que un SELECT sin ORDER BY siempre devuelve las filas 'en el orden en que se insertaron'. Puede parecer así en pruebas pequeñas, pero no es una garantía del lenguaje SQL — sin ORDER BY, el orden no está definido.

## Ordenar por una columna que no está en el SELECT

ORDER BY puede usar cualquier columna de las tablas de FROM, incluso si esa columna no aparece en la lista de SELECT — el orden se calcula igual, solo que la columna usada para ordenar no se muestra en el resultado final:

-- Se muestran marca y modelo, pero se ordena por año (que no se muestra)SELECT marca, modelo FROM vehiculosORDER BY anio DESC;

Listo para la certificación

ORDER BY se combina naturalmente con TOP (tema 3.2.7): para pedir 'los 3 vehículos más caros', primero se ordena por precio DESC y luego se limita a las primeras 3 filas.

## Ordenar por una columna calculada o un alias

ORDER BY también puede referirse al alias de una columna calculada (Lección 3.1), en vez de repetir toda la expresión:

SELECT marca, precio, precio * 1.16 AS precio_con_ivaFROM vehiculosORDER BY precio_con_iva DESC;

Esto se vuelve especialmente útil en la Lección 3.3, cuando el ORDER BY necesita ordenar por el resultado de una función de agregación (como un total de ventas) en vez de por una columna simple de la tabla.
