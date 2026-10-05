# 4.1.1 INSERT INTO ... VALUES

Hasta la Unidad 3, todas las consultas leían datos que ya existían en AutoPrisma. Esta unidad enseña a modificar esos datos: agregarlos, cambiarlos, quitarlos — lo que se conoce como DML (Data Manipulation Language), en contraste con el DDL (Data Definition Language) de la Unidad 2 (que crea y modifica la estructura de las tablas, no sus filas). La primera y más básica operación de DML es INSERT: agregar una fila nueva a una tabla que ya existe.

## Sintaxis

INSERT INTO <tabla> (<columna1>, <columna2>, ...)VALUES (<valor1>, <valor2>, ...);

La lista de columnas y la lista de valores se corresponden en el mismo orden: el primer valor va a la primera columna indicada, el segundo al segundo, y así sucesivamente. Ejemplo: agregar una cuarta sucursal a AutoPrisma.

INSERT INTO sucursales (id_sucursal, nombre, ciudad)VALUES (4, 'AutoPrisma Oriente', 'Zacapa');

id_sucursal

nombre

ciudad

1

AutoPrisma Centro

Guatemala

2

AutoPrisma Norte

Quetzaltenango

3

AutoPrisma Sur

Escuintla

4

AutoPrisma Oriente

Zacapa

sucursales tenía 3 filas; después del INSERT tiene 4. El motor del curso confirma cada INSERT con un mensaje ('1 fila insertada en...') — en un motor real, la confirmación suele ser un aviso similar ('(1 fila(s) afectada(s))').

## La lista de columnas es opcional (pero arriesgada de omitir)

Si se omite la lista de columnas, SQL asume que los valores vienen en el mismo orden en que la tabla fue creada — es decir, el orden de sucursales tal como aparece al hacer SELECT * FROM sucursales.

-- Equivalente al INSERT anterior, SIN lista de columnas:INSERT INTO sucursales VALUES (4, 'AutoPrisma Oriente', 'Zacapa');

Error común

Omitir la lista de columnas y luego olvidar el orden exacto de la tabla (o que alguien la alteró con ALTER TABLE, Lección 2.1, agregando una columna en medio). El resultado no es un error de sintaxis: los valores simplemente quedan en la columna equivocada, sin ningún aviso. Por eso, en código de producción casi siempre es mejor escribir la lista de columnas explícitamente, aunque sea más texto — es una fila insertada correctamente, o un error claro; nunca una fila con los datos revueltos.

## Varias filas en un solo INSERT

En vez de escribir un INSERT por cada fila, se pueden insertar varias filas de una vez separando cada grupo (valores) con una coma:

INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)VALUES  (7, 'Gloria Pu', 'Vendedor', 1, 3.8),  (8, 'Hugo Xol', 'Vendedor', 3, 4.2);

Este único INSERT agrega dos empleados nuevos (Gloria a la sucursal 1, Hugo a la sucursal 3) en una sola sentencia — el motor confirma '2 filas insertadas'.

Buena práctica

Cuando hay que cargar varias filas relacionadas (por ejemplo, los empleados nuevos de una contratación reciente), un solo INSERT multi-fila es más claro y, en un motor real, notablemente más rápido que repetir el INSERT fila por fila.

## Columnas que se pueden omitir: quedan en NULL

No es obligatorio dar un valor para todas las columnas de la tabla — solo para las que se incluyan en la lista de columnas. Las columnas que NO se mencionan quedan en NULL, siempre que la tabla lo permita (Lección 2.1: columnas NOT NULL sí son obligatorias, tema 4.1.3).

-- 'email' no se indica: el nuevo cliente queda sin correo registradoINSERT INTO clientes (id_cliente, nombre, ciudad)VALUES (6, 'Pedro Ical', 'Chiquimula');

id_cliente

nombre

ciudad

email

6

Pedro Ical

Chiquimula

NULL

Es exactamente el mismo caso que ya existía en AutoPrisma antes de esta lección: el cliente Iván Roca (id 4) tiene email en NULL porque nunca se le insertó ese valor.

Ejemplo cotidiano

Es como llenar un formulario de registro con campos opcionales: si no llenas 'teléfono', el sistema no rechaza el formulario, simplemente guarda ese campo vacío — a menos que el formulario lo marque como obligatorio (NOT NULL).

Listo para la certificación

El objetivo ITS 4.1 menciona explícitamente INSERT INTO VALUES como una de las dos formas de construir un INSERT (la otra es INSERT INTO SELECT, tema 4.1.2). Repasa bien la sintaxis exacta: INSERT INTO tabla (columnas) VALUES (valores), con paréntesis en ambas listas.
