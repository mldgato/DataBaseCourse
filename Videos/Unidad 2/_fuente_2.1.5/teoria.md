# 2.1.5 Definir claves y restricciones al crear la tabla

Ya viste por separado la clave primaria (Lección 1.2) y la clave foránea (Lección 1.4). Ahora toca reunir esas piezas, junto con una restricción nueva —UNIQUE—, dentro de la sintaxis real de CREATE TABLE.

## PRIMARY KEY: identidad de la fila

Se puede declarar junto a la columna (clave simple) o al final, como una línea aparte (necesaria para claves compuestas, Lección 1.2.3):

-- Clave primaria simple, en la misma columnaid_cliente INTEGER PRIMARY KEY,-- Clave primaria compuesta, declarada apartePRIMARY KEY (id_vehiculo, id_promocion)

## FOREIGN KEY: enlace con otra tabla

Se declara indicando la columna local y, con REFERENCES, la tabla y columna a la que apunta (repaso de la Lección 1.4):

id_sucursal INTEGER,FOREIGN KEY (id_sucursal) REFERENCES sucursales(id_sucursal)

## UNIQUE: valores que no se pueden repetir

La restricción UNIQUE obliga a que no haya dos filas con el mismo valor en esa columna, pero — a diferencia de la clave primaria — una tabla puede tener varias columnas UNIQUE, y (en la mayoría de motores) sí se permite un valor NULL en una columna UNIQUE, ya que NULL no se considera igual a ningún otro valor, ni siquiera a otro NULL.

Un buen candidato en AutoPrisma es el correo del cliente: dos clientes distintos no deberían compartir el mismo email, aunque cada uno tenga su propio id_cliente autoincremental como clave primaria.

CREATE TABLE clientes (    id_cliente  INTEGER      PRIMARY KEY,    nombre      VARCHAR(80)  NOT NULL,    ciudad      VARCHAR(50)  NOT NULL,    email       VARCHAR(100) UNIQUE);

## Las tres restricciones juntas

El CREATE TABLE de promociones de la Lección 2.1.1, ahora con una restricción UNIQUE agregada para no repetir descripciones de campaña, muestra las tres trabajando en conjunto:

CREATE TABLE promociones (    id_promocion   INTEGER      PRIMARY KEY,    descripcion    VARCHAR(100) NOT NULL UNIQUE,    descuento_pct  DECIMAL(5,2) NOT NULL,    id_vehiculo    INTEGER,    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo));

Restricción

¿Cuántas por tabla?

¿Permite NULL?

Propósito

PRIMARY KEY

Una (puede ser compuesta)

No

Identificar de forma única cada fila.

UNIQUE

Varias

Sí, normalmente un NULL por columna

Evitar valores repetidos en una columna que no es la clave primaria.

FOREIGN KEY

Varias

Sí (si la columna lo permite)

Enlazar con la clave primaria de otra tabla.

CHECK

Varias

No aplica (se ignora si el valor es NULL)

Validar que el valor cumpla una condición arbitraria, más allá de PK/FK/UNIQUE.

Error común

Pensar que PRIMARY KEY y UNIQUE son intercambiables. Una tabla solo puede tener una clave primaria, y esta nunca admite NULL; en cambio puede tener varias columnas UNIQUE, que sí suelen admitir un valor nulo.

## CHECK: validar una condición, no solo unicidad

PRIMARY KEY, FOREIGN KEY y UNIQUE resuelven identidad, enlace y no-repetición, pero ninguna valida que un valor tenga sentido de negocio. Para eso existe la restricción CHECK: obliga a que cada fila cumpla una condición booleana antes de aceptarse. Por ejemplo, para impedir que un vehículo se guarde con un precio negativo o en cero:

CREATE TABLE vehiculos (    id_vehiculo  INTEGER       PRIMARY KEY,    precio       DECIMAL(10,2) NOT NULL CHECK (precio > 0),    ...);

En general, cuando el objetivo ITS o el examen preguntan de forma abstracta '¿qué funcionalidad garantiza que los valores de una columna sean válidos?', la respuesta es, en términos generales, una restricción (constraint) — y CHECK es la más flexible de todas, porque no se limita a unicidad ni a existencia en otra tabla, sino a cualquier condición que se pueda expresar como una comparación.

## Nombrar una restricción explícitamente: CONSTRAINT

Hasta aquí, cada restricción se declaró de forma inline (pegada a la columna) o sin nombre propio (como PRIMARY KEY (id_vehiculo, id_promocion) al final). En ambos casos el motor le asigna un nombre automático interno. La palabra clave CONSTRAINT, dentro de un CREATE TABLE, permite ponerle un nombre elegido por quien diseña la tabla a cualquier restricción — y es indispensable si después se necesita eliminarla con ALTER TABLE ... DROP CONSTRAINT (tema 2.1.3), porque sin un nombre conocido no hay forma de referirse a ella:

CREATE TABLE promociones (    id_promocion   INTEGER      NOT NULL,    id_vehiculo    INTEGER,    descuento_pct  DECIMAL(5,2) NOT NULL,    CONSTRAINT pk_promociones PRIMARY KEY (id_promocion),    CONSTRAINT fk_promociones_vehiculo FOREIGN KEY (id_vehiculo)        REFERENCES vehiculos(id_vehiculo));

La sintaxis general es siempre la misma: CONSTRAINT nombre_elegido tipo_de_restricción (...). Nada cambia en el comportamiento de PRIMARY KEY/FOREIGN KEY/UNIQUE/CHECK al nombrarlas así — solo se vuelve más fácil referirse a ellas después.

Buena práctica

Nombra tus restricciones con un prefijo que indique el tipo — pk_, fk_, uq_, chk_ — seguido de la tabla (y, si aplica, la columna). Así, un mensaje de error o un ALTER TABLE ... DROP CONSTRAINT identifica de inmediato qué restricción es, en vez de depender del nombre genérico que asigna el motor por defecto.

Listo para la certificación

El examen puede pedir identificar qué palabras clave son válidas dentro de un CREATE TABLE (por ejemplo, entre PRIMARY KEY, CONSTRAINT, INSERT INTO, ORDER BY). PRIMARY KEY y CONSTRAINT sí pertenecen ahí — INSERT INTO agrega datos (DML) y ORDER BY ordena resultados de una consulta, ninguna de las dos define estructura. Practica leer un CREATE TABLE completo — con PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK y CONSTRAINT nombrado mezclados — y decir para cada columna qué restricciones tiene y qué efecto produce esa combinación.
