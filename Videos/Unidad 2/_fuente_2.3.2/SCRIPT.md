[curious] Lo que hace realmente útil a un procedimiento almacenado es que puede recibir información distinta en cada llamada y, si hace falta, devolver un resultado adicional. Eso se logra con parámetros, que se declaran justo después del nombre al crear el procedimiento. En SQL Server, todo parámetro empieza con el símbolo arroba, y puede ser de entrada, que es lo normal, o de salida, con la palabra OUTPUT.

[warmly] Empecemos con el parámetro de entrada. Es un valor que quien hace el EXEC le pasa al procedimiento, para usarlo dentro de su cuerpo, normalmente en un WHERE. Es la dirección más común, y si no escribes nada después del tipo, se asume entrada.

Por ejemplo, un procedimiento que recibe un número de sucursal, como entero, y devuelve los vehículos disponibles de esa sucursal. Dentro del cuerpo, el parámetro se comporta como el valor que se escribió al llamarlo. Con EXEC y el número uno, el motor lo sustituye, y ejecuta el SELECT como si dijera: donde la sucursal sea uno. Y fíjate en la palabra AS: en SQL Server separa los parámetros del cuerpo del procedimiento.

[warmly] Ahora, el parámetro de salida, con la palabra OUTPUT después del tipo. Funciona al revés. El procedimiento le asigna un valor internamente, con SET, y ese valor queda disponible para quien hizo la llamada, cuando el EXEC termina. Se usa para entregar un dato adicional, distinto de un conjunto de filas.

Por ejemplo, un procedimiento con dos parámetros: uno de entrada, con el número del vehículo, y uno OUTPUT, para el precio. Dentro, hace un SET del precio con un SELECT del precio de ese vehículo. Al llamarlo, primero declaras una variable con DECLARE, la pasas en la posición del parámetro de salida, y vuelves a escribir OUTPUT. Ahí, el motor deposita el resultado, y lo lees después con un SELECT.

Un detalle final: en SQL Server no hay una palabra aparte para entrada y salida a la vez. Un parámetro OUTPUT también puede traer un valor inicial, el de la variable, y el procedimiento puede modificarlo.

Resumamos. El de entrada lo da quien llama, y solo se usa dentro del procedimiento. El OUTPUT lo calcula el procedimiento, y queda disponible para quien llamó.

Un error común: olvidar la palabra OUTPUT. Si no la escribes al crear el procedimiento, el parámetro es de entrada y el valor nunca llega a quien llamó. Y si la olvidas en la llamada, la variable queda vacía: OUTPUT se escribe en los dos lugares.

[softly] En resumen, el parámetro de entrada entra, y el OUTPUT sale. En el siguiente tema veremos otra forma de devolver un resultado: los valores de retorno.
