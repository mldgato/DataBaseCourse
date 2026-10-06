# 3.2.9 ANY y ALL

IN (tema 3.2.6) compara una columna contra una lista de valores buscando una coincidencia exacta. ANY y ALL van un paso más allá: comparan una columna contra los resultados de una subconsulta usando cualquiera de los operadores de comparación (>, <, >=, etc.), no solo =.

## ANY: se cumple con al menos un valor

expresión operador ANY (subconsulta) es verdadero si la comparación es verdadera contra al menos uno de los valores que devuelve la subconsulta.

-- Vehículos más caros que ALGÚN Kia (es decir, más caros que el Kia más barato)SELECT marca, precio FROM vehiculosWHERE precio > ANY (    SELECT precio FROM vehiculos WHERE marca = 'Kia');

AutoPrisma tiene dos Kia: uno de 210000 y uno de 98000. precio > ANY (...) selecciona cualquier vehículo cuyo precio sea mayor que al menos uno de esos dos valores — en la práctica, mayor que el más barato de los dos (98000), porque superar al menor ya es 'mayor que alguno'.

## ALL: se debe cumplir con todos los valores

expresión operador ALL (subconsulta) es verdadero solo si la comparación es verdadera contra todos los valores que devuelve la subconsulta — la condición más exigente de las dos.

-- Vehículos más caros que TODOS los Kia (más caros que el Kia más caro)SELECT marca, precio FROM vehiculosWHERE precio > ALL (    SELECT precio FROM vehiculos WHERE marca = 'Kia');

Aquí, para calificar, el precio debe superar ambos valores de Kia (210000 y 98000) — en la práctica, superar al más caro de los dos (210000), porque superar solo al más barato no bastaría para superar 'a todos'.

marca

precio

Toyota (Hilux)

280000

Honda (CR-V)

245000

Mazda (CX-5)

260000

Solo estos tres vehículos superan los 210000 del Kia más caro; el resto de la tabla (incluidos ambos Kia) queda fuera del resultado de precio > ALL (...).

## ANY con = es lo mismo que IN

Un caso particular vale la pena notarlo: columna = ANY (subconsulta) significa exactamente lo mismo que columna IN (subconsulta) — ambos preguntan si el valor coincide con alguno de los que devuelve la subconsulta. IN es, en el fondo, un caso especial y más legible de = ANY.

## Un ejemplo con empleados

ANY y ALL no están limitados a comparar contra una sola marca: la subconsulta puede ser cualquier SELECT válido. Este ejemplo busca empleados cuya comisión supera la de todos los vendedores de la sucursal 1:

SELECT nombre, puesto, comision_pctFROM empleadosWHERE comision_pct > ALL (    SELECT comision_pct FROM empleados    WHERE id_sucursal = 1 AND puesto = 'Vendedor');

Los vendedores de la sucursal 1 son Ana López (4.0%), Bruno Díaz (3.5%) y Frank Soto (3.0%); el mayor de esos tres es 4.0%. > ALL (...) selecciona entonces a cualquier empleado con una comisión mayor a 4.0% — en este caso, Carla Ruiz (5.0%) y Elsa Peña (4.5%).

Expresión

Equivale, en este caso, a comparar contra...

Precios de Kia: 210000 y 98000

`precio > ANY (subconsulta)`

el valor MÁS PEQUEÑO de la subconsulta

`precio > 98000`

`precio > ALL (subconsulta)`

el valor MÁS GRANDE de la subconsulta

`precio > 210000`

Ejemplo cotidiano

'Soy más alto que ALGUNO de mis hermanos' es una condición fácil de cumplir (basta con ser más alto que el más bajito); 'soy más alto que TODOS mis hermanos' es mucho más exigente (hay que superar al más alto de todos). ANY y ALL capturan exactamente esa diferencia.

Un caso especial: si la subconsulta no devuelve ninguna fila, ANY siempre es falso (no hay ningún valor con el cual comparar favorablemente) y ALL siempre es verdadero (no hay ningún valor que incumpla la condición) — es una regla del estándar SQL que conviene recordar, aunque no sea intuitiva a primera vista.

Error común

Confundir > ANY con > ALL por su lectura en español: 'mayor que cualquiera' suena parecido a 'mayor que todos', pero ANY es la condición más fácil de cumplir (basta con superar al menor) y ALL es la más difícil (hay que superar al mayor).

Listo para la certificación

ANY y ALL cierran el objetivo ITS 3.2. Suelen evaluarse pidiendo identificar a qué comparación simple equivale un > ANY o > ALL contra una subconsulta concreta — como en la tabla de arriba.
