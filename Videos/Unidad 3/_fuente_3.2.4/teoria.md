# 3.2.4 LIKE y comodines

Los operadores de comparación (=, <>, etc.) solo sirven para coincidencias exactas. Cuando la necesidad es buscar un patrón dentro de un texto — nombres que empiezan con cierta letra, correos que contienen cierto dominio — la herramienta es LIKE, junto con dos símbolos comodín.

## Los dos comodines de LIKE

Comodín

Significa

`%`

Cualquier cantidad de caracteres, incluido ninguno.

`_`

Exactamente un carácter, cualquiera que sea.

-- Clientes cuyo nombre empieza con 'L'SELECT nombre FROM clientes WHERE nombre LIKE 'L%';-- Clientes cuyo nombre contiene 'toc' en cualquier parteSELECT nombre FROM clientes WHERE nombre LIKE '%toc%';-- Modelos de exactamente 4 caracteres que empiezan con C y terminan en VSELECT modelo FROM vehiculos WHERE modelo LIKE 'C__V';

En el último ejemplo, cada _ representa exactamente un carácter: 'C__V' tiene 4 posiciones (C, cualquiera, cualquiera, V) y coincide con 'CR-V', pero no con un modelo de 3 o 5 caracteres.

Patrón LIKE

¿Qué busca?

Ejemplo que coincide

`'Toyota%'`

Empieza con 'Toyota'.

'Toyota Corolla'

`'%Civic'`

Termina en 'Civic'.

'Honda Civic'

`'%Sport%'`

Contiene 'Sport' en cualquier parte.

'Kia Sportage'

`'_ia'`

Exactamente 3 caracteres, terminando en 'ia'.

'Kia'

## NOT LIKE

Anteponer NOT invierte la coincidencia: selecciona las filas donde el patrón no coincide.

-- Clientes cuyo nombre NO contiene la letra 'a'SELECT nombre FROM clientes WHERE nombre NOT LIKE '%a%';

Ejemplo cotidiano

Es como buscar en el buscador de un celular escribiendo solo parte de un nombre de contacto: no hace falta escribir el nombre completo para encontrarlo, con que el patrón coincida en algún lado alcanza. Eso es exactamente lo que hace %patrón%.

Por convención, en este curso LIKE no distingue mayúsculas de minúsculas — 'toc' encuentra 'Toc' igual que 'TOC' — que es el comportamiento por defecto en SQL Server con su configuración de idioma más común.

## LIKE combinado con otras condiciones

-- Vehículos Toyota cuyo modelo empieza con 'C'SELECT marca, modelo FROM vehiculosWHERE marca = 'Toyota' AND modelo LIKE 'C%';

Error común

Olvidar el signo % cuando se busca 'que contenga' en vez de 'que sea exactamente'. WHERE nombre LIKE 'Luis' es equivalente a WHERE nombre = 'Luis' (coincidencia exacta): sin comodines, LIKE no hace ninguna búsqueda parcial.

Buena práctica

Usar %patrón% (comodín a ambos lados) cuando el patrón puede estar en cualquier parte del texto; usar patrón% cuando se sabe que debe estar al inicio (por ejemplo, buscar por las primeras letras de un nombre) — es una búsqueda más precisa y, en una base de datos real con índices, normalmente más eficiente.

## ¿Y si se busca un % o un _ de verdad?

Si el texto que se busca contiene literalmente el carácter % o _ (por ejemplo, un código con guion bajo), el estándar SQL ofrece la cláusula ESCAPE para decirle al motor que ese comodín, en esa posición, debe tratarse como texto normal y no como comodín: LIKE '50\%' ESCAPE '\' busca la cadena exacta 50%. Es un caso poco frecuente en la práctica, pero vale la pena saber que existe.

Listo para la certificación

El objetivo ITS 3.2 incluye LIKE explícitamente. Ante una consulta con LIKE, identifica primero dónde están los comodines (inicio, final, ambos lados, o ninguno) para saber exactamente qué patrón se está buscando.
