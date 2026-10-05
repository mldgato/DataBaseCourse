[warmly] Todos los JOIN que hemos visto usan una condición ON para decidir qué filas combinar. CROSS JOIN es distinto: combina cada fila de una tabla con cada fila de la otra, sin ninguna condición. Por eso se le llama producto cartesiano.

[warmly] La sintaxis es: SELECT e punto nombre AS empleado, s punto nombre AS sucursal. FROM empleados e. CROSS JOIN sucursales s. Observa que no lleva ON, porque no hay ninguna condición de coincidencia que evaluar. Si empleados tiene seis filas y sucursales tiene tres, el resultado tiene exactamente seis por tres, dieciocho filas: todas las combinaciones posibles, sin importar en qué sucursal trabaje realmente cada empleado.

Es como un menú que ofrece elegir una entrada y un plato fuerte. Si hay cuatro entradas y cinco platos fuertes, existen veinte combinaciones posibles, una por cada par. CROSS JOIN genera exactamente esa lista completa.

[warmly] ¿Y para qué sirve, si mezcla filas sin relación real? Es útil cuando necesitas generar todas las combinaciones posibles entre dos conjuntos, como punto de partida para un análisis. Por ejemplo, listar todas las combinaciones de empleado y sucursal para luego marcar cuáles son válidas, o generar una tabla de posibles turnos, tallas o promociones cruzadas.

Existe además una forma antigua: listar las tablas separadas por coma en el FROM. SELECT e punto nombre, s punto nombre, FROM empleados e, coma, sucursales s. Esa sintaxis sigue siendo válida en la mayoría de los motores, y produce el mismo producto cartesiano que un CROSS JOIN explícito, si no se agrega una condición en el WHERE. La diferencia es que aquí el producto cartesiano es implícito: nada en la sentencia lo avisa, salvo que reconozcas el patrón de dos tablas separadas por coma, sin un WHERE que las relacione.

Un error común: escribir un INNER JOIN sin ON, y terminar con muchas más filas de las esperadas. Un resultado sorprendentemente grande, y sin sentido lógico, es la señal clásica de un producto cartesiano no intencional. Lo mismo ocurre con FROM tabla uno, coma, tabla dos, sin WHERE: parece una consulta normal, pero es un producto cartesiano disfrazado.

Y para recordar: una tabla de N filas con otra de M filas produce siempre N por M filas.

[softly] En resumen, CROSS JOIN combina todas con todas, sin condición, y su resultado crece como el producto de ambas tablas. En el siguiente tema veremos el self join.
