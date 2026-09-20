# 1.1.3 Campos y columnas: los atributos

Si la fila es una instancia completa, cada columna guarda un dato específico de esa instancia. Las columnas son los atributos de la entidad: las propiedades que todas sus instancias comparten.

## Campo = columna = atributo

Un campo (o columna) representa una característica que se guarda para cada registro. En vehiculos, las columnas marca, modelo, anio y precio son atributos del vehículo. Todos los vehículos tienen esos mismos campos; lo que cambia es su valor en cada fila.

Dicho de otro modo: las columnas definen qué se guarda (la estructura), y las filas contienen los valores (los datos). La intersección de una fila y una columna es una celda, que guarda un único valor.

## Cada columna guarda un solo tipo de dato

Una columna almacena siempre la misma clase de información para todas las filas. La columna precio guarda números; la columna marca, texto. Esta clase de información se llama tipo de dato, y es tan importante que le dedicamos la Lección 1.3 completa.

Valores atómicos: un dato por celda

Una buena columna guarda un solo valor por celda, no una lista. Si un vehículo tuviera varios colores, sería un error escribir "rojo, azul, gris" en una única celda color: eso complica las búsquedas y actualizaciones. La solución correcta (separar esos valores) se estudia en la Lección 1.5 (Normalización). A esta propiedad de “un valor por celda” se le llama atomicidad.

Concepto

Qué es

Sinónimos

Tabla

Almacena una entidad

Relación

Fila

Una instancia de la entidad

Registro, record, tupla

Columna

Un atributo de la entidad

Campo, field, atributo

Celda

Un valor concreto (fila × columna)

Valor

Buena práctica

Da a cada columna un nombre claro y singular que describa su contenido (precio, fecha_venta), evita espacios y acentos en los nombres, y no metas dos ideas en una sola columna (por ejemplo, nombre_y_telefono). Un buen nombre de columna se explica solo.

Actividad interactiva

Tema 1.1.3 — el alumno identifica las columnas de una tabla, selecciona campos concretos con SELECT y distingue columnas de filas.
