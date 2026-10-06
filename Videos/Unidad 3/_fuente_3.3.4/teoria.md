# 3.3.4 Taller: reportes con agregación

Este tema no presenta sintaxis nueva: junta todo lo aprendido en la Lección 3.3 (y lo combina con lo de las Lecciones 3.1 y 3.2) para construir reportes completos, del tipo que un gerente de AutoPrisma pediría de verdad.

## Reporte 1: ventas totales por sucursal

SELECT s.nombre AS sucursal, COUNT(ve.id_venta) AS num_ventas, SUM(ve.precio_venta) AS total_vendidoFROM sucursales sLEFT JOIN vehiculos v ON v.id_sucursal = s.id_sucursalLEFT JOIN ventas ve ON ve.id_vehiculo = v.id_vehiculoGROUP BY s.nombreORDER BY total_vendido DESC;

sucursal

num_ventas

total_vendido

AutoPrisma Centro

3

416000

AutoPrisma Sur

1

205000

AutoPrisma Norte

1

148000

Este reporte combina tres ideas: un LEFT JOIN (Lección 3.1) para no perder sucursales sin ventas, GROUP BY por sucursal, y dos funciones de agregación (COUNT y SUM) calculadas dentro de cada grupo.

## Reporte 2: precio promedio por marca, solo las disponibles

SELECT marca, AVG(precio) AS precio_promedio, COUNT(*) AS cuantosFROM vehiculosWHERE disponible = 1GROUP BY marcaORDER BY precio_promedio DESC;

marca

precio_promedio

cuantos

Toyota

280000

1

Mazda

260000

1

Honda

245000

1

Kia

98000

1

Aquí WHERE (Lección 3.2) filtra antes de agrupar: el promedio se calcula solo sobre los vehículos disponibles de cada marca. Nissan no aparece porque su único vehículo (Sentra) no está disponible, así que WHERE lo elimina antes de que GROUP BY llegue a formar ese grupo.

## Reporte 3: empleados con comisión total por encima de cierto umbral

SELECT e.nombre, COUNT(ve.id_venta) AS ventas_realizadas, SUM(ve.precio_venta * e.comision_pct / 100) AS comision_totalFROM empleados eINNER JOIN ventas ve ON ve.id_empleado = e.id_empleadoGROUP BY e.nombreHAVING SUM(ve.precio_venta * e.comision_pct / 100) > 5000ORDER BY comision_total DESC;

nombre

ventas_realizadas

comision_total

Ana López

2

11000

Elsa Peña

1

9225

Carla Ruiz

1

7400

Este reporte combina INNER JOIN, una columna calculada dentro de SUM, GROUP BY y HAVING — prácticamente todo lo que enseña la Unidad 3. Nótese que comision_pct es un porcentaje (por ejemplo, 4.0 significa 4%), por eso la expresión dentro de SUM divide entre 100.

## Método para construir un reporte con agregación

- 1.  Identificar la MÉTRICA: ¿qué se quiere medir? (un total, un conteo, un promedio) → función de agregación.

- 2.  Identificar la DIMENSIÓN: ¿por qué se quiere separar el resultado? (por sucursal, por marca, por empleado) → columna de GROUP BY.

- 3.  Identificar el FILTRO DE FILAS: ¿hay alguna condición sobre los datos originales, antes de agrupar? → WHERE.

- 4.  Identificar el FILTRO DE GRUPOS: ¿hay alguna condición sobre el resultado ya agrupado? → HAVING.

- 5.  Decidir el ORDEN del reporte → ORDER BY (a menudo por la misma métrica calculada).

Listo para la certificación

Los reportes con agregación son, en la práctica, donde se combinan la mayoría de los temas de la Unidad 3. Ante un enunciado de reporte, identifica primero la métrica (agregación) y la dimensión (GROUP BY) antes de empezar a escribir SQL — el resto de la consulta se arma alrededor de esas dos decisiones.
