# 3.2.8 NULL / NOT NULL en filtros (IS NULL)

La Lección 1.2 y la Unidad 2 ya presentaron NULL como 'ausencia de valor'. Este tema resuelve una pregunta muy concreta: ¿cómo se filtra por filas que sí o no tienen un valor en cierta columna? La respuesta no es =, sino una sintaxis especial: IS NULL e IS NOT NULL.

## Por qué WHERE columna = NULL no funciona

NULL representa un valor desconocido, no un valor concreto. Por eso, comparar cualquier cosa con NULL usando = no produce ni verdadero ni falso de forma útil — el resultado es siempre 'no coincide', incluso para las filas que sí tienen NULL en esa columna:

-- Esto NO devuelve ninguna fila, ni siquiera las que tienen email en blancoSELECT nombre FROM clientes WHERE email = NULL;

## La forma correcta: IS NULL / IS NOT NULL

-- Clientes SIN correo registradoSELECT nombre FROM clientes WHERE email IS NULL;-- Clientes CON correo registradoSELECT nombre FROM clientes WHERE email IS NOT NULL;

En el dataset de AutoPrisma, el cliente Iván Roca no tiene correo registrado. email IS NULL es la única forma correcta de encontrar esa fila; email IS NOT NULL encuentra a todos los demás clientes.

Consulta

Resultado

`WHERE email = NULL`

Ninguna fila (siempre, sin importar los datos).

`WHERE email IS NULL`

Iván Roca (1 fila).

`WHERE email IS NOT NULL`

María Gómez, Luis Toc, Sara Cano, Nora Vela (4 filas).

Ejemplo cotidiano

Preguntar '¿tu casillero está vacío?' no es lo mismo que preguntar '¿tu casillero es igual a vacío?' — la primera es la pregunta correcta ('¿tiene algo adentro o no?'), la segunda no tiene mucho sentido. IS NULL es la forma de SQL de hacer la primera pregunta.

## IS NULL con AND / OR

-- Clientes de Guatemala que además no tienen correo registradoSELECT nombre, ciudad FROM clientesWHERE ciudad = 'Guatemala' AND email IS NULL;

IS NULL / IS NOT NULL se combinan con AND, OR y NOT exactamente igual que cualquier otra condición de WHERE (tema 3.2.2).

Error común

Usar <> NULL para 'que no sea NULL'. Igual que = NULL, esta comparación nunca produce el resultado esperado. La única forma correcta es IS NOT NULL.

## NULL no es lo mismo que cero o cadena vacía

Es un error frecuente pensar que NULL, 0 y '' (cadena vacía) son formas distintas de decir 'no hay nada'. Para SQL son tres cosas completamente distintas: 0 es un número real (el resultado de una resta, por ejemplo), '' es una cadena de texto real (de longitud cero, pero una cadena al fin), y NULL es la ausencia total de valor conocido.

Valor

¿Qué es?

¿`columna IS NULL` lo encuentra?

`NULL`

Ausencia de valor conocido.

Sí.

`0`

El número cero (un valor real).

No.

`''`

Cadena de texto vacía (un valor real).

No.

Buena práctica

Cuando una columna admite NULL (fue definida sin NOT NULL, ver Lección 2.1), cualquier consulta que filtre por esa columna debería considerar explícitamente qué pasa con las filas en NULL: ¿deben incluirse, excluirse, o tratarse aparte?

Listo para la certificación

El objetivo ITS 3.2 menciona 'NULL, NOT NULL' junto con los demás operadores de filtro. Ante una consulta con = NULL o <> NULL, reconoce de inmediato que es un error — la forma correcta siempre usa IS.
