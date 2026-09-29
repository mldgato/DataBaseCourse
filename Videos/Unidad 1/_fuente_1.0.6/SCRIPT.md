[curious] Aprender SQL exige practicar: escribir consultas y ver sus resultados. ¿Y necesitas instalar algo complicado? No. En este curso, todo está listo para que empieces.

[warmly] Cada actividad práctica incluye un simulador SQL integrado. Ejecuta tus consultas directamente en el navegador, sobre los datos de la concesionaria AutoPrisma. Escribes una instrucción, pulsas Ejecutar, y ves el resultado al instante, con mensajes de error claros que te ayudan a corregir. Y todo el SQL que escribirás usa la sintaxis de SQL Server, la misma que evalúa el examen.

Conozcamos la base de datos de práctica. AutoPrisma es una concesionaria de automóviles con tres sucursales, y todas las actividades comparten cinco tablas relacionadas. Sucursales: las sedes de la concesionaria. Empleados: el personal, con su sucursal y su comisión. Clientes: las personas que compran. Vehículos: el inventario, con marca, modelo, año y precio. Y ventas: cada operación, con su vehículo, su cliente y su empleado. Cada tabla tiene su clave primaria, un identificador único.

Estas tablas están conectadas entre sí: cada fila de ventas referencia un vehículo, un cliente y un empleado. Ese entramado de relaciones es lo que hace potente al modelo relacional, y lo estudiarás en detalle más adelante, en la lección de relaciones.

[warmly] Ahora, tu primera consulta. La más simple recupera todas las columnas, representadas por un asterisco, de una tabla. Para ver el inventario completo de vehículos, escribes SELECT asterisco FROM vehículos. Léelo como una orden en español: selecciona todo de la tabla vehículos. El resultado es una tabla con todas las filas y columnas de vehículos. Y si cambias el nombre de la tabla, puedes explorar cualquiera de las cinco.

[softly] Con esto terminas la introducción. En la siguiente lección empezamos a diseñar tablas: el primer paso para construir una base de datos.
