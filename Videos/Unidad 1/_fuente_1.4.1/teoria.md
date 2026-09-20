# 1.4.1 Claves foráneas: conectar tablas

En la Lección 1.1 aprendiste a repartir la información en varias tablas para no repetir datos. Pero si las tablas están separadas, ¿cómo se vuelven a relacionar? La respuesta es la clave foránea: el mecanismo que enlaza una tabla con otra.

## ¿Qué es una clave foránea?

Una clave foránea (en inglés, *foreign key* o FK) es una columna que apunta a la clave primaria de otra tabla. Guarda el identificador de una fila que vive en esa otra tabla, creando así un enlace entre ambas.

En AutoPrisma, la tabla ventas no repite los datos del vehículo: solo guarda su id_vehiculo, que es una clave foránea hacia la clave primaria id_vehiculo de la tabla vehiculos. Del mismo modo, ventas.id_cliente apunta a clientes y ventas.id_empleado a empleados.

Ejemplo cotidiano

Cuando dejas tu abrigo en el guardarropa, te dan un ticket con un número. Ese número no es el abrigo: es una referencia al perchero donde cuelga. La clave foránea es ese ticket: no guarda el vehículo, guarda el número que permite encontrarlo en su tabla.

## Tabla padre y tabla hija

A la tabla que contiene la clave primaria referenciada se le llama tabla padre (o referenciada); a la que contiene la clave foránea, tabla hija (o referenciante). En el enlace ventas.id_vehiculo → vehiculos.id_vehiculo, vehiculos es la padre y ventas la hija.

## Cómo se declara en SQL

Al crear la tabla hija, se indica la clave foránea con FOREIGN KEY ... REFERENCES:

CREATE TABLE ventas (    id_venta     INTEGER  PRIMARY KEY,    id_vehiculo  INTEGER,    id_cliente   INTEGER,    id_empleado  INTEGER,    fecha        DATE,    precio_venta DECIMAL(10,2),    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo),    FOREIGN KEY (id_cliente)  REFERENCES clientes(id_cliente),    FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado));

Error común

Que la clave foránea y la clave primaria que referencia tengan tipos de dato distintos, o que la columna referenciada no sea clave primaria ni única. Una clave foránea siempre debe apuntar a una columna que identifique de forma única una fila en la tabla padre.

Listo para la certificación

El objetivo ITS 1.4 pide diseñar relaciones usando claves primarias y foráneas, diagramas ERD e integridad referencial. La clave foránea es la pieza central: conecta las tablas.
