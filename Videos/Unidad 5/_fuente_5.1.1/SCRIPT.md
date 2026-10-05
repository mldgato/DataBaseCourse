[curious] Hasta ahora aprendiste a escribir sentencias correctas. Esta unidad enseña la habilidad complementaria: solucionar problemas. Leer una sentencia que falla, o el mensaje de error que produce, y decidir qué está mal y cómo corregirlo.

[warmly] Empecemos por el error de sintaxis. Ocurre antes de que la sentencia llegue a ejecutarse: el motor no logra entender la estructura del texto. Falta una palabra clave, sobra o falta un símbolo, o las palabras están en el orden equivocado. El motor ni siquiera revisa si la tabla existe o si los datos son válidos. Por eso estos errores aparecen de inmediato, sin tocar una sola fila.

Veamos los cuatro más comunes en DDL.

Primero: falta una coma entre columnas de un CREATE TABLE. Escribimos la tabla promociones, y después de la clave primaria olvidamos la coma antes de la columna descripción. El motor no sabe dónde termina una columna y empieza la siguiente. Es, con diferencia, el error más frecuente.

Segundo: una palabra clave mal escrita, por ejemplo ALTER TABLA en lugar de ALTER TABLE. El orden también es fijo: escribir TABLE antes de ALTER es tan inválido como la palabra mal escrita.

Tercero: un paréntesis sin cerrar. Si abres la lista de columnas de un CREATE TABLE y el punto y coma llega antes del paréntesis de cierre, el motor se detiene.

Y cuarto: un tipo de dato mal formado, como DECIMAL con un paréntesis que dice cinco, coma, y nada más. Los tipos con parámetros exigen números válidos dentro del paréntesis.

[warmly] Ahora, cómo se ven estos errores en SQL Server. Una coma faltante o un símbolo fuera de lugar produce el mensaje ciento dos: Incorrect syntax near, seguido del texto donde el motor se dio cuenta. Una palabra clave no reconocida produce el mensaje ciento cincuenta y seis: Incorrect syntax near the keyword. Y un paréntesis sin cerrar también suele dar el mensaje ciento dos, cerca del punto y coma final. Lo que importa es reconocer el patrón, no memorizar el texto.

Un error común: buscar el problema solo en la posición que señala el mensaje. El motor reporta dónde se dio cuenta del problema, y eso suele estar después del error real.

Y una buena práctica: ante un error de sintaxis, revisa en este orden. Uno, ¿faltan comas? Dos, ¿están bien escritas las palabras clave? Tres, ¿cada paréntesis abierto tiene su cierre? Estas tres preguntas resuelven la mayoría.

[softly] En resumen, un error de sintaxis impide que la sentencia siquiera se ejecute. En el siguiente tema veremos el otro tipo de error: el que ocurre mientras la sentencia se ejecuta.
