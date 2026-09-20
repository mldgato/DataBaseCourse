# 1.3.5 Valores booleanos

Muchos datos son simplemente sí o no: ¿el vehículo está disponible?, ¿el cliente aceptó la promoción?, ¿el empleado está activo? Para estos casos existe el tipo booleano.

## El tipo BOOLEAN

Un valor booleano solo puede tomar dos valores: verdadero (TRUE) o falso (FALSE). Representa cualquier dato de dos estados: sí/no, activo/inactivo, encendido/apagado.

Ejemplo cotidiano

Un booleano es como un interruptor de luz: solo tiene dos posiciones, encendido o apagado. No existe un punto intermedio. Así es la columna disponible de un vehículo: o está disponible, o no lo está.

## Cómo se representa en la práctica

ANSI SQL define el tipo BOOLEAN, pero no todos los motores lo implementan igual. Es muy común representarlo con un número: 1 para verdadero y 0 para falso. SQL Server usa el tipo BIT; MySQL suele usar TINYINT(1). En AutoPrisma, la columna disponible guarda 1 (disponible) o 0 (no disponible), que es justamente un booleano representado con números.

Buena práctica

Para datos de dos estados, usa un booleano (o su representación 0/1) en lugar de texto como "sí"/"no". Ocupa menos espacio, evita errores de escritura y facilita los filtros (por ejemplo, WHERE disponible = 1).
