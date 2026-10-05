# 3.1.10 Self join (auto-combinación)

Un self join (auto-combinación) es un JOIN donde una tabla se combina consigo misma. No es un tipo de JOIN nuevo — se puede usar INNER JOIN, LEFT JOIN, etc. — sino una forma particular de usarlos, cuando dos filas de la MISMA tabla necesitan compararse entre sí.

## La clave: dos alias distintos para la misma tabla

Como ambos 'lados' del JOIN son la misma tabla, es obligatorio darle un alias distinto a cada aparición — de lo contrario, el motor no podría distinguir a cuál de las dos copias se refiere cada columna. El ejemplo clásico de un self join es comparar cada empleado con su propio jefe, cuando ambos son filas de la misma tabla empleados (con una columna que apunte al id del jefe, que también es un empleado).

## Ejemplo con AutoPrisma

AutoPrisma no guarda una relación de jefe directo, pero sí puede aprovecharse un self join para comparar vehículos entre sí — por ejemplo, encontrar pares de vehículos de la misma marca, para detectar posible competencia interna de inventario entre sucursales:

SELECT a.marca, a.modelo AS vehiculo_1, b.modelo AS vehiculo_2FROM vehiculos aINNER JOIN vehiculos b    ON a.marca = b.marca AND a.id_vehiculo <> b.id_vehiculo;

a y b son dos alias distintos que apuntan a la misma tabla vehiculos. La condición a.marca = b.marca empareja vehículos de la misma marca, y a.id_vehiculo <> b.id_vehiculo evita que un vehículo se empareje consigo mismo (sin esa segunda condición, cada vehículo aparecería emparejado con él mismo, lo cual no aporta nada).

Ejemplo cotidiano

El caso más citado de self join es 'empleado y su jefe': si la tabla empleados tuviera una columna id_jefe que apunta al id de otro empleado, un self join permitiría mostrar, en la misma fila, el nombre del empleado junto con el nombre de su jefe — dos roles distintos (empleado, jefe), ambos representados por la misma tabla.

Elemento

Por qué es obligatorio en un self join

Dos alias distintos (p. ej. `a`, `b`)

Sin ellos, el motor no puede distinguir a cuál 'copia' de la tabla se refiere cada columna.

Condición para excluir la propia fila (`a.id <> b.id`)

Sin ella, cada fila se empareja también consigo misma, lo que casi nunca es útil.

Error común

Olvidar la condición que excluye emparejar una fila consigo misma. El resultado no falla, pero incluye filas 'inútiles' donde ambos lados son exactamente la misma fila original.

Listo para la certificación

El objetivo ITS 3.1 menciona self joins explícitamente. La señal para reconocer que se necesita uno es que la MISMA tabla aparece dos veces en el FROM/JOIN, cada vez con un alias distinto.
