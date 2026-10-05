# 2.3.4 Procedimiento vs. función: cuándo usar cada uno

Con los temas anteriores ya se explicaron por separado los procedimientos (2.3.1–2.3.2) y el RETURN de las funciones (2.3.3). Este tema cierra la lección comparando ambos objetos directamente, para reconocer sin dudar cuál conviene ante una necesidad concreta — algo que el examen evalúa explícitamente.

## La diferencia central

Un procedimiento se invoca como una acción independiente, con EXEC, y puede (opcionalmente) recibir parámetros OUTPUT para entregar datos adicionales por fuera del resultado normal. Una función se usa como si fuera un valor, directamente dentro de una expresión — en la lista de un SELECT, en un WHERE — y siempre entrega exactamente un valor mediante RETURN.

Procedimiento almacenado (PROCEDURE)

Función (FUNCTION)

¿Cómo se ejecuta?

Con EXEC nombre argumentos;, como sentencia independiente.

Dentro de una consulta: SELECT dbo.nombre(argumentos) ...

¿Qué puede devolver?

Uno o varios conjuntos de filas (SELECT dentro de su cuerpo) y/o parámetros OUTPUT.

Exactamente un valor, mediante RETURN.

¿Admite parámetros OUTPUT?

Sí.

No — toda su salida es el valor de RETURN.

¿Se puede usar dentro de un SELECT o WHERE?

No.

Sí, como si fuera una columna o un valor.

Caso típico

Ejecutar una operación con varios pasos, o que necesita entregar datos adicionales por OUTPUT.

Calcular o traducir un valor que se necesita fila por fila dentro de una consulta.

## El mismo problema, resuelto de las dos formas

Para verlo con un solo ejemplo: AutoPrisma necesita, unas veces, la lista completa de vehículos de una sucursal (con toda su información) y, otras veces, solo aplicar un descuento al precio de un vehículo dentro de un reporte más grande. Cada necesidad encaja naturalmente con un tipo distinto de objeto:

-- Necesidad 1: obtener FILAS (una acción independiente) -> PROCEDIMIENTOCREATE PROCEDURE sp_vehiculos_disponibles_por_sucursal @id_sucursal INTASBEGIN    SELECT id_vehiculo, marca, modelo, precio    FROM vehiculos    WHERE id_sucursal = @id_sucursal AND disponible = 1;END;EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;

-- Necesidad 2: calcular UN VALOR dentro de una consulta más grande -> FUNCIÓNCREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2))RETURNS DECIMAL(10,2)ASBEGIN    RETURN @precio - (@precio * @pct / 100);END;SELECT marca, modelo, precio,       dbo.fn_precio_con_descuento(precio, 10) AS precio_ofertaFROM vehiculosWHERE id_sucursal = 1 AND disponible = 1;

Nótese que la segunda necesidad no se puede resolver con un procedimiento: no hay forma de escribir SELECT marca, sp_algo(precio) FROM vehiculos, porque un procedimiento no es un valor que se pueda colocar dentro de una lista de SELECT. Y la primera necesidad tampoco se resuelve bien con una función, porque una función debe entregar un único valor, no un conjunto de filas con varias columnas.

## Guía rápida de decisión

?  ¿Necesito obtener uno o varios resultados como una acción aparte (posiblemente con parámetros OUTPUT)? → Procedimiento, invocado con EXEC.

?  ¿Necesito calcular o traducir un solo valor para usarlo dentro de un SELECT, un WHERE o cualquier otra expresión? → Función, invocada como parte de la consulta.

Ejemplo cotidiano

Un procedimiento es como pedirle a alguien 'tráeme la lista completa de pendientes de hoy': es una acción aparte que entrega uno o varios resultados. Una función es como preguntarle 'esto en pesos, ¿cuánto es en dólares?' dentro de otra conversación: esperas un solo número, y lo usas de inmediato como parte de lo que estabas diciendo.

## Un tercer objeto que NO es ni procedimiento ni función: el desencadenador (trigger)

El examen de certificación a veces incluye, como opción incorrecta, un cuarto objeto de base de datos: el desencadenador (*trigger*). A diferencia de un procedimiento (se invoca a mano con EXEC) o una función (se usa dentro de una expresión), un desencadenador se ejecuta automáticamente cuando ocurre un evento sobre una tabla — típicamente un INSERT, UPDATE o DELETE — sin que nadie lo llame de forma explícita. Este curso no profundiza en desencadenadores porque no forman parte de los sub-objetivos ITS 201, pero conviene reconocer la diferencia para no confundirlos en el examen: si la pregunta dice 'se ejecuta manualmente cuando lo necesito', es un procedimiento; si dice 'se ejecuta solo, en automático, cuando pasa algo en la tabla', es un desencadenador — nunca la respuesta correcta cuando se pide algo invocado a propósito.

Listo para la certificación

El objetivo ITS 2.3 pide 'construir y analizar procedimientos almacenados y funciones'. Ante cualquier escenario del examen, la primera pregunta que conviene hacerse es: ¿esto se invoca aparte (procedimiento) o se necesita como un valor dentro de otra consulta (función)? Esa sola pregunta resuelve la mayoría de los casos.
