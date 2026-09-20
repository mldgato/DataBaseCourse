[curious] Ya sabes qué es una clave primaria y qué tipos existen. Ahora, ¿cómo eliges la mejor para una tabla? Evalúa cada columna candidata con tres preguntas. Si falla en cualquiera, queda descartada como clave por sí sola.

[warmly] Primera pregunta: ¿puede repetirse su valor entre dos filas? Si la respuesta es sí, no sirve. Segunda: ¿puede quedar vacía, es decir, NULL, alguna vez? Si es sí, no sirve. Y tercera: ¿su valor podría cambiar con el tiempo? Si cambia con frecuencia, es una mala elección.

Vamos a aplicarlo con un caso concreto. Debes elegir la clave primaria de la tabla vehículos, que tiene las columnas marca, modelo, año, VIN y precio. Analicemos cada candidata. La marca no sirve: muchos vehículos comparten marca, por ejemplo Toyota, así que se repite. El modelo tampoco: dos autos pueden ser del mismo modelo. El año, igual: muchos vehículos son del mismo año. El precio no sirve por dos razones: se repite y además cambia con el tiempo. En cambio, el VIN sí sirve: es único para cada vehículo del mundo y no cambia. Es una clave natural ideal.

[warmly] El VIN es la única columna que cumple las tres condiciones, así que sería una excelente clave natural. Aun así, en la práctica, muchas empresas prefieren añadir un identificador de vehículo sustituto, más corto y cómodo de referenciar, y conservar el VIN como columna UNIQUE. Ambas decisiones son válidas.

También conviene conocer los errores frecuentes. Evita usar como clave primaria los nombres, porque se repiten; los correos o teléfonos, porque cambian y pueden faltar; las combinaciones de nombre y fecha, porque no garantizan unicidad; o cualquier dato que el usuario pueda editar. La clave primaria debe ser tan estable como sea posible. Y recuerda las tres preguntas: ¿se puede repetir?, ¿puede quedar vacía?, ¿podría cambiar? Si la respuesta a cualquiera es sí, esa columna no sirve como clave por sí sola.

[softly] Con esto cerramos la lección uno punto dos. En la siguiente lección hablaremos de los tipos de datos.
