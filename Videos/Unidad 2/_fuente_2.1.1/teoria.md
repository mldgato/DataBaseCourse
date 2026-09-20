# 2.1.1 CREATE TABLE con sintaxis ANSI SQL

En la Unidad 1 diseñaste tablas en papel: decidiste qué entidades existían, qué columnas tendría cada una, cuál sería su clave primaria y cómo se relacionarían. Esta unidad da el siguiente paso: convertir ese diseño en objetos reales dentro de un motor de base de datos, usando el lenguaje DDL (Data Definition Language, 'lenguaje de definición de datos'). El primer comando de DDL, y el más usado, es CREATE TABLE.

## ¿Qué hace CREATE TABLE?

CREATE TABLE crea una tabla nueva y vacía dentro de la base de datos: define su nombre, sus columnas, el tipo de dato de cada columna y, opcionalmente, sus restricciones (claves y reglas de validación). Después de ejecutarlo, la tabla existe en el catálogo del motor aunque todavía no tenga ninguna fila; insertar datos es tarea de INSERT (DML), que se estudia en la Unidad 4.

La sintaxis ANSI SQL tiene esta forma general:

CREATE TABLE nombre_tabla (    columna1  tipo_dato  [restricciones],    columna2  tipo_dato  [restricciones],    ...);

Cada línea dentro de los paréntesis define una columna: primero su nombre, después su tipo de dato (Lección 1.3) y, de forma opcional, restricciones como NOT NULL o PRIMARY KEY. Las columnas se separan con comas, y la sentencia termina con punto y coma.

## Ejemplo con AutoPrisma

Supón que AutoPrisma quiere lanzar promociones temporales sobre ciertos vehículos. Antes de guardar ningún dato, hace falta crear la tabla:

CREATE TABLE promociones (    id_promocion   INTEGER      PRIMARY KEY,    descripcion    VARCHAR(100) NOT NULL,    descuento_pct  DECIMAL(5,2) NOT NULL,    id_vehiculo    INTEGER,    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo));

Esta sentencia crea promociones con cinco columnas, marca id_promocion como clave primaria, exige que descripcion y descuento_pct siempre tengan un valor, y enlaza id_vehiculo con la tabla vehiculos mediante una clave foránea (Lección 1.4). Nótese el orden: primero las columnas, y al final, después de la última coma, las restricciones que involucran a más de una columna o que se prefiere escribir aparte, como el FOREIGN KEY.

## Reglas de nombres

El nombre de la tabla y el de cada columna deben empezar con una letra, no contener espacios (se usa guion bajo, como id_vehiculo) y no coincidir con una palabra reservada de SQL (SELECT, TABLE, ORDER, etc.). Aunque ANSI SQL no impone si los nombres de tabla van en singular o en plural, lo importante es elegir una convención y mantenerla en todo el proyecto — AutoPrisma usa plural (vehiculos, clientes, ventas).

Elemento de la sentencia

Función

`CREATE TABLE nombre`

Declara la tabla nueva y su nombre.

`columna tipo_dato`

Define cada columna y el tipo de valores que aceptará.

`NOT NULL`, `PRIMARY KEY`, etc.

Restricciones que validan los datos que se guardarán.

`( ... )`

Delimita la lista completa de columnas y restricciones.

`;`

Cierra la sentencia.

Error común

Olvidar una coma entre columnas, o dejar una coma sobrante después de la última columna (justo antes del paréntesis de cierre). El motor rechaza la sentencia completa con un error de sintaxis; no crea 'una tabla a medias'.

Buena práctica

Antes de escribir el CREATE TABLE, ten a la vista el diseño de la Unidad 1 (columnas, tipos y clave primaria ya decididos). Escribir la sentencia debería ser una simple traducción del diseño, no una improvisación.

Listo para la certificación

El objetivo ITS 2.1 evalúa 'construir y analizar consultas que creen, alteren y eliminen tablas usando la sintaxis ANSI SQL correcta'. Practica leer un CREATE TABLE y decir, sin ejecutarlo, qué tabla y qué columnas resultarían.
