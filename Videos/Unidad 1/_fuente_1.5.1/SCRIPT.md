[curious] Ya sabes repartir la información en varias tablas y relacionarlas con claves. Pero, ¿cómo saber si un diseño está realmente bien hecho? Hoy empezamos una nueva lección: la normalización. Y lo primero es entender por qué hace falta.

[warmly] La normalización es el proceso de organizar las tablas de una base de datos para reducir la redundancia, es decir, los datos repetidos, y evitar los problemas que esa repetición provoca. En el fondo, es lo que ya venías haciendo al separar la información en tablas relacionadas. Ahora le pondremos reglas precisas.

Veamos el problema. Imagina que AutoPrisma registra todas sus ventas en una sola tabla, que repite en cada fila los datos del cliente, del vehículo y de la sucursal. Tenemos la venta uno: la cliente María Gómez, con su correo electrónico, compró un Corolla en la sucursal Centro, de la ciudad de Guatemala. La venta dos: la misma María Gómez, con el mismo correo, compra una Hilux, en la misma sucursal Centro. Y la venta tres: Luis Toc, compra un Civic en la sucursal Norte, en Quetzaltenango.

Fíjate: los datos de María, y los de la sucursal Centro, se repiten en varias filas. Esa redundancia es la raíz de tres problemas, llamados anomalías.

[warmly] La primera es la anomalía de actualización. Si María cambia de correo, hay que corregirlo en todas sus filas. Si se te olvida una, la tabla se contradice: el mismo cliente aparece con dos correos distintos, y ya no sabes cuál es el verdadero.

La segunda es la anomalía de inserción. No puedes registrar un vehículo nuevo en el inventario hasta que se venda, porque la fila solo existe cuando hay una venta. Datos que deberían existir por sí solos quedan atrapados.

Y la tercera es la anomalía de borrado. Si borras la única venta de un cliente, pierdes también sus datos de contacto, aunque siga siendo cliente. Borrar una cosa elimina, sin querer, otra.

Piensa en una hoja de cálculo donde reescribes el nombre y el teléfono de tu médico en cada cita. Si el médico cambia de teléfono, tienes que corregir decenas de filas. Y si borras la última cita, pierdes su contacto. Organizar la información en fichas separadas resuelve todo eso.

[warmly] Esa es la solución: separar la información en tablas relacionadas por claves, de modo que cada hecho se guarde una sola vez. La normalización nos dice cómo hacerlo por pasos, llamados formas normales: la primera, la segunda y la tercera. Se aplican siempre en ese orden: primero la primera forma normal, luego la segunda, y por último la tercera. Y estas ideas son las mismas en MySQL, SQL Server y Oracle, porque son principios de diseño, no de un motor en particular.

[softly] En el siguiente tema veremos la primera forma normal, con su regla de oro: un solo valor por celda.
