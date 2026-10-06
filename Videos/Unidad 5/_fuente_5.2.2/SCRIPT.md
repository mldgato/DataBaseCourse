[curious] A veces una consulta está perfectamente escrita, el motor la entiende sin problema, y aun así falla al ejecutarse. Porque el significado de alguna columna es ambiguo, o porque se violan las reglas de agregación de GROUP BY. Son errores en tiempo de ejecución, no de sintaxis.

[warmly] Empecemos con la columna ambigua. Es cuando el mismo nombre existe en varias tablas del JOIN. Por ejemplo, SELECT nombre, FROM empleados, JOIN sucursales, ON identificador de sucursal. Tanto empleados como sucursales tienen una columna llamada nombre: el del empleado y el de la sucursal. Si escribes solo nombre, el motor no puede decidir cuál quisiste, y en lugar de adivinar, reporta el error. En SQL Server, es el mensaje doscientos nueve: nombre de columna ambiguo.

La solución es calificar la columna con su alias: e punto nombre, o s punto nombre. Fíjate: puesto nunca es ambigua, porque solo existe en la tabla de empleados. La ambigüedad depende de qué tablas participan en la consulta.

[warmly] Ahora, el GROUP BY inválido. SELECT sucursal, nombre, COUNT con asterisco, FROM empleados, GROUP BY sucursal. El motor rechaza esta consulta: la columna nombre no está agrupada ni dentro de una función de agregación. En SQL Server es el mensaje ocho mil ciento veinte.

La regla es estricta: toda columna del SELECT que no esté en GROUP BY debe estar dentro de una función de agregación. Nombre no cumple ninguna de las dos, así que el motor no sabe qué valor mostrar para un grupo que puede tener varias filas con nombres distintos.

Hay dos formas de corregirlo, según lo que necesites. Opción uno: agregar nombre al GROUP BY, si tiene sentido agrupar también por esa columna. Opción dos: envolverla en una función de agregación, como MIN de nombre, si solo quieres un valor representativo.

Es como pedir el color del carro después de agrupar carros por marca. Si una marca tiene carros de varios colores, la pregunta no tiene una sola respuesta. Tienes que decidir si agrupas también por color, o pides un resumen, como cuántos colores distintos.

[warmly] ¿Cómo distinguir uno del otro? Lee el mensaje. Si dice que la columna es ambigua, la misma columna existe en dos tablas del FROM o del JOIN, y falta el alias. Si dice que debe aparecer en GROUP BY o estar dentro de una función de agregación, hay un GROUP BY y una columna del SELECT que no está agrupada ni agregada.

Un error común es confundirlos porque ambos mencionan una columna. La ambigüedad es sobre de qué tabla viene la columna, y se resuelve con un alias. El error de GROUP BY es sobre cómo resumir una columna dentro de un grupo, y se resuelve agregándola al GROUP BY o envolviéndola en una función.

Y una buena práctica: en cualquier consulta con JOIN, califica siempre las columnas con su alias, aunque en ese momento no haya ambigüedad. Así tu consulta no se rompe si alguien agrega después una tabla con una columna del mismo nombre.

[softly] En resumen, la columna ambigua se resuelve con un alias, y el GROUP BY inválido, agrupando o agregando la columna. En el siguiente tema pasamos a los errores en INSERT, UPDATE y DELETE.
