# 3.2.1 WHERE y operadores de comparación

La Lección 3.1 mostró cómo elegir columnas y combinar tablas, pero siempre trabajando con todas las filas disponibles. En la práctica casi nunca se quieren todas las filas: se quiere el vehículo con cierto precio, el cliente de cierta ciudad, las ventas de cierto mes. La cláusula WHERE es la herramienta para quedarse solo con las filas que cumplen una condición.

## Estructura básica

WHERE va después de FROM (y de los JOIN, si los hay) y antes de ORDER BY. Contiene una condición que se evalúa fila por fila: si es verdadera, la fila se conserva; si es falsa, se descarta.

SELECT marca, modelo, precioFROM vehiculosWHERE marca = 'Toyota';

Esta consulta recorre cada fila de vehiculos y se pregunta '¿la marca de esta fila es igual a Toyota?'. Solo las filas donde la respuesta es sí llegan al resultado.

marca

modelo

precio

Toyota

Corolla

145000

Toyota

Hilux

280000

De los ocho vehículos de AutoPrisma, solo dos son Toyota, así que el resultado tiene exactamente esas dos filas — el resto de la tabla sigue existiendo, WHERE nunca borra ni modifica nada, solo decide qué se muestra en este resultado.

## Comparar una columna contra otra columna

El lado derecho de una condición no tiene que ser un valor fijo: también puede ser otra columna de la misma fila. Esto es útil para comparar dos datos que están relacionados entre sí dentro de la misma tabla.

-- Ventas donde el precio de venta fue MENOR al precio de lista del vehículoSELECT ve.id_venta, v.precio AS precio_lista, ve.precio_ventaFROM ventas veINNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculoWHERE ve.precio_venta < v.precio;

Aquí la condición no compara contra un número escrito a mano, sino contra el valor de v.precio en esa misma fila combinada — el motor evalúa la comparación fila por fila, igual que con un literal.

## WHERE después de un JOIN

Cuando la consulta combina varias tablas (Lección 3.1), WHERE se aplica sobre las filas ya combinadas por el JOIN — puede filtrar por una columna de cualquiera de las tablas involucradas, usando el alias correspondiente:

-- Ventas de vehículos Honda, con el nombre del clienteSELECT c.nombre, v.marca, v.modelo, ve.precio_ventaFROM ventas veINNER JOIN clientes c ON ve.id_cliente = c.id_clienteINNER JOIN vehiculos v ON ve.id_vehiculo = v.id_vehiculoWHERE v.marca = 'Honda';

El JOIN combina las tres tablas primero; WHERE después descarta las filas combinadas donde la marca del vehículo no es 'Honda'. El orden lógico siempre es: primero se arma la combinación completa, luego se filtra.

## Los seis operadores de comparación

Operador

Significado

Ejemplo

`=`

Igual a

`precio = 150000`

`<>`

Distinto de

`marca <> 'Kia'`

`<`

Menor que

`precio < 150000`

`>`

Mayor que

`anio > 2021`

`<=`

Menor o igual que

`precio <= 150000`

`>=`

Mayor o igual que

`anio >= 2022`

Ejemplo cotidiano

WHERE funciona como el filtro de una tienda en línea: al marcar 'precio menor a $150,000' o 'marca: Toyota', la página no borra el catálogo, solo oculta temporalmente lo que no cumple el filtro. El WHERE de SQL hace exactamente eso con las filas de una tabla.

Los operadores funcionan igual sobre números, texto y fechas. Con texto, la comparación es alfabética (y en la mayoría de motores, sin distinguir mayúsculas de minúsculas); con fechas guardadas en formato AAAA-MM-DD, comparar como texto también da el resultado cronológico correcto, porque ese formato ordena igual como texto que como fecha.

-- Ventas registradas a partir de marzo de 2025SELECT id_venta, fecha, precio_ventaFROM ventasWHERE fecha >= '2025-03-01';

## <> frente a !=

SQL Server también acepta != como sinónimo de <> para 'distinto de'. `<>` es la forma del estándar ANSI SQL y funciona en todos los motores, así que este curso la usa de manera consistente; != es una extensión conveniente pero no universal.

Error común

Usar = para comparar con NULL, por ejemplo WHERE email = NULL. Esa condición nunca es verdadera para ninguna fila, aunque la columna sí tenga valores NULL — el motivo se explica a fondo en el tema 3.2.8 (IS NULL).

Buena práctica

Cuando el valor de comparación es texto, va siempre entre comillas simples ('Toyota'); los números van sin comillas (150000). Mezclar esto es una de las causas más comunes de errores de sintaxis en WHERE.

Toda la Lección 3.2 gira, en el fondo, alrededor de una misma idea: WHERE recibe una condición y decide, fila por fila, si se queda o se va. Lo que cambia de un tema a otro es qué tan expresiva es esa condición — desde una comparación simple hasta un patrón de texto, un rango, una lista o una subconsulta completa.

Listo para la certificación

El objetivo ITS 3.2 pide construir y analizar consultas que filtran datos. WHERE junto con los operadores de comparación es el punto de partida de todo lo demás en esta lección: LIKE, BETWEEN, IN y ANY/ALL son, en el fondo, formas más expresivas de escribir una condición en WHERE.
