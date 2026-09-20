# 2.1.2 NULL frente a NOT NULL

Al definir cada columna hay que decidir algo más que su tipo de dato: ¿es obligatorio que tenga un valor, o puede quedar vacía? Esa decisión se expresa con las palabras clave NULL y NOT NULL.

## ¿Qué significa NULL?

NULL representa la ausencia de valor: no es cero, no es una cadena vacía '', no es 'falso'. Es la marca que usa el motor para decir *'este dato no se conoce, no aplica o no se ha capturado todavía'*. En AutoPrisma, clientes.email acepta NULL porque no todos los clientes registran un correo — el cliente Iván Roca, por ejemplo, no tiene email en la tabla.

Ejemplo cotidiano

En un formulario de papel, un campo en blanco no es lo mismo que escribir '0' o 'ninguno': simplemente nadie lo llenó. NULL es ese campo en blanco dentro de la base de datos.

## ¿Qué hace NOT NULL?

La restricción NOT NULL obliga a que la columna siempre reciba un valor: cualquier intento de guardar una fila sin ese dato es rechazado por el motor. Se declara justo después del tipo de dato:

CREATE TABLE clientes (    id_cliente  INTEGER      PRIMARY KEY,    nombre      VARCHAR(80)  NOT NULL,    ciudad      VARCHAR(50)  NOT NULL,    email       VARCHAR(100)             -- sin NOT NULL: puede quedar en blanco);

Aquí nombre y ciudad son obligatorios (toda fila de clientes debe traerlos), mientras que email es opcional: al no llevar NOT NULL, el motor acepta NULL en esa columna. Por convención, toda clave primaria es siempre NOT NULL de forma implícita — no puede existir una fila sin identificador —, así que muchos motores lo aplican automáticamente aunque no se escriba.

## Cómo decidir cuándo usar NOT NULL

La pregunta a hacerse por cada columna es: *¿puede existir una fila válida en la que este dato todavía no se conozca?* Si la respuesta es no (como el nombre de un cliente o el precio de un vehículo), la columna debe ser NOT NULL. Si la respuesta es sí (como el email, o una fecha de baja que solo se llena cuando algo termina), se deja sin esa restricción.

Columna (AutoPrisma)

¿NOT NULL?

Razón

`vehiculos.marca`

Sí

Todo vehículo tiene marca; no tiene sentido una fila sin ella.

`vehiculos.precio`

Sí

El precio es indispensable para vender el vehículo.

`clientes.email`

No

Un cliente puede no haber proporcionado correo.

`ventas.fecha`

Sí

Toda venta ocurre en una fecha conocida.

Error común

Marcar una columna como NOT NULL y luego intentar insertar una fila sin darle valor: el motor rechaza la operación completa con un error, no la deja 'a medio llenar'. También es común olvidar NOT NULL en una columna que en realidad siempre debería tener dato, lo que abre la puerta a información incompleta más adelante.

Buena práctica

Cuando dudes, empieza siendo estricto: declara NOT NULL en toda columna que conceptualmente sea obligatoria. Es más fácil quitar la restricción después (si de verdad hace falta permitir vacíos) que descubrir, con miles de filas ya cargadas, que faltan datos críticos.
