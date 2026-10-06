[curious] Si ejecutas un SELECT sin ninguna instrucción adicional, ¿en qué orden llegan las filas? La respuesta honesta es: el motor no lo garantiza. Puede depender del orden físico de almacenamiento o de un índice interno. La única forma confiable de pedir un orden es ORDER BY.

[warmly] ORDER BY admite dos direcciones. ASC es ascendente, de menor a mayor, y es el valor por defecto: si no escribes nada, se asume ASC. DESC es descendente, de mayor a menor, y ese sí debes escribirlo.

Por ejemplo: SELECT marca, modelo, precio. FROM vehículos. ORDER BY precio DESC. Obtienes los vehículos del más caro al más barato.

Puedes ordenar por varias columnas, separadas por coma. La primera manda, y la segunda solo se usa para desempatar las filas que quedaron iguales. Por ejemplo: ORDER BY sucursal ASC, precio DESC. Los vehículos quedan agrupados por sucursal y, dentro de cada una, del más caro al más barato. Cada columna puede llevar su propia dirección; no tienen que coincidir.

[warmly] ORDER BY siempre se escribe después de WHERE, cuando ambos están presentes. SQL exige ese orden de cláusulas. Primero se filtran las filas, y solo después se ordenan las que sobrevivieron. Por ejemplo, los vehículos disponibles, del más barato al más caro: WHERE disponible igual a uno, ORDER BY precio ASC.

Es como ordenar tu lista de contactos por apellido. Si no lo pides explícitamente, nada garantiza que queden en orden alfabético: podrían aparecer en el orden en que se guardaron.

[warmly] Tres detalles más. Primero, ¿dónde quedan los valores nulos? La mayoría de los motores, incluido SQL Server, los tratan como el valor más pequeño: aparecen al principio en orden ascendente y al final en orden descendente. Si el orden exacto importa, conviene revisarlo.

Segundo, puedes ordenar por una columna que ni siquiera aparece en el SELECT. Puedes mostrar marca y modelo, y ordenar por año; el orden se calcula igual, solo que el año no se muestra.

Y tercero, ORDER BY puede usar el alias de una columna calculada. Si calculas el precio con impuesto y le pones el alias precio con IVA, puedes escribir ORDER BY precio con IVA DESC, sin repetir toda la expresión.

Un error común: asumir que un SELECT sin ORDER BY devuelve las filas en el orden en que se insertaron. En pruebas pequeñas parece cierto, pero el lenguaje no lo garantiza.

[softly] En resumen, ORDER BY es la única forma segura de controlar el orden: ASC o DESC, una o varias columnas, siempre después de WHERE. En el siguiente tema veremos cómo buscar patrones de texto con LIKE.
