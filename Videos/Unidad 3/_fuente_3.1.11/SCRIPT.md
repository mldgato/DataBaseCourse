[warmly] Todo lo visto hasta ahora combina columnas de distintas tablas, con JOIN. UNION e INTERSECT hacen algo diferente: combinan los resultados de dos consultas SELECT completas, como si fueran conjuntos. Apilan o cruzan sus filas, no sus columnas.

[warmly] Para combinar dos SELECT, ambos deben devolver el mismo número de columnas, en un orden compatible. Los nombres de columna no tienen que ser idénticos: se usan los de la primera consulta.

Empecemos con UNION, que junta las filas de ambas consultas, sin duplicados. SELECT marca FROM vehiculos WHERE id de sucursal igual a uno. UNION. SELECT marca FROM vehiculos WHERE id de sucursal igual a dos. Esta consulta junta las marcas de la sucursal uno con las de la sucursal dos, y elimina cualquier marca repetida. Cada marca aparece una sola vez, sin importar en cuántas de las dos consultas estaba.

Si en cambio quieres conservar todas las filas, incluidas las repetidas, usas UNION ALL. Es la misma consulta, escribiendo ALL después de UNION.

[warmly] Ahora, INTERSECT: solo lo que aparece en ambas consultas. Hace lo contrario de simplemente juntar: deja únicamente las filas que aparecen en el resultado de las dos a la vez. Por ejemplo, SELECT marca FROM vehiculos WHERE id de sucursal igual a uno. INTERSECT. SELECT marca FROM vehiculos WHERE disponible igual a uno. Devuelve solo las marcas que están en la sucursal uno, y que además tienen al menos un vehículo disponible.

Piensa en dos listas de invitados a dos eventos. UNION es la lista combinada de todos los invitados a cualquiera de los dos, sin repetir a nadie. INTERSECT es la lista de quienes fueron invitados a ambos.

Comparemos los tres. UNION junta las filas de las dos consultas, y elimina duplicados. UNION ALL también las junta, pero no elimina duplicados. E INTERSECT deja solo las filas que aparecen en ambas, y su resultado ya es un conjunto de valores únicos.

Un error común: combinar dos SELECT con distinto número de columnas, por ejemplo uno con dos y otro con tres. El motor rechaza la sentencia. Hay que igualar la cantidad de columnas en ambas consultas antes de combinarlas.

[softly] En resumen, UNION junta quitando duplicados, UNION ALL junta conservándolos, e INTERSECT deja solo lo común. Con esto terminamos la lección de consultas SELECT y combinación de tablas. En la siguiente lección aprenderás a filtrar y ordenar datos.
