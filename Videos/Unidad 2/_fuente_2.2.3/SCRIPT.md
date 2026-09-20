[curious] Las necesidades de un reporte cambian. Quizás la vista de vehículos disponibles ahora también debe mostrar el año del vehículo. O quizás una vista ya no le sirve a nadie, y conviene retirarla. Para esto existen ALTER VIEW y DROP VIEW, con una lógica muy parecida a la de las tablas.

[warmly] Empecemos con ALTER VIEW, que reemplaza por completo la consulta que define una vista que ya existe. La sintaxis es igual a la de CREATE VIEW, cambiando solo la palabra clave inicial. Escribimos ALTER VIEW, el nombre de la vista, AS, y el nuevo SELECT, ahora con la columna del año incluida.

Después de este cambio, cualquier consulta que use la vista obtiene automáticamente la nueva definición, sin que nadie tenga que tocar los reportes que ya la usaban. Esa es, precisamente, una de las grandes ventajas de centralizar la lógica en una vista.

Piensa otra vez en el menú del restaurante. ALTER VIEW es como corregir la receta de la ensalada de la casa, sin cambiarle el nombre. El cliente sigue pidiendo lo mismo, pero ahora recibe la versión mejorada.

Una nota sobre los motores. ALTER VIEW existe en MySQL y en SQL Server. En Oracle, para redefinir una vista, se usa CREATE OR REPLACE VIEW, que también funciona en MySQL.

[warmly] Ahora, DROP VIEW. Elimina la definición de la vista. Escribimos DROP VIEW, y el nombre. Y aquí hay una diferencia importante con DROP TABLE: no se pierde ningún dato, porque la vista nunca almacenó filas. Eso sí, cualquier consulta o reporte que dependiera de esa vista dejará de funcionar en cuanto se elimine.

Algunos motores admiten DROP VIEW IF EXISTS, para evitar un error si la vista ya no existía. Es muy útil dentro de un script que quieres poder ejecutar varias veces sin que falle. DROP VIEW es, sencillamente, quitar ese plato del menú.

Resumamos cuándo usar cada comando. Si la vista ya no da la información correcta, y hay que cambiar su SELECT: ALTER VIEW. Si la vista ya no es necesaria para nadie: DROP VIEW. Y si quieres eliminarla sin saber con certeza si existe, la variante con IF EXISTS.

Un error común: confundir DROP VIEW con DROP TABLE, y temer perder datos al eliminar una vista. Como la vista no guarda filas propias, eliminarla nunca borra información de las tablas base. Solo deja de existir el atajo con nombre hacia esa consulta.

[softly] En resumen, ALTER VIEW redefine una vista, y DROP VIEW la elimina, sin tocar los datos. En el siguiente tema veremos para qué sirven las vistas en la práctica: seguridad y simplificación.
