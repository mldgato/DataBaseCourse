# 2.4.2 Índice clustered

Existen dos tipos de índice según cómo se relacionan con el orden físico de los datos: clustered (agrupado) y non-clustered (no agrupado, tema 2.4.3). Este tema explica el primero, que tiene una particularidad que lo distingue de cualquier otro índice.

## Un índice clustered define el orden físico de la tabla

Un índice clustered no es solo una estructura adicional junto a la tabla: es la forma en que los datos mismos quedan físicamente ordenados en disco, según los valores de la columna (o columnas) que se eligieron para el índice. Por esta razón — los datos solo pueden estar ordenados físicamente de una manera — una tabla puede tener, como máximo, un solo índice clustered.

Ejemplo cotidiano

Piensa en un directorio telefónico impreso ordenado alfabéticamente por apellido: ese orden ES el índice clustered del directorio. No puedes tener el mismo directorio físico ordenado alfabéticamente Y por número de teléfono al mismo tiempo — tendrías que reimprimirlo completo con un orden distinto. Por eso solo hay un orden físico posible, es decir, un solo índice clustered.

## Relación con la clave primaria

En varios motores (incluido SQL Server), al definir una clave primaria el motor crea automáticamente un índice clustered sobre esa columna, si la tabla todavía no tiene uno. Esto tiene sentido: la clave primaria ya es única y se usa con frecuencia para buscar filas específicas, así que ordenar físicamente la tabla por esa columna suele ser una buena elección por defecto.

## Sintaxis

CREATE CLUSTERED INDEX ix_id_venta    ON ventas (id_venta);

CLUSTERED es la palabra clave que indica este tipo de índice. Si se intenta crear un segundo índice clustered sobre una tabla que ya tiene uno, el motor rechaza la sentencia — no es un límite arbitrario del curso, es una consecuencia directa de que los datos solo pueden tener un orden físico.

-- Si ventas ya tiene un índice clustered (por ejemplo, sobre id_venta),-- esta segunda sentencia falla:CREATE CLUSTERED INDEX ix_fecha_venta    ON ventas (fecha);-- Error: la tabla 'ventas' ya tiene un índice CLUSTERED.

Pregunta

Respuesta

¿Cuántos índices clustered puede tener una tabla?

Exactamente uno (o ninguno).

¿Qué determina el índice clustered?

El orden físico en que se almacenan los datos de la tabla.

¿Sobre qué columna suele crearse por defecto?

Sobre la clave primaria, en varios motores (si aún no existe otro clustered).

Buena práctica

Elige con cuidado la columna del índice clustered: suele convenir una columna que se consulte con frecuencia por rangos o en orden (por ejemplo, una fecha o un id que crece de forma secuencial), porque el propio orden físico de la tabla ya favorece ese tipo de consulta.

Listo para la certificación

Ante cualquier pregunta que mencione 'solo puede haber uno' o 'define el orden físico de los datos', la respuesta es índice clustered.
