[curious] Hasta ahora hemos trabajado con todas las filas de una tabla. Pero en la práctica casi nunca queremos todas: queremos los vehículos de cierta marca, los clientes de cierta ciudad, las ventas de cierto mes. Para eso existe la cláusula WHERE.

[warmly] WHERE va después de FROM, y de los JOIN si los hay, y antes de ORDER BY. Contiene una condición que el motor evalúa fila por fila: si la condición es verdadera, la fila se conserva; si es falsa, se descarta.

Veamos un ejemplo. SELECT marca, modelo, precio. FROM vehículos. WHERE marca igual a Toyota. El motor recorre cada vehículo y se pregunta: ¿la marca de esta fila es Toyota? De los ocho vehículos de AutoPrisma, solo dos lo son, el Corolla y el Hilux, y solo esas dos filas llegan al resultado. Algo importante: WHERE nunca borra ni modifica nada. La tabla sigue intacta; solo se decide qué se muestra.

Es como el filtro de una tienda en línea. Al marcar precio menor a ciento cincuenta mil dólares, la página no borra el catálogo, solo oculta lo que no cumple.

[warmly] Existen seis operadores de comparación. Igual, que se escribe con un signo igual. Distinto, que se escribe con menor que y mayor que juntos. Menor que. Mayor que. Menor o igual. Y mayor o igual. Funcionan igual con números, con texto y con fechas.

Y el lado derecho de una condición no tiene que ser un valor fijo: también puede ser otra columna. Por ejemplo, podemos buscar las ventas donde el precio de venta fue menor que el precio de lista del vehículo, comparando dos columnas de la misma fila combinada.

Cuando la consulta tiene un JOIN, el orden lógico siempre es el mismo: primero se arma la combinación completa de las tablas, y después WHERE descarta las filas que no cumplen.

Dos detalles de escritura. El texto va siempre entre comillas simples, como Toyota, y los números van sin comillas. Mezclarlos es una de las causas más comunes de errores. Y en SQL Server puedes usar signo de exclamación e igual como sinónimo de distinto, pero la forma estándar, que funciona en todos los motores, es menor que y mayor que.

Un error muy común: comparar con NULL usando el signo igual. WHERE email igual a NULL nunca es verdadero para ninguna fila. Para eso existe un operador especial que veremos en este mismo capítulo.

[softly] En resumen, WHERE evalúa una condición fila por fila y se queda solo con las que la cumplen. En el siguiente tema aprenderás a combinar varias condiciones con AND, OR y NOT.
