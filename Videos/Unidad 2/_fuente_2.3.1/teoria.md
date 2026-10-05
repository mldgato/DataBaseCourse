# 2.3.1 ¿Qué son y por qué usarlos?

En la Lección 2.2 se resolvió un problema muy concreto: cuando el mismo SELECT se repite una y otra vez, conviene guardarlo con un nombre (una vista) en lugar de reescribirlo cada vez. Un procedimiento almacenado resuelve un problema parecido, pero un paso más allá: en vez de guardar solo una consulta de lectura, guarda una o varias sentencias SQL completas, con un nombre, listas para ejecutarse con una sola instrucción — y que además pueden recibir información distinta cada vez que se ejecutan.

## Definición

Un procedimiento almacenado (stored procedure) es un bloque de sentencias SQL, escrito con anterioridad y guardado dentro de la base de datos con un nombre propio, que se ejecuta cuando alguien lo invoca explícitamente con la sentencia EXEC (o EXECUTE). Una función almacenada (stored function) es muy parecida, pero con una diferencia central que se explicará a fondo en 2.3.3 y 2.3.4: una función siempre calcula y entrega un único valor, y se usa dentro de una consulta en lugar de invocarse aparte.

Ejemplo cotidiano

Piensa en un procedimiento almacenado como en una máquina expendedora. No necesitas saber cómo funciona por dentro el mecanismo que suelta el producto: presionas un botón (EXEC), le indicas qué quieres (los parámetros, tema 2.3.2) y la máquina hace internamente todos los pasos necesarios. Cada vez que alguien más presiona el mismo botón, obtiene el mismo comportamiento, sin tener que repetir ni entender la mecánica interna.

## Por qué usar procedimientos almacenados

El objetivo ITS 2.3 pide explicar el propósito de los procedimientos almacenados, que se resume en estas razones:

1.  Reutilización: una operación que se ejecuta con frecuencia (por ejemplo, 'dame los vehículos disponibles de una sucursal') se escribe una sola vez y se invoca por su nombre las veces que haga falta, en vez de reescribir el SQL completo cada ocasión.

2.  Consistencia: si diez personas distintas necesitan la misma lógica, las diez obtienen exactamente el mismo resultado, porque todas están llamando al mismo procedimiento — no diez versiones ligeramente distintas de un SELECT escrito a mano.

3.  Parámetros: a diferencia de una vista (que siempre devuelve la misma definición), un procedimiento puede recibir datos distintos en cada llamada — por ejemplo, un id de sucursal diferente — y adaptar su comportamiento sin que nadie tenga que tocar el código SQL guardado.

4.  Centralizar la lógica de negocio: cuando una operación necesita varios pasos relacionados, guardarlos juntos en un procedimiento evita que cada aplicación o cada persona tenga que repetir (y mantener sincronizados) esos mismos pasos por su cuenta.

5.  Rendimiento: en un motor real, un procedimiento almacenado se compila una sola vez y su plan de ejecución se guarda para reutilizarse en las siguientes llamadas, en vez de que el motor tenga que analizar el SQL desde cero cada vez. Además, como una aplicación envía una sola instrucción (EXEC) en lugar de varias sentencias SQL sueltas, se reduce el tráfico de red entre la aplicación y el servidor de base de datos.

Listo para la certificación

Si una pregunta del examen presenta 'mejorar el rendimiento' como ventaja de un procedimiento almacenado, es la reutilización del plan de ejecución compilado (y el menor tráfico de red al enviar una sola llamada) lo que la sustenta — no confundirlo con 'minimizar espacio de almacenamiento' (un procedimiento no reduce el tamaño de los datos) ni con 'omitir mayúsculas/minúsculas' (no tiene relación con esto).

## Ejemplo con AutoPrisma

El equipo de ventas de AutoPrisma consulta constantemente los vehículos disponibles de una sucursal específica, cambiando solo el número de sucursal según a quién atienden. Sin procedimientos, cada persona escribe algo como esto, cambiando el valor a mano cada vez:

SELECT id_vehiculo, marca, modelo, precioFROM vehiculosWHERE id_sucursal = 1 AND disponible = 1;

Guardando esa lógica como procedimiento (la sintaxis exacta se explica en el tema 2.3.2), cualquier persona la ejecuta con una sola línea, indicando solo el dato que cambia:

EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;

Sin procedimiento

Con procedimiento almacenado

Cada persona escribe (y puede escribir mal) el SELECT completo.

Todos ejecutan `EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1`.

Si la regla de 'disponible' cambia, hay que corregir cada copia del SQL.

Se corrige una sola vez, dentro de la definición del procedimiento.

No hay forma de adaptar la consulta a un dato distinto sin editar el SQL.

El parámetro `@id_sucursal` cambia el resultado sin tocar el código guardado.

Error común

Confundir un procedimiento almacenado con una vista. Una vista se consulta como si fuera una tabla (SELECT * FROM vista) y siempre representa la misma definición; un procedimiento se invoca con EXEC, puede recibir parámetros distintos en cada llamada, y en un motor real puede incluir varios pasos (no solo una lectura), no únicamente un SELECT.

Buena práctica

Así como las vistas de este curso usan el prefijo vw_, es una convención muy extendida anteponer sp_ al nombre de un procedimiento almacenado (de 'stored procedure') y fn_ al de una función, para que cualquiera que lea el SQL identifique de inmediato qué tipo de objeto está usando. (En SQL Server, sp_ también lo usan los procedimientos del sistema; en proyectos reales muchos equipos prefieren usp_ para evitar confusiones. En este curso se usa sp_ por claridad.)
