# 1.6.5 Cifrado, hashing y enmascaramiento

A veces no basta con controlar quién accede: hay que proteger el contenido de los datos sensibles. Existen tres técnicas que se confunden con frecuencia, pero sirven para cosas distintas.

## Cifrado (encryption)

El cifrado transforma los datos con una clave para que solo quien tenga esa clave pueda leerlos. Es reversible: con la clave correcta, se recupera el dato original. Se usa para proteger datos confidenciales que necesitas poder volver a leer (por ejemplo, información almacenada o transmitida por la red).

## Hashing

El hashing transforma un dato en una huella de longitud fija mediante una función de un solo sentido: no se puede revertir. Se usa sobre todo para contraseñas: la base guarda el *hash*, no la contraseña. Para verificar el acceso, se compara el hash de lo que el usuario escribe con el hash guardado.

## Enmascaramiento (masking)

El enmascaramiento oculta parte del dato al mostrarlo, dejando visible solo lo necesario. El dato original sigue almacenado; lo que cambia es cómo se muestra. Por ejemplo, una tarjeta se muestra como **** **** **** 1234. Se usa para proteger la privacidad frente a quienes no deben ver el dato completo.

Técnica

¿Reversible?

Cuándo usarla

Cifrado

Sí, con la clave

Datos confidenciales que necesitas poder leer de nuevo

Hashing

No (un solo sentido)

Contraseñas: guardar la huella, no el dato

Enmascaramiento

El original se conserva; se oculta al mostrar

Mostrar datos parcialmente por privacidad

Error común

Guardar contraseñas cifradas (reversibles) en lugar de con hashing. Las contraseñas nunca deberían poder recuperarse en texto claro: se guardan como hash.
