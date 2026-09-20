# 1.3.2 Tipos de texto: CHAR, VARCHAR y Unicode

El texto (también llamado *cadena de caracteres*) es uno de los tipos más usados: nombres, direcciones, correos, códigos. ANSI SQL ofrece dos tipos principales, y la diferencia está en cómo manejan la longitud.

## CHAR(n): longitud fija

CHAR(n) reserva siempre n caracteres, sin importar cuánto ocupe el valor. Si guardas "GT" en un CHAR(5), la base de datos rellena con espacios hasta completar 5. Es ideal para códigos de longitud fija y conocida, como un código de país de 2 letras (CHAR(2)) o un código postal fijo.

## VARCHAR(n): longitud variable

VARCHAR(n) admite hasta n caracteres, pero solo ocupa el espacio que realmente usa el valor. "Ana" en un VARCHAR(80) ocupa lo de tres letras, no 80. Es la mejor opción para textos de longitud variable, como nombres, correos o direcciones.

CHAR(5)

VARCHAR(5)

Guardas "GT"

"GT   " (rellena con espacios)

"GT" (solo 2 caracteres)

Espacio usado

Siempre 5

Lo que ocupe el valor

Ideal para

Códigos de largo fijo

Texto de largo variable

## Texto Unicode

El texto normal (ASCII) cubre las letras del inglés. Para almacenar acentos, la ñ, o alfabetos como el chino o el árabe, se usa texto Unicode. En ANSI/SQL Server existen los tipos NCHAR y NVARCHAR (la N es de *National/Unicode*); en muchos motores modernos, la codificación UTF-8 ya cubre estos caracteres sin un tipo aparte. Para el examen, basta saber que Unicode permite guardar caracteres de cualquier idioma.

Buena práctica

Usa VARCHAR para la mayoría de los textos y reserva CHAR solo para valores de longitud realmente fija. En AutoPrisma, nombre sería VARCHAR(80) y un hipotético código de país, CHAR(2).
