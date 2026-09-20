# 2.3.2 Parámetros de entrada y de salida

Lo que hace útil a un procedimiento almacenado, más allá de guardar SQL con un nombre, es que puede recibir información distinta en cada llamada — y, si hace falta, devolver un resultado adicional por fuera del resultado normal de un SELECT. Eso se logra con parámetros, que se declaran entre paréntesis al crear el procedimiento, cada uno con una dirección: de entrada, de salida, o ambas.

## Parámetros IN: información que entra al procedimiento

Un parámetro IN (entrada) es un valor que quien hace el CALL le pasa al procedimiento para que lo use dentro de su cuerpo — típicamente dentro de un WHERE, igual que si fuera una variable. Es la dirección más común y, si no se indica ninguna palabra clave, IN es la que se asume por defecto.

CREATE PROCEDURE sp_vehiculos_disponibles_por_sucursal (IN p_id_sucursal INT)BEGIN    SELECT id_vehiculo, marca, modelo, precio    FROM vehiculos    WHERE id_sucursal = p_id_sucursal AND disponible = 1;END;

p_id_sucursal se comporta, dentro del cuerpo del procedimiento, como si fuera el valor que se escribió al llamarlo. Al ejecutar CALL sp_vehiculos_disponibles_por_sucursal(1);, el motor sustituye p_id_sucursal por 1 y corre el SELECT como si se hubiera escrito WHERE id_sucursal = 1.

Buena práctica

Nombra los parámetros con un prefijo distinto al de las columnas de la tabla — este curso usa p_ (de 'parámetro') — por ejemplo p_id_sucursal en vez de id_sucursal. Así se evita cualquier confusión entre 'la columna de la tabla' y 'el valor que llegó como parámetro', que de otra forma tendrían el mismo nombre dentro del mismo WHERE.

## Parámetros OUT: información que sale del procedimiento

Un parámetro OUT (salida) funciona al revés: el procedimiento le asigna un valor internamente (con SET), y ese valor queda disponible para quien hizo la llamada después de que el CALL termina — sin que ese parámetro haya tenido ningún valor de entrada. Se usa cuando el procedimiento necesita entregar un dato adicional, distinto de un conjunto de filas.

CREATE PROCEDURE sp_precio_vehiculo (IN p_id_vehiculo INT, OUT p_precio DECIMAL(10,2))BEGIN    SET p_precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = p_id_vehiculo);END;

Al llamarlo, el argumento que ocupa la posición de un parámetro OUT no es un valor, sino un marcador (una variable de sesión, con @) donde el motor va a depositar el resultado:

CALL sp_precio_vehiculo(3, @precio);-- @precio queda con el valor de la columna precio del vehículo 3

## Parámetros INOUT: entrada y salida a la vez

Un parámetro INOUT combina ambas direcciones: entra con un valor inicial y el procedimiento puede modificarlo, dejando un valor distinto disponible al terminar. Se usa con menos frecuencia que IN u OUT por separado — normalmente cuando un mismo dato necesita 'ida y vuelta', por ejemplo un contador que el procedimiento incrementa.

Dirección

¿De dónde viene el valor?

¿A dónde va el valor?

Uso típico

IN (por defecto)

Lo da quien llama, en el CALL.

Solo se usa dentro del procedimiento.

Filtrar o adaptar la lógica interna (un WHERE, por ejemplo).

OUT

El procedimiento lo calcula internamente.

Queda disponible para quien llamó, al terminar.

Entregar un dato adicional fuera del resultado normal.

INOUT

Lo da quien llama Y lo puede modificar el procedimiento.

Queda disponible, ya modificado, para quien llamó.

Un valor que se lee y se actualiza en la misma llamada.

Error común

Olvidar escribir la dirección de un parámetro que debe ser OUT: si no se indica nada, el motor lo trata como IN, y cualquier SET dentro del procedimiento sobre ese nombre fallará porque no está declarado como parámetro de salida.

Listo para la certificación

El objetivo ITS 2.3 menciona explícitamente 'parámetros de entrada y de salida'. Ante una sentencia CREATE PROCEDURE, identifica cada parámetro por su palabra clave (IN, OUT o ninguna) y explica qué dirección tiene y por qué.
