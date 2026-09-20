[curious] En la unidad anterior diseñaste tablas en papel: decidiste qué entidades existían, qué columnas tendría cada una y cuál sería su clave primaria. Ahora toca convertir ese diseño en objetos reales dentro de un motor de base de datos. Y para eso usamos el lenguaje de definición de datos, en inglés DDL. Su primer comando, y el más usado, es CREATE TABLE.

[warmly] CREATE TABLE crea una tabla nueva y vacía. Define su nombre, sus columnas, el tipo de dato de cada una y, si quieres, sus restricciones. Después de ejecutarlo, la tabla ya existe en el catálogo del motor, aunque todavía no tenga ninguna fila. Guardar datos es tarea de otro comando, INSERT, que veremos más adelante.

La forma general, en ANSI SQL, es muy sencilla. Escribes CREATE TABLE, el nombre de la tabla, y abres un paréntesis. Dentro, cada línea define una columna: primero su nombre, luego su tipo de dato y, de forma opcional, restricciones como NOT NULL o PRIMARY KEY. Las columnas se separan con comas, y la sentencia termina con punto y coma.

Veamos un ejemplo con AutoPrisma. La concesionaria quiere lanzar promociones temporales sobre ciertos vehículos, así que crea una tabla llamada promociones, con cinco columnas. La primera es el identificador de la promoción: un entero y clave primaria. Luego, la descripción, un VARCHAR de cien caracteres que no puede quedar vacío. Después, el porcentaje de descuento, un DECIMAL de cinco dígitos con dos decimales, también obligatorio. La cuarta columna guarda el vehículo, y es opcional. Y al final, una clave foránea que la enlaza con la tabla vehiculos.

Fíjate en el orden: primero van las columnas y, al final, después de la última coma, las restricciones que se escriben aparte, como FOREIGN KEY.

[warmly] Los nombres también tienen reglas. Deben empezar con una letra, no pueden llevar espacios, por eso se usa el guion bajo entre palabras, y no pueden ser palabras reservadas de SQL, como SELECT, TABLE u ORDER. ANSI SQL no obliga a usar singular o plural, pero sí conviene elegir una convención y respetarla en todo el proyecto. AutoPrisma usa plural: vehiculos, clientes, ventas.

Un error muy común es olvidar una coma entre columnas, o dejar una coma sobrante después de la última. El motor rechaza la sentencia completa con un error de sintaxis; nunca crea una tabla a medias. Y una buena práctica: antes de escribir el CREATE TABLE, ten a la vista el diseño de la unidad anterior. Escribir la sentencia debe ser una simple traducción de ese diseño, no una improvisación.

[softly] En resumen, CREATE TABLE convierte tu diseño en una tabla real. Pero cada columna puede aceptar valores vacíos o no, y esa decisión importa. En el siguiente tema veremos la diferencia entre NULL y NOT NULL.
