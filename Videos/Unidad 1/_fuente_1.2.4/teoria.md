# 1.2.4 Cómo elegir una buena clave primaria

Al diseñar una tabla, evalúa cada columna candidata con tres preguntas. Si una columna falla en cualquiera, queda descartada como clave por sí sola:

1.  ¿Puede repetirse su valor entre dos filas? Si la respuesta es sí, no sirve.

2.  ¿Puede quedar vacía (NULL) alguna vez? Si es sí, no sirve.

3.  ¿Su valor podría cambiar con el tiempo? Si cambia con frecuencia, es una mala elección.

## Escenario resuelto: la clave de la tabla vehiculos

Supón que debes elegir la clave primaria de la tabla vehiculos, que tiene las columnas marca, modelo, anio, vin y precio. Analicemos cada candidata:

Candidata

¿Sirve?

Razón

marca

No

Muchos vehículos comparten marca (Toyota). Se repite.

modelo

No

Dos autos pueden ser el mismo modelo. Se repite.

anio

No

Muchos vehículos son del mismo año. Se repite.

precio

No

Se repite y además cambia con el tiempo.

vin

Sí

Único para cada vehículo del mundo; no cambia. Clave natural ideal.

El vin es la única columna que cumple las tres condiciones, por lo que sería una excelente clave natural. Aun así, en la práctica muchas empresas prefieren añadir un id_vehiculo sustituto —más corto y cómodo de referenciar— y conservar el vin como columna UNIQUE.

Anti-patrones frecuentes

Evita usar como clave primaria: nombres (se repiten), correos o teléfonos (cambian y pueden faltar), combinaciones de nombre y fecha (no garantizan unicidad) o cualquier dato que el usuario pueda editar. La clave primaria debe ser tan estable como sea posible.
