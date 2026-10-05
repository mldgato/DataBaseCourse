# 3.1.3 Concatenación: operador + y CONCAT()

Además de sumar o restar números, el operador + también sirve para concatenar (unir) cadenas de texto. ANSI SQL además ofrece la función CONCAT(), que hace lo mismo pero con una diferencia importante frente a NULL, como se verá en este tema.

## Concatenar con +

SELECT nombre + ' - ' + ciudad AS cliente_y_ciudadFROM clientes;

Cuando ambos lados de + son texto, el resultado es la unión de ambas cadenas: 'Luis Toc' + ' - ' + 'Guatemala' produce 'Luis Toc - Guatemala'.

## Concatenar con CONCAT()

CONCAT(valor1, valor2, ...) admite dos o más argumentos y los une en una sola cadena, sin necesidad de escribir + entre cada uno:

SELECT CONCAT(nombre, ' - ', ciudad) AS cliente_y_ciudadFROM clientes;

## La diferencia clave: NULL

AutoPrisma tiene un cliente sin correo registrado (email es NULL). Esto revela la diferencia central entre + y CONCAT():

-- Con +: si CUALQUIER parte es NULL, el resultado completo es NULLSELECT nombre + ' <' + email + '>' AS contacto FROM clientes;-- Para el cliente sin email: contacto = NULL-- Con CONCAT(): NULL se trata como cadena vacía, el resto sí se concatenaSELECT CONCAT(nombre, ' <', email, '>') AS contacto FROM clientes;-- Para el cliente sin email: contacto = 'Luis Toc <>'

Operador +

CONCAT()

Cantidad de valores

Dos a la vez (se puede encadenar).

Dos o más en una sola llamada.

¿Qué pasa si un valor es NULL?

Todo el resultado se vuelve NULL.

Ese valor se trata como cadena vacía; el resto se concatena igual.

Buena práctica

Cuando una columna puede tener NULL (como email en clientes), CONCAT() suele ser más seguro que + para armar un texto combinado, precisamente porque no arrastra el NULL a todo el resultado.

Listo para la certificación

El objetivo ITS 3.1 menciona explícitamente 'concatenation using the + operator and CONCAT()'. Ante un ejercicio con columnas que pueden ser NULL, reconoce cuál de las dos formas conviene según si se quiere o no que el NULL 'contamine' el resultado.
