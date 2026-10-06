[curious] Esta última lección aplica el diagnóstico de errores a la manipulación de datos: INSERT, UPDATE y DELETE. Y empezamos, igual que antes, por los errores de sintaxis: la sentencia está mal formada, y el motor ni siquiera intenta modificar una fila.

[warmly] Primero, INSERT. El error más común es olvidar VALUES. INSERT INTO clientes, con su lista de columnas, y a continuación solo los valores entre paréntesis. El motor espera VALUES o un SELECT. Toda sentencia INSERT necesita indicar explícitamente de dónde vienen los valores: con la palabra VALUES para valores literales, o con una subconsulta SELECT.

El segundo error en INSERT: el número de valores no coincide con el número de columnas. Indicas cuatro columnas, identificador, nombre, ciudad y correo, pero solo escribes tres valores. Falta el del correo, que podría ser NULL si de verdad no se conoce, como en el cliente Iván Roca. En SQL Server, el mensaje te dice cuántos valores esperaba y cuántos recibió.

[warmly] Ahora UPDATE. El error más común: olvidar la palabra SET. Por ejemplo, escribir UPDATE vehículos, y en seguida WHERE, o escribir directamente la columna igual al valor, sin SET. El orden es obligatorio: UPDATE, tabla, SET, columnas, y al final, WHERE.

Otro error clásico: escribir dos signos de igual. Disponible igual igual a cero. En SQL, la asignación y la comparación usan el mismo símbolo, un solo igual. No hace falta duplicarlo.

[warmly] Y DELETE. Aquí falta FROM. Escribir DELETE ventas, WHERE identificador de venta igual a cuatro, es un error. DELETE exige la palabra FROM entre DELETE y el nombre de la tabla: DELETE FROM tabla.

Para recordarlo, cada sentencia tiene su palabra conectora con la tabla. INSERT usa INTO. DELETE usa FROM. Y UPDATE no usa ninguna: va directo a la tabla, pero exige SET antes de los valores.

Es como llenar un formulario en el orden equivocado: firmar antes de escribir el nombre, o poner la fecha en el espacio del correo. Los espacios son correctos, pero SQL exige la misma disciplina de orden.

Un error común: contar mal los valores frente a las columnas cuando la lista es larga, sobre todo al copiar una fila existente como plantilla y olvidar ajustar los valores después de agregar o quitar una columna.

Y una buena práctica: ante cualquier error de sintaxis en una sentencia de modificación, verifica primero la palabra esperada según el tipo: INTO para INSERT, SET para UPDATE, FROM para DELETE. Es el punto de fallo más común y el más rápido de revisar. Después, practica leyendo sentencias incompletas e identificando, sin ejecutarlas, qué palabra falta.

[softly] En resumen, cada sentencia DML tiene su palabra clave obligatoria, y los valores deben coincidir con las columnas. En el siguiente tema veremos errores de ejecución: claves foráneas, valores obligatorios y tipos de dato.
