# 2.2.3 ALTER VIEW y DROP VIEW

Las necesidades de un reporte cambian: quizás la vista de vehículos disponibles ahora también debe mostrar el año del vehículo, o quizás una vista ya no le sirve a nadie y conviene retirarla. Para esto existen ALTER VIEW y DROP VIEW, con una lógica muy parecida a la ya vista para tablas (Lección 2.1).

## ALTER VIEW: redefinir una vista existente

ALTER VIEW reemplaza por completo la consulta que define una vista que ya existe. La sintaxis es igual a CREATE VIEW, cambiando solo la palabra clave inicial:

ALTER VIEW vw_vehiculos_disponibles AS    SELECT v.marca, v.modelo, v.anio, v.precio, s.nombre AS sucursal    FROM vehiculos v    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal    WHERE v.disponible = 1;

Después de este ALTER VIEW, cualquier consulta que use vw_vehiculos_disponibles obtiene automáticamente la nueva definición (con la columna anio incluida), sin que nadie tenga que tocar los reportes que ya la usaban — esa es, precisamente, una de las ventajas de centralizar la lógica en una vista.

## DROP VIEW: eliminar una vista

DROP VIEW elimina la definición de la vista. A diferencia de un DROP TABLE, aquí no hay ningún dato que se pierda — la vista nunca almacenó filas —, pero cualquier consulta o reporte que dependiera de esa vista dejará de funcionar en cuanto se elimine.

DROP VIEW vw_vehiculos_disponibles;

Algunos motores admiten DROP VIEW IF EXISTS nombre; para evitar un error si la vista ya no existía (por ejemplo, dentro de un script que se puede volver a ejecutar sin fallar).

Situación

Comando

La vista ya no da la información correcta y hay que cambiar su SELECT

ALTER VIEW nombre AS ...

La vista ya no es necesaria para nadie

DROP VIEW nombre;

Se quiere eliminar una vista sin saber con certeza si existe

DROP VIEW IF EXISTS nombre;

Ejemplo cotidiano

ALTER VIEW es como corregir la receta de ese plato del menú sin cambiarle el nombre: el cliente sigue pidiendo 'ensalada de la casa', pero a partir de ahora recibe la versión mejorada. DROP VIEW es sencillamente quitar ese plato del menú.

Error común

Confundir DROP VIEW con DROP TABLE y temer 'perder datos' al eliminar una vista. Como la vista no guarda filas propias, eliminarla nunca borra información de las tablas base; solo deja de existir el 'atajo' con nombre hacia esa consulta.

Listo para la certificación

El objetivo ITS 2.2 pide poder 'construir y analizar' sentencias que creen, alteren y eliminen vistas. Practica leer un CREATE VIEW o ALTER VIEW y predecir, sin ejecutarlo, qué columnas y filas devolvería un SELECT posterior sobre esa vista.
