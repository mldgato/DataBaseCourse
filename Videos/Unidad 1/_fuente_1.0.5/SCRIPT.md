[curious] Para comunicarte con una base de datos relacional necesitas un lenguaje. ¿Cuál? Uno universal en el mundo de las bases de datos: SQL.

[warmly] SQL significa Structured Query Language, en español, lenguaje de consulta estructurado. Es el lenguaje estándar para definir, consultar y modificar bases de datos relacionales. Existe una versión estándar, llamada ANSI SQL, definida por el organismo ANSI. El examen de certificación evalúa la sintaxis de SQL Server, así que este curso siempre practica esa sintaxis, aunque la mayor parte es prácticamente idéntica en MySQL, SQL Server y Oracle. Por ejemplo, para limitar filas, SQL Server usa TOP y MySQL usa LIMIT; aquí practicarás siempre TOP, porque es la que evalúa el examen.

Las instrucciones de SQL se agrupan en cuatro familias, según lo que hacen. La primera es D D L, Data Definition Language: sirve para definir la estructura, con CREATE, ALTER y DROP. En AutoPrisma, la usas para crear la tabla de clientes.

La segunda es D M L, Data Manipulation Language: sirve para modificar los datos, con INSERT, UPDATE y DELETE. Por ejemplo, registrar una nueva venta.

La tercera es D Q L, Data Query Language: sirve para consultar datos, con SELECT. Por ejemplo, listar los vehículos disponibles.

Y la cuarta es D C L, Data Control Language: sirve para controlar permisos, con GRANT y REVOKE. Por ejemplo, autorizar a un vendedor a ver las ventas.

[warmly] Esta clasificación no es casual: la estructura del curso la sigue. La unidad dos trata el DDL, para crear objetos. La unidad tres se centra en la consulta con SELECT. La unidad cuatro aborda el DML: insertar, actualizar y borrar. Y el control de acceso, el DCL, lo veremos en la lección de protección de datos.

A veces el DQL se considera parte del DML, porque ambos trabajan con datos y no con la estructura. Para el examen, basta con reconocer a qué familia pertenece cada comando por lo que hace.

[softly] En el siguiente tema prepararemos el entorno donde practicarás todo esto.
