[curious] Un INSERT bien escrito todavía puede ser rechazado. Las restricciones de una tabla, la clave primaria, NOT NULL y la clave foránea, también protegen los datos que se insertan, no solo los que ya existían. Veamos qué pasa cuando un INSERT las viola.

[warmly] Primera: NOT NULL. Si omites una columna obligatoria que no tiene valor por defecto, el INSERT se rechaza por completo. Por ejemplo, insertar un empleado sin nombre ni puesto, que son NOT NULL en la tabla empleados. El motor responde con un error, y no se inserta una fila a medias.

Segunda: la clave primaria. No puedes repetir su valor. Si intentas insertar una sucursal con el identificador uno, que ya existe, el motor la rechaza: la clave primaria existe justamente para identificar cada fila de forma única.

Tercera: la clave foránea. El valor referenciado debe existir. Si insertas un empleado de la sucursal noventa y nueve, que no existe, rompes la integridad referencial, y el motor lo rechaza. La solución no es forzar el INSERT: es insertar primero la fila que falta en la tabla referenciada, o corregir el valor. Primero la sucursal cuatro, y después el empleado que la referencia.

Es como inscribir a un estudiante en un curso que no existe en el catálogo: el sistema no lo permite hasta que el curso se dé de alta. El orden importa: primero el padre, después el hijo.

[warmly] Veamos un ejemplo integrador: registrar una venta. La tabla ventas tiene las más restricciones de todo el esquema: una clave primaria y tres claves foráneas, todas NOT NULL, hacia vehículos, clientes y empleados. Un INSERT con el vehículo dos, el cliente tres y el empleado uno se acepta, porque los tres existen. Pero si el cliente es el cuarenta, que no existe, se rechaza, aunque todo lo demás sea válido. Un INSERT que se ve bien, pero una sola clave foránea sin dónde apoyarse basta para que el motor lo rechace.

Un error común: pensar que estas validaciones son un obstáculo. En realidad, son la razón por la que, después de miles de INSERT, la base de datos sigue siendo consistente.

Y una buena práctica: al cargar datos relacionados, inserta siempre en el orden de las dependencias. Primero las tablas padre, después las tablas hijo que las referencian.

[softly] En resumen, antes de escribir un INSERT, revisa tres cosas: los campos obligatorios, la clave primaria y las claves foráneas. Con esto cierras la lección de INSERT. En la siguiente lección aprenderás a modificar filas con UPDATE.
