# 1.0.5 ANSI SQL y las familias de comandos

Para comunicarte con una base de datos relacional necesitas un lenguaje. Ese lenguaje, universal en el mundo de las bases de datos, es SQL.

## ¿Qué es SQL y qué es ANSI SQL?

SQL (Structured Query Language, lenguaje de consulta estructurado) es el lenguaje estándar para definir, consultar y modificar bases de datos relacionales. Existe una versión estándar, llamada ANSI SQL, definida por el organismo ANSI. El examen de certificación evalúa la sintaxis de SQL Server, así que este curso siempre practica esa sintaxis, aunque la mayor parte es prácticamente idéntica en MySQL, SQL Server y Oracle.

Cada motor añade además pequeñas variantes propias (por ejemplo, TOP en SQL Server frente a LIMIT en MySQL), pero el núcleo del lenguaje es común.

## Las cuatro familias de comandos

Las instrucciones de SQL se agrupan en familias según lo que hacen. Comprenderlas ayuda a organizar el aprendizaje:

Familia

Nombre completo

Para qué sirve

Comandos típicos

DDL

Data Definition Language

Definir la estructura

CREATE, ALTER, DROP

DML

Data Manipulation Language

Modificar los datos

INSERT, UPDATE, DELETE

DQL

Data Query Language

Consultar datos

SELECT

DCL

Data Control Language

Controlar permisos

GRANT, REVOKE

Esta clasificación no es casual: la estructura del curso sigue estas familias. La Unidad 2 trata DDL (crear objetos), la Unidad 3 se centra en la consulta con SELECT, y la Unidad 4 aborda DML (insertar, actualizar, borrar). El control de acceso (DCL) se ve en la Lección 1.6.

Nota

A veces DQL se considera parte de DML, ya que ambas trabajan con datos y no con la estructura. Para el examen basta con reconocer a qué familia pertenece cada comando por lo que hace.

Actividad interactiva

Tema 1.0.5 — el alumno clasifica comandos SQL (CREATE, SELECT, INSERT, GRANT…) en su familia correspondiente.
