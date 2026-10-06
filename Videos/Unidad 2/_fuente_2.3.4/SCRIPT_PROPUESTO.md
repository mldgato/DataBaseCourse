[curious] Ya conoces los procedimientos, sus parámetros y el RETURN de las funciones. Ahora los ponemos frente a frente, para que puedas reconocer, sin dudar, cuál conviene ante una necesidad concreta.

[warmly] La diferencia central es esta. Un procedimiento se invoca como una acción independiente, con EXEC, y puede entregar datos adicionales mediante parámetros OUTPUT. Una función se usa como si fuera un valor, dentro de una expresión, en la lista de un SELECT o en un WHERE, y siempre entrega exactamente un valor con RETURN.

Comparémoslos. Un procedimiento se ejecuta con EXEC, como sentencia independiente; una función, dentro de una consulta. El procedimiento puede devolver uno o varios conjuntos de filas, o parámetros OUTPUT; la función, exactamente un valor. El procedimiento admite parámetros OUTPUT; la función no. Y el procedimiento no se puede usar dentro de un SELECT; la función sí, como si fuera una columna.

Veamos un solo caso resuelto de las dos formas. AutoPrisma necesita, a veces, la lista completa de vehículos de una sucursal. Eso es obtener filas, como una acción independiente: un procedimiento, que se invoca con EXEC. Otras veces, solo necesita aplicar un descuento al precio de un vehículo, dentro de un reporte más grande. Eso es calcular un valor dentro de una consulta: una función.

[warmly] Fíjate que la segunda necesidad no se puede resolver con un procedimiento. No hay forma de escribir un SELECT de la marca y un procedimiento sobre el precio, porque un procedimiento no es un valor. Y la primera tampoco se resuelve bien con una función, porque una función entrega un solo valor, no un conjunto de filas.

Entonces, la guía rápida. ¿Necesitas obtener uno o varios resultados, como una acción aparte? Procedimiento. ¿Necesitas calcular un solo valor para usarlo dentro de una consulta? Función.

Es como pedirle a alguien: tráeme la lista de pendientes de hoy. Eso es un procedimiento: una acción aparte, con uno o varios resultados. En cambio, preguntar: esto en pesos, ¿cuánto es en dólares?, dentro de otra conversación, es una función. Esperas un solo número, y lo usas de inmediato.

Existe además un tercer objeto que no es ni procedimiento ni función: el desencadenador, en inglés trigger. No se invoca con EXEC ni se usa dentro de una expresión: se ejecuta automáticamente, cuando ocurre un evento sobre una tabla, como un INSERT, un UPDATE o un DELETE. Si algo se ejecuta manualmente cuando lo necesitas, es un procedimiento. Si se ejecuta solo, cuando pasa algo en la tabla, es un desencadenador.

[softly] En resumen, la pregunta clave es: ¿esto se invoca aparte, o se necesita como un valor dentro de otra consulta? Con eso cerramos la lección de procedimientos y funciones. En la siguiente lección conocerás los índices, que aceleran las búsquedas.
