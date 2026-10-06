[curious] A veces no necesitas el resultado completo, sino solo las primeras filas: el vehículo más caro, los tres clientes más recientes. En SQL Server esto se hace con la cláusula TOP, que corta el resultado a un número fijo de filas.

[warmly] TOP va inmediatamente después de SELECT, y después de DISTINCT si lo hay, antes de la lista de columnas. Por ejemplo: SELECT TOP dos marca, modelo, precio. FROM vehículos. ORDER BY precio DESC. Obtienes los dos vehículos más caros. También se acepta el número entre paréntesis: SELECT TOP, abre paréntesis, dos, cierra paréntesis.

Fíjate en algo clave: TOP casi siempre va con ORDER BY. Sin ORDER BY, las primeras filas no tienen un significado confiable, porque, como vimos, el orden sin ORDER BY no está garantizado. Primero se define el criterio de orden, y después se corta a las filas que quedaron primero según ese criterio.

[warmly] Veamos cómo se combina con WHERE y ORDER BY. Queremos el vehículo disponible más barato. SELECT TOP uno marca, modelo, precio. FROM vehículos. WHERE disponible igual a uno. ORDER BY precio ASC.

El orden de las cláusulas es siempre el mismo. Primero WHERE filtra. Luego ORDER BY ordena lo que sobrevivió al filtro. Y por último TOP corta ese resultado, ya filtrado y ordenado.

Algunos ejemplos de lo que se pide y cómo se escribe. Los tres vehículos más caros: TOP tres, con ORDER BY precio DESC. Las cinco ventas más antiguas: TOP cinco, con ORDER BY fecha ASC. Y el cliente que aparece primero alfabéticamente: TOP uno, con ORDER BY nombre ASC.

Es como pedir el top tres de la tabla de posiciones. Primero hace falta un criterio de orden, más puntos primero, y solo después tiene sentido hablar de los primeros tres. Sin ese orden, los primeros tres serían arbitrarios.

[warmly] Una nota sobre otros motores. El estándar no define una única forma de limitar filas, y cada motor eligió la suya. En este curso practicamos únicamente la de SQL Server, que es TOP. Si en otro material ves la palabra LIMIT al final de una consulta, es la misma idea en otro motor, pero en SQL Server esa forma no es válida.

Y de ahí sale el error más común: escribir la limitación al final de la consulta, como LIMIT cinco, en lugar de al inicio. En SQL Server, TOP va justo después de SELECT. El otro error frecuente es olvidar ORDER BY, y dejar que el resultado dependa del azar.

[softly] En resumen, TOP corta el resultado a un número de filas, va justo después de SELECT y casi siempre se acompaña de ORDER BY. En el siguiente tema veremos cómo filtrar valores nulos con IS NULL.
