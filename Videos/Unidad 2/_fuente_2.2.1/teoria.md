# 2.2.1 ¿Qué es una vista y para qué sirve?

Hasta ahora, cada vez que alguien necesita datos de AutoPrisma escribe su propio SELECT: uno para ver los vehículos disponibles, otro para el historial de ventas de un cliente, otro para el reporte de comisiones. Si esa misma consulta se repite todos los días, o si distintas personas la escriben cada una a su manera, aparecen dos problemas: se pierde tiempo reescribiendo la misma lógica, y no todos obtienen exactamente el mismo resultado. Una vista resuelve ambos problemas guardando la consulta una sola vez, con un nombre, para reutilizarla como si fuera una tabla.

## Una vista es una tabla virtual

Una vista (view) es un objeto de la base de datos que se comporta como una tabla al momento de consultarla — se puede hacer SELECT sobre ella, incluirla en un JOIN, filtrarla con WHERE —, pero que no almacena sus propios datos. Lo que se guarda es la definición: el SELECT que produce esas columnas y esas filas. Cada vez que alguien consulta la vista, el motor ejecuta ese SELECT guardado contra las tablas reales y entrega el resultado al instante; por eso se dice que una vista es una tabla virtual.

Ejemplo cotidiano

Piensa en una vista como en un plato ya preparado del menú de un restaurante: el cliente pide 'ensalada de la casa' sin necesitar saber la receta exacta ni combinar los ingredientes él mismo. La 'receta' (el SELECT) vive en la cocina (la base de datos); el cliente solo ve el resultado final, ya listo, cada vez que lo pide.

## Por qué usar una vista en vez de repetir el SELECT

El objetivo ITS 2.2 pide explicar el propósito de las vistas, que se resume en dos razones principales:

1.  Seguridad y control de acceso: una vista puede mostrar solo algunas columnas o solo algunas filas de una tabla, ocultando el resto. AutoPrisma puede dar acceso a una vista con los datos de ventas sin exponer, por ejemplo, el id_empleado o el precio_venta exacto a quien no debería verlos.

2.  Simplicidad y reutilización: una consulta con varios JOIN y condiciones puede ser difícil de escribir bien cada vez. Al guardarla como vista, cualquier persona (o cualquier reporte) puede escribir simplemente SELECT * FROM vista en lugar de repetir la lógica completa, y si esa lógica cambia, se corrige en un solo lugar.

## Ejemplo con AutoPrisma

Varias personas en AutoPrisma necesitan, todo el tiempo, la lista de vehículos disponibles con el nombre de su sucursal — sin tener que escribir el JOIN cada vez. Esa necesidad recurrente es la señal de que conviene una vista (que se crea formalmente en el tema 2.2.2):

-- La consulta que hoy se repite una y otra vez:SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursalFROM vehiculos vINNER JOIN sucursales s ON v.id_sucursal = s.id_sucursalWHERE v.disponible = 1;

Sin vista

Con vista

Cada persona escribe (y puede escribir mal) el JOIN completo.

Todos escriben `SELECT * FROM vw_vehiculos_disponibles`.

Si cambia la regla de 'disponible', hay que corregir cada consulta.

Se corrige una sola vez, dentro de la definición de la vista.

Quien tenga acceso a la tabla ve todas sus columnas.

La vista puede limitarse a las columnas que sí se deben mostrar.

Error común

Pensar que una vista 'copia' o 'guarda' los datos en el momento de crearla. No es así: la vista no almacena filas, solo la definición del SELECT. Si los datos de las tablas base cambian, la próxima vez que se consulte la vista se reflejará ese cambio automáticamente.

Listo para la certificación

El objetivo ITS 2.2 evalúa tanto la sintaxis de CREATE/ALTER/DROP VIEW como el 'propósito de las vistas'. Ante una pregunta de escenario ('¿por qué usarías una vista aquí?'), la respuesta casi siempre apunta a seguridad (limitar lo que se ve) o a simplicidad (reutilizar una consulta compleja).
