[curious] Las fechas y las horas merecen su propio tipo. Guardarlas como texto es un error frecuente, porque impide compararlas, ordenarlas o calcular intervalos. ANSI SQL ofrece tres tipos principales.

[warmly] DATE guarda solo la fecha: año, mes y día. Por ejemplo, una fecha de nacimiento, o la fecha de una venta. TIME guarda solo la hora. Por ejemplo, la hora de apertura de una sucursal. Y el tipo TIMESTAMP, o marca de tiempo, guarda la fecha y la hora juntas: el momento exacto de una cita o de un registro.

En algunos motores, el tipo de fecha y hora se llama DATETIME, como en SQL Server y MySQL, en lugar de TIMESTAMP, pero la idea es la misma. Y en Oracle, el tipo DATE ya incluye también la hora.

El formato estándar internacional para las fechas es ISO 8601: año, mes y día, separados por guiones. Por ejemplo, dos mil veinticinco, guion, cero uno, guion, quince. Este formato tiene una ventaja: se ordena correctamente de forma natural.

[warmly] ¿Y por qué no guardar la fecha como texto? Si guardas quince, barra, cero uno, barra, dos mil veinticinco como texto, la base de datos no sabe que es una fecha. No puede calcular cuántos días han pasado, ni ordenar cronológicamente, ni validar que el día treinta y dos no existe. Con el tipo DATE, todo eso funciona automáticamente. En AutoPrisma, la columna fecha de la tabla ventas es de tipo DATE.

Y con el tipo correcto puedes hacer preguntas muy útiles: ¿qué ventas se hicieron en enero?, o ¿cuántos días pasaron desde una venta? Cada motor tiene su función para calcularlo. En MySQL, y también en SQL Server, se usa DATEDIFF. En Oracle, basta con restar una fecha de otra.

[softly] Como buena práctica: guarda siempre fechas y horas con su tipo correspondiente, no como texto ni como número. Elige DATE si no necesitas la hora, TIME si solo importa la hora, y TIMESTAMP si necesitas ambos. En el siguiente tema veremos los valores booleanos: verdadero o falso.
