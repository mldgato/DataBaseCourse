[curious] ¿Por qué hoy casi todo el mundo usa el mismo tipo de base de datos? Para responderlo, veamos las tres maneras clásicas de organizar los datos: plana, jerárquica y relacional. Y la que evalúa la certificación es la relacional.

[warmly] La base de datos plana guarda toda la información en un único archivo, con todo junto. Es como una libreta con una lista larga. Para pocos datos es simple y fácil de leer, pero es la misma hoja gigante del tema anterior: repite datos y no escala bien. Por eso hoy está en desuso.

La jerárquica organiza los datos en forma de árbol: cada elemento tiene un padre, y de él cuelgan hijos, igual que las carpetas de tu computadora. Imagina el organigrama de AutoPrisma: arriba, la gerencia; de ella cuelgan las sucursales; y de cada sucursal, sus empleados. Funciona muy bien para estructuras que son jerárquicas por naturaleza, como un organigrama o el índice de un libro. Pero se vuelve rígida cuando los datos se relacionan de muchas formas a la vez.

[warmly] Y la relacional guarda los datos en varias tablas, con filas y columnas, y las relaciona entre sí mediante claves. Es como un archivero de fichas, donde unas fichas hacen referencia a otras. En AutoPrisma: una tabla de clientes, una de vehículos y una de ventas, conectadas por sus identificadores. Este modelo lo propuso Edgar F. Codd en mil novecientos setenta, y hoy es el estándar de la industria por tres razones. Primera: evita repetir datos, porque cada hecho vive en una sola tabla. Segunda: es flexible, permite relacionar la información de muchas maneras. Y tercera: se consulta con un lenguaje potente y estándar, llamado SQL.

Los motores más usados, MySQL, Microsoft SQL Server y Oracle, son relacionales. Y es el modelo sobre el que gira todo este curso.

[softly] Para recordar: la plana está en desuso; la jerárquica sirve para casos específicos; y la relacional, con tablas conectadas por claves, es el estándar dominante. En el siguiente tema veremos qué es el DBMS y cómo trabaja con el modelo cliente-servidor.
