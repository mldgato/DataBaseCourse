# 5.1.2 Errores en tiempo de ejecución (objeto ya existe, dependencias)

Un error en tiempo de ejecución (runtime) es distinto de uno de sintaxis: la sentencia está bien escrita — el motor la entiende perfectamente — pero no puede completarse por una razón relacionada con el ESTADO actual de la base de datos: un objeto que ya existe, un objeto que no existe, u otro objeto que todavía depende de él. A diferencia de un error de sintaxis, un error de runtime en DDL sí requiere que el motor primero revise el estado real de la base de datos antes de fallar.

## Caso 1: el objeto ya existe

CREATE TABLE vehiculos (  id_vehiculo INTEGER PRIMARY KEY,  marca VARCHAR(40));-- Error: ya existe una tabla llamada 'vehiculos' en AutoPrisma.

vehiculos ya existe en el esquema de AutoPrisma (Unidad 1). La sentencia es sintácticamente perfecta — el motor la entiende sin problema — pero no puede crear una segunda tabla con el mismo nombre. Lo mismo aplica a vistas (CREATE VIEW sobre un nombre ya usado), procedimientos, funciones e índices: cada tipo de objeto exige un nombre único dentro de su categoría.

La solución casi siempre es una de tres: usar un nombre distinto, eliminar primero el objeto existente con DROP (si en verdad ya no se necesita), o — para tablas — usar ALTER TABLE si lo que se buscaba era modificar la existente, no crear una nueva.

## Caso 2: el objeto no existe

ALTER TABLE vehiculo ADD garantia_meses INTEGER;-- Error: no encuentro la tabla 'vehiculo' (sin 's' al final).-- Tablas disponibles: sucursales, empleados, clientes, vehiculos, ventas.

El error más frecuente de esta categoría es, simplemente, un nombre mal escrito (un plural olvidado, una letra de más o de menos). El motor no puede adivinar que "vehiculo" quería decir "vehiculos" — reporta que el objeto no existe y, en este simulador, incluso sugiere la lista de tablas disponibles para ayudar a detectar el error de dedo.

## Caso 3: dependencias — no se puede eliminar un objeto que otro necesita

El caso más importante de esta lección, porque conecta directamente con la integridad referencial (Lección 1.4): no se puede eliminar una tabla mientras otra tabla tenga una clave foránea que la referencie, sin importar si hay filas o no — es una regla sobre la ESTRUCTURA, no sobre los datos.

DROP TABLE sucursales;-- Error: no se puede eliminar la tabla 'sucursales': la tabla 'empleados'-- tiene una clave foránea que la referencia-- (empleados.id_sucursal → sucursales.id_sucursal).-- Elimina primero esa clave foránea (o la tabla 'empleados'),-- y después vuelve a intentar el DROP TABLE.

sucursales es la tabla "abuela" del esquema de AutoPrisma: empleados y vehiculos la referencian directamente, y ventas referencia a vehiculos y a empleados. Intentar eliminar sucursales (o incluso empleados, mientras ventas la siga referenciando) se rechaza de inmediato, esté vacía la tabla o no.

Intento

¿Se puede?

Por qué

DROP TABLE ventas

Sí

Ninguna otra tabla tiene una FK que apunte a ventas.

DROP TABLE vehiculos (sin borrar antes ventas)

No

ventas.id_vehiculo → vehiculos.id_vehiculo sigue existiendo.

DROP TABLE empleados (sin borrar antes ventas)

No

ventas.id_empleado → empleados.id_empleado sigue existiendo.

DROP TABLE sucursales (sin borrar antes empleados/vehiculos)

No

empleados y vehiculos referencian a sucursales.

## El orden correcto para eliminar tablas relacionadas

La solución es la misma idea que ya se practicó para eliminar FILAS con DELETE (Lección 4.3.3), pero ahora aplicada a TABLAS completas: eliminar siempre de "nieta" a "abuela".

DROP TABLE ventas;      -- 1) la más 'nieta': nadie depende de ellaDROP TABLE vehiculos;   -- 2) ahora sí, ya no tiene quien la referencie desde ventasDROP TABLE empleados;   -- 2) igual que vehiculosDROP TABLE sucursales;  -- 3) al final, la 'abuela', ya sin empleados ni vehiculos

Ejemplo cotidiano

Es como intentar tirar los cimientos de un edificio mientras el resto de la estructura sigue en pie: primero hay que retirar los pisos superiores, uno a uno, y solo al final se puede tocar la base.

Error común

Suponer que el error de DROP TABLE bloqueado por dependencias es un error de sintaxis y revisar comas y paréntesis, cuando en realidad la sentencia está perfectamente escrita — el problema es de ESTADO (otra tabla todavía depende de esta), no de forma.

Buena práctica

Antes de eliminar una tabla, preguntarse: ¿qué otras tablas del esquema tienen una columna FK que apunte a esta? En AutoPrisma conviene memorizar la cadena sucursales ← empleados/vehiculos ← ventas, porque es exactamente el orden que hay que seguir al revés para eliminar sin errores.

Listo para la certificación

El objetivo ITS 5.1 distingue explícitamente 'objeto ya existe' de 'dependencias' como dos causas distintas de error en tiempo de ejecución sobre DDL. Ante un DROP o CREATE que falla, la primera pregunta es: ¿el motor entendió la sentencia pero no pudo aplicarla (runtime), o ni siquiera logró leerla (sintaxis)?
