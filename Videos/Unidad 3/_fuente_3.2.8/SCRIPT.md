[curious] Ya sabemos que NULL significa ausencia de valor. Ahora, una pregunta muy concreta: ¿cómo se filtran las filas que tienen, o no tienen, un valor en cierta columna? La respuesta no es el signo igual, sino una sintaxis especial: IS NULL e IS NOT NULL.

[warmly] ¿Por qué WHERE email igual a NULL no funciona? Porque NULL representa un valor desconocido, no un valor concreto. Comparar cualquier cosa con NULL usando el signo igual no produce ni verdadero ni falso de forma útil: el resultado es siempre que no coincide, incluso para las filas que sí tienen NULL en esa columna. Esa consulta no devuelve ninguna fila.

La forma correcta: WHERE email IS NULL, para los clientes sin correo registrado. Y WHERE email IS NOT NULL, para los clientes que sí lo tienen.

En AutoPrisma, el cliente Iván Roca no tiene correo registrado. IS NULL es la única forma correcta de encontrar esa fila, y IS NOT NULL encuentra a todos los demás: María Gómez, Luis Toc, Sara Cano y Nora Vela, cuatro filas.

Es como preguntar: ¿tu casillero está vacío? No es lo mismo que preguntar: ¿tu casillero es igual a vacío? La primera es la pregunta correcta, ¿tiene algo adentro o no? IS NULL es la forma de SQL de hacer esa primera pregunta.

[warmly] IS NULL se combina con AND, OR y NOT como cualquier otra condición. Por ejemplo, los clientes de Guatemala que además no tienen correo: WHERE ciudad igual a Guatemala, AND email IS NULL.

El error común es usar menor que y mayor que juntos con NULL para decir que no sea NULL. Igual que con el signo igual, esa comparación nunca produce el resultado esperado. La única forma correcta es IS NOT NULL.

[warmly] Y otra confusión frecuente: pensar que NULL, cero y la cadena vacía son tres formas de decir que no hay nada. Para SQL son tres cosas completamente distintas. El cero es un número real, por ejemplo el resultado de una resta. La cadena vacía es un texto real, de longitud cero, pero una cadena al fin. Y NULL es la ausencia total de un valor conocido. Por eso, IS NULL encuentra únicamente los NULL: no encuentra los ceros ni las cadenas vacías.

Una buena práctica: cuando una columna admite NULL, es decir, fue definida sin NOT NULL, cualquier consulta que filtre por esa columna debería considerar qué pasa con las filas nulas. ¿Deben incluirse, excluirse o tratarse aparte?

Y una regla para recordar: ante una consulta con igual a NULL o distinto de NULL, reconoce de inmediato que es un error. La forma correcta siempre usa IS.

[softly] En resumen, para filtrar valores nulos usa IS NULL e IS NOT NULL, nunca el signo igual. En el siguiente tema veremos ANY y ALL.
