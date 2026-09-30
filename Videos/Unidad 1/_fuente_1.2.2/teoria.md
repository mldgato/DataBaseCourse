# 1.2.2 Claves naturales frente a claves sustitutas

Cuando diseñas una tabla y necesitas decidir cuál será su clave primaria, tienes dos caminos posibles. Entender la diferencia te ayudará a tomar mejores decisiones de diseño.

## Clave natural

Una clave natural es un dato del mundo real que ya es único por sí mismo, sin que el sistema tenga que inventar nada. Ejemplos claros son el VIN (Vehicle Identification Number, el número de serie único que todo vehículo tiene grabado de fábrica) o el DPI de un cliente.

Su gran ventaja es que tiene significado: al ver la clave, una persona entiende de qué se trata. Su riesgo es que, a veces, esos datos cambian por decisiones ajenas a la base de datos (una institución rediseña sus números de identificación), o no están disponibles en el momento de crear la fila (aún no conoces el DPI del cliente pero ya necesitas registrarlo).

## Clave sustituta (surrogate)

Una clave sustituta es un valor inventado por el sistema cuyo único propósito es identificar. Lo más habitual es un número entero autoincremental: la base de datos asigna 1 al primer registro, 2 al segundo, y así sucesivamente, sin que nadie tenga que escribirlo. En AutoPrisma, id_cliente, id_vehiculo e id_venta son claves sustitutas.

No tiene significado de negocio (el número 5 no dice nada sobre el cliente), pero a cambio es siempre único, estable y compacto, y nunca queda vacío. Por eso es la opción por defecto en la mayoría de las bases de datos reales.

Nota técnica

Cada motor genera el autoincremento con una palabra distinta, aunque la idea es la misma: AUTO_INCREMENT en MySQL, IDENTITY en SQL Server y SEQUENCE en Oracle. El examen de certificación evalúa la sintaxis de SQL Server, así que la palabra que conviene practicar es IDENTITY.

## Comparación

Criterio

Clave natural

Clave sustituta

Origen

Dato real (VIN, DPI)

Generada por el sistema

Significado

Sí, se entiende al verla

No, es solo un número

Estabilidad

Puede cambiar por reglas externas

Nunca cambia

Disponibilidad

A veces falta al crear la fila

Siempre disponible

Tamaño

Puede ser larga (texto)

Compacta (entero)

Uso típico

Cuando el dato es 100% fiable

Por defecto en casi todas las tablas

Buena práctica

Ante la duda, usa una clave sustituta autoincremental. Es la opción más segura, la más común en la industria y la que menos problemas causa a largo plazo. Si además existe una clave natural fiable (como el VIN), puedes conservarla como columna UNIQUE, pero usar la sustituta como clave primaria.
