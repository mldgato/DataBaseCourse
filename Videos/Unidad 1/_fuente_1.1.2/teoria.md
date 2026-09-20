# 1.1.2 Registros y filas: una instancia de la entidad

Si la entidad es la clase de cosa (el concepto “vehículo”), el registro es una cosa concreta de esa clase: *ese* Toyota Corolla del año 2022 con su precio y su sucursal. En una tabla, cada registro ocupa una fila.

## Registro = fila = una instancia

Un registro (o fila) representa una única instancia de la entidad y contiene todos sus datos. En la tabla vehiculos, cada fila describe un vehículo específico del inventario:

id_vehiculo

marca

modelo

anio

precio

1

Toyota

Corolla

2022

145000

2

Toyota

Hilux

2023

280000

3

Honda

Civic

2021

150000

La primera fila es un vehículo; la segunda es otro. Si AutoPrisma tiene 8 vehículos en inventario, la tabla vehiculos tendrá 8 filas: un registro por cada uno.

## Dos ideas importantes sobre las filas

Las filas no tienen un orden garantizado

Aunque en pantalla veas las filas en cierto orden, la base de datos no garantiza ninguno por defecto. Por eso no se debe decir “la tercera fila”: para referirse a un registro concreto se usa su clave primaria (Lección 1.2). Si quieres un orden específico al consultar, se pide explícitamente con ORDER BY (Unidad 3).

Cada fila es un registro completo

Una fila reúne, en un solo lugar, todos los datos de esa instancia. No se parte un vehículo en dos filas ni se guardan dos vehículos en la misma fila. Esta correspondencia “una cosa = una fila” es la base de la integridad de los datos.

Sinónimos que verás

Registro, fila, *record*, *row* y *tupla* se usan como equivalentes. En este curso usaremos sobre todo registro y fila.

Actividad interactiva

Tema 1.1.2 — el alumno explora la tabla vehiculos en el simulador, cuenta registros e identifica qué representa cada fila.
