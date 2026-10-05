[warmly] Un self join, o auto-combinación, es un JOIN donde una tabla se combina consigo misma. No es un tipo de JOIN nuevo: se puede usar INNER JOIN, LEFT JOIN y los demás. Es una forma particular de usarlos, cuando dos filas de la misma tabla necesitan compararse entre sí.

[warmly] La clave está en usar dos alias distintos para la misma tabla. Como ambos lados del JOIN son la misma tabla, es obligatorio darle un alias distinto a cada aparición. De lo contrario, el motor no podría distinguir a cuál de las dos copias se refiere cada columna.

El caso más citado es el de un empleado y su jefe. Si la tabla empleados tuviera una columna que apunta a otro empleado, un self join permitiría mostrar, en la misma fila, el nombre del empleado junto al de su jefe. Dos roles distintos, representados por la misma tabla.

[warmly] Veamos un ejemplo con AutoPrisma. No guarda una relación de jefe directo, pero sí podemos comparar vehículos entre sí. Por ejemplo, encontrar pares de vehículos de la misma marca, para detectar posible competencia interna de inventario entre sucursales.

SELECT a punto marca, a punto modelo AS vehículo uno, b punto modelo AS vehículo dos. FROM vehiculos a. INNER JOIN vehiculos b. ON a punto marca, igual a, b punto marca, AND a punto id del vehículo, distinto de, b punto id del vehículo.

A y b son dos alias distintos que apuntan a la misma tabla. La primera condición empareja vehículos de la misma marca. Y la segunda evita que un vehículo se empareje consigo mismo. Sin ella, cada vehículo aparecería emparejado con él mismo, lo cual no aporta nada.

Resumamos los dos elementos obligatorios. Los dos alias distintos, porque sin ellos el motor no distingue a cuál copia de la tabla se refiere cada columna. Y la condición que excluye la propia fila, porque sin ella cada fila se empareja también consigo misma.

Un error común: olvidar esa condición. El resultado no falla, pero incluye filas inútiles, donde ambos lados son exactamente la misma fila original.

Y una señal para reconocerlo: la misma tabla aparece dos veces en el FROM y el JOIN, cada vez con un alias distinto.

[softly] En resumen, un self join combina una tabla consigo misma, con dos alias y una condición que evita emparejar una fila con ella misma. En el último tema de esta lección veremos UNION e INTERSECT.
