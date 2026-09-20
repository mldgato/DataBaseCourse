# 1.5.1 ¿Por qué normalizar? Redundancia y anomalías

La normalización es el proceso de organizar las tablas de una base de datos para reducir la redundancia (datos repetidos) y evitar las anomalías que esa repetición provoca. En el fondo, es lo que ya venías haciendo al separar la información en tablas relacionadas; ahora le pondremos reglas precisas.

## El problema: una tabla que lo guarda todo junto

Imagina que AutoPrisma registra sus ventas en una sola tabla que repite, en cada fila, los datos del cliente, del vehículo y de la sucursal:

id_venta

cliente

email_cliente

modelo

sucursal

ciudad_suc

1

María Gómez

maria@correo.com

Corolla

Centro

Guatemala

2

María Gómez

maria@correo.com

Hilux

Centro

Guatemala

3

Luis Toc

luis@correo.com

Civic

Norte

Quetzaltenango

Los datos de María y de la sucursal Centro se repiten en varias filas. Esa redundancia es la raíz de tres problemas, llamados anomalías.

## Las tres anomalías

Anomalía de actualización

Si María cambia de correo, hay que corregirlo en todas sus filas. Si se olvida una, la tabla se contradice: el mismo cliente aparece con dos correos distintos.

Anomalía de inserción

No puedes registrar un vehículo nuevo en el inventario hasta que se venda, porque la fila solo existe cuando hay una venta. Datos que deberían existir por sí solos quedan atrapados.

Anomalía de borrado

Si borras la única venta de un cliente, pierdes también sus datos de contacto, aunque siga siendo cliente. Borrar una cosa elimina, sin querer, otra.

Ejemplo cotidiano

Es como una hoja de cálculo donde reescribes el nombre y teléfono de tu médico en cada cita. Si cambia de teléfono, tienes que corregir decenas de filas; y si borras la última cita, pierdes su contacto. Organizar la información en fichas separadas resuelve todo eso.

La solución es separar la información en tablas relacionadas por claves, de modo que cada hecho se guarde una sola vez. La normalización nos dice cómo hacerlo por pasos, llamados formas normales (1FN, 2FN, 3FN).

Listo para la certificación

El objetivo ITS 1.5 pide conocer las razones para normalizar y cómo normalizar hasta la tercera forma normal (3FN). Las tres formas se aplican en orden: primero 1FN, luego 2FN y por último 3FN.
