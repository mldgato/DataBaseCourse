# 3.3.3 HAVING (vs. WHERE)

WHERE filtra filas individuales, antes de agrupar. Pero, ¿cómo se filtra por el resultado de una función de agregación — por ejemplo, 'solo las marcas con 2 o más vehículos'? Para eso existe HAVING: filtra grupos completos, después de que GROUP BY ya los formó.

## Sintaxis

-- Solo las marcas con 2 o más vehículosSELECT marca, COUNT(*) AS cuantosFROM vehiculosGROUP BY marcaHAVING COUNT(*) >= 2ORDER BY marca;

HAVING va después de GROUP BY (y antes de ORDER BY, si lo hay). Su condición puede usar una función de agregación — algo que WHERE nunca puede hacer, porque WHERE actúa antes de que existan los grupos.

marca

cuantos

Honda

2

Kia

2

Toyota

2

De las cinco marcas de AutoPrisma, HAVING descarta Mazda y Nissan (ambas con solo 1 vehículo) y conserva las tres marcas con 2 o más — GROUP BY ya había calculado el conteo de las cinco, HAVING solo decide cuáles de esos grupos se muestran.

## Por qué WHERE no puede hacer esto

Intentar WHERE COUNT(*) >= 2 es un error de sintaxis: en el momento en que WHERE se evalúa, todavía no se han formado los grupos, así que COUNT(*) no tiene ningún significado. El orden lógico de evaluación de una consulta con agregación es siempre: FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY.

Cláusula

¿Cuándo actúa?

¿Puede usar funciones de agregación?

WHERE

Antes de agrupar, fila por fila.

No.

HAVING

Después de agrupar, grupo por grupo.

Sí.

Ejemplo cotidiano

Es como organizar un torneo: primero se descalifica a jugadores individuales que no cumplen un requisito (WHERE, antes de formar los equipos), y después, ya con los equipos formados, se descalifica a los equipos que no llegan a cierto puntaje total (HAVING, sobre el resultado ya agrupado).

## WHERE y HAVING juntos

-- De los vehículos DISPONIBLES, solo las sucursales con 2 o másSELECT id_sucursal, COUNT(*) AS cuantosFROM vehiculosWHERE disponible = 1GROUP BY id_sucursalHAVING COUNT(*) >= 2ORDER BY id_sucursal;

Aquí WHERE elimina primero los vehículos no disponibles; GROUP BY agrupa lo que queda por sucursal; HAVING se queda solo con las sucursales cuyo conteo (ya filtrado por WHERE) es 2 o más — en este caso, únicamente la sucursal 2. Cada cláusula hace su parte, en el orden correcto.

Error común

Usar WHERE cuando la condición depende de una función de agregación (WHERE SUM(...) > ..., WHERE COUNT(*) > ...). Ese tipo de condición siempre va en HAVING.

Buena práctica

Filtrar con WHERE todo lo que se pueda filtrar ANTES de agrupar (reduce cuántas filas hay que agrupar) y dejar en HAVING solo lo que realmente depende del resultado agrupado. Es más eficiente y, sobre todo, más claro de leer.

Listo para la certificación

El objetivo ITS 3.3 pide explícitamente distinguir HAVING de WHERE. La pregunta clave para decidir cuál usar es: ¿la condición depende de una función de agregación? Si sí, HAVING; si no, WHERE.
