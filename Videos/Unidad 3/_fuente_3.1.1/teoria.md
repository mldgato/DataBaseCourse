# 3.1.1 SELECT básico: columnas y todas (*)

Las Unidades 1 y 2 se dedicaron a diseñar y crear los objetos de una base de datos: tablas, vistas, procedimientos, funciones, índices. La Unidad 3 cambia de enfoque: ya con los datos guardados, ¿cómo se recuperan? La sentencia SELECT es la herramienta central para leer datos, y esta lección explora a fondo todo lo que puede hacer un SELECT sobre una sola tabla o combinando varias.

## Seleccionar columnas específicas

La forma más simple de SELECT indica exactamente qué columnas se quieren, separadas por comas, y de qué tabla:

SELECT marca, modelo, precioFROM vehiculos;

Esto devuelve únicamente esas tres columnas, en ese orden, para todas las filas de vehiculos — sin ningún WHERE que filtre filas (eso se estudia en la Lección 3.2).

## Seleccionar todas las columnas con *

El asterisco * es un atajo para 'todas las columnas de la tabla', sin tener que escribir cada nombre:

SELECT * FROM vehiculos;

SELECT columna1, columna2

SELECT *

¿Qué devuelve?

Solo las columnas indicadas, en ese orden.

Todas las columnas de la tabla, en su orden de definición.

¿Qué pasa si la tabla cambia?

El resultado no cambia (columnas fijas).

Si se agrega o quita una columna, el resultado cambia automáticamente.

Uso recomendado

Consultas de producción: predecible y más liviano.

Exploración rápida, revisar qué hay en una tabla.

Buena práctica

En una consulta que otro sistema o reporte va a depender de ella, es mejor nombrar las columnas explícitamente en vez de usar *. Si alguien agrega una columna nueva a la tabla más adelante, un SELECT * cambia su resultado sin avisar, mientras que un SELECT con columnas nombradas sigue devolviendo exactamente lo mismo.

Error común

Olvidar el FROM, o escribirlo antes que las columnas. La estructura siempre es SELECT <columnas> FROM <tabla>, en ese orden — SQL no es flexible con el orden de sus cláusulas principales.

Listo para la certificación

El objetivo ITS 3.1 evalúa 'construir y analizar consultas que seleccionan datos'. La base de todo son estos dos elementos: qué columnas (columna por columna, o *) y de qué tabla (FROM).
