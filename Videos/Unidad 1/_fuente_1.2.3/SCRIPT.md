[curious] A veces ninguna columna, por sí sola, identifica una fila. Pero la combinación de dos o más columnas sí lo hace. Cuando la clave primaria está formada por varias columnas, se llama clave compuesta, o en inglés, compound key.

[warmly] Veamos un ejemplo. Imagina que AutoPrisma amplía su modelo con una tabla detalle de venta, que registra cada vehículo incluido en una venta, porque una venta podría incluir más de un vehículo. Cada fila tiene el identificador de venta, el identificador de vehículo y el precio de la línea. La venta uno tiene dos líneas: el vehículo uno y el vehículo siete. La venta dos tiene una línea: el vehículo tres.

Observa: el identificador de venta se repite, porque la venta uno tiene dos líneas. Y el identificador de vehículo también podría repetirse en otras ventas. Ninguna de las dos columnas es única por sí sola. Pero la combinación de ambas no se repite nunca: no tiene sentido registrar dos veces el mismo vehículo en la misma venta. Por eso, la clave primaria es la pareja de columnas.

En SQL se declara con PRIMARY KEY, seguido de las dos columnas entre paréntesis: identificador de venta, coma, identificador de vehículo.

[warmly] Ahora la regla de unicidad se aplica a la combinación. Puede repetirse una venta, y puede repetirse un vehículo, pero la pareja concreta, la venta uno con el vehículo siete, solo puede aparecer una vez.

¿Y dónde aparecen las claves compuestas? Con frecuencia, en las llamadas tablas puente, que resuelven las relaciones de muchos a muchos y que veremos en la lección de relaciones. Sus columnas suelen ser, además, claves foráneas hacia las tablas originales.

¿Cuándo evitarlas? Las claves compuestas son correctas, pero pueden volverse incómodas cuando otras tablas necesitan referenciarlas, porque habría que repetir todas sus columnas. Por eso, muchos diseñadores prefieren añadir una clave sustituta, por ejemplo un identificador de detalle, y dejar la combinación como restricción UNIQUE. Ambas soluciones son válidas, y la elección depende del contexto.

[softly] En el siguiente tema aprenderás a elegir la clave primaria adecuada en un escenario.
