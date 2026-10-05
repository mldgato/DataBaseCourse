# 3.1.11 Combinar resultados: UNION e INTERSECT

Todo lo visto hasta ahora combina columnas de distintas tablas (JOIN). UNION e INTERSECT hacen algo diferente: combinan los resultados de dos consultas SELECT completas, como si fueran conjuntos — apilando o cruzando sus filas, no sus columnas.

## Requisitos para combinar dos SELECT

Para que dos consultas SELECT puedan combinarse con UNION o INTERSECT, ambas deben devolver el mismo número de columnas, en un orden compatible (aunque los nombres de columna no tengan que ser idénticos — se usan los nombres de la primera consulta).

## UNION: junta las filas de ambas consultas, sin duplicados

SELECT marca FROM vehiculos WHERE id_sucursal = 1UNIONSELECT marca FROM vehiculos WHERE id_sucursal = 2;

Esta consulta junta las marcas de vehículos de la sucursal 1 con las de la sucursal 2, eliminando cualquier marca que se repita entre ambos resultados — cada marca aparece una sola vez en el resultado final, sin importar en cuántas de las dos consultas apareciera.

## UNION ALL: junta las filas SIN eliminar duplicados

Si en cambio interesa conservar todas las filas, incluidas las repetidas, se usa UNION ALL:

SELECT marca FROM vehiculos WHERE id_sucursal = 1UNION ALLSELECT marca FROM vehiculos WHERE id_sucursal = 2;

## INTERSECT: solo lo que aparece en AMBAS consultas

INTERSECT hace lo contrario de simplemente 'juntar': deja únicamente las filas que aparecen en el resultado de ambas consultas a la vez.

SELECT marca FROM vehiculos WHERE id_sucursal = 1INTERSECTSELECT marca FROM vehiculos WHERE disponible = 1;-- Solo las marcas que están en la sucursal 1 Y que además tienen-- al menos un vehículo disponible.

Ejemplo cotidiano

Piensa en dos listas de invitados a dos eventos distintos. UNION es la lista combinada de todos los que fueron invitados a cualquiera de los dos eventos (sin repetir a nadie dos veces). INTERSECT es la lista de quienes fueron invitados a AMBOS eventos.

Operador

¿Qué filas conserva?

¿Elimina duplicados?

UNION

Las de la consulta 1 más las de la consulta 2.

Sí

UNION ALL

Las de la consulta 1 más las de la consulta 2.

No

INTERSECT

Solo las que aparecen en AMBAS consultas.

Sí (el resultado ya es un conjunto de valores únicos)

Error común

Intentar combinar dos SELECT que no tienen el mismo número de columnas (por ejemplo, uno con 2 columnas y otro con 3). El motor rechaza la sentencia — hay que igualar la cantidad de columnas seleccionadas en ambas consultas antes de combinarlas.

Listo para la certificación

El objetivo ITS 3.1 menciona explícitamente 'combine result sets by using UNION and INTERSECT'. Recuerda la diferencia clave: UNION junta (quitando duplicados salvo que se use ALL), INTERSECT solo deja lo común a ambas consultas.
