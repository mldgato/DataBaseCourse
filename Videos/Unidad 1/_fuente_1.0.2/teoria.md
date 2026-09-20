# 1.0.2 De la hoja de cálculo a la base de datos

Casi todo el mundo ha usado una hoja de cálculo (como Excel) para llevar una lista: gastos, contactos, inventario. Y funciona bien… hasta que la lista crece. Entender por qué una hoja de cálculo se queda corta es la mejor motivación para aprender bases de datos.

## El problema de la “hoja gigante”

Imagina que AutoPrisma registra todas sus ventas en una sola hoja, donde en cada fila anota, junto a la venta, el nombre completo del cliente, su ciudad y el nombre de la sucursal. Como un cliente compra varias veces, sus datos se escriben una y otra vez. Aparecen entonces tres males clásicos:

Redundancia

El nombre y la ciudad del cliente se repiten en cada una de sus compras. Esto desperdicia espacio y, sobre todo, esfuerzo: cada vez que se registra una venta hay que volver a escribir todo.

Inconsistencia

Si una persona escribe *“Guatemala”* y otra *“Guatemla”* o *“guatemala”*, la computadora las trata como ciudades distintas. Al contar ventas por ciudad, los totales saldrán mal, y nadie entenderá por qué.

Anomalías de actualización

Si el cliente cambia de correo, hay que corregirlo en todas sus filas. Si se olvida una, la hoja se contradice a sí misma: el mismo cliente aparece con dos correos distintos y no se sabe cuál es el correcto.

## La solución: separar en tablas relacionadas

Una base de datos resuelve todo esto dividiendo la información en tablas conectadas. En lugar de una hoja gigante, AutoPrisma tiene una tabla clientes, una tabla sucursales y una tabla ventas que las enlaza mediante identificadores:

Antes (una hoja)

Después (tablas relacionadas)

Nombre del cliente repetido en cada venta

El cliente se escribe una sola vez en `clientes`

Ciudad escrita a mano cada vez

La ciudad vive junto al cliente, sin repetir

Corregir un dato = editar muchas filas

Corregir un dato = editar una sola fila

Cada dato se escribe una sola vez y las ventas simplemente lo referencian por su identificador (id_cliente). Así desaparecen la redundancia, la inconsistencia y las anomalías. Este principio de “no repetir” se estudia a fondo en la Lección 1.5 (Normalización).

Buena práctica

La regla de oro del diseño relacional es: cada hecho se guarda una sola vez, en un solo lugar. Si te encuentras copiando el mismo dato en muchas filas, casi siempre es señal de que falta separar esa información en su propia tabla.

Actividad interactiva

Tema 1.0.2 — el alumno actúa como “detective de datos” y localiza los problemas (duplicados y errores de escritura) en una hoja de cálculo desordenada de AutoPrisma.
