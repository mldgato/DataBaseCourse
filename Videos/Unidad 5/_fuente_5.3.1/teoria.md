# 5.3.1 Errores de sintaxis en INSERT / UPDATE / DELETE

Esta última lección del curso aplica el troubleshooting a la manipulación de datos (Unidad 4): INSERT, UPDATE y DELETE. Empieza, igual que 5.1 y 5.2, por los errores de sintaxis — la sentencia está mal formada y el motor no llega a intentar modificar ninguna fila.

## Errores de sintaxis en INSERT

Falta VALUES (o SELECT)

INSERT INTO clientes (id_cliente, nombre, ciudad)(6, 'Diana Ríos', 'Antigua');-- Error: después de la lista de columnas se esperaba VALUES o SELECT.

Toda sentencia INSERT necesita indicar explícitamente el origen de los valores con la palabra VALUES (para valores literales) o con una subconsulta SELECT (Lección 4.1.2) — nunca solo una lista de valores entre paréntesis sin esa palabra.

El número de valores no coincide con el número de columnas

INSERT INTO clientes (id_cliente, nombre, ciudad, email)VALUES (6, 'Diana Ríos', 'Antigua');-- Error: VALUES tiene 3 valor(es), pero se esperaban 4-- (según la lista de columnas indicada).

Se indicaron 4 columnas (id_cliente, nombre, ciudad, email) pero solo 3 valores — falta el valor para email (que podría ser NULL si de verdad no se conoce, como en el cliente Iván Roca de AutoPrisma).

## Errores de sintaxis en UPDATE

Falta SET

UPDATE vehiculosWHERE id_vehiculo = 1disponible = 0;-- Error: se esperaba SET después de UPDATE vehiculos.

Es el error de sintaxis más común en UPDATE: escribir directamente columna = valor sin la palabra SET que lo introduce, o —como en este ejemplo— poner el WHERE antes que el SET, invirtiendo el orden obligatorio UPDATE tabla SET ... WHERE ....

Usar '=' donde se necesita otra cosa

UPDATE vehiculos SET disponible == 0 WHERE id_vehiculo = 1;-- Error: '==' no es un operador reconocido; en SQL la asignación-- y la comparación usan el mismo símbolo '=' (no hace falta duplicarlo).

## Errores de sintaxis en DELETE

Falta FROM

DELETE ventas WHERE id_venta = 4;-- Error: se esperaba FROM después de DELETE.

A diferencia de UPDATE (que no lleva FROM) e INSERT (que lleva INTO), DELETE exige la palabra FROM entre DELETE y el nombre de la tabla: DELETE FROM tabla, nunca DELETE tabla.

Sentencia

Palabra que conecta con la tabla

Error típico si se omite

INSERT

INTO

"Se esperaba INTO después de INSERT."

UPDATE

(ninguna, va directo)

UPDATE tabla SET ... — sin palabra conectora

DELETE

FROM

"Se esperaba FROM después de DELETE."

Ejemplo cotidiano

Es como llenar un formulario en el orden equivocado: firmar antes de escribir el nombre, o escribir la fecha en el espacio del correo electrónico. El formulario en sí tiene espacios correctos para cada dato — SQL exige la misma disciplina de orden.

Error común

En INSERT, contar mal los valores frente a las columnas cuando la lista es larga — sobre todo al copiar y pegar una fila existente como plantilla y olvidar ajustar el número de valores tras agregar o quitar una columna.

Buena práctica

Ante cualquier error de sintaxis en DML, verificar primero la palabra conectora esperada según el tipo de sentencia (INTO para INSERT, SET para UPDATE, FROM para DELETE) — es el punto de fallo más común y el más rápido de revisar.

Listo para la certificación

El objetivo ITS 5.3 pide reconocer errores de sintaxis en sentencias que insertan, actualizan o eliminan datos. Practica leyendo una sentencia DML incompleta e identificando, sin ejecutarla, qué palabra clave falta.
