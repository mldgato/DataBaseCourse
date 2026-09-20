# 1.1.1 Entidades: identificar las cosas del mundo real

Diseñar una base de datos empieza mucho antes de escribir la primera línea de SQL. Empieza con una pregunta sencilla: ¿sobre qué cosas necesito guardar información? Esas “cosas” son las entidades, y cada una se convertirá en una tabla.

## ¿Qué es una entidad?

Una entidad es un objeto o concepto del mundo real, distinguible de los demás, sobre el que queremos almacenar datos. Casi siempre corresponde a un sustantivo importante del negocio. En la concesionaria AutoPrisma, las entidades son claras: el cliente, el vehículo, la venta, el empleado y la sucursal.

La regla básica es directa: cada entidad se convierte en una tabla. La entidad *cliente* se convierte en la tabla clientes; la entidad *vehículo*, en la tabla vehiculos. Una tabla debe describir una sola clase de cosa; mezclar dos entidades en una misma tabla es el origen de muchos problemas de diseño.

Ejemplo cotidiano

Piensa en una biblioteca. Las “cosas” importantes son los libros, los socios que los piden y los préstamos. Cada una es una entidad y cada una sería una tabla distinta. No guardarías los datos del socio dentro de la ficha del libro: son entidades diferentes.

## Cómo descubrir las entidades de un escenario

Un método práctico es leer la descripción del negocio y subrayar los sustantivos que representan cosas sobre las que se acumula información. Si de un sustantivo se puede decir “tengo muchos de estos y de cada uno guardo varios datos”, es muy probable que sea una entidad.

Por ejemplo, en la frase: *“AutoPrisma vende vehículos a sus clientes; cada venta la realiza un empleado de una sucursal”*, los sustantivos clave —vehículos, clientes, venta, empleado, sucursal— son precisamente las cinco entidades del sistema.

Error común

Confundir un atributo o una acción con una entidad. El *color* de un vehículo no es una entidad: es un dato de la entidad vehículo (un atributo). *Vender* no es una entidad: es una acción; lo que se guarda es la venta (el hecho, con su fecha y su precio). Pregúntate: “¿guardo varios datos de esta cosa?”. Del color, no; de la venta, sí.

Listo para la certificación

El objetivo ITS 1.1 pide identificar entidades, filas/registros y columnas/campos a partir de un escenario. Reconocer las entidades (los sustantivos-cosa) es el primer paso del diseño.
