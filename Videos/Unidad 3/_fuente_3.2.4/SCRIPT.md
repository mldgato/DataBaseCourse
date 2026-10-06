[curious] El signo igual solo sirve para coincidencias exactas. Pero, ¿y si quieres los clientes cuyo nombre empieza con cierta letra, o los correos que contienen cierto dominio? Para buscar un patrón dentro de un texto existe el operador LIKE, junto con dos comodines.

[warmly] El primer comodín es el signo de porcentaje, que significa cualquier cantidad de caracteres, incluido ninguno. El segundo es el guion bajo, que significa exactamente un carácter, cualquiera que sea.

Veamos tres ejemplos con AutoPrisma. Primero: WHERE nombre LIKE, entre comillas, L porcentaje. Eso trae los clientes cuyo nombre empieza con L. Segundo: porcentaje, toc, porcentaje. Eso trae los nombres que contienen toc en cualquier parte. Y tercero: LIKE, C, guion bajo, guion bajo, V. Cada guion bajo es exactamente un carácter, así que el patrón tiene cuatro posiciones y coincide con CR guion V, pero no con un modelo de tres o de cinco caracteres.

Para recordarlo, mira dónde están los comodines. Toyota porcentaje: empieza con Toyota. Porcentaje Civic: termina en Civic. Porcentaje Sport porcentaje: contiene Sport en cualquier parte, como Sportage. Y guion bajo ia: tres caracteres exactos terminando en ia, como Kia.

[warmly] Si antepones NOT, invierte la coincidencia. NOT LIKE, porcentaje a porcentaje, selecciona los nombres que no contienen la letra a.

Es como buscar un contacto en el celular escribiendo solo una parte del nombre. No hace falta escribirlo completo: con que el patrón coincida en algún lado, alcanza. Eso es exactamente lo que hace el porcentaje a ambos lados.

En este curso, LIKE no distingue mayúsculas de minúsculas: toc encuentra Toc igual que TOC. Es el comportamiento habitual en SQL Server con su configuración de idioma más común.

Y LIKE se combina con otras condiciones. Por ejemplo, vehículos Toyota cuyo modelo empieza con C: marca igual a Toyota, AND modelo LIKE C porcentaje.

[warmly] Un error común es olvidar el porcentaje. WHERE nombre LIKE Luis, sin comodines, equivale a nombre igual a Luis: una coincidencia exacta, sin ninguna búsqueda parcial.

Una buena práctica: usa porcentaje a ambos lados cuando el patrón puede estar en cualquier parte, y usa el patrón seguido de porcentaje cuando sabes que debe estar al inicio. Es una búsqueda más precisa y, con índices, normalmente más eficiente.

Un último dato. Si necesitas buscar un porcentaje o un guion bajo de verdad, como en un código, existe la cláusula ESCAPE, que le dice al motor que ese carácter es texto normal y no un comodín. Es poco frecuente, pero conviene saber que existe.

[softly] En resumen, LIKE busca patrones con dos comodines: el porcentaje para cualquier cantidad de caracteres y el guion bajo para uno solo. En el siguiente tema veremos BETWEEN.
