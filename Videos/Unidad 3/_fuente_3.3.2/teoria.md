# 3.3.2 GROUP BY

Las funciones de agregación del tema anterior resumen toda la tabla en un solo valor. GROUP BY cambia eso: en vez de un solo resumen, produce un resumen por cada grupo — un total de ventas por sucursal, un conteo de vehículos por marca. Es, junto con las funciones de agregación, la base de casi cualquier reporte.

## Sintaxis

-- ¿Cuántos vehículos hay de cada marca?SELECT marca, COUNT(*) AS cuantosFROM vehiculosGROUP BY marcaORDER BY marca;

GROUP BY toma todas las filas que comparten el mismo valor en marca y las junta en un solo grupo; la función de agregación (COUNT(*)) se calcula por cada grupo, no sobre toda la tabla.

marca

cuantos

Honda

2

Kia

2

Mazda

1

Nissan

1

Toyota

2

Ejemplo cotidiano

Es como separar una pila de fotos en montones por persona y contar cuántas fotos tiene cada quien: primero se agrupa (una pila por persona), luego se cuenta cada pila por separado.

## La regla de oro de GROUP BY

Toda columna que aparece en el SELECT, si NO está dentro de una función de agregación, debe aparecer también en GROUP BY. La razón es conceptual: dentro de un grupo puede haber varias filas con valores distintos en otras columnas, y SQL no sabe cuál de esos valores mostrar a menos que se le diga explícitamente que agrupe por esa columna también.

-- ERROR: 'modelo' no está agrupado ni dentro de una función de agregaciónSELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca;-- CORRECTO: agregar 'modelo' al GROUP BYSELECT marca, modelo, COUNT(*) FROM vehiculos GROUP BY marca, modelo;

## GROUP BY con varias columnas

-- Vehículos por sucursal y disponibilidadSELECT id_sucursal, disponible, COUNT(*) AS cuantosFROM vehiculosGROUP BY id_sucursal, disponibleORDER BY id_sucursal, disponible;

Con varias columnas, cada combinación distinta de valores forma su propio grupo — aquí, cada combinación de sucursal y disponibilidad.

## GROUP BY con SUM

-- Monto total de vehículos (por precio de lista) en cada sucursalSELECT id_sucursal, SUM(precio) AS valor_inventarioFROM vehiculosGROUP BY id_sucursalORDER BY valor_inventario DESC;

id_sucursal

valor_inventario

2

655000

1

560000

3

308000

Este patrón — agrupar por una dimensión (sucursal, marca, cliente, mes) y sumar o contar una métrica — es, en esencia, cómo se construyen la mayoría de los reportes de negocio en SQL.

## GROUP BY con AVG, sobre una tabla distinta

GROUP BY funciona igual sobre cualquier tabla, no solo vehiculos. Por ejemplo, la comisión promedio por puesto en empleados:

SELECT puesto, COUNT(*) AS cuantos, AVG(comision_pct) AS comision_promedioFROM empleadosGROUP BY puestoORDER BY puesto;

puesto

cuantos

comision_promedio

Gerente

1

2.0

Vendedor

5

4.0

## GROUP BY después de un JOIN

GROUP BY también funciona sobre el resultado de un JOIN (Lección 3.1): las filas se combinan primero, y después se agrupan.

-- Número de ventas por sucursal (usando el nombre, no el id)SELECT s.nombre AS sucursal, COUNT(*) AS num_ventasFROM ventas veINNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculoINNER JOIN sucursales s ON v.id_sucursal = s.id_sucursalGROUP BY s.nombreORDER BY num_ventas DESC;

sucursal

num_ventas

AutoPrisma Centro

3

AutoPrisma Norte

1

AutoPrisma Sur

1

Error común

Poner una columna en el SELECT sin ponerla también en GROUP BY (ni envolverla en una función de agregación). El motor rechaza la consulta con un error — es exactamente el mismo tipo de error que se estudia a fondo en la Unidad 5 (solución de problemas).

Buena práctica

Antes de escribir GROUP BY, conviene responder dos preguntas: '¿por qué dimensión quiero agrupar?' (esa va en GROUP BY) y '¿qué quiero medir dentro de cada grupo?' (eso va en una función de agregación).

Listo para la certificación

GROUP BY es explícito en el objetivo ITS 3.3. Ante un SELECT con una función de agregación y otras columnas, revisa primero si esas otras columnas están en el GROUP BY — es la fuente más común de errores de sintaxis en consultas de agregación.
