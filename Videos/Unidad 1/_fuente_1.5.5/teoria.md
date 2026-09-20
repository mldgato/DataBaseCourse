# 1.5.5 Taller: normalizar paso a paso hasta 3FN

Reunamos todo. Partimos de una tabla totalmente desnormalizada y la llevamos, en tres pasos, hasta la 3FN.

## Punto de partida (sin normalizar)

Una única tabla ventas_todo que mezcla venta, cliente, sucursal y varios vehículos por venta en una sola celda:

ventas_todo ( id_venta, cliente, email_cliente,              vehiculos, sucursal, ciudad_sucursal )-- ej.: (1, 'María Gómez', 'maria@correo.com',--       'Corolla, Sentra', 'Centro', 'Guatemala')

## Paso 1 — Aplicar 1FN (grupos repetidos)

La celda vehiculos guarda una lista. Se separa un vehículo por fila para que cada celda tenga un solo valor.

## Paso 2 — Aplicar 2FN (dependencias parciales)

Al haber varias filas por venta, la clave se vuelve compuesta. Los datos que dependen solo de la venta (cliente, sucursal) se separan de los que dependen del vehículo. Nace una tabla de detalle y se separan ventas, clientes y vehiculos.

## Paso 3 — Aplicar 3FN (dependencias transitivas)

ciudad_sucursal depende de la sucursal, no de la venta. Se mueve a la tabla sucursales. El resultado es el diseño limpio que ya conoces:

clientes    ( id_cliente PK, nombre, email )sucursales  ( id_sucursal PK, nombre, ciudad )vehiculos   ( id_vehiculo PK, modelo, ... , id_sucursal )ventas      ( id_venta PK, id_cliente, fecha )detalle_venta ( id_venta, id_vehiculo, PRIMARY KEY(id_venta, id_vehiculo) )

Cada hecho se guarda una sola vez, las anomalías desaparecen y las tablas se conectan por claves foráneas (Lección 1.4).

Actividad interactiva

Tema 1.5.5 — el alumno lleva una tabla desnormalizada de 1FN a 2FN y a 3FN, decidiendo en cada paso qué separar.
