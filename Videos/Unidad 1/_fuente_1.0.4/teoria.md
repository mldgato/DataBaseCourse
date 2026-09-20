# 1.0.4 El DBMS y el modelo cliente/servidor

Cuando trabajas con una base de datos, no abres ni editas los archivos directamente. En su lugar, un programa intermediario se encarga de todo: el DBMS.

## ¿Qué es el DBMS?

El DBMS (Database Management System, o sistema gestor de bases de datos) es el programa que almacena los datos, aplica las reglas de integridad, controla la seguridad y responde a las peticiones. El usuario nunca toca los archivos físicos: le pide datos al DBMS mediante una consulta, y este se los devuelve. Ejemplos de DBMS: MySQL, SQL Server, Oracle, PostgreSQL.

## El modelo cliente/servidor

La mayoría de los DBMS funcionan bajo el modelo cliente/servidor. El servidor es la computadora donde vive el DBMS y los datos; el cliente es la aplicación o persona que solicita información. El cliente envía una consulta y el servidor responde con el resultado.

Analogía del restaurante

Tú (el cliente) le pides un plato al mesero; el mesero lleva tu orden a la cocina (el servidor, donde está el DBMS), que la prepara y te la devuelve. Nunca entras a la cocina: solo pides y recibes. Así, muchos comensales pueden ser atendidos a la vez por la misma cocina.

## El recorrido de una consulta

Cuando ejecutas SELECT * FROM vehiculos, ocurre lo siguiente:

1.  El cliente envía la consulta SQL al servidor.

2.  El servidor (DBMS) interpreta la consulta, busca los datos y aplica las reglas y permisos.

3.  El resultado regresa al cliente, que lo muestra en pantalla.

## Los tres roles del modelo

- Cliente: la aplicación o persona que solicita datos.

- Servidor: la computadora donde vive el DBMS y responde a las solicitudes.

- Consulta (query): la petición que se envía, normalmente escrita en SQL.

Actividad interactiva

Tema 1.0.4 — el alumno relaciona cada término (cliente, servidor, DBMS, consulta) con su papel en la analogía del restaurante.
