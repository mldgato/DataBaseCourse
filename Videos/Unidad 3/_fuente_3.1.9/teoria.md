# 3.1.9 CROSS JOIN (producto cartesiano)

Todos los JOIN vistos hasta ahora (3.1.6–3.1.8) usan una condición ON para decidir qué filas combinar. CROSS JOIN es distinto: combina cada fila de una tabla con cada fila de la otra, sin ninguna condición — por eso se le llama producto cartesiano.

## Sintaxis

SELECT e.nombre AS empleado, s.nombre AS sucursalFROM empleados eCROSS JOIN sucursales s;

Nótese que CROSS JOIN no lleva ON: no hay ninguna condición de coincidencia que evaluar. Si empleados tiene 6 filas y sucursales tiene 3, el resultado tiene exactamente 6 × 3 = 18 filas — todas las combinaciones posibles entre un empleado y una sucursal, sin importar en cuál trabaje realmente cada empleado.

Ejemplo cotidiano

Un menú de restaurante que ofrece 'elige 1 entrada + 1 plato fuerte' es un producto cartesiano: si hay 4 entradas y 5 platos fuertes, existen 4 × 5 = 20 combinaciones posibles, una por cada par (entrada, plato). CROSS JOIN genera exactamente ese tipo de lista completa de combinaciones.

## ¿Para qué sirve, si mezcla filas sin relación real?

CROSS JOIN es útil quien se necesita generar todas las combinaciones posibles entre dos conjuntos, como punto de partida para un análisis — por ejemplo, listar todas las combinaciones (empleado, sucursal) para luego marcar cuáles son válidas, o generar una tabla de posibles turnos, tallas, o promociones cruzadas.

## La forma antigua: listar tablas separadas por coma

Antes de que el estándar SQL adoptara la palabra JOIN, la única forma de combinar dos tablas era listarlas separadas por coma en el FROM. Esa sintaxis sigue siendo válida hoy en la mayoría de los motores, y produce el mismo producto cartesiano que un CROSS JOIN explícito si no se agrega una condición en el WHERE:

SELECT e.nombre, s.nombreFROM empleados e, sucursales s;-- Equivale exactamente a: FROM empleados e CROSS JOIN sucursales s;

La diferencia es que, con la coma, el producto cartesiano es implícito: nada en la sentencia avisa que se trata de un CROSS JOIN, a menos que se reconozca el patrón 'dos tablas separadas por coma, sin WHERE que las relacione'. Por eso el examen puede presentar exactamente esta forma — sin la palabra CROSS JOIN en ningún lado — y preguntar qué tipo de operación es.

Error común

Escribir un INNER JOIN sin ON (por accidente, o porque el motor lo permite como sinónimo de CROSS JOIN) y terminar con muchas más filas de las esperadas. Un resultado con una cantidad de filas sorprendentemente grande, que además no tiene sentido lógico, es la señal clásica de un producto cartesiano no intencional. La misma trampa aplica a FROM tabla1, tabla2 sin WHERE: parece una consulta normal, pero es un producto cartesiano disfrazado.

Listo para la certificación

El objetivo ITS 3.1 llama a CROSS JOIN explícitamente 'producto cartesiano (Cartesian product)'. Ante una pregunta sobre cuántas filas produce un CROSS JOIN entre una tabla de N filas y otra de M filas, la respuesta es siempre N × M. Y si la pregunta muestra FROM tabla1, tabla2 sin ON ni WHERE (la forma antigua, sin la palabra JOIN), sigue siendo un producto cartesiano — reconoce el patrón aunque no aparezca la palabra CROSS JOIN.
