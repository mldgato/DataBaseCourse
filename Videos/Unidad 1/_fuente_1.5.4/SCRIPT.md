[curious] Ya eliminaste las listas dentro de las celdas, y las dependencias parciales. ¿Hay algo más que pueda estar repetido sin que te des cuenta? Sí: una columna que depende de otra columna que tampoco es la clave. Llegamos a la tercera forma normal.

[warmly] Una tabla está en tercera forma normal cuando ya cumple la segunda y, además, ninguna columna que no es clave depende de otra columna que tampoco es clave. En otras palabras, toda columna depende directamente de la clave primaria.

Veamos un ejemplo. Esta es una tabla de empleados de AutoPrisma, con clave primaria: el número de empleado. Sus columnas son: nombre, número de sucursal, y ciudad de la sucursal. Ana López trabaja en la sucursal uno, que está en Guatemala. Bruno Díaz también trabaja en la sucursal uno, en Guatemala. Y Carla Ruiz trabaja en la sucursal dos, en Quetzaltenango.

[warmly] Ahora pregúntate: ¿de quién depende la ciudad de la sucursal? No depende del empleado. Depende de la sucursal, que tampoco es la clave de esta tabla. El empleado determina la sucursal, y la sucursal determina la ciudad. A esto se le llama dependencia transitiva: del empleado, a la sucursal, y de la sucursal, a la ciudad. Es como una cadena de dos eslabones.

¿Y por qué es un problema? Porque la ciudad se repite en cada empleado de la misma sucursal. Si la sucursal uno cambia de ciudad, hay que corregir la fila de cada empleado. Y si se te pasa una, aparece la misma sucursal en dos ciudades distintas.

La solución es mover el dato a su propia entidad. La ciudad pertenece a la tabla de sucursales, donde el número de sucursal es la clave. Se elimina de empleados, que conserva solo lo que depende directamente del empleado: su nombre y su sucursal, como clave foránea. Así, la ciudad de cada sucursal se guarda una sola vez.

Y ahora, la regla de oro de las tres formas normales. Cada columna que no es clave debe depender de la clave, de toda la clave, y de nada más que la clave. La clave, es la primera forma normal. Toda la clave, es la segunda. Y nada más que la clave, es la tercera. Si una columna depende de otra que no es clave, hay una dependencia transitiva que romper. Esto es igual en MySQL, SQL Server y Oracle.

[softly] En el siguiente tema pondremos todo en práctica, con un taller de normalización completo.
