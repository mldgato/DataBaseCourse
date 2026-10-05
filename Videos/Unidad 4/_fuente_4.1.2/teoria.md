# 4.1.2 INSERT INTO ... SELECT

El tema anterior insertó filas con valores escritos a mano, una por una. Pero, ¿qué pasa si los valores que se quieren insertar ya existen — en otra tabla, o como resultado de una consulta? Para eso existe la segunda forma de INSERT: INSERT INTO ... SELECT, que copia el resultado de un SELECT directamente a una tabla, sin escribir VALUES.

## Sintaxis

INSERT INTO <tabla_destino> (<columnas>)<sentencia SELECT>;

La regla clave: el SELECT debe devolver exactamente el mismo número de columnas que la lista de columnas del INSERT (o que la tabla completa, si no se indica lista) — no necesitan llamarse igual, pero sí coincidir en cantidad y, en orden, en el tipo de dato esperado.

## Ejemplo: copiar un subconjunto de filas a otra tabla

Supongamos que AutoPrisma quiere una tabla aparte solo con los vehículos que están disponibles para la venta ahora mismo, para compartirla con el equipo de marketing:

CREATE TABLE vehiculos_disponibles (  id_vehiculo INT,  marca VARCHAR(50),  modelo VARCHAR(50),  precio DECIMAL(10,2));INSERT INTO vehiculos_disponiblesSELECT id_vehiculo, marca, modelo, precioFROM vehiculosWHERE disponible = 1;

id_vehiculo

marca

modelo

precio

2

Toyota

Hilux

280000

4

Honda

CR-V

245000

6

Kia

Rio

98000

8

Mazda

CX-5

260000

El WHERE del SELECT (Lección 3.2) filtra qué filas se copian: de los 8 vehículos de AutoPrisma, solo los 4 disponibles llegan a vehiculos_disponibles. vehiculos original no se toca — INSERT INTO...SELECT lee de una tabla y escribe en otra (o, con cuidado, en la misma, ver Error común más abajo).

## Ejemplo: guardar un resultado agregado como tabla

INSERT INTO ... SELECT también puede tomar el resultado de una consulta con GROUP BY (Lección 3.3) y guardarlo como una tabla fija — útil para 'congelar' un reporte en un momento dado, en vez de recalcularlo cada vez:

CREATE TABLE reporte_marca (marca VARCHAR(50), cuantos INT);INSERT INTO reporte_marcaSELECT marca, COUNT(*)FROM vehiculosGROUP BY marca;

marca

cuantos

Honda

2

Kia

2

Mazda

1

Nissan

1

Toyota

2

Aquí el SELECT tiene dos columnas (marca, COUNT(*)) y la tabla destino también tiene dos (marca, cuantos) — los nombres no coinciden, y no hace falta que coincidan: lo que importa es la posición y la cantidad.

Error común

Que el SELECT devuelva un número de columnas distinto al esperado por el INSERT (por ejemplo, olvidar una columna en el SELECT). El motor rechaza la sentencia completa con un error explícito de 'número de columnas no coincide' — no inserta nada a medias.

Buena práctica

Antes de ejecutar un INSERT INTO...SELECT sobre una tabla real, correr primero el SELECT solo (sin el INSERT) y revisar el resultado. Es la forma más simple de confirmar qué filas se van a copiar antes de modificar la tabla destino.

## VALUES o SELECT: ¿cuál usar?

Situación

Forma de INSERT

Los datos no existen todavía en ninguna tabla (se están capturando por primera vez).

`INSERT INTO ... VALUES`

Los datos ya existen en otra tabla, o son el resultado de filtrar/combinar/agregar datos existentes.

`INSERT INTO ... SELECT`

Se está cargando un pequeño número de filas conocidas (una o pocas).

`INSERT INTO ... VALUES`

Se está copiando o resumiendo un volumen grande de filas de una sola vez.

`INSERT INTO ... SELECT`

Las dos formas son mutuamente excluyentes dentro de una misma sentencia: un INSERT usa VALUES o usa SELECT, nunca ambos a la vez.

Listo para la certificación

El objetivo ITS 4.1 distingue explícitamente INSERT INTO SELECT de INSERT INTO VALUES. La pregunta para reconocer cuál usar: ¿los valores ya existen en otra tabla/consulta (SELECT) o se están escribiendo a mano por primera vez (VALUES)?
