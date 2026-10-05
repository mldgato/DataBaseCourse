[curious] En el tema anterior insertaste filas con valores escritos a mano, una por una. Pero ¿qué pasa si los valores que quieres insertar ya existen, en otra tabla o como resultado de una consulta? Para eso existe la segunda forma de INSERT: INSERT INTO SELECT. Copia el resultado de un SELECT directamente a una tabla, sin escribir VALUES.

[warmly] La sintaxis es: INSERT INTO, la tabla destino, y entre paréntesis las columnas. Y en lugar de VALUES, una sentencia SELECT. La regla clave: el SELECT debe devolver exactamente el mismo número de columnas que la lista del INSERT. No necesitan llamarse igual, pero sí coincidir en cantidad, en orden y en el tipo de dato.

Veamos un ejemplo. AutoPrisma quiere una tabla aparte solo con los vehículos disponibles para la venta, para compartirla con el equipo de marketing. Primero creamos la tabla vehiculos_disponibles, con identificador, marca, modelo y precio. Después, un INSERT INTO esa tabla, con un SELECT de esas cuatro columnas, FROM vehiculos, WHERE disponible igual a uno.

El WHERE filtra qué filas se copian. De los ocho vehículos de AutoPrisma, solo los cuatro disponibles llegan a la nueva tabla. La tabla original no se toca: INSERT INTO SELECT lee de una tabla y escribe en otra.

[warmly] También puedes guardar el resultado de una consulta agregada. Por ejemplo, un SELECT de la marca y un COUNT de vehículos, agrupado con GROUP BY marca, guardado en una tabla llamada reporte_marca. Así congelas un reporte en un momento dado, en lugar de recalcularlo cada vez. Fíjate que el SELECT tiene dos columnas, y la tabla destino también tiene dos. Los nombres no coinciden, y no hace falta: lo que importa es la posición y la cantidad.

Un error común: que el SELECT devuelva un número de columnas distinto al esperado, por ejemplo, olvidar una columna. El motor rechaza la sentencia completa con un error explícito, y no inserta nada a medias.

Y una buena práctica: antes de ejecutar un INSERT INTO SELECT sobre una tabla real, corre primero el SELECT solo y revisa el resultado. Es la forma más simple de confirmar qué filas se van a copiar.

Entonces, ¿cuándo usar cada forma? Si los datos no existen todavía en ninguna tabla, o son pocas filas conocidas, usa VALUES. Si los datos ya existen en otra tabla, o son el resultado de filtrar, combinar o agregar, y sobre todo si son muchas filas, usa SELECT. Y ojo: son excluyentes. Un INSERT usa VALUES o usa SELECT, nunca ambos a la vez.

[softly] En resumen, INSERT INTO SELECT copia filas desde una consulta, y exige que las columnas coincidan en cantidad. En el siguiente tema veremos qué pasa cuando los datos que insertas chocan con las restricciones de la tabla.
