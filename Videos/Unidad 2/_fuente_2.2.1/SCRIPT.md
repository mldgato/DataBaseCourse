[curious] En AutoPrisma, cada vez que alguien necesita datos, escribe su propia consulta: una para ver los vehículos disponibles, otra para el historial de ventas de un cliente, otra para el reporte de comisiones. Si esa misma consulta se repite todos los días, o si cada persona la escribe a su manera, aparecen dos problemas. Se pierde tiempo reescribiendo la misma lógica, y no todos obtienen exactamente el mismo resultado. La solución se llama vista.

[warmly] Una vista es un objeto de la base de datos que se comporta como una tabla cuando la consultas. Puedes hacer un SELECT sobre ella, incluirla en un JOIN, filtrarla con WHERE. Pero hay una diferencia clave: no almacena sus propios datos. Lo que se guarda es la definición, es decir, el SELECT que produce esas columnas y esas filas.

Cada vez que alguien consulta la vista, el motor ejecuta ese SELECT guardado contra las tablas reales, y entrega el resultado al instante. Por eso se dice que una vista es una tabla virtual.

Piensa en un plato preparado del menú de un restaurante. El cliente pide la ensalada de la casa, sin necesitar la receta ni combinar los ingredientes. La receta, el SELECT, vive en la cocina, la base de datos. El cliente solo ve el resultado final, listo, cada vez que lo pide.

¿Por qué usar una vista, en lugar de repetir la consulta? Hay dos razones principales.

[warmly] La primera es la seguridad y el control de acceso. Una vista puede mostrar solo algunas columnas, o solo algunas filas de una tabla, y ocultar el resto. AutoPrisma puede dar acceso a una vista de ventas sin exponer datos sensibles, como el precio exacto de venta, a quien no debería verlos.

La segunda es la simplicidad y la reutilización. Una consulta con varios JOIN y condiciones es difícil de escribir bien cada vez. Guardada como vista, cualquier persona, o cualquier reporte, escribe simplemente SELECT asterisco FROM la vista, en lugar de repetir toda la lógica. Y si esa lógica cambia, se corrige en un solo lugar.

Veamos un ejemplo. Varias personas necesitan, todo el tiempo, la lista de vehículos disponibles con el nombre de su sucursal. Hoy, cada una escribe un SELECT con la marca, el modelo, el precio y el nombre de la sucursal, con un INNER JOIN entre vehículos y sucursales, y un WHERE que pide los disponibles. Con una vista, todos escriben solamente: SELECT asterisco FROM vehículos disponibles.

Sin vista, cada persona puede escribir mal el JOIN; con vista, todos usan el mismo. Sin vista, si cambia la regla de disponible, hay que corregir cada consulta; con vista, se corrige una sola vez. Y sin vista, quien accede a la tabla ve todas sus columnas; con vista, solo las que sí se deben mostrar.

Un error común: pensar que una vista copia o guarda los datos en el momento de crearla. No es así. La vista no almacena filas, solo la definición del SELECT. Si los datos de las tablas base cambian, la próxima vez que consultes la vista, verás ese cambio automáticamente.

[softly] En resumen, una vista es una tabla virtual que guarda una consulta, y sirve para dos cosas: seguridad y simplicidad. En el siguiente tema aprenderás a crearla, con CREATE VIEW.
