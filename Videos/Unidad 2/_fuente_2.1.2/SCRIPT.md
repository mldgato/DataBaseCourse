[curious] Al definir cada columna hay que decidir algo más que su tipo de dato: ¿es obligatorio que tenga un valor, o puede quedar vacía? Esa decisión se expresa con dos palabras clave: NULL y NOT NULL.

[warmly] Empecemos por NULL. Representa la ausencia de valor. No es cero, no es una cadena vacía, no es falso. Es la marca que usa el motor para decir: este dato no se conoce, no aplica, o todavía no se ha capturado.

Piensa en un formulario de papel. Un campo en blanco no es lo mismo que escribir cero, o la palabra ninguno. Simplemente, nadie lo llenó. NULL es ese campo en blanco dentro de la base de datos. En AutoPrisma, la columna del correo electrónico de los clientes acepta NULL, porque no todos los clientes registran uno. Hay clientes que, sencillamente, no tienen correo en la tabla.

Ahora, NOT NULL. Esta restricción obliga a que la columna siempre reciba un valor. Cualquier intento de guardar una fila sin ese dato, el motor lo rechaza. Se escribe justo después del tipo de dato.

Veamos la tabla de clientes. El nombre es un VARCHAR de ochenta caracteres, con NOT NULL. La ciudad, un VARCHAR de cincuenta, también NOT NULL. Y el correo, un VARCHAR de cien, sin ninguna restricción. Como no lleva NOT NULL, el motor acepta NULL en esa columna. Por eso el nombre y la ciudad son obligatorios, y el correo es opcional.

Y una cosa más: toda clave primaria es NOT NULL de forma implícita. No puede existir una fila sin identificador, así que muchos motores lo aplican automáticamente, aunque no lo escribas. Esto es igual en MySQL, SQL Server y Oracle.

[warmly] ¿Cómo decidir cuándo usar NOT NULL? Hazte esta pregunta por cada columna: ¿puede existir una fila válida en la que este dato todavía no se conozca? Si la respuesta es no, la columna debe ser NOT NULL. Si la respuesta es sí, se deja sin esa restricción.

Veamos cuatro ejemplos de AutoPrisma. La marca de un vehículo: sí, es obligatoria. Todo vehículo tiene marca. El precio: también obligatorio, porque es indispensable para venderlo. El correo del cliente: no es obligatorio, porque puede no haber proporcionado uno. Y la fecha de una venta: sí, toda venta ocurre en una fecha conocida.

Un error común: marcar una columna como NOT NULL y luego intentar insertar una fila sin darle valor. El motor rechaza la operación completa; no deja la fila a medio llenar. El error contrario también es común: olvidar NOT NULL en una columna que siempre debería tener dato, y abrir la puerta a información incompleta.

Por eso, una buena práctica: cuando dudes, empieza siendo estricto. Es más fácil quitar la restricción después, que descubrir, con miles de filas ya cargadas, que faltan datos críticos.

[softly] En resumen, NULL permite el vacío, y NOT NULL lo prohíbe. En el siguiente tema aprenderás a modificar una tabla que ya existe con ALTER TABLE.
