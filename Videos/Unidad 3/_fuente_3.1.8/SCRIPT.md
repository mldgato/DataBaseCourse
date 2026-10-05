[warmly] LEFT JOIN conserva todo de una tabla. RIGHT JOIN conserva todo de la otra. FULL OUTER JOIN combina ambos comportamientos a la vez: conserva todas las filas de ambas tablas, coincidan o no.

[warmly] Veamos la sintaxis. SELECT v punto marca, v punto modelo, ve punto fecha. FROM vehiculos v. FULL OUTER JOIN ventas ve. ON v punto id del vehículo, igual a, ve punto id del vehículo.

Este FULL OUTER JOIN muestra tres grupos de filas. Primero, los vehículos que sí se han vendido, junto con la fecha de su venta. Segundo, los vehículos que todavía no se han vendido, con la fecha en NULL. Y tercero, si existiera alguna venta sin un vehículo válido asociado, un caso anómalo y poco común si se respeta la integridad referencial, esa venta también aparecería, con la marca y el modelo en NULL.

Retomemos la analogía de las dos listas de invitados. Un FULL OUTER JOIN muestra absolutamente a todos, de ambas listas: quienes están en las dos, quienes solo están en la primera, y quienes solo están en la segunda. Nadie se queda fuera.

[warmly] Hagamos una comparación de los cuatro JOIN que hemos visto. INNER JOIN conserva solo las filas que coinciden en ambas tablas. LEFT JOIN conserva todas las filas de la tabla izquierda, coincidan o no. RIGHT JOIN conserva todas las de la tabla derecha, coincidan o no. Y FULL OUTER JOIN conserva todas las filas de ambas tablas, coincidan o no.

Una buena práctica: FULL OUTER JOIN es el más costoso de calcular, y el que más se malinterpreta al leer un resultado, porque hay que revisar con cuidado cuáles columnas vienen NULL, y de qué lado. Úsalo solo cuando de verdad necesites ver todo de ambos lados. Para la mayoría de los reportes de AutoPrisma, un INNER JOIN o un LEFT JOIN son suficientes.

Y una pista para reconocerlo: cuando un enunciado dice quiero ver todo de ambas tablas, incluso lo que no tiene relación en la otra, esa es la señal de un FULL OUTER JOIN.

[softly] En resumen, FULL OUTER JOIN conserva todo de ambos lados, y rellena con NULL lo que no tiene pareja. En el siguiente tema veremos el CROSS JOIN.
