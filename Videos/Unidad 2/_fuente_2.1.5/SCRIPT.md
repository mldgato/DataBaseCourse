[curious] Ya conoces la clave primaria y la clave foránea. Ahora vamos a reunir esas piezas, junto con dos restricciones nuevas, UNIQUE y CHECK, dentro de la sintaxis real de CREATE TABLE. Así la propia tabla se encarga de proteger la calidad de sus datos.

[warmly] Primero, PRIMARY KEY, la identidad de la fila. Puedes declararla junto a la columna, si es una clave simple. O al final, como una línea aparte, que es obligatorio cuando la clave es compuesta, con varias columnas.

Segundo, FOREIGN KEY, el enlace con otra tabla. Indicas la columna local y, con la palabra referensis, la tabla y la columna a las que apunta. Por ejemplo, la columna de la sucursal en la tabla de empleados apunta a la clave primaria de la tabla sucursales.

Tercero, UNIQUE. Esta restricción obliga a que no haya dos filas con el mismo valor en esa columna. Pero, a diferencia de la clave primaria, una tabla puede tener varias columnas UNIQUE y, en la mayoría de motores, se permite un valor NULL, porque NULL no se considera igual a ningún otro valor. Un buen candidato en AutoPrisma es el correo del cliente: dos clientes distintos no deberían compartir el mismo correo, aunque cada uno tenga su propio identificador.

[warmly] Cuarto, CHECK. La clave primaria, la foránea y UNIQUE resuelven identidad, enlace y no repetición, pero ninguna valida que un valor tenga sentido para el negocio. Con CHECK, cada fila debe cumplir una condición antes de aceptarse. Por ejemplo, en la tabla de vehículos, el precio es un DECIMAL, NOT NULL, con CHECK de que el precio sea mayor que cero. Así, un vehículo nunca se guarda con precio negativo. CHECK es la más flexible de todas, porque acepta cualquier condición que se pueda expresar como una comparación.

Un error común es pensar que PRIMARY KEY y UNIQUE son intercambiables. Una tabla solo puede tener una clave primaria, y nunca admite NULL. En cambio, puede tener varias columnas UNIQUE.

Hay una pieza más: la palabra clave constreint. Hasta aquí, el motor les asignó un nombre automático a las restricciones. Con constreint, tú eliges el nombre. Escribes constreint, el nombre elegido, y luego el tipo de restricción: por ejemplo, constreint pk guion bajo promociones, PRIMARY KEY, y constreint fk guion bajo promociones guion bajo vehiculo, FOREIGN KEY. Su comportamiento no cambia, pero es indispensable si después quieres eliminarla con ALTER TABLE y DROP constreint, porque sin un nombre conocido no hay forma de referirse a ella.

Y una buena práctica: nombra tus restricciones con un prefijo que indique el tipo. pk para clave primaria, fk para foránea, uq para UNIQUE, y chk para CHECK, seguido de la tabla. Así, un mensaje de error las identifica de inmediato.

[softly] En resumen, PRIMARY KEY identifica, FOREIGN KEY enlaza, UNIQUE evita repetidos, CHECK valida condiciones, y constreint les pone nombre. Con esto cerramos la lección de tablas. En la siguiente lección pasaremos a los objetos que se construyen sobre ellas, empezando por las vistas.
