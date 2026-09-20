[curious] Un disco que falla. Un empleado que borra una tabla por error. Un ataque informático. Cualquiera de estas cosas puede destruir los datos de una empresa en cuestión de segundos. ¿Cuál es la primera medida de protección? Siempre la misma: tener copias.

[warmly] Un respaldo, en inglés backup, es una copia de la base de datos guardada aparte, que permite recuperar la información si el original se daña o se pierde. Y la restauración es el proceso inverso: volver a poner los datos a partir de un respaldo.

Es como copiar las fotos de tu teléfono a la nube. Si pierdes el teléfono, no pierdes las fotos: las restauras desde la copia. Sin respaldo, la pérdida es definitiva.

Ahora bien, no todos los respaldos copian lo mismo. Hay tres tipos que debes distinguir con precisión.

[warmly] El primero es el respaldo completo. Copia todos los datos de la base de datos en ese momento. Es el más lento y el más pesado, pero es la base de la que parten los demás.

El segundo es el respaldo diferencial. Copia solo lo que cambió después del último respaldo completo. Ojo con esto: se mide siempre contra el último completo, no contra el último respaldo de cualquier tipo. Es más rápido que el completo, pero va creciendo con los días, hasta el siguiente respaldo completo.

Y el tercero es el respaldo del registro de transacciones. Guarda únicamente las transacciones ocurridas desde el último respaldo del registro. No copia todos los datos. Es el más ligero y el que se hace con más frecuencia, y permite restaurar hasta un punto exacto en el tiempo, por ejemplo, un minuto antes de que alguien borrara algo por error.

Existe también el respaldo incremental, que copia lo que cambió desde el último respaldo de cualquier tipo. Por eso, diferencial e incremental no son exactamente lo mismo, aunque ambos sean más pequeños que un completo.

Dos reglas más. La frecuencia: cuanto más críticos los datos, más seguido se respalda. Y la regla tres, dos, uno: al menos tres copias, en dos medios distintos, y una de ellas fuera del sitio.

Y el error más común: nunca probar la restauración. Un respaldo que no se puede restaurar no sirve de nada. Los tres tipos existen en MySQL, SQL Server y Oracle, aunque cada motor tiene sus propias herramientas.

[softly] En el siguiente tema veremos cómo controlar quién puede acceder a los datos: el principio del mínimo privilegio.
