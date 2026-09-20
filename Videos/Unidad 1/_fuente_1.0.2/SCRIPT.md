[curious] Casi todos hemos usado una hoja de cálculo para llevar una lista: los gastos del mes, los contactos, un inventario. Y funciona muy bien... hasta que la lista crece. ¿Por qué una hoja de cálculo se queda corta?

[warmly] Imagina que AutoPrisma registra todas sus ventas en una sola hoja gigante. En cada fila anota la venta y, junto a ella, el nombre completo del cliente, su ciudad y el nombre de la sucursal. Como un cliente compra varias veces, sus datos se escriben una y otra vez. Y aquí aparecen tres males clásicos.

El primero es la redundancia. El nombre y la ciudad del cliente se repiten en cada compra. Eso desperdicia espacio y, sobre todo, esfuerzo: cada vez que registras una venta, tienes que volver a escribirlo todo.

El segundo es la inconsistencia. Si una persona escribe "Guatemala", otra escribe "Guatemla" y una tercera "guatemala" en minúsculas, la computadora las trata como tres ciudades distintas. Cuando cuentes las ventas por ciudad, los totales saldrán mal, y nadie entenderá por qué.

Y el tercero son las anomalías de actualización. Si un cliente cambia de correo, hay que corregirlo en todas sus filas. Si se te olvida una sola, la hoja se contradice a sí misma: el mismo cliente aparece con dos correos distintos, y no sabes cuál es el correcto.

[warmly] La solución es una base de datos: separar la información en tablas relacionadas. En lugar de una hoja gigante, AutoPrisma tiene una tabla de clientes, una tabla de sucursales y una tabla de ventas que las enlaza mediante identificadores. Antes, el nombre del cliente se repetía en cada venta; ahora se escribe una sola vez en la tabla de clientes. Antes, la ciudad se escribía a mano cada vez; ahora vive junto al cliente, sin repetirse. Y antes, corregir un dato significaba editar muchas filas; ahora significa editar una sola.

Las ventas simplemente hacen referencia al cliente por su identificador. Así desaparecen la redundancia, la inconsistencia y las anomalías.

[softly] Esta es la regla de oro del diseño relacional: cada hecho se guarda una sola vez, en un solo lugar. Si te descubres copiando el mismo dato en muchas filas, casi siempre es señal de que falta separar esa información en su propia tabla. Este principio de no repetir lo estudiaremos a fondo más adelante, en la lección de normalización. En el siguiente tema veremos los distintos tipos de bases de datos.
