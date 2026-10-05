[warmly] Además de sumar o restar números, el operador más también sirve para concatenar, es decir, unir cadenas de texto. Y SQL ofrece la función CONCAT, que hace lo mismo, pero con una diferencia importante frente a NULL.

[warmly] Empecemos con el operador más. SELECT nombre, más un guion entre comillas, más ciudad, con el alias cliente y ciudad, FROM clientes. Cuando ambos lados son texto, el resultado es la unión de las cadenas: Luis Toc, más un guion, más Guatemala, produce Luis Toc, guion, Guatemala.

Con CONCAT, escribes dos o más valores como argumentos, y los une en una sola cadena, sin escribir el operador más entre cada uno. SELECT CONCAT, de nombre, el guion y ciudad, con el mismo alias, FROM clientes. El resultado es el mismo.

[warmly] Ahora, la diferencia clave: NULL. AutoPrisma tiene un cliente sin correo registrado: su email es NULL. Con el operador más, si cualquier parte es NULL, el resultado completo es NULL. Si armamos el nombre, más un signo menor, más el email, más un signo mayor, para el cliente sin correo el contacto es NULL.

En cambio, CONCAT trata el NULL como una cadena vacía, y el resto sí se concatena. Para ese mismo cliente, el contacto queda con su nombre y los signos, pero sin correo.

Resumamos. El operador más une dos valores a la vez, aunque se puede encadenar. CONCAT une dos o más en una sola llamada. Si un valor es NULL, con el operador más todo el resultado se vuelve NULL. Con CONCAT, ese valor se trata como cadena vacía, y el resto se concatena igual.

Pensemos en un caso de AutoPrisma. El equipo de ventas arma etiquetas con nombre y correo para un envío masivo. Con el operador más, el cliente sin correo desaparece de la lista, porque su etiqueta sale NULL. Con CONCAT, la etiqueta sale con el nombre, y nadie se pierde.

Una buena práctica: cuando una columna puede tener NULL, como el email en clientes, CONCAT suele ser más seguro que el operador más, porque no arrastra el NULL a todo el resultado.

[softly] En resumen, el operador más une, pero contagia el NULL. CONCAT une y trata el NULL como vacío. En el siguiente tema veremos cómo eliminar duplicados con DISTINCT.
