[curious] El texto, o cadena de caracteres, es uno de los tipos más usados: nombres, direcciones, correos, códigos. ¿Y qué pasa con su longitud? Ahí está la diferencia entre los dos tipos principales que ofrece ANSI SQL: CHAR y VARCHAR.

[warmly] CHAR de n tiene longitud fija. Reserva siempre n caracteres, sin importar cuánto ocupe el valor. Si guardas las letras GT en un CHAR de cinco, la base de datos rellena con espacios hasta completar cinco. Es ideal para códigos de longitud fija y conocida, como un código de país de dos letras.

VARCHAR de n tiene longitud variable. Admite hasta n caracteres, pero solo ocupa el espacio que realmente usa el valor. Si guardas el nombre Manuel Dardón en un VARCHAR de ochenta, ocupa lo que miden sus letras, no ochenta. Es la mejor opción para textos de longitud variable, como nombres, correos o direcciones.

Comparémoslos con el valor GT. El CHAR de cinco lo rellena con espacios y siempre ocupa cinco. El VARCHAR de cinco guarda solo esos dos caracteres, y ocupa lo que mide el valor. CHAR es ideal para códigos de largo fijo, y VARCHAR para texto de largo variable.

[warmly] Ahora, el texto Unicode. El texto normal, ASCII, cubre las letras del inglés. Para guardar acentos, la eñe, o alfabetos como el chino o el árabe, se usa texto Unicode. En SQL Server existen los tipos NCHAR y NVARCHAR; la N viene de National, o Unicode. En MySQL, la codificación UTF-8 ya cubre estos caracteres. Y en Oracle, el equivalente de VARCHAR se llama VARCHAR2, y NVARCHAR2 para Unicode. Lo importante es que Unicode permite guardar caracteres de cualquier idioma.

[softly] Como buena práctica: usa VARCHAR para la mayoría de los textos, y reserva CHAR solo para valores de longitud realmente fija. En AutoPrisma, el nombre sería un VARCHAR de ochenta, y un hipotético código de país, un CHAR de dos. En el siguiente tema veremos los tipos numéricos.
