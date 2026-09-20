# 1.6.2 Principio de mínimo privilegio

No todas las personas que usan una base de datos necesitan poder hacer de todo. La segunda medida de protección consiste en limitar lo que cada quien puede hacer.

## ¿Qué es el principio de mínimo privilegio?

El principio de mínimo privilegio establece que cada usuario o aplicación debe recibir únicamente los permisos que necesita para cumplir su tarea, ni uno más. Así se reduce el daño posible ante un error, un descuido o un ataque.

Ejemplo cotidiano

En un edificio, no le das a cada empleado la llave maestra de todo: le das solo la llave de las puertas que necesita. Si pierde su llavero, el riesgo es limitado.

En AutoPrisma, un vendedor podría necesitar leer vehículos y registrar ventas, pero no debería poder borrar tablas ni cambiar sueldos. Darle solo esos permisos aplica el mínimo privilegio.

Buena práctica

Empieza otorgando nada y ve agregando permisos según se necesiten, en lugar de dar acceso total y quitar después. Es más seguro conceder de menos que de más.
