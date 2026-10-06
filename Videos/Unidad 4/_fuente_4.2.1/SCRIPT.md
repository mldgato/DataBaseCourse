[curious] Con INSERT agregamos filas nuevas. UPDATE hace algo distinto: no crea filas, modifica los valores de filas que ya existen. Es la operación detrás de cualquier corrección de datos: cambiar un precio, corregir un correo mal escrito, actualizar un puesto.

[warmly] La sintaxis tiene tres partes. UPDATE, el nombre de la tabla. SET, las columnas que cambian y su nuevo valor. Y WHERE, la condición que indica cuáles filas reciben el cambio. Es exactamente el mismo WHERE que ya dominas: comparaciones, AND, OR, BETWEEN, IN, LIKE.

Un ejemplo. Corregir el precio de un vehículo específico: UPDATE vehículos, SET precio igual a doscientos setenta mil, WHERE identificador del vehículo igual a dos. La Hilux pasaba de doscientos ochenta mil a doscientos setenta mil dólares. El motor confirma con un mensaje: una fila actualizada.

[warmly] Un UPDATE puede afectar varias filas a la vez. Si el WHERE coincide con varias, todas reciben el cambio en una sola sentencia; no hace falta repetirla fila por fila. Por ejemplo, un aumento de comisión para todos los vendedores: UPDATE empleados, SET comisión igual a comisión más cero punto cinco, WHERE puesto igual a Vendedor.

Fíjate en el lado derecho de SET. Comisión más cero punto cinco lee el valor actual de la columna en esa misma fila y calcula el nuevo a partir de él. No hay que escribir el valor final a mano para cada empleado. AutoPrisma tiene cinco vendedores, así que el motor confirma cinco filas actualizadas. Ana pasa de cuatro a cuatro y medio, Bruno de tres y medio a cuatro, y así cada uno. El único que no cambia es Diego Mena, el gerente, porque su fila no cumple la condición.

Es como corregir una lista de precios con un marcador. En vez de reescribir toda la lista, tachas el precio viejo de los artículos que cambiaron y escribes el nuevo encima. Los demás se quedan intactos.

[warmly] También puedes cambiar varias columnas en un solo SET, separadas por coma: por ejemplo, SET precio igual a ciento treinta mil, coma, disponible igual a uno. Todas cambian en la misma fila, en la misma sentencia.

¿Y si el WHERE no coincide con ninguna fila? No es un error. El motor reporta cero filas actualizadas y la tabla queda exactamente igual. Es una situación normal, por ejemplo al buscar un identificador que no existe.

Un error común: escribir un valor absoluto cuando en realidad querías algo relativo al valor actual. SET precio igual a cien no es lo mismo que SET precio igual a precio menos cien para aplicar un descuento. Antes de escribir, pregúntate: ¿es un valor nuevo, o depende del que ya tenía la fila?

Y una buena práctica: antes de ejecutar un UPDATE con una condición compleja, corre primero un SELECT con el mismo WHERE. Así confirmas qué filas se van a modificar antes de modificarlas de verdad.

[softly] En resumen, UPDATE modifica filas existentes con SET, y WHERE decide cuáles. En el siguiente tema veremos el peligro de olvidar ese WHERE.
