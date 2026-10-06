[curious] Hasta ahora, cada fila del resultado de un SELECT correspondía a una fila real de una tabla. Las funciones de agregación cambian esa lógica: en vez de mostrar cada fila, resumen muchas filas en un solo valor. Un total, un promedio, un conteo. Son la herramienta detrás de casi cualquier reporte: cuántas ventas hubo, cuánto se vendió en total, cuál es el precio promedio.

[warmly] Son cinco funciones. COUNT cuenta filas. SUM suma los valores numéricos. AVG calcula el promedio. MIN devuelve el valor más pequeño. Y MAX, el más grande.

Sin ninguna otra cláusula, una función de agregación colapsa toda la tabla en un solo valor, así que el resultado tiene una sola fila. Por ejemplo, SELECT COUNT, entre paréntesis, asterisco, AS total vehículos, FROM vehículos. O el precio promedio de todos los vehículos: SELECT AVG de precio, AS precio promedio.

[warmly] Hay una diferencia importante entre COUNT con asterisco y COUNT de una columna. COUNT con asterisco cuenta filas, sin importar si tienen valores nulos. COUNT de una columna cuenta solo las filas donde esa columna no es nula.

Un ejemplo: AutoPrisma tiene cinco clientes, pero Iván Roca no tiene correo registrado. COUNT asterisco devuelve cinco. COUNT de email devuelve cuatro. Es como contar cuántas personas hay en una sala, frente a contar cuántas de ellas traen paraguas.

Las funciones de agregación se combinan con WHERE. WHERE filtra primero, y la agregación se calcula solo sobre las filas que sobrevivieron. Por ejemplo, el precio máximo entre los vehículos disponibles.

Y un mismo SELECT puede tener varias funciones a la vez, cada una con su alias. Con los ocho vehículos de AutoPrisma obtienes: ocho vehículos; una suma de un millón quinientos veintitrés mil dólares; un promedio de ciento noventa mil trescientos setenta y cinco; un mínimo de noventa y ocho mil y un máximo de doscientos ochenta mil.

[warmly] Recuerda: SUM, AVG, MIN y MAX ignoran los valores nulos. No los tratan como cero; simplemente los excluyen del cálculo. Y si la tabla o el filtro quedan vacíos, COUNT con asterisco devuelve cero, y las otras cuatro devuelven NULL.

MIN y MAX, además, funcionan con texto y con fechas. Por ejemplo, la fecha de la primera y de la última venta.

Un error común: escribir COUNT de una columna esperando el total de filas, sin darte cuenta de que esa columna admite nulos. Si quieres cuántas filas hay en total, usa siempre COUNT con asterisco.

Y una buena práctica: usa siempre un alias con AS en las funciones de agregación. Sin alias, el nombre de la columna rara vez es claro para un reporte.

[softly] En resumen, las funciones de agregación resumen muchas filas en un solo valor e ignoran los nulos, salvo COUNT con asterisco. En el siguiente tema veremos cómo calcular un resumen por cada grupo con GROUP BY.
