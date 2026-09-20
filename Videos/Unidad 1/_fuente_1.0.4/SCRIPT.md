[curious] Cuando trabajas con una base de datos, ¿abres y editas los archivos directamente? No. Entre tú y los datos hay un programa intermediario que se encarga de todo: el DBMS.

[warmly] DBMS significa Database Management System, en español, sistema gestor de bases de datos. Es el programa que almacena los datos, aplica las reglas de integridad, controla la seguridad y responde a las peticiones. Tú nunca tocas los archivos físicos: le pides datos al DBMS mediante una consulta, y él te los devuelve. MySQL, SQL Server, Oracle y PostgreSQL son ejemplos de DBMS.

La mayoría de los DBMS funcionan bajo el modelo cliente servidor. El servidor es la computadora donde viven el DBMS y los datos. El cliente es la aplicación, o la persona, que solicita información. El cliente envía una consulta, y el servidor responde con el resultado.

Una analogía: el restaurante. Tú eres el cliente, y le pides un plato al mesero. El mesero lleva tu orden a la cocina, que es el servidor, donde está el DBMS. La cocina prepara el plato y te lo devuelve. Nunca entras a la cocina: solo pides y recibes. Y así, muchos comensales pueden ser atendidos a la vez por la misma cocina.

[warmly] Veamos ahora el recorrido de una consulta. Imagina que, en AutoPrisma, ejecutas un SELECT asterisco FROM vehículos. Primero, el cliente envía la consulta SQL al servidor. Segundo, el servidor, es decir, el DBMS, interpreta la consulta, busca los datos y aplica las reglas y los permisos. Y tercero, el resultado regresa al cliente, que lo muestra en pantalla.

Entonces, el modelo tiene tres roles. El cliente: la aplicación o la persona que solicita datos. El servidor: la computadora donde vive el DBMS y que responde a las solicitudes. Y la consulta, o query: la petición que se envía, normalmente escrita en SQL.

[softly] En el siguiente tema conocerás las familias de comandos SQL, para saber qué tipo de petición hacer en cada situación.
