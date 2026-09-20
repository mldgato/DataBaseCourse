# 1.0.1 ¿Qué es una base de datos? Datos frente a información

Vivimos rodeados de datos: precios, nombres, fechas, cantidades. Pero un dato aislado rara vez sirve para tomar una decisión. Para entender qué es una base de datos, primero conviene distinguir dos conceptos que muchas veces se confunden: dato e información.

## Dato e información no son lo mismo

Un dato es un hecho aislado, sin contexto. Los valores 4500, Toyota o 2025-01-15 son datos: por sí solos no nos dicen gran cosa. ¿4500 es un precio, una distancia, un número de cliente? No hay manera de saberlo.

La información aparece cuando esos datos se organizan y relacionan para responder a una pregunta con sentido. Si combinamos los tres datos anteriores obtenemos: *“el 15 de enero de 2025 se vendió un Toyota en 4500 quetzales”*. Ahora sí hay un mensaje útil, sobre el que se puede decidir y actuar.

Ejemplo cotidiano

La agenda de contactos del teléfono guarda datos (nombres y números). Cuando buscas “Ana”, obtienes su número y la llamas, estás transformando datos en información útil en el momento en que la necesitas.

## Entonces, ¿qué es una base de datos?

Una base de datos (BD) es una colección organizada de datos, almacenada normalmente en formato electrónico, que permite introducir, organizar, proteger y recuperar información de forma rápida y confiable. Las bases de datos tradicionales se estructuran en tablas, que a su vez se componen de filas (los registros) y columnas (los campos).

Al programa encargado de administrar la base de datos —guardar los datos, aplicar reglas y responder a las peticiones— se le llama sistema gestor de bases de datos o DBMS (lo veremos en el tema 1.0.4). Ejemplos de DBMS son MySQL, Microsoft SQL Server y Oracle.

## ¿Por qué usar una base de datos y no cualquier archivo?

- Orden: los datos se guardan con una estructura definida (tablas, filas, columnas).

- Rapidez: se puede encontrar un dato entre millones en milisegundos, gracias a los índices.

- Integridad: se aplican reglas para que los datos sean válidos y coherentes (por ejemplo, que un precio no sea negativo).

- Seguridad: se controla quién puede ver o modificar cada dato.

- Concurrencia: muchas personas pueden usarla a la vez sin corromper la información.

Actividad interactiva

Tema 1.0.1 — el alumno distingue, mediante ejemplos, cuándo algo es un dato suelto y cuándo se ha convertido en información con contexto.
