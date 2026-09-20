# 1.1.4 Del escenario a la tabla: taller de diseño

Ya tienes las piezas: entidades, filas y columnas. Ahora las juntamos en un método para pasar de la descripción de un negocio a un diseño de tablas. Este proceso es exactamente lo que evalúa el objetivo ITS 1.1.

## Un método en cinco pasos

1.  Lee el escenario y comprende de qué trata el negocio.

2.  Identifica las entidades (los sustantivos-cosa). Cada una será una tabla.

3.  Lista los atributos de cada entidad. Cada uno será una columna.

4.  Elige la clave primaria de cada tabla (Lección 1.2).

5.  Anota las relaciones entre entidades (Lección 1.4).

## Escenario resuelto: la concesionaria

Apliquemos el método a este encargo: *“Diseña una base de datos para AutoPrisma. Se necesita almacenar la información de los empleados, el inventario de vehículos y las ventas realizadas. Cada empleado pertenece a una sucursal y tiene un porcentaje de comisión distinto.”*

Paso 2 — Entidades: empleado, sucursal, vehículo, cliente y venta. Paso 3 y 4 — Atributos y claves: para cada entidad listamos sus datos y elegimos la clave primaria (subrayada como PK):

Tabla sucursales

sucursales ( id_sucursal [PK], nombre, ciudad )

Tabla empleados

empleados ( id_empleado [PK], nombre, puesto,            id_sucursal, comision_pct )

Tabla vehiculos

vehiculos ( id_vehiculo [PK], marca, modelo, anio,            precio, id_sucursal, disponible )

Tabla clientes y ventas

clientes ( id_cliente [PK], nombre, ciudad, email )ventas   ( id_venta [PK], id_vehiculo, id_cliente,           id_empleado, fecha, precio_venta )

Paso 5 — Relaciones: cada empleado pertenece a una sucursal (por id_sucursal); cada venta conecta un vehiculo, un cliente y un empleado. Esas conexiones, hechas con claves foráneas, se estudian en la Lección 1.4. Fíjate en un detalle clave del buen diseño: la comisión se guarda una vez por empleado, no repetida en cada venta.

Buena práctica

Antes de crear las tablas, dibuja el diseño en papel o en un diagrama. Verifica que cada dato se guarde una sola vez y que cada tabla represente una sola entidad. Corregir el diseño en papel cuesta minutos; corregirlo con datos ya cargados cuesta mucho más.

Actividad interactiva

Tema 1.1.4 — taller guiado: a partir de un escenario nuevo, el alumno identifica entidades, asigna atributos como columnas y elige la clave primaria.
