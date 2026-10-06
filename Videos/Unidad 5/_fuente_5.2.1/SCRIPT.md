[curious] Ya sabes construir consultas: eliges columnas, combinas tablas con JOIN, filtras con WHERE, agrupas con GROUP BY, y ordenas con ORDER BY. Ahora aprenderás a diagnosticar por qué una consulta falla. Empezamos por los errores de sintaxis: la consulta está mal formada y el motor no logra entenderla, sin llegar siquiera a revisar las tablas.

[warmly] La regla más importante: el orden de las cláusulas es fijo. Primero SELECT, con las columnas. Segundo, FROM, con la tabla y sus JOIN. Tercero, WHERE. Cuarto, GROUP BY. Quinto, HAVING. Y sexto, ORDER BY. Ninguna otra combinación es válida, aunque todas las palabras estén bien escritas. Aunque una consulta no use todas las cláusulas, las que use deben respetar ese orden relativo.

El error clásico: ORDER BY antes de GROUP BY. Imagina: SELECT sucursal, COUNT con asterisco, FROM empleados, ORDER BY sucursal, y después GROUP BY sucursal. El motor se detiene en GROUP BY, porque ORDER BY debe ser siempre la última cláusula. Es uno de los errores más frecuentes en consultas con agregación, porque escribimos las cláusulas en el orden en que las pensamos, en vez del orden que SQL exige. La corrección es simplemente intercambiar las dos líneas.

[warmly] Veamos otros errores de sintaxis frecuentes.

Primero, un JOIN sin ON. INNER JOIN sucursales, sin la condición. A diferencia de la forma antigua con comas, la palabra JOIN explícita, sea INNER, LEFT, RIGHT o FULL, siempre exige su ON. Omitirlo es un error de sintaxis, no un producto cartesiano silencioso.

Segundo, WHERE antes de FROM. FROM debe ir inmediatamente después de la lista de columnas del SELECT.

Y tercero, una coma de más al final de la lista de columnas. SELECT marca, coma, modelo, coma, FROM vehículos. La coma después de modelo deja la lista incompleta: el motor espera un tercer nombre de columna y en su lugar encuentra FROM.

En SQL Server, estos errores suelen aparecer como el mensaje ciento dos: sintaxis incorrecta cerca de cierta palabra. Esa palabra es la pista: ahí es donde el motor dejó de entender.

Es como armar una oración con las palabras en el orden equivocado. Una persona la entiende por el contexto, pero un motor SQL exige la gramática exacta, sin excepciones.

[warmly] Un error común: confundir el orden en que escribes las cláusulas con el orden en que el motor las ejecuta internamente. Internamente, primero va FROM, luego WHERE, GROUP BY, HAVING, SELECT y al final ORDER BY. Pero para escribir, lo único que importa es el orden fijo: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.

Y una buena práctica: memoriza esa frase completa. Cuando una consulta falle sin explicación aparente, revisa primero que cada cláusula esté en su lugar.

[softly] En resumen, el orden de las cláusulas es fijo, y un JOIN siempre lleva ON. En el siguiente tema veremos errores que aparecen aunque la sintaxis sea correcta: la columna ambigua y el GROUP BY inválido.
