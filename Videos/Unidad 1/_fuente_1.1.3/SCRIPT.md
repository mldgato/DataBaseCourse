[curious] Si la fila es una instancia completa, ¿qué guarda cada columna? Un dato específico de esa instancia. Las columnas son los atributos de la entidad: las propiedades que todas sus instancias comparten.

[warmly] Un campo, o columna, representa una característica que se guarda para cada registro. En la tabla vehículos de AutoPrisma, marca, modelo, año y precio son atributos del vehículo. Todos los vehículos tienen esos mismos campos; lo que cambia es su valor en cada fila. Dicho de otro modo: las columnas definen qué se guarda, la estructura, y las filas contienen los valores, los datos. Y donde se cruzan una fila y una columna está la celda, que guarda un único valor.

Además, cada columna guarda un solo tipo de dato. La columna precio guarda números; la columna marca, texto. Esa clase de información se llama tipo de dato, y es tan importante que le dedicaremos la lección uno punto tres completa.

[warmly] Una buena columna también guarda un solo valor por celda, no una lista. Si un vehículo tuviera varios colores, sería un error escribir rojo, azul, gris en una única celda: eso complica las búsquedas y las actualizaciones. A esta propiedad de un valor por celda se le llama atomicidad. Y la forma correcta de resolverlo, separar esos valores, la estudiaremos en la lección de normalización.

Repasemos el vocabulario. La tabla almacena una entidad. La fila es una instancia de la entidad, y también se llama registro, record o tupla. La columna es un atributo de la entidad, y también se llama campo, field o atributo. Y la celda es un valor concreto: el cruce de una fila con una columna.

[softly] Una buena práctica para terminar: da a cada columna un nombre claro y singular, como precio o fecha de venta. Evita espacios y acentos en los nombres, y no metas dos ideas en una sola columna, por ejemplo, nombre y teléfono juntos. Un buen nombre de columna se explica solo. En el siguiente tema pondrás todo esto en práctica, con un taller de diseño.
