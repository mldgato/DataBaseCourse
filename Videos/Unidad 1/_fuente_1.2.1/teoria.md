# 1.2.1 ¿Qué es una clave primaria?

Una base de datos relacional guarda la información en tablas, y una tabla puede contener miles de filas muy parecidas entre sí. Para poder trabajar con esas filas —consultarlas, modificar una en concreto, borrarla o relacionarla con otra tabla— el sistema necesita una forma inequívoca de referirse a cada una. Ese es el papel de la clave primaria.

Una clave primaria (en inglés, *primary key* o PK) es la columna, o el conjunto de columnas, cuyo valor identifica de forma única a cada fila de una tabla. Dicho de otro modo: si conoces el valor de la clave primaria, sabes exactamente de qué fila se está hablando, sin ninguna ambigüedad. Es el equivalente digital del número de identificación de una persona (el DPI): dos personas pueden llamarse igual, vivir en la misma ciudad y nacer el mismo día, pero su número de identificación siempre es distinto.

Ejemplo cotidiano

Cuando llamas a un banco, no basta con decir tu nombre: te piden tu número de cuenta o tu identificación. Ese número es la clave que permite al banco encontrar tu información exacta entre millones de clientes, sin confundirte con otra persona que se llame igual.

## Por qué toda tabla necesita una clave primaria

Sin una clave primaria surgen tres problemas graves:

- Filas duplicadas indistinguibles. Si dos filas tienen exactamente los mismos valores, no hay forma de actualizar o borrar solo una de ellas.

- Imposibilidad de relacionar tablas. Como verás en la Lección 1.4, las tablas se conectan apuntando a la clave primaria de otra. Sin ella, no hay a dónde apuntar.

- Consultas ambiguas. Pedir “la fila del cliente Luis” puede devolver varias filas si hay varios Luis; pedir “la fila con id_cliente = 2” devuelve siempre una sola.

## Las tres condiciones de una clave primaria

Para que una columna pueda ser clave primaria debe cumplir al mismo tiempo estas tres condiciones:

1. Única

El valor no se repite en ninguna otra fila de la tabla. En AutoPrisma, id_cliente vale 1, 2, 3… y ese número nunca se asigna a dos clientes distintos. Si el sistema intentara insertar un segundo cliente con id_cliente = 2, la base de datos rechazaría la operación.

2. No nula (NOT NULL)

La clave primaria siempre tiene un valor; nunca puede quedar vacía (NULL). La razón es lógica: una fila sin identificador no podría ser señalada ni relacionada. Por eso, al declarar una columna como clave primaria, la base de datos automáticamente la marca como NOT NULL.

3. Estable

Su valor no debería cambiar a lo largo del tiempo. Si la clave cambiara, todas las tablas que la referencian quedarían apuntando a un valor que ya no existe. El DPI de un cliente no cambia; su correo electrónico o su número de teléfono, en cambio, sí pueden cambiar, y por eso son malas claves.

## Cómo se declara en SQL

Al crear una tabla, la clave primaria se indica con la cláusula PRIMARY KEY. En AutoPrisma, la tabla de clientes se define así:

CREATE TABLE clientes (    id_cliente   INTEGER      PRIMARY KEY,    nombre       VARCHAR(80)  NOT NULL,    ciudad       VARCHAR(50),    email        VARCHAR(100));

A partir de ese momento, el DBMS garantiza por sí solo que no existan dos clientes con el mismo id_cliente ni ninguno sin valor. No hace falta programar esa validación: es la base de datos la que la aplica.

Error común

Confundir “columna con datos únicos por casualidad” con “clave primaria”. Que hoy no haya dos clientes con el mismo correo no significa que el correo sea una buena clave: mañana dos personas podrían compartir un correo familiar, o alguien podría no tener correo (NULL). La clave primaria debe garantizar la unicidad, no depender de la suerte.

Listo para la certificación

El objetivo ITS 1.2 pide identificar la clave primaria adecuada en un escenario. Recuerda las tres condiciones: única, no nula y estable. Si una columna falla en cualquiera de ellas, no sirve como clave por sí sola.
