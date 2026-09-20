[curious] Lo que hace realmente útil a un procedimiento almacenado es que puede recibir información distinta en cada llamada y, si hace falta, devolver un resultado adicional. Eso se logra con parámetros, que se declaran entre paréntesis al crear el procedimiento. Cada uno tiene una dirección: de entrada, de salida, o ambas.

[warmly] Empecemos con IN, el parámetro de entrada. Es un valor que quien hace el CALL le pasa al procedimiento, para usarlo dentro de su cuerpo, normalmente en un WHERE. Es la dirección más común, y si no escribes ninguna, se asume IN.

Por ejemplo, un procedimiento que recibe un número de sucursal, como entero, y devuelve los vehículos disponibles de esa sucursal. Dentro del cuerpo, el parámetro se comporta como el valor que se escribió al llamarlo. Con CALL y el número uno, el motor lo sustituye, y ejecuta el SELECT como si dijera: donde la sucursal sea uno.

Una buena práctica: nombra los parámetros con un prefijo distinto al de las columnas, por ejemplo la letra P y un guion bajo. Así no confundes la columna de la tabla con el valor que llegó como parámetro.

[warmly] Ahora, OUT, el parámetro de salida. Funciona al revés. El procedimiento le asigna un valor internamente, con SET, y ese valor queda disponible para quien hizo la llamada, cuando el CALL termina. Se usa para entregar un dato adicional, distinto de un conjunto de filas.

Por ejemplo, un procedimiento con dos parámetros: uno IN, con el número del vehículo, y uno OUT, para el precio. Dentro, hace un SET del precio con un SELECT del precio de ese vehículo. Al llamarlo, en la posición del parámetro OUT no va un valor, sino una variable de sesión, que empieza con arroba. Ahí, el motor deposita el resultado.

Y por último, INOUT, entrada y salida a la vez. Entra con un valor inicial, y el procedimiento puede modificarlo. Es menos frecuente, y se usa cuando un dato necesita ida y vuelta, como un contador que el procedimiento incrementa.

Resumamos. IN lo da quien llama, y solo se usa dentro del procedimiento. OUT lo calcula el procedimiento, y queda disponible para quien llamó. INOUT lo da quien llama, y regresa modificado.

Un error común: olvidar escribir la dirección de un parámetro que debe ser OUT. Si no indicas nada, el motor lo trata como IN, y cualquier SET sobre ese nombre falla.

[softly] En resumen, IN entra, OUT sale, e INOUT hace las dos cosas. En el siguiente tema veremos otra forma de devolver un resultado: los valores de retorno.
