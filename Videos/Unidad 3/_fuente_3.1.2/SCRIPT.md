[warmly] Un SELECT no está limitado a devolver las columnas tal como existen. Puede calcular valores nuevos a partir de ellas, y puede renombrar cualquier columna del resultado. Ninguna de las dos cosas modifica la tabla original.

[warmly] Empecemos con el alias de columna, que se escribe con la palabra AS. Un alias le da un nombre distinto a una columna dentro del resultado. Por ejemplo: SELECT nombre AS cliente, ciudad AS ciudad_cliente, FROM clientes. En el resultado, las columnas se llaman cliente y ciudad cliente. Es puramente cosmético: no cambia el nombre real de la columna en la tabla.

[warmly] Ahora, las columnas calculadas. Es una expresión, normalmente aritmética, que se evalúa para cada fila y aparece como una columna más. SQL admite suma, resta, multiplicación y división, con paréntesis para agrupar. Por ejemplo: SELECT marca, modelo, precio, y luego precio por uno punto uno seis AS precio_con_iva, FROM vehiculos. La columna precio con IVA no existe en la tabla: se calcula al vuelo, multiplicando el precio por uno punto uno seis, una vez por cada fila.

Es como cuando un mesero suma los platillos y añade la propina: el total con propina no está guardado de antemano, se calcula en el momento con números que sí existen.

Veamos otras expresiones con AutoPrisma. Precio por uno punto uno seis es el precio con dieciséis por ciento agregado. Precio menos, entre paréntesis, precio por cero punto uno, es el precio con diez por ciento de descuento. Y precio de venta menos precio es la diferencia entre el precio de venta y el de lista: la ganancia o la pérdida.

Una regla casi obligatoria: usa siempre AS en una columna calculada. Sin alias, el motor le asigna un nombre genérico y poco útil, algo como col uno. Con alias, el resultado es legible y reutilizable.

Un error común: pensar que una columna calculada modifica los datos guardados. No es así. Precio por uno punto uno seis AS precio con IVA no cambia el valor de precio en vehículos. Solo aparece calculado en el resultado de esa consulta.

[softly] En resumen, AS renombra columnas del resultado, las expresiones calculan valores nuevos fila por fila, y nada de eso toca la tabla. En el siguiente tema veremos cómo unir textos con la concatenación.
