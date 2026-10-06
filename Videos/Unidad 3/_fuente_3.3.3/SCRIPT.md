[curious] WHERE filtra filas individuales, antes de agrupar. Pero, ¿cómo filtras por el resultado de una función de agregación? Por ejemplo: solo las marcas con dos o más vehículos. Para eso existe HAVING, que filtra grupos completos, después de que GROUP BY ya los formó.

[warmly] La sintaxis: SELECT marca, COUNT con asterisco AS cuántos. FROM vehículos. GROUP BY marca. HAVING COUNT con asterisco mayor o igual a dos. ORDER BY marca.

HAVING va después de GROUP BY y antes de ORDER BY. Su condición puede usar una función de agregación, algo que WHERE nunca puede hacer.

De las cinco marcas de AutoPrisma, HAVING descarta a Mazda y a Nissan, que tienen un solo vehículo, y conserva a Honda, Kia y Toyota. GROUP BY ya había calculado el conteo de las cinco; HAVING solo decide cuáles de esos grupos se muestran.

[warmly] ¿Por qué WHERE no puede hacerlo? Porque cuando WHERE se evalúa, todavía no existen los grupos. Escribir WHERE COUNT con asterisco mayor o igual a dos es un error de sintaxis. El orden lógico de una consulta con agregación siempre es: FROM y JOIN, después WHERE, luego GROUP BY, luego HAVING y por último ORDER BY.

Para resumirlo: WHERE actúa antes de agrupar, fila por fila, y no puede usar funciones de agregación. HAVING actúa después de agrupar, grupo por grupo, y sí puede usarlas.

Es como organizar un torneo. Primero descalificas a los jugadores individuales que no cumplen un requisito: eso es WHERE, antes de formar los equipos. Después, ya con los equipos formados, descalificas a los equipos que no llegan a cierto puntaje total: eso es HAVING.

[warmly] Y pueden trabajar juntos. De los vehículos disponibles, queremos solo las sucursales con dos o más. WHERE disponible igual a uno elimina primero los vehículos no disponibles. GROUP BY agrupa lo que queda por sucursal. Y HAVING se queda con las sucursales cuyo conteo, ya filtrado, es dos o más: en este caso, únicamente la sucursal dos. Cada cláusula hace su parte, en el orden correcto.

El error común es usar WHERE cuando la condición depende de una función de agregación, como WHERE SUM mayor que algo. Ese tipo de condición siempre va en HAVING.

Y una buena práctica: filtra con WHERE todo lo que puedas antes de agrupar, porque así hay menos filas que agrupar, y deja en HAVING solo lo que realmente depende del resultado agrupado. Es más eficiente y más claro de leer.

Para decidir cuál usar, hazte esta pregunta: ¿la condición depende de una función de agregación? Si es así, HAVING. Si no, WHERE.

[softly] En resumen, WHERE filtra filas antes de agrupar y HAVING filtra grupos después de agrupar. En el último tema de la lección construiremos reportes completos.
