[curious] Este tema no presenta sintaxis nueva. Junta todo lo aprendido en la lección y lo combina con lo de las lecciones anteriores, para construir reportes completos, del tipo que un gerente de AutoPrisma pediría de verdad.

[warmly] Reporte uno: ventas totales por sucursal. Usamos un LEFT JOIN desde sucursales hacia vehículos, y otro hacia ventas, para no perder sucursales sin ventas. Agrupamos por el nombre de la sucursal, contamos las ventas y sumamos el precio de venta, ordenado por el total vendido. El resultado: el Centro, tres ventas por cuatrocientos dieciséis mil dólares; el Sur, una por doscientos cinco mil; y el Norte, una por ciento cuarenta y ocho mil. Aquí se combinan tres ideas: un LEFT JOIN, un GROUP BY por sucursal, y dos funciones de agregación calculadas dentro de cada grupo.

[warmly] Reporte dos: precio promedio por marca, solo de los vehículos disponibles. WHERE disponible igual a uno filtra antes de agrupar. Luego GROUP BY marca, con el promedio y el conteo, ordenado por precio promedio. Nissan no aparece porque su único vehículo no está disponible, y WHERE lo elimina antes de que GROUP BY llegue a formar ese grupo.

[warmly] Reporte tres: empleados cuya comisión total supera cierto umbral. Combinamos un INNER JOIN entre empleados y ventas, una columna calculada dentro de SUM, el precio de venta multiplicado por la comisión y dividido entre cien, un GROUP BY por empleado, y un HAVING que exige que esa suma supere cinco mil dólares. Ana López acumula once mil; Elsa Peña, nueve mil doscientos veinticinco; y Carla Ruiz, siete mil cuatrocientos. Fíjate que la comisión es un porcentaje, por eso dividimos entre cien.

Con esto, tienes un método de cinco pasos para construir cualquier reporte con agregación.

Primero, identifica la métrica: ¿qué quieres medir? Un total, un conteo, un promedio. Eso es una función de agregación.

Segundo, identifica la dimensión: ¿por qué quieres separar el resultado? Por sucursal, por marca, por empleado. Eso va en GROUP BY.

Tercero, el filtro de filas: ¿hay alguna condición sobre los datos originales, antes de agrupar? Eso va en WHERE.

Cuarto, el filtro de grupos: ¿hay alguna condición sobre el resultado ya agrupado? Eso va en HAVING.

Y quinto, el orden del reporte: ORDER BY, a menudo por la misma métrica calculada.

Ante cualquier enunciado de reporte, empieza siempre por la métrica y la dimensión. El resto de la consulta se arma alrededor de esas dos decisiones.

[softly] Con esto terminamos la Unidad tres: ya sabes elegir columnas, combinar tablas, filtrar, ordenar y resumir datos. En la siguiente unidad aprenderás a modificar los datos con INSERT, UPDATE y DELETE.
