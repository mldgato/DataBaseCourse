[warmly] Cuando seleccionas solo algunas columnas de una tabla con muchas filas, es común que varias filas terminen con el mismo valor en esas columnas. Por ejemplo, varios vehículos de la misma marca. DISTINCT elimina esas repeticiones del resultado.

[warmly] La sintaxis es: SELECT DISTINCT marca, FROM vehiculos. Sin DISTINCT, esta consulta devolvería una fila por cada vehículo: ocho filas, con marcas repetidas. Con DISTINCT, devuelve una sola fila por cada marca diferente que exista en la tabla.

[warmly] Ahora, un punto clave: DISTINCT considera todas las columnas seleccionadas juntas. Cuando seleccionas varias columnas, no elimina duplicados columna por columna: elimina las filas donde la combinación completa se repite. Por ejemplo, SELECT DISTINCT marca, id de sucursal, FROM vehiculos. Deja una fila por cada combinación distinta de marca y sucursal. Si Toyota aparece en dos sucursales distintas, esas dos combinaciones se conservan, porque como combinación no son iguales entre sí.

Resumamos con tres consultas. SELECT DISTINCT marca elimina las marcas repetidas: una fila por marca. SELECT DISTINCT marca, sucursal elimina combinaciones repetidas, no marcas por separado. Y SELECT marca, sin DISTINCT, no elimina nada: una fila por cada vehículo, aunque la marca se repita.

Es como pedir la lista de ciudades donde tenemos clientes, en lugar de la lista de clientes. Si diez clientes viven en la misma ciudad, sin DISTINCT esa ciudad aparece diez veces. Con DISTINCT, aparece una sola.

Un caso de AutoPrisma: el gerente quiere saber en qué marcas trabaja la concesionaria, sin ver el inventario completo. Un SELECT DISTINCT marca le da exactamente eso.

Un error común: escribir DISTINCT antes de cada columna, como SELECT DISTINCT marca, DISTINCT modelo. DISTINCT se escribe una sola vez, justo después de SELECT, y aplica a toda la lista de columnas junta.

[softly] En resumen, DISTINCT elimina filas repetidas, mirando todas las columnas seleccionadas juntas, y se escribe una sola vez después de SELECT. En el siguiente tema veremos NULLIF.
