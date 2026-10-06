# 5.3.2 Errores runtime (violación de FK, NOT NULL, tipo de dato)

Una sentencia DML puede estar perfectamente escrita y aun así fallar al ejecutarse, porque violaría una restricción de la tabla: una clave foránea que no existe, una columna obligatoria sin valor, o un tipo de dato incompatible. Estos son los errores en tiempo de ejecución más importantes del curso, porque son también los más comunes en un entorno de trabajo real — y los que el examen de certificación presenta tal como los reporta un motor real.

## Violación de clave foránea (FOREIGN KEY)

Ya se estudió desde dos ángulos: al INSERTAR una fila hija con una FK que no existe (Lección 4.1.3), y al intentar ELIMINAR una fila padre todavía referenciada (Lección 4.3.3). Esta lección los junta y los conecta con el formato de error de un motor real.

Caso A: INSERT con una clave foránea que no existe

INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)VALUES (7, 'Gaby Ruiz', 'Vendedor', 9, 3);-- En este simulador:-- "El valor (9) para la clave foránea (id_sucursal) no existe en 'sucursales'--  (id_sucursal). Inserta primero la fila referenciada, o revisa el valor."

AutoPrisma solo tiene sucursales 1, 2 y 3 (Unidad 1). No existe la sucursal 9, así que la fila nueva de empleados quedaría con una clave foránea apuntando a nada — el motor la rechaza antes de insertarla.

Caso B: DELETE de una fila padre todavía referenciada

DELETE FROM sucursales WHERE id_sucursal = 1;-- En este simulador:-- "No se puede eliminar esta fila de 'sucursales': todavía hay filas en--  'empleados' que la referencian (empleados.id_sucursal → sucursales.id_sucursal).--  Elimina primero esas filas, o actualiza su clave foránea."

## Cómo se ve el mismo error en un motor real

El examen de certificación muestra estos errores en el formato de un motor como SQL Server, con un código de mensaje. Reconocer el patrón —qué tabla, qué columna, qué dirección de la relación— es lo que se evalúa, no memorizar el número exacto:

Situación

En este simulador

En SQL Server (motor real)

INSERT/UPDATE con FK que no existe

"El valor (...) para la clave foránea (...) no existe en '...'"

Msg 547, Level 16: The INSERT statement conflicted with the FOREIGN KEY constraint. The conflict occurred in database, table 'sucursales', column 'id_sucursal'.

DELETE de una fila todavía referenciada

"No se puede eliminar esta fila: todavía hay filas en '...' que la referencian"

Msg 547, Level 16: The DELETE statement conflicted with the REFERENCE constraint. The conflict occurred in database, table 'empleados', column 'id_sucursal'.

En SQL Server, ambos casos comparten el mismo número (Msg 547), porque los dos son, en el fondo, la misma regla —la integridad referencial— vista desde dos direcciones distintas: no crear una fila hija huérfana, y no dejar huérfana una fila hija que ya existe. La palabra clave para distinguirlos en el mensaje es el verbo (INSERT/UPDATE vs. DELETE) y qué tabla aparece nombrada: la tabla que causa el conflicto.

## Violación de NOT NULL

INSERT INTO sucursales (id_sucursal, nombre)VALUES (4, 'AutoPrisma Este');-- En este simulador:-- "La columna 'ciudad' de 'sucursales' es NOT NULL, pero no se le dio--  un valor (quedó en NULL)."-- En SQL Server: Msg 515, Level 16: Cannot insert the value NULL into-- column 'ciudad', table 'sucursales'; column does not allow nulls.

ciudad es una columna obligatoria de sucursales (Unidad 1, Lección 1.3) y no se incluyó en la lista de columnas del INSERT, así que su valor quedaría en NULL — violando la restricción NOT NULL.

## Error de tipo de dato

INSERT INTO vehiculos (id_vehiculo, marca, modelo, anio, precio, id_sucursal, disponible)VALUES (9, 'Toyota', 'Yaris', 'dos mil veinticuatro', 120000, 1, 1);-- El valor 'dos mil veinticuatro' no es un número: anio espera un entero (INTEGER).

Cada columna tiene un tipo de dato declarado en su CREATE TABLE (Unidad 1, Lección 1.3): intentar guardar texto en una columna numérica —o un texto que no tiene el formato esperado en una columna de fecha— produce un error de tipo, ya sea al momento de escribir el valor o, en algunos motores, de forma silenciosa con datos incorrectos (por eso la certificación insiste en revisar SIEMPRE el tipo antes de insertar o actualizar).

Restricción violada

Pista en el mensaje

Solución

FOREIGN KEY

menciona 'clave foránea' o 'FOREIGN KEY constraint' + el nombre de la tabla referenciada

Insertar primero la fila padre, o corregir el valor de la FK.

NOT NULL

menciona 'NOT NULL' o 'cannot insert the value NULL' + el nombre de la columna

Incluir un valor válido para esa columna en el INSERT/UPDATE.

Tipo de dato

el valor no tiene el formato esperado (texto en vez de número, por ejemplo)

Corregir el valor para que coincida con el tipo declarado de la columna.

Ejemplo cotidiano

Es como un formulario en línea bien diseñado: aunque se llenen todos los campos (sintaxis correcta), el sistema igual rechaza un correo sin arroba, un teléfono con letras, o una referencia a un pedido que no existe — cada validación revisa algo distinto del CONTENIDO, no de la forma del formulario.

Error común

Ante un error de FOREIGN KEY, revisar solo el INSERT/UPDATE que se acaba de escribir y no la tabla referenciada. La causa casi siempre está del otro lado: falta insertar primero la fila padre, o la fila padre tiene un identificador distinto al que se está usando.

Buena práctica

Antes de un INSERT con clave foránea, confirmar con un SELECT rápido que el valor referenciado existe: SELECT * FROM sucursales WHERE id_sucursal = 9 — si no devuelve filas, el INSERT fallará por la misma razón.

Listo para la certificación

El objetivo ITS 5.3 —y el examen mismo— presentan errores de FOREIGN KEY, NOT NULL y tipo de dato en el formato de un motor real (Msg NNNN en SQL Server). Ante cualquiera de estos mensajes, identifica primero la RESTRICCIÓN violada (¿FK, NOT NULL o tipo?) y después la tabla/columna exacta que menciona el mensaje.
