# 3.1.8 FULL OUTER JOIN

LEFT JOIN conserva todo de una tabla; RIGHT JOIN conserva todo de la otra. FULL OUTER JOIN combina ambos comportamientos a la vez: conserva todas las filas de ambas tablas, coincidan o no.

## Sintaxis y comportamiento

SELECT v.marca, v.modelo, ve.fechaFROM vehiculos vFULL OUTER JOIN ventas ve ON v.id_vehiculo = ve.id_vehiculo;

Este FULL OUTER JOIN muestra: (1) los vehículos que sí se han vendido, junto con la fecha de su venta; (2) los vehículos que todavía no se han vendido, con fecha en NULL; y (3), si existiera alguna venta sin un vehículo válido asociado (un caso anómalo, poco común si la integridad referencial se respeta), esa venta también aparecería, con marca/modelo en NULL.

Ejemplo cotidiano

Retomando la analogía de las dos listas de invitados (tema 3.1.6): un FULL OUTER JOIN muestra absolutamente a todos, de ambas listas — quienes están en las dos, quienes solo están en la primera, y quienes solo están en la segunda. Nadie se queda fuera.

## Comparación de los cuatro JOIN vistos hasta ahora

Tipo de JOIN

¿Qué conserva?

INNER JOIN

Solo las filas que coinciden en ambas tablas.

LEFT JOIN

Todas las filas de la tabla izquierda, coincidan o no.

RIGHT JOIN

Todas las filas de la tabla derecha, coincidan o no.

FULL OUTER JOIN

Todas las filas de ambas tablas, coincidan o no.

Buena práctica

FULL OUTER JOIN es el más costoso de calcular y el que más se malinterpreta al leer un resultado (hay que revisar con cuidado cuáles columnas vienen NULL y de qué lado). Úsalo solo cuando de verdad se necesite ver 'todo de ambos lados' — para la mayoría de los reportes de AutoPrisma, INNER o LEFT JOIN son suficientes.

Listo para la certificación

El objetivo ITS 3.1 pide reconocer FULL OUTER JOIN entre los tipos de combinación. La señal en un enunciado es algo como 'quiero ver todo de ambas tablas, incluso lo que no tiene relación en la otra'.
