# 4.1.3 Insertar respetando las restricciones

Las Lecciones 1.2, 1.4 y 2.1 definieron las restricciones de una tabla: clave primaria (PK, valor único e irrepetible), NOT NULL (columna obligatoria) y clave foránea (FK, un valor que debe existir en otra tabla). Este tema completa el objetivo 4.1 mostrando qué pasa cuando un INSERT las viola — y por qué esas restricciones también protegen los datos que se insertan, no solo los que ya existían.

## NOT NULL: falta un valor obligatorio

Si se omite una columna marcada NOT NULL (y esa columna no tiene un valor por defecto), el INSERT se rechaza por completo — no se inserta una fila 'a medias'.

-- Falta 'nombre' y 'puesto', ambas NOT NULL en empleadosINSERT INTO empleados (id_empleado, id_sucursal, comision_pct)VALUES (9, 1, 5.0);-- Error: la columna 'nombre' de 'empleados' es NOT NULL,-- pero no se le dio un valor (quedó en NULL).

## Clave primaria: no se puede repetir

Insertar una fila con un valor de PK que ya existe en la tabla se rechaza, por la misma razón por la que la PK existe: identificar cada fila de forma única (Lección 1.2).

-- id_sucursal = 1 ya existe (AutoPrisma Centro)INSERT INTO sucursales (id_sucursal, nombre, ciudad)VALUES (1, 'Otra Sucursal', 'Guatemala');-- Error: ya existe una fila en 'sucursales' con esa clave-- primaria (id_sucursal = 1).

## Clave foránea: el valor referenciado debe existir

Insertar una fila cuya FK apunta a un valor que no existe en la tabla referenciada rompe la integridad referencial (Lección 1.4) — y por eso el motor lo rechaza.

-- No existe ninguna sucursal con id_sucursal = 99INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)VALUES (9, 'Nuevo', 'Vendedor', 99, 5.0);-- Error: el valor (99) para la clave foránea (id_sucursal)-- no existe en 'sucursales' (id_sucursal).

La solución no es 'forzar' el INSERT, sino insertar primero la fila que falta en la tabla referenciada (o corregir el valor de la FK):

-- 1) Primero, la sucursal referenciadaINSERT INTO sucursales (id_sucursal, nombre, ciudad)VALUES (4, 'AutoPrisma Oriente', 'Zacapa');-- 2) Ahora sí, el empleado que la referenciaINSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)VALUES (9, 'Nuevo', 'Vendedor', 4, 5.0);

Ejemplo cotidiano

Es como intentar registrar a un estudiante en un curso que no existe en el catálogo de la universidad: el sistema no lo deja hasta que ese curso se dé de alta primero. El orden importa — primero el 'padre' (sucursales), después el 'hijo' que lo referencia (empleados).

## Resumen de las cuatro validaciones

Restricción

¿Qué exige?

Error si se viola

NOT NULL

Un valor real (no NULL) para esa columna.

Falta un valor obligatorio.

PRIMARY KEY

Un valor que no exista ya en esa(s) columna(s).

Clave primaria duplicada.

UNIQUE

Un valor que no exista ya en esa columna (NULL sí se permite repetir).

Valor duplicado en columna UNIQUE.

FOREIGN KEY

Un valor que exista en la tabla referenciada (o NULL, si la relación es opcional).

El valor no existe en la tabla referenciada.

Una FK en NULL sí está permitida (a menos que esa misma columna también sea NOT NULL): significa 'esta fila, por ahora, no está relacionada con ninguna fila de la otra tabla' — por ejemplo, un vehículo sin sucursal asignada todavía, si id_sucursal no fuera NOT NULL en vehiculos.

## Ejemplo integrador: registrar una venta

ventas es la tabla con más restricciones de todo el esquema de AutoPrisma: su PK (id_venta) y tres claves foráneas (id_vehiculo, id_cliente, id_empleado), todas NOT NULL. Registrar una venta nueva obliga a que las tres referencias ya existan:

-- Vehículo 2, cliente 3 y empleado 1 ya existen: el INSERT se aceptaINSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta)VALUES (6, 2, 3, 1, '2025-04-02', 275000);-- id_cliente = 40 no existe: el INSERT se rechaza, aunque el resto de valores sean válidosINSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta)VALUES (7, 2, 40, 1, '2025-04-03', 275000);

Este es el caso típico de un INSERT que 'se ve bien' a simple vista (ningún dato absurdo, ningún tipo de dato equivocado) pero que el motor rechaza igual, porque una sola de sus tres claves foráneas no tiene dónde apoyarse. Revisar las FK de una tabla antes de escribir el INSERT evita este tipo de rechazo.

Error común

Pensar que estas validaciones son un obstáculo a evitar. En realidad son la razón por la que, después de miles de INSERT, la base de datos de AutoPrisma sigue siendo consistente: ninguna venta puede apuntar a un vehículo inexistente, ningún empleado a una sucursal inexistente.

Buena práctica

Al cargar datos relacionados por primera vez (por ejemplo, una sucursal nueva con sus empleados), insertar siempre en el orden de las dependencias: primero las tablas 'padre' (sin FK hacia las demás, o cuyas FK ya están satisfechas), después las tablas 'hijo' que las referencian.

Listo para la certificación

El objetivo ITS 4.1 pide 'construir y analizar' sentencias INSERT — analizar incluye reconocer POR QUÉ un INSERT específico fallaría (NOT NULL, PK duplicada, FK inexistente) con solo leer la sentencia y el esquema de la tabla, sin necesidad de ejecutarla.
