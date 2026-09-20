[curious] Muchos datos son simplemente sí o no. ¿El vehículo está disponible? ¿El cliente aceptó la promoción? ¿El empleado está activo? Para estos casos existe el tipo booleano.

[warmly] Un valor booleano solo puede tomar dos valores: verdadero, TRUE, o falso, FALSE. Representa cualquier dato de dos estados: sí o no, activo o inactivo, encendido o apagado. Piensa en un interruptor de luz: solo tiene dos posiciones, encendido o apagado, sin punto intermedio. Así es la columna disponible de un vehículo: o está disponible, o no lo está.

Ahora, ¿cómo se representa en la práctica? ANSI SQL define un tipo booleano, pero no todos los motores lo implementan igual. Lo más común es representarlo con un número: uno para verdadero, y cero para falso. SQL Server usa el tipo BIT. MySQL acepta el tipo booleano, pero por dentro lo guarda como un TINYINT de un dígito. Y en Oracle, tradicionalmente, se usa un NUMBER de un dígito.

[warmly] En AutoPrisma, la columna disponible guarda uno, si el vehículo está disponible, o cero, si no lo está. Es justamente un booleano representado con números. Hay muchos más ejemplos: en un empleado, la columna activo; en un cliente, si acepta recibir promociones. Cada una es un simple interruptor de sí o no.

Y una buena práctica: para datos de dos estados, usa un booleano, o su representación de cero y uno, en lugar de texto como sí y no. Ocupa menos espacio, evita errores de escritura y facilita los filtros. Por ejemplo, para ver solo los vehículos disponibles, escribes WHERE disponible igual a uno.

[softly] Con esto conoces los cuatro grupos de tipos: texto, números, fechas y booleanos. En el siguiente tema aprenderás a elegir el tipo de dato correcto para cada columna.
