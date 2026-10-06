# 5.2.1 Errores de sintaxis en SELECT / JOIN

La Unidad 3 enseñó a construir consultas SELECT: columnas, JOIN, WHERE, GROUP BY, HAVING, ORDER BY. Esta lección enseña a diagnosticar por qué una consulta SELECT falla — empezando, igual que en 5.1, por los errores de sintaxis: la consulta está mal formada y el motor no logra entenderla, sin llegar siquiera a revisar las tablas.

## La regla más importante: el orden de las cláusulas es fijo

SQL exige que las cláusulas de un SELECT aparezcan siempre en este orden. Ninguna combinación distinta es válida, aunque todas las palabras estén bien escritas:

Orden

Cláusula

Obligatoria

1

SELECT columnas

Sí

2

FROM tabla [JOIN ... ON ...]

Sí (excepto SELECT sin FROM de una expresión suelta)

3

WHERE condición

No

4

GROUP BY columnas

No

5

HAVING condición

No (solo tiene sentido junto con GROUP BY)

6

ORDER BY columnas

No

## El error clásico: ORDER BY antes de GROUP BY

SELECT id_sucursal, COUNT(*) AS nFROM empleadosORDER BY id_sucursalGROUP BY id_sucursal;-- Error de sintaxis: 'GROUP' aparece donde ya no se esperaba nada-- (ORDER BY debe ser la ÚLTIMA cláusula, nunca antes de GROUP BY).

Es uno de los errores de sintaxis más frecuentes en consultas con agregación (Lección 3.3), precisamente porque ORDER BY y GROUP BY sirven para cosas relacionadas (organizar el resultado) y es fácil escribirlas en el orden en que se piensan, en vez del orden en que SQL las exige. La corrección es simplemente intercambiar las dos líneas.

SELECT id_sucursal, COUNT(*) AS nFROM empleadosGROUP BY id_sucursalORDER BY id_sucursal;   -- correcto: GROUP BY antes que ORDER BY

## Otros errores de sintaxis frecuentes en SELECT/JOIN

JOIN sin ON

SELECT e.nombre, s.nombreFROM empleados eINNER JOIN sucursales s;-- Error: el INNER JOIN necesita una condición ON.

A diferencia de la forma antigua FROM tabla1, tabla2 (Lección 3.1.9), la palabra JOIN explícita (INNER, LEFT, RIGHT, FULL) siempre exige su cláusula ON — omitirla es un error de sintaxis, no un producto cartesiano silencioso.

WHERE antes que FROM

SELECT nombreWHERE precio > 200000FROM vehiculos;-- Error: FROM debe ir inmediatamente después de la lista de columnas del SELECT.

Coma de más (o de menos) en la lista de columnas

SELECT marca, modelo,FROM vehiculos;-- La coma después de 'modelo' deja la lista de columnas incompleta:-- el motor espera un tercer nombre de columna y en su lugar encuentra FROM.

Error

Ejemplo (roto)

Corrección

ORDER BY antes de GROUP BY

... ORDER BY x GROUP BY x

... GROUP BY x ORDER BY x

JOIN sin ON

... INNER JOIN sucursales s;

... INNER JOIN sucursales s ON e.id_sucursal = s.id_sucursal;

WHERE antes de FROM

SELECT n WHERE ... FROM t

SELECT n FROM t WHERE ...

Coma de más al final de la lista

SELECT marca, modelo, FROM t

SELECT marca, modelo FROM t

Ejemplo cotidiano

Es como armar una oración leyendo las palabras en el orden equivocado: 'Vehículos de sucursal la muestra' se entiende por contexto para una persona, pero un motor SQL exige la gramática exacta, sin excepciones.

Error común

Pensar el orden de las cláusulas como el orden en que el motor las EJECUTA internamente (que en realidad es distinto: primero FROM/JOIN, luego WHERE, luego GROUP BY, luego HAVING, luego SELECT, y al final ORDER BY) y no como el orden en que hay que ESCRIBIRLAS. Para escribir la sentencia, lo único que importa es el orden fijo de arriba: SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY.

Buena práctica

Memorizar el orden con la frase completa 'SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY' (aunque una consulta no use todas las cláusulas, las que sí use deben respetar ese orden relativo).

Listo para la certificación

El objetivo ITS 5.2 pide reconocer errores de sintaxis en consultas de recuperación de datos. El examen suele mostrar una consulta con dos cláusulas intercambiadas (como ORDER BY antes de GROUP BY) y pedir identificar cuál sobra o está fuera de orden.
