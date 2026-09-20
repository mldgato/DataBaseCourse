# 1.3.4 Tipos de fecha y hora

Las fechas y horas merecen su propio tipo. Guardarlas como texto es un error frecuente que impide compararlas, ordenarlas o calcular intervalos. ANSI SQL ofrece tres tipos principales.

Tipo

Qué guarda

Ejemplo de uso

DATE

Solo la fecha (año, mes, día)

Fecha de nacimiento, fecha de venta

TIME

Solo la hora

Hora de apertura de una sucursal

TIMESTAMP

Fecha y hora juntas

Momento exacto de una cita o de un registro

En algunos motores, el tipo fecha-hora se llama DATETIME (SQL Server, MySQL) en lugar de TIMESTAMP, pero la idea es la misma. El formato estándar internacional para fechas es ISO 8601: AAAA-MM-DD (por ejemplo, 2025-01-15), que ordena correctamente de forma natural.

## ¿Por qué no guardar la fecha como texto?

Si guardas "15/01/2025" como texto, la base de datos no sabe que es una fecha: no puede calcular cuántos días han pasado, ni ordenar cronológicamente, ni validar que el día 32 no existe. Con el tipo DATE, todo eso funciona automáticamente. En AutoPrisma, la columna fecha de la tabla ventas es de tipo DATE.

Buena práctica

Guarda siempre fechas y horas con su tipo correspondiente, no como texto ni como número. Elige DATE si no necesitas la hora, TIME si solo importa la hora, y TIMESTAMP si necesitas ambos.
