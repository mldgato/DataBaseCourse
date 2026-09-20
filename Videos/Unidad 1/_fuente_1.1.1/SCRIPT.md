[curious] Diseñar una base de datos empieza mucho antes de escribir la primera línea de SQL. Empieza con una pregunta sencilla: ¿sobre qué cosas necesito guardar información? Esas cosas se llaman entidades, y cada una se convertirá en una tabla.

[warmly] Una entidad es un objeto o un concepto del mundo real, distinguible de los demás, sobre el que queremos almacenar datos. Casi siempre corresponde a un sustantivo importante del negocio. En la concesionaria AutoPrisma, las entidades son claras: el cliente, el vehículo, la venta, el empleado y la sucursal.

Y aquí está la regla básica: cada entidad se convierte en una tabla. La entidad cliente se convierte en la tabla clientes. La entidad vehículo, en la tabla vehículos. Una tabla debe describir una sola clase de cosa; mezclar dos entidades en una misma tabla es el origen de muchos problemas de diseño.

Piensa en una biblioteca. Las cosas importantes son los libros, los socios que los piden y los préstamos. Cada una es una entidad, y cada una sería una tabla distinta. No guardarías los datos del socio dentro de la ficha del libro, porque son entidades diferentes.

¿Y cómo descubres las entidades de un escenario? Un método práctico: lee la descripción del negocio y subraya los sustantivos que representan cosas sobre las que se acumula información. Si de un sustantivo puedes decir: tengo muchos de estos, y de cada uno guardo varios datos, es muy probable que sea una entidad. Por ejemplo, en la frase: AutoPrisma vende vehículos a sus clientes, y cada venta la realiza un empleado de una sucursal, los sustantivos clave son vehículos, clientes, venta, empleado y sucursal. Precisamente, las cinco entidades del sistema.

[warmly] Ahora, cuidado con un error común: confundir un atributo o una acción con una entidad. El color de un vehículo no es una entidad; es un dato de la entidad vehículo, un atributo. Vender tampoco es una entidad; es una acción. Lo que se guarda es la venta: el hecho, con su fecha y su precio. La pregunta que te ayuda es: ¿guardo varios datos de esta cosa? Del color, no. De la venta, sí.

[softly] Reconocer las entidades es el primer paso del diseño, y es lo que te pedirá la certificación. En el siguiente tema veremos qué se guarda dentro de cada tabla: los registros y las filas.
