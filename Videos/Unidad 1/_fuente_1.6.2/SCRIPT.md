[curious] Imagina que en AutoPrisma todos los empleados pudieran hacer de todo con la base de datos: leer, modificar, borrar tablas, cambiar sueldos. ¿Qué podría salir mal? Un error de tecleo, un descuido, una cuenta robada, y el daño sería enorme. La segunda medida de protección consiste en limitar lo que cada quien puede hacer.

[warmly] Esto se llama el principio de mínimo privilegio. Establece que cada usuario, o cada aplicación, debe recibir únicamente los permisos que necesita para cumplir su tarea, ni uno más. Así, si algo sale mal, ya sea un error, un descuido o un ataque, el daño posible es mucho menor.

Piensa en un edificio de oficinas. No le das a cada empleado la llave maestra de todo. Le das solo la llave de las puertas que necesita. Si esa persona pierde su llavero, el riesgo queda limitado a esas puertas.

En AutoPrisma pasa lo mismo. Un vendedor necesita leer la lista de vehículos y registrar ventas. Pero no debería poder borrar tablas, ni cambiar los sueldos de los empleados. Si solo le damos esos dos permisos, estamos aplicando el mínimo privilegio.

[warmly] Veamos otros casos. El contador necesita consultar las ventas para hacer reportes, pero no necesita modificarlas: solo lectura. La aplicación web del sitio necesita consultar vehículos y registrar pedidos, pero jamás debería poder eliminar la base de datos entera. Y el administrador sí necesita más poder, pero incluso él debería usarlo solo cuando corresponde, no para su trabajo de todos los días.

Ahora, una buena práctica muy importante: empieza otorgando nada, y ve agregando permisos según se necesiten. No al revés. Dar acceso total y luego quitar es riesgoso, porque siempre queda algo que se te olvidó quitar. Es más seguro conceder de menos que de más. Y si alguien necesita algo más, lo pide y se le concede.

Revisa también los permisos de vez en cuando. Las personas cambian de puesto, y los permisos que ya no hacen falta deben retirarse. Este principio es igual en MySQL, SQL Server y Oracle, porque es una idea de seguridad, no de un motor en particular.

[softly] En el siguiente tema veremos las sentencias con las que se concede y se retira cada permiso: GRANT y REVOKE.
