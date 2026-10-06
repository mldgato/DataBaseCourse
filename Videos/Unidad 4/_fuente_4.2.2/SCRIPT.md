[curious] En un UPDATE, el WHERE es opcional en la sintaxis. El motor acepta la sentencia perfectamente sin él. Pero omitirlo tiene una consecuencia drástica: SET se aplica a todas las filas de la tabla, sin excepción. Probablemente es el error más costoso que se puede cometer con DML.

[warmly] Veamos qué pasa exactamente. UPDATE vehículos, SET disponible igual a cero. Sin WHERE. Esto cambia la disponibilidad de los ocho vehículos de AutoPrisma, no solo la del que el autor de la consulta tenía en mente.

Imagina que la intención era marcar como no disponible solo un vehículo recién vendido. Al olvidar el WHERE, el UPDATE tiene éxito. No lanza ningún error, porque es una sentencia perfectamente válida, y sobrescribe el estado de todo el inventario, incluidos los que sí estaban disponibles. El motor no puede adivinar tu intención: solo ejecuta exactamente lo que escribiste.

Es como corregir a mano alzada sin apuntar. Si el marcador pasa por toda la lista de precios en vez de solo por la fila que querías corregir, se reescribe el precio de cada artículo, incluidos los que estaban bien.

[warmly] ¿Por qué no hay una alerta ni una confirmación? Porque gramaticalmente UPDATE tabla SET columna igual a valor es una sentencia completa y válida. El motor no tiene ninguna razón para rechazarla. La responsabilidad de verificar el alcance es siempre de quien la escribe.

Entonces, ¿cómo protegerte? Hay tres hábitos.

Primero: escribe un SELECT equivalente, con el mismo WHERE que tendrá el UPDATE, y revisa cuántas y cuáles filas devuelve antes de convertirlo en UPDATE.

Segundo: cuenta las filas afectadas después de ejecutar. Si esperabas cinco y el mensaje dice ocho, algo está mal en el WHERE.

Tercero: usa transacciones en un motor real. En SQL Server, envuelves el UPDATE entre BEGIN TRAN y, según el resultado, COMMIT, que confirma el cambio, o ROLLBACK, que lo deshace por completo. Así puedes verificar el resultado antes de que el cambio quede definitivo. El simulador del curso no las implementa, pero sí garantiza que un UPDATE es todo o nada: si una fila violaría una restricción, ninguna se modifica.

[warmly] Ojo: un UPDATE sin WHERE no siempre es un error. Hay casos legítimos, como reiniciar un contador en todas las filas de una tabla de configuración. La diferencia no está en la sintaxis, que es idéntica, sino en si quien lo escribió verificó conscientemente que quería afectar toda la tabla.

Un error común es ejecutar un UPDATE con un WHERE que se ve bien pero no filtra nada, por un error de tipeo, o simplemente olvidar la cláusula al copiar y pegar una sentencia.

Y una buena práctica: decide siempre primero qué filas, y después qué cambia, aunque en el código el SET se escriba antes. Nunca al revés.

[softly] En resumen, UPDATE sin WHERE modifica toda la tabla y el motor no te avisa. Antes de ejecutar cualquier UPDATE, revisa su WHERE. En el siguiente tema veremos DELETE.
