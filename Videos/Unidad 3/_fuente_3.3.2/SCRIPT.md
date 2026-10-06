[curious] Las funciones de agregación resumen toda la tabla en un solo valor. Pero, ¿y si quieres un resumen por cada grupo? Un total de ventas por sucursal, un conteo de vehículos por marca. Para eso existe GROUP BY, y junto con las funciones de agregación, es la base de casi cualquier reporte.

[warmly] Veamos la sintaxis. Queremos saber cuántos vehículos hay de cada marca. SELECT marca, COUNT con asterisco AS cuántos. FROM vehículos. GROUP BY marca. ORDER BY marca.

GROUP BY toma todas las filas que comparten el mismo valor en marca y las junta en un solo grupo. La función de agregación se calcula por cada grupo, no sobre toda la tabla. El resultado: Honda, dos; Kia, dos; Mazda, uno; Nissan, uno; Toyota, dos.

Es como separar una pila de fotos en montones por persona, y contar cuántas fotos tiene cada quien. Primero se agrupa, una pila por persona, y luego se cuenta cada pila por separado.

[warmly] Ahora, la regla de oro. Toda columna que aparece en el SELECT, si no está dentro de una función de agregación, debe aparecer también en GROUP BY. La razón es sencilla: dentro de un grupo puede haber varias filas con valores distintos en las demás columnas, y SQL no sabe cuál mostrar.

Por eso SELECT marca, modelo, COUNT con asterisco, GROUP BY marca, es un error: el modelo no está agrupado. La corrección es agregarlo: GROUP BY marca, modelo.

Con varias columnas, cada combinación distinta de valores forma su propio grupo. Por ejemplo, vehículos por sucursal y disponibilidad.

[warmly] GROUP BY también combina con SUM. El valor del inventario en cada sucursal: SELECT sucursal, SUM de precio, GROUP BY sucursal. La sucursal dos suma seiscientos cincuenta y cinco mil dólares; la uno, quinientos sesenta mil; y la tres, trescientos ocho mil. Agrupar por una dimensión y medir una métrica es, en esencia, cómo se construye la mayoría de los reportes de negocio.

Funciona igual en cualquier tabla. Por ejemplo, la comisión promedio por puesto en empleados.

Y también después de un JOIN: las filas se combinan primero y después se agrupan. Así puedes contar las ventas por sucursal usando el nombre en lugar del número: el Centro tiene tres, el Norte una y el Sur una.

[warmly] El error común ya lo viste: poner una columna en el SELECT sin ponerla en GROUP BY ni dentro de una función de agregación. El motor rechaza la consulta.

Y una buena práctica: antes de escribir, responde dos preguntas. ¿Por qué dimensión quiero agrupar? Esa va en GROUP BY. ¿Qué quiero medir dentro de cada grupo? Eso va en una función de agregación.

[softly] En resumen, GROUP BY forma un grupo por cada valor distinto y calcula la agregación dentro de cada uno. En el siguiente tema veremos HAVING.
