# 2.3.2 Parámetros de entrada y de salida

Lo que hace útil a un procedimiento almacenado, más allá de guardar SQL con un nombre, es que puede recibir información distinta en cada llamada — y, si hace falta, devolver un resultado adicional por fuera del resultado normal de un SELECT. Eso se logra con parámetros, que se declaran justo después del nombre al crear el procedimiento. En SQL Server todo parámetro empieza con el símbolo @ y puede ser de entrada (por defecto) o de salida (con la palabra clave OUTPUT).

## Parámetros de entrada: información que entra al procedimiento

Un parámetro de entrada es un valor que quien hace el EXEC le pasa al procedimiento para que lo use dentro de su cuerpo — típicamente dentro de un WHERE, igual que si fuera una variable. Es la dirección más común y, si no se escribe ninguna palabra clave después del tipo de dato, la entrada es la que se asume por defecto.

CREATE PROCEDURE sp_vehiculos_disponibles_por_sucursal @id_sucursal INTASBEGIN    SELECT id_vehiculo, marca, modelo, precio    FROM vehiculos    WHERE id_sucursal = @id_sucursal AND disponible = 1;END;

@id_sucursal se comporta, dentro del cuerpo del procedimiento, como si fuera el valor que se escribió al llamarlo. Al ejecutar EXEC sp_vehiculos_disponibles_por_sucursal 1; (o, con el nombre del parámetro, EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;), el motor sustituye @id_sucursal por 1 y corre el SELECT como si se hubiera escrito WHERE id_sucursal = 1. Observa que, en T-SQL, la palabra AS separa la declaración de los parámetros del cuerpo del procedimiento.

Buena práctica

En SQL Server el símbolo @ ya distingue a un parámetro de una columna: @id_sucursal es el valor que llegó al procedimiento e id_sucursal es la columna de la tabla. Aprovéchalo: usa el mismo nombre base para ambos, y la intención de cada uno queda clara dentro del WHERE.

## Parámetros OUTPUT: información que sale del procedimiento

Un parámetro OUTPUT (salida) funciona al revés: el procedimiento le asigna un valor internamente (con SET), y ese valor queda disponible para quien hizo la llamada después de que el EXEC termina. Se declara escribiendo la palabra OUTPUT después del tipo de dato. Se usa cuando el procedimiento necesita entregar un dato adicional, distinto de un conjunto de filas.

CREATE PROCEDURE sp_precio_vehiculo    @id_vehiculo INT,    @precio DECIMAL(10,2) OUTPUTASBEGIN    SET @precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = @id_vehiculo);END;

Al llamarlo, en la posición del parámetro de salida va una variable que se declara antes con DECLARE, y se vuelve a escribir la palabra OUTPUT en la llamada. Esa variable es donde el motor va a depositar el resultado, y se lee después con un SELECT:

DECLARE @resultado DECIMAL(10,2);EXEC sp_precio_vehiculo 3, @resultado OUTPUT;SELECT @resultado AS precio;-- @resultado queda con el valor de la columna precio del vehículo 3

## Un parámetro OUTPUT también puede traer un valor de entrada

En T-SQL no existe una palabra clave aparte para 'entrada y salida a la vez': un parámetro OUTPUT recibe como valor inicial el que tenga la variable al momento del EXEC, y el procedimiento puede modificarlo, dejando un valor distinto disponible al terminar. Se usa con menos frecuencia — normalmente cuando un mismo dato necesita 'ida y vuelta', por ejemplo un contador que el procedimiento incrementa.

Dirección

¿De dónde viene el valor?

¿A dónde va el valor?

Uso típico

Entrada (por defecto)

Lo da quien llama, en el EXEC.

Solo se usa dentro del procedimiento.

Filtrar o adaptar la lógica interna (un WHERE, por ejemplo).

OUTPUT

El procedimiento lo calcula internamente (y la variable puede traer un valor inicial).

Queda disponible para quien llamó, al terminar, en la variable que se pasó con OUTPUT.

Entregar un dato adicional fuera del resultado normal.

Error común

Olvidar la palabra OUTPUT: si no se escribe después del tipo al crear el procedimiento, el parámetro es de entrada y el valor que se asigne dentro nunca llega a quien llamó. Y si se olvida en la llamada (EXEC sp_precio_vehiculo 3, @resultado;), la variable se pasa solo como entrada y queda vacía (NULL): OUTPUT debe escribirse en los dos lugares.

Listo para la certificación

El objetivo ITS 2.3 menciona explícitamente 'parámetros de entrada y de salida'. Ante una sentencia CREATE PROCEDURE, identifica cada parámetro (empieza con @) y si lleva la palabra OUTPUT (salida) o no (entrada), y explica qué dirección tiene y por qué.
