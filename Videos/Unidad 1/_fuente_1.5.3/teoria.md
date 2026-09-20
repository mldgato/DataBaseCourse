# 1.5.3 Segunda Forma Normal (2FN): eliminar dependencias parciales

Una tabla está en Segunda Forma Normal (2FN) cuando ya está en 1FN y, además, cada columna que no es clave depende de la clave primaria completa, no solo de una parte de ella.

## Cuándo aplica

La 2FN solo tiene sentido cuando la clave primaria es compuesta (formada por varias columnas). Si una columna depende solo de una parte de esa clave, hay una dependencia parcial, que hay que eliminar.

## El problema: una dependencia parcial

Considera una tabla de detalle de venta con clave compuesta (id_venta, id_vehiculo):

id_venta (PK)

id_vehiculo (PK)

modelo_vehiculo

cantidad

1

1

Corolla

1

1

7

Sentra

1

2

3

Civic

1

modelo_vehiculo depende solo de `id_vehiculo`, no de la venta. Es una dependencia parcial: el modelo del vehículo 1 siempre es "Corolla", sin importar la venta. Por eso se repite y puede volverse inconsistente.

## La solución: mover la columna a su tabla

modelo_vehiculo pertenece a la tabla vehiculos (donde id_vehiculo es la clave primaria completa). Se elimina de detalle_venta, que queda solo con lo que depende de toda la clave (como cantidad).

Regla práctica

Si la clave es compuesta y una columna se puede determinar conociendo solo una parte de la clave, esa columna está en el lugar equivocado: muévela a la tabla donde esa parte sea la clave primaria completa.
