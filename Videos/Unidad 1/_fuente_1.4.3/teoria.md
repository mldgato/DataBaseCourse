# 1.4.3 Diagramas entidad-relación (ERD)

Cuando un diseño tiene varias tablas relacionadas, describirlo solo con palabras se vuelve confuso. Un diagrama entidad-relación (ERD) lo muestra de un vistazo.

## ¿Qué es un ERD?

Un ERD (Entity-Relationship Diagram) es un dibujo que representa las entidades como cajas y las relaciones entre ellas como líneas. Es el plano de la base de datos: permite ver qué tablas existen y cómo se conectan antes de escribir una sola línea de SQL.

## Cómo leer un ERD

- Cada caja es una entidad (una tabla). Su nombre va arriba y sus atributos (columnas) debajo.

- La clave primaria suele ir marcada (subrayada o con las siglas PK).

- Una línea entre dos cajas representa una relación.

- Los símbolos en los extremos indican la cardinalidad: cuántas filas participan. En la notación de 'pata de gallo' (*crow's foot*), una barra  |  significa 'uno' y una pata ramificada  <  significa 'muchos'.

Por ejemplo, entre sucursales y empleados la línea tendría un 'uno' del lado de la sucursal y 'muchos' del lado del empleado: se lee *"una sucursal tiene muchos empleados"*.

## Cómo dibujar un ERD (método)

1.  Dibuja una caja por cada entidad (tabla).

2.  Escribe dentro sus atributos y marca la clave primaria.

3.  Traza una línea por cada relación entre entidades.

4.  Anota la cardinalidad en los extremos (1:1, 1:N o N:M).

5.  Coloca las claves foráneas en el lado que corresponda.

El ERD de AutoPrisma tendría cinco cajas (sucursales, empleados, clientes, vehiculos, ventas), con ventas en el centro, conectada por líneas 1:N a vehiculos, clientes y empleados, y empleados/vehiculos conectados 1:N a sucursales.

Buena práctica

Dibuja el ERD antes de crear las tablas. Es mucho más barato descubrir un error de diseño en un diagrama que cuando la base ya tiene datos cargados.
