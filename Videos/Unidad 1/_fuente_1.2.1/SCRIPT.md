[curious] Una tabla puede tener miles de filas muy parecidas. ¿Cómo le indicas a la base de datos exactamente de cuál estás hablando, para consultarla, modificarla, borrarla o relacionarla con otra tabla? Para eso existe la clave primaria.

[warmly] Una clave primaria, en inglés primary key, o PK, es la columna, o el conjunto de columnas, cuyo valor identifica de forma única a cada fila. Es como tu número de identificación personal: dos personas pueden llamarse igual, vivir en la misma ciudad y nacer el mismo día, pero su número de identificación siempre es distinto.

Sin clave primaria surgen tres problemas. Filas duplicadas indistinguibles: no podrías actualizar o borrar solo una. Imposibilidad de relacionar tablas, porque se conectan apuntando a la clave primaria de otra. Y consultas ambiguas: pedir la fila del cliente Luis puede devolver varias, pero pedir la fila con identificador de cliente igual a dos devuelve siempre una sola.

[warmly] Para ser clave primaria, una columna debe cumplir tres condiciones a la vez. Primera, única: el valor no se repite en ninguna otra fila. En AutoPrisma, el identificador de cliente vale uno, dos, tres, y si intentas insertar otro cliente con un número repetido, la base de datos rechaza la operación. Segunda, no nula: nunca puede quedar vacía, porque una fila sin identificador no podría ser señalada ni relacionada. Y tercera, estable: su valor no debería cambiar con el tiempo, o las tablas que la referencian apuntarían a algo que ya no existe. Por eso el correo y el teléfono son malas claves.

En SQL se declara con la cláusula PRIMARY KEY. Por ejemplo, en la tabla clientes, la columna identificador de cliente, de tipo entero, lleva PRIMARY KEY. Desde ese momento, la propia base de datos garantiza que no haya dos clientes con el mismo identificador, ni ninguno sin valor.

Un error común: confundir una columna con datos únicos por casualidad con una clave primaria. Que hoy no haya dos clientes con el mismo correo no significa que el correo sirva: mañana dos personas podrían compartir uno, o alguien podría no tener. La clave debe garantizar la unicidad, no depender de la suerte.

[softly] Para la certificación, recuerda: única, no nula y estable. En el siguiente tema veremos las claves naturales y las sustitutas.
