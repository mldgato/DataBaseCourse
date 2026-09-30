# 1.0.6 Preparar el entorno de práctica

Aprender SQL exige practicar escribiendo consultas y viendo sus resultados. La buena noticia es que en este curso no necesitas instalar nada complicado.

## El simulador SQL del curso

Cada actividad práctica incluye un simulador SQL integrado que ejecuta tus consultas sobre los datos de la concesionaria AutoPrisma, directamente en el navegador. Escribes una instrucción, pulsas *Ejecutar* y ves el resultado al instante, con mensajes de error claros que te ayudan a corregir. Todo el SQL que escribirás usa la sintaxis de SQL Server, la misma que evalúa el examen.

## La base de datos de práctica: AutoPrisma

AutoPrisma es una concesionaria de automóviles con tres sucursales. Todas las actividades comparten estas cinco tablas relacionadas:

Tabla

Qué guarda

Clave primaria

sucursales

Las sedes de la concesionaria

id_sucursal

empleados

El personal, con su sucursal y comisión

id_empleado

clientes

Las personas que compran

id_cliente

vehiculos

El inventario (marca, modelo, año, precio)

id_vehiculo

ventas

Cada operación (vehículo, cliente, empleado)

id_venta

Estas tablas están conectadas entre sí: por ejemplo, cada fila de ventas referencia un vehículo, un cliente y un empleado. Ese entramado de relaciones es lo que hace potente al modelo relacional, y lo estudiarás en detalle en la Lección 1.4.

## Tu primera consulta

La consulta más simple recupera todas las columnas (representadas por el asterisco *) de una tabla. Para ver el inventario completo de vehículos:

SELECT * FROM vehiculos;

Léelo como una orden en español: *“selecciona todo de la tabla vehiculos”*. El resultado es una tabla con todas las filas y columnas de vehiculos. Cambiando el nombre de la tabla puedes explorar cualquiera de las cinco.

Actividad interactiva

Tema 1.0.6 — el alumno ejecuta sus primeras consultas en el simulador y se familiariza con las tablas de AutoPrisma.
