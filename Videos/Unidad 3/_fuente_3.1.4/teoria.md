# 3.1.4 DISTINCT: eliminar duplicados

Al seleccionar solo algunas columnas de una tabla con muchas filas, es común que varias filas terminen teniendo el mismo valor en esas columnas — por ejemplo, varios vehículos de la misma marca. DISTINCT elimina esas repeticiones del resultado.

## Sintaxis

SELECT DISTINCT marcaFROM vehiculos;

Sin DISTINCT, esta consulta devolvería una fila por cada vehículo (8 filas, con marcas repetidas). Con DISTINCT, devuelve una sola fila por cada marca diferente que exista en la tabla.

## DISTINCT considera TODAS las columnas seleccionadas juntas

Cuando se seleccionan varias columnas, DISTINCT no elimina duplicados columna por columna: elimina filas donde la combinación completa de todas las columnas seleccionadas se repite.

SELECT DISTINCT marca, id_sucursalFROM vehiculos;

Esta consulta deja una fila por cada combinación distinta de marca y sucursal — si 'Toyota' aparece en dos sucursales distintas, esas dos combinaciones sí se conservan ambas, porque como combinación (marca, sucursal) no son iguales entre sí.

Consulta

¿Qué elimina?

`SELECT DISTINCT marca FROM vehiculos;`

Marcas repetidas — una fila por marca.

`SELECT DISTINCT marca, id_sucursal FROM vehiculos;`

Combinaciones repetidas de (marca, sucursal) — no marcas por separado.

`SELECT marca FROM vehiculos;` (sin DISTINCT)

Nada — una fila por cada vehículo, aunque la marca se repita.

Ejemplo cotidiano

Es como pedir la lista de 'ciudades donde tenemos clientes' en vez de la lista de 'clientes': si diez clientes viven en la misma ciudad, sin DISTINCT esa ciudad aparecería diez veces; con DISTINCT aparece una sola.

Error común

Colocar DISTINCT antes de cada columna (SELECT DISTINCT marca, DISTINCT modelo). DISTINCT se escribe una sola vez, justo después de SELECT, y aplica a toda la lista de columnas junta.

Listo para la certificación

El objetivo ITS 3.1 menciona DISTINCT explícitamente. Ante un ejercicio, distingue si se pide eliminar duplicados de una sola columna o de una combinación de varias — la sintaxis es la misma, pero el resultado cambia según cuántas columnas se seleccionen.
