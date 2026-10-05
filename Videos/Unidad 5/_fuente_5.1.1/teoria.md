# 5.1.1 Errores de sintaxis comunes en DDL

Las Unidades 1 a 4 enseñaron a escribir sentencias SQL correctas: CREATE TABLE, ALTER TABLE, DROP TABLE, vistas, procedimientos, funciones, índices. Esta última unidad enseña la habilidad complementaria, y la que el objetivo ITS 5 llama explícitamente: solucionar problemas (troubleshooting) — leer una sentencia que falla, o el mensaje de error que produce, y decidir qué está mal y cómo corregirlo. El motor SQL de este curso reporta errores en español y de forma amistosa; SQL Server los reporta con un código numérico y un texto en inglés. Ambos formatos describen el mismo problema, así que esta lección enseña a reconocer el patrón detrás de cada uno, no solo el texto exacto de un motor en particular.

## Qué es un error de sintaxis

Un error de sintaxis ocurre antes de que la sentencia llegue a ejecutarse: el motor no logra entender la estructura del texto que escribiste — falta una palabra clave, sobra o falta un símbolo, las palabras están en el orden equivocado. El motor nunca revisa si la tabla existe, si los datos son válidos, o si hay una fila que cumple la condición: simplemente no puede terminar de "leer" la sentencia. Por eso los errores de sintaxis se detectan de inmediato, sin tocar ni una fila de la base de datos.

## Los cuatro errores de sintaxis DDL más comunes

1. Falta una coma entre columnas de CREATE TABLE

CREATE TABLE promociones (  id_promocion INTEGER PRIMARY KEY  descripcion  VARCHAR(80) NOT NULL,  descuento_pct DECIMAL);-- Falta la coma después de 'PRIMARY KEY': el motor no sabe dónde termina-- una columna y empieza la siguiente.

Sin la coma, el motor intenta interpretar descripcion como si fuera parte de la definición de id_promocion (un segundo nombre, un segundo tipo...) y falla al no reconocer ese patrón. Es, con diferencia, el error de sintaxis más frecuente en CREATE TABLE.

2. Palabra clave mal escrita o en el orden equivocado

ALTER TABLA vehiculos ADD garantia_meses INTEGER;-- 'TABLA' no es una palabra reconocida; la correcta es TABLE.

ALTER TABLA (en vez de ALTER TABLE), CREAT TABLE, DROP TALBE... cualquier palabra clave del vocabulario fijo de SQL (CREATE, TABLE, ALTER, DROP, ADD, COLUMN, PRIMARY, KEY, FOREIGN, REFERENCES...) mal escrita hace que el motor no reconozca la sentencia. El orden también es fijo: TABLE ALTER vehiculos es tan inválido como ALTER TABLA, aunque las palabras sean correctas.

3. Paréntesis sin cerrar

CREATE TABLE promociones (  id_promocion INTEGER PRIMARY KEY,  descripcion  VARCHAR(80) NOT NULL;-- Falta el ')' que cierra la lista de columnas antes del ';'.

Cada paréntesis que se abre — la lista de columnas de CREATE TABLE, el tipo de dato VARCHAR(80), la lista de columnas de FOREIGN KEY (...) — necesita su paréntesis de cierre correspondiente. El motor detecta el desbalance y lo reporta como un paréntesis faltante, aunque el error real esté varias líneas antes de donde el motor finalmente "se da cuenta".

4. Tipo de dato mal formado

CREATE TABLE promociones (  id_promocion INTEGER PRIMARY KEY,  descuento_pct DECIMAL(5,));-- Falta el segundo número dentro de los paréntesis de DECIMAL(precision, escala).

Tipos con parámetros — VARCHAR(n), DECIMAL(precision, escala) — exigen números válidos dentro del paréntesis. Un paréntesis vacío, una coma de más o un texto donde se esperaba un número producen un error de sintaxis específico del tipo de dato.

Error de sintaxis

Ejemplo (roto)

Corrección

Falta coma entre columnas

id INTEGER PRIMARY KEY nombre VARCHAR(50)

id INTEGER PRIMARY KEY, nombre VARCHAR(50)

Palabra clave mal escrita

ALTER TABLA vehiculos ...

ALTER TABLE vehiculos ...

Paréntesis sin cerrar

CREATE TABLE t (id INT PRIMARY KEY;

CREATE TABLE t (id INT PRIMARY KEY);

Tipo de dato mal formado

DECIMAL(5,)

DECIMAL(5,2)

Ejemplo cotidiano

Es como una receta de cocina con un paso mal escrito: 'agregar sal, pimieta' — el lector entiende la intención, pero un robot que sigue la receta al pie de la letra se detiene ahí, porque 'pimieta' no está en su lista de ingredientes conocidos. El SQL es igual de literal: no adivina qué quisiste decir.

## Cómo leer un mensaje de error de sintaxis en un motor real

El examen de certificación presenta los errores tal como los reporta un motor real (por ejemplo, SQL Server), no en el formato amistoso en español de este simulador. Reconocer el patrón es lo que importa, no memorizar un texto exacto:

Situación

En este simulador

En SQL Server (motor real)

Falta una coma / palabra fuera de lugar

"Sobra texto al final de la consulta cerca de '...'."

Msg 102, Level 15: Incorrect syntax near '...'.

Palabra clave no reconocida

"Se esperaba 'TABLE'."

Msg 156, Level 15: Incorrect syntax near the keyword 'TABLA'.

Paréntesis sin cerrar

"Falta el paréntesis de cierre ')'."

Msg 102, Level 15: Incorrect syntax near ';'.

El patrón se repite: el motor da un número de mensaje (Msg en SQL Server), un nivel de severidad, y un texto que casi siempre incluye la palabra o el símbolo exacto donde "se dio cuenta" de que algo no encajaba — que no siempre es el mismo lugar donde está el error real (como el paréntesis sin cerrar del ejemplo anterior, detectado hasta el ; final).

Error común

Buscar el problema exactamente en la posición que señala el mensaje, y solo ahí. El motor reporta dónde se DIO CUENTA del problema, que suele estar después del error real — especialmente con paréntesis sin cerrar o comas faltantes, donde el motor sigue leyendo token por token hasta que ya no puede continuar.

Buena práctica

Ante un error de sintaxis, revisar primero los tres sospechosos más comunes en orden: (1) ¿faltan comas entre elementos de una lista? (2) ¿están bien escritas las palabras clave? (3) ¿todos los paréntesis abiertos tienen su cierre? Estas tres preguntas resuelven la gran mayoría de los errores de sintaxis en DDL.

Listo para la certificación

El objetivo ITS 5.1 pide reconocer errores de sintaxis en sentencias que crean, modifican o eliminan objetos (CREATE, ALTER, DROP). Practica leyendo una sentencia DDL rota y, sin ejecutarla, identifica qué palabra, coma o paréntesis falta antes de corregirla.
