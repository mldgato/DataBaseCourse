# 1.5.4 Tercera Forma Normal (3FN): eliminar dependencias transitivas

Una tabla está en Tercera Forma Normal (3FN) cuando ya está en 2FN y, además, ninguna columna que no es clave depende de otra columna que tampoco es clave. Es decir, toda columna depende directamente de la clave primaria.

## El problema: una dependencia transitiva

Observa esta tabla de empleados, con clave primaria id_empleado:

id_empleado (PK)

nombre

id_sucursal

ciudad_sucursal

1

Ana López

1

Guatemala

2

Bruno Díaz

1

Guatemala

3

Carla Ruiz

2

Quetzaltenango

ciudad_sucursal no depende del empleado, sino de id_sucursal, que tampoco es la clave. El empleado determina la sucursal, y la sucursal determina la ciudad: es una dependencia transitiva (id_empleado → id_sucursal → ciudad_sucursal). Por eso la ciudad se repite en cada empleado de la misma sucursal.

## La solución: mover el dato a su entidad

ciudad_sucursal pertenece a la tabla sucursales (donde id_sucursal es la clave). Se elimina de empleados, que conserva solo lo que depende directamente del empleado. Así, la ciudad de cada sucursal se guarda una sola vez.

La regla de oro de la 3FN

Cada columna que no es clave debe depender de "la clave, toda la clave y nada más que la clave". Si depende de otra columna que no es clave, hay una dependencia transitiva que romper.
