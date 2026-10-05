[curious] Las Unidades uno y dos se dedicaron a diseñar y crear los objetos de una base de datos. La Unidad tres cambia de enfoque: ya con los datos guardados, ¿cómo se recuperan? La herramienta central es la sentencia SELECT, y en esta lección exploraremos todo lo que puede hacer, sobre una tabla o combinando varias.

[warmly] La forma más simple de SELECT indica exactamente qué columnas quieres, separadas por comas, y de qué tabla. Por ejemplo: SELECT marca, modelo, precio, FROM vehiculos. Esto devuelve únicamente esas tres columnas, en ese orden, para todas las filas de vehículos. Todavía no filtramos filas: el WHERE llegará en la lección tres punto dos.

El asterisco es un atajo para decir: todas las columnas de la tabla, sin escribir cada nombre. SELECT asterisco FROM vehiculos devuelve todas las columnas, en el orden en que se definieron.

[warmly] Comparemos las dos formas. Con columnas nombradas, el resultado siempre son solo esas columnas, en ese orden. Con el asterisco, el resultado son todas las columnas de la tabla, y si alguien agrega o quita una columna, el resultado cambia automáticamente. Por eso, las columnas nombradas se recomiendan para consultas de producción: son más predecibles y más livianas. El asterisco es ideal para exploración rápida, para revisar qué hay en una tabla.

Pongamos un ejemplo con AutoPrisma. El equipo de ventas solo necesita la marca, el modelo y el precio de cada vehículo para armar un catálogo: con tres columnas nombradas es suficiente. Pero si alguien del equipo técnico quiere revisar qué hay en la tabla, el asterisco le muestra todo de un vistazo.

Una buena práctica: si otro sistema o un reporte depende de tu consulta, nombra las columnas explícitamente. Si alguien agrega una columna nueva a la tabla más adelante, un SELECT con asterisco cambia su resultado sin avisar, mientras que uno con columnas nombradas sigue devolviendo exactamente lo mismo.

Y un error común: olvidar el FROM, o escribirlo antes que las columnas. La estructura siempre es SELECT, las columnas, FROM, la tabla, en ese orden. SQL no es flexible con el orden de sus cláusulas principales.

[softly] En resumen, SELECT con columnas elige qué ver, el asterisco trae todas, y siempre van antes del FROM. En el siguiente tema aprenderás a ponerles nombres nuevos a las columnas y a calcular valores nuevos.
