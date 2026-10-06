[curious] Una sentencia puede estar perfectamente escrita y aun así fallar al ejecutarse, porque violaría una restricción de la tabla: una clave foránea que no existe, una columna obligatoria sin valor, o un tipo de dato incompatible. Son los errores en tiempo de ejecución más comunes en el trabajo real.

[warmly] Empecemos con la violación de clave foránea, que se presenta de dos formas. Caso A: un INSERT con una clave foránea que no existe. Intentas insertar un empleado en la sucursal nueve, pero AutoPrisma solo tiene las sucursales uno, dos y tres. Caso B: un DELETE de una fila padre todavía referenciada. Intentas eliminar la sucursal uno, pero hay empleados que la referencian.

En SQL Server, ambos casos muestran el mismo número: mensaje quinientos cuarenta y siete, nivel dieciséis. En el INSERT, dice que hubo un conflicto con la restricción FOREIGN KEY. En el DELETE, con la restricción REFERENCE. En los dos nombra la tabla y la columna del conflicto. Comparten número porque son la misma regla, la integridad referencial, vista desde dos direcciones. Para distinguirlos, lee el verbo, INSERT o DELETE, y la tabla nombrada.

[warmly] Segundo tipo: violación de NOT NULL. Intentas insertar una sucursal sin indicar su ciudad, una columna obligatoria. En SQL Server es el mensaje quinientos quince: no se puede insertar el valor NULL en la columna ciudad, porque no permite nulos.

Tercer tipo: error de tipo de dato. Intentas guardar el texto dos mil veinticuatro, escrito con letras, en la columna año, que espera un número entero. En SQL Server es el mensaje doscientos cuarenta y cinco: falló la conversión del texto al tipo entero.

Para reconocerlos: si el mensaje menciona FOREIGN KEY o REFERENCE y una tabla, es una clave foránea; inserta primero la fila padre, o corrige el valor. Si menciona NULL y una columna, es NOT NULL; incluye un valor válido. Y si el valor no tiene el formato esperado, es un tipo de dato; corrígelo para que coincida con el declarado.

Es como un formulario en línea bien diseñado: aunque llenes todos los campos, el sistema rechaza un correo sin arroba o un pedido que no existe. Cada validación revisa el contenido, no la forma.

[warmly] Un error común ante una clave foránea es revisar solo el INSERT que acabas de escribir, y no la tabla referenciada. La causa casi siempre está del otro lado: falta insertar la fila padre, o tiene un identificador distinto.

Y una buena práctica: antes de un INSERT con clave foránea, confirma con un SELECT que el valor referenciado existe. Y ante cualquier mensaje de error, identifica primero la restricción violada, y después la tabla y la columna que menciona.

[softly] En resumen, clave foránea, NOT NULL y tipo de dato son las restricciones que más fallan al ejecutar. Con esto cerramos la Unidad cinco y el curso. Ahora tienes las herramientas para crear, consultar, modificar y diagnosticar errores en una base de datos.
