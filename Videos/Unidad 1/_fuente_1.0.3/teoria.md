# 1.0.3 Tipos de bases de datos: plana, jerárquica y relacional

A lo largo de la historia se han usado distintas maneras de organizar los datos. Conocerlas ayuda a entender por qué hoy dominan las bases de datos relacionales, que son las que evalúa la certificación ITS.

## Base de datos plana

Guarda toda la información en un único archivo o tabla, con todo junto. Es como una libreta con una lista larga. Es simple y fácil de leer para pocos datos, pero sufre exactamente los problemas de la “hoja gigante” del tema anterior: repite datos y no escala bien.

## Base de datos jerárquica

Organiza los datos en forma de árbol: cada elemento tiene un “padre”, y de él cuelgan “hijos”. Es como las carpetas de tu computador. Funciona muy bien para representar estructuras que por naturaleza son jerárquicas, como un organigrama de empleados o el índice de un libro, pero es rígida cuando los datos se relacionan de muchas formas a la vez.

## Base de datos relacional

Guarda los datos en varias tablas (filas y columnas) y las relaciona entre sí mediante claves. Es como un archivero de fichas donde unas fichas hacen referencia a otras. Este modelo, propuesto por Edgar F. Codd en 1970, es hoy el estándar de la industria porque:

- Evita repetir datos (cada hecho vive en una sola tabla).

- Es flexible: permite relacionar la información de muchas maneras.

- Se consulta con un lenguaje potente y estándar, SQL.

Los motores más usados —MySQL, Microsoft SQL Server y Oracle— son relacionales, y es el modelo sobre el que gira todo este curso.

Tipo

Cómo organiza los datos

Analogía

Hoy en día

Plana

Todo en una sola tabla/archivo

Una libreta con una lista

En desuso

Jerárquica

En árbol, con padres e hijos

Las carpetas del computador

Casos específicos

Relacional

Tablas conectadas por claves

Un archivero de fichas

Estándar dominante

Actividad interactiva

Tema 1.0.3 — dado un escenario concreto, el alumno decide qué tipo de base de datos lo describe mejor.
