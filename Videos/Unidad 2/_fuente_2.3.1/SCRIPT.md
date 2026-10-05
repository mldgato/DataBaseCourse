[curious] En la lección anterior aprendiste a guardar un SELECT con un nombre, en una vista. Un procedimiento almacenado va un paso más allá: guarda una o varias sentencias SQL completas, con un nombre, listas para ejecutarse con una sola instrucción. Y además, pueden recibir información distinta cada vez.

[warmly] Es un bloque de sentencias SQL, guardado en la base de datos, que se ejecuta cuando alguien lo invoca con la sentencia EXEC. Una función almacenada es parecida, pero siempre entrega un único valor, y se usa dentro de una consulta. Esa diferencia la veremos más adelante.

Piensa en una máquina expendedora. Presionas un botón, que sería el EXEC, indicas qué quieres, que serían los parámetros, y la máquina hace todos los pasos internos.

¿Por qué usar procedimientos? Hay cinco razones.

[warmly] Primera, reutilización: una operación frecuente se escribe una sola vez, y se invoca por su nombre.

Segunda, consistencia: si diez personas necesitan la misma lógica, las diez obtienen el mismo resultado.

Tercera, parámetros: a diferencia de una vista, un procedimiento recibe datos distintos en cada llamada, por ejemplo, otro número de sucursal.

Cuarta, centralizar la lógica de negocio: los pasos relacionados se guardan juntos.

Y quinta, rendimiento: el procedimiento se compila una sola vez, su plan de ejecución se reutiliza, y la aplicación envía un solo EXEC, lo que reduce el tráfico de red.

Veamos el caso de AutoPrisma. El equipo de ventas consulta a cada momento los vehículos disponibles de una sucursal, cambiando solo el número. Sin procedimientos, cada persona escribe el SELECT completo, cambiando el valor a mano. Con un procedimiento, todos ejecutan una sola línea: EXEC, el nombre del procedimiento, y el número de sucursal.

Un error común: confundir un procedimiento con una vista. La vista se consulta como una tabla, con SELECT. El procedimiento se invoca con EXEC, recibe parámetros, y puede incluir varios pasos.

Y una buena práctica: así como las vistas llevan el prefijo V, W, los procedimientos suelen llevar las letras S y P antes del nombre.

[softly] En resumen, un procedimiento guarda sentencias SQL con un nombre, y se ejecuta con EXEC. En el siguiente tema aprenderás a darle parámetros de entrada y de salida.
