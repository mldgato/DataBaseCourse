[curious] Ya sabes controlar quién entra a la base de datos. Pero, ¿qué pasa si alguien logra entrar de todos modos? ¿O si se roba un respaldo? A veces no basta con controlar el acceso: hay que proteger el contenido mismo de los datos sensibles. Existen tres técnicas que se confunden con frecuencia, pero que sirven para cosas distintas.

[warmly] La primera es el cifrado. El cifrado transforma los datos con una clave, para que solo quien tenga esa clave pueda leerlos. Y lo más importante: es reversible. Con la clave correcta, recuperas el dato original. Se usa para proteger datos confidenciales que necesitas poder volver a leer. Por ejemplo, información almacenada en disco, o que viaja por la red. En AutoPrisma, el número de documento de identidad de un cliente sería un buen candidato.

La segunda es el hashing. Transforma un dato en una huella de longitud fija, mediante una función de un solo sentido: no se puede revertir. Se usa sobre todo para las contraseñas. La base de datos no guarda la contraseña, guarda su huella. Y para verificar el acceso, se calcula la huella de lo que el usuario escribe, y se compara con la huella guardada. Si coinciden, la contraseña es correcta, y nadie tuvo que guardarla en texto claro.

[warmly] La tercera es el enmascaramiento. Oculta parte del dato al mostrarlo, dejando visible solo lo necesario. El dato original sigue almacenado, lo que cambia es cómo se muestra. Por ejemplo, una tarjeta de crédito se muestra como asteriscos, asteriscos, asteriscos, y luego solo los últimos cuatro dígitos. Es ideal para proteger la privacidad frente a quienes no deben ver el dato completo, como el personal de atención al cliente.

Resumamos las diferencias. ¿El cifrado es reversible? Sí, con la clave. ¿El hashing? No, es de un solo sentido. ¿El enmascaramiento? El original se conserva, y solo se oculta al mostrar. Cifrado para lo que necesitas leer de nuevo, hashing para contraseñas, y enmascaramiento para mostrar datos parcialmente.

Y un error muy común: guardar las contraseñas cifradas, en lugar de con hashing. Si son reversibles, alguien con la clave podría recuperarlas todas. Las contraseñas nunca deberían poder recuperarse en texto claro: se guardan como hash. Estas tres técnicas existen en MySQL, SQL Server y Oracle, aunque cada motor las ofrece con funciones distintas.

[softly] En el último tema de la unidad veremos la auditoría: cómo dejar registro de quién hace qué en la base de datos.
