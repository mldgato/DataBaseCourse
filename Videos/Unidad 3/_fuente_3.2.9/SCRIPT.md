[curious] IN compara una columna contra una lista de valores, buscando una coincidencia exacta. ¿Y si quieres comparar con mayor que, o con menor que? Para eso existen ANY y ALL: comparan una columna contra los resultados de una subconsulta, con cualquiera de los operadores de comparación.

[warmly] Empecemos con ANY. Una expresión con ANY es verdadera si la comparación se cumple contra al menos uno de los valores que devuelve la subconsulta.

Un ejemplo. Queremos los vehículos más caros que algún Kia. WHERE precio mayor que ANY, y entre paréntesis, un SELECT precio FROM vehículos WHERE marca igual a Kia. AutoPrisma tiene dos Kia: uno de doscientos diez mil dólares y otro de noventa y ocho mil. Con ANY, basta con superar a uno de ellos. En la práctica, es mayor que el más barato de los dos, noventa y ocho mil, porque superar al menor ya es ser mayor que alguno.

[warmly] Ahora ALL. Es verdadero solo si la comparación se cumple contra todos los valores de la subconsulta. Es la condición más exigente de las dos.

Con el mismo ejemplo: precio mayor que ALL, y la misma subconsulta de los Kia. Ahora el precio debe superar a ambos Kia. En la práctica, superar al más caro, doscientos diez mil, porque superar solo al más barato no basta para superar a todos. Solo tres vehículos lo logran: la Hilux, de doscientos ochenta mil; la CR-V, de doscientos cuarenta y cinco mil; y la CX-5, de doscientos sesenta mil.

Una regla para recordar. Mayor que ANY equivale a mayor que el valor más pequeño de la subconsulta. Mayor que ALL equivale a mayor que el valor más grande.

[warmly] Hay un caso particular interesante: columna igual a ANY es exactamente lo mismo que columna IN. Ambos preguntan si el valor coincide con alguno de los que devuelve la subconsulta. IN es, en el fondo, un caso especial y más legible de igual a ANY.

La subconsulta puede ser cualquier SELECT válido. Por ejemplo, empleados cuya comisión supera la de todos los vendedores de la sucursal uno. Los vendedores de esa sucursal tienen cuatro, tres y medio, y tres por ciento; el mayor es cuatro. Mayor que ALL selecciona entonces a quien tenga más de cuatro por ciento: Carla Ruiz, con cinco, y Elsa Peña, con cuatro y medio.

Es como decir: soy más alto que alguno de mis hermanos. Es fácil de cumplir: basta con ser más alto que el más bajito. Pero soy más alto que todos mis hermanos es mucho más exigente: hay que superar al más alto.

Un caso especial del estándar: si la subconsulta no devuelve ninguna fila, ANY siempre es falso y ALL siempre es verdadero. No es intuitivo, pero conviene recordarlo.

[warmly] El error común es confundir ANY con ALL por su lectura en español. Mayor que cualquiera suena parecido a mayor que todos, pero ANY es la condición más fácil de cumplir y ALL la más difícil.

[softly] En resumen, ANY exige cumplir con al menos uno, ALL exige cumplir con todos. Con esto cerramos la lección de ordenar y filtrar datos. En la siguiente aprenderás a resumir datos con funciones de agregación.
