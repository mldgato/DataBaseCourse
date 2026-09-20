[curious] ¿Cuántos productos caben en una sola celda? Si tu respuesta es "los que quieras, separados por comas", tenemos un problema. Y justamente ahí empieza la primera forma normal.

[warmly] Una tabla está en primera forma normal cuando cumple tres condiciones. Primera: cada celda contiene un solo valor, lo que se llama atomicidad. Segunda: no hay grupos de datos repetidos. Y tercera: cada fila es única, es decir, tiene una clave primaria.

Veamos un caso. Esta es una tabla de pedidos de AutoPrisma, que guarda varios productos en una sola celda. El pedido uno es de María Gómez, y en la columna productos dice: Corolla, Llantas, Seguro. El pedido dos es de Luis Toc: Civic, Alarma.

La columna productos viola la primera forma normal, porque guarda una lista. ¿Qué consecuencias tiene? No puedes buscar fácilmente todos los pedidos que incluyen un seguro, no puedes contar cuántos productos tiene cada pedido, y tampoco puedes relacionar cada producto con su propia tabla.

Lo mismo ocurre con los llamados grupos repetidos: tener columnas como producto uno, producto dos, producto tres. ¿Y si un pedido lleva cuatro productos? Habría que modificar la estructura de la tabla.

[warmly] La solución: un valor por celda, una fila por dato. Se coloca un producto por fila, normalmente en una tabla de detalle. El pedido uno aparece tres veces: con Corolla, con Llantas y con Seguro. El pedido dos aparece dos veces: con Civic y con Alarma. Cada celda ya tiene un único valor, y ahora sí puedes filtrar, contar y relacionar. La clave primaria de esta tabla de detalle suele ser compuesta: el número de pedido junto con el producto.

Una buena práctica: si te encuentras separando valores con comas dentro de una celda, o numerando columnas, como teléfono uno, teléfono dos, es una señal clara de que falta la primera forma normal. Esos datos deben ir en filas separadas. Y esto aplica igual en MySQL, SQL Server y Oracle.

[softly] En el siguiente tema veremos la segunda forma normal, que se ocupa de las claves compuestas.
