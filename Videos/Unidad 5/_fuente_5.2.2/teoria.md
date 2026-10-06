# 5.2.2 Errores lógicos / runtime (columna ambigua, GROUP BY inválido)

Una consulta SELECT puede estar perfectamente escrita — el motor la entiende sin problema — y aun así fallar al ejecutarse, porque el significado de alguna columna es ambiguo o porque viola las reglas de agregación de GROUP BY (Lección 3.3). Estos son errores en tiempo de ejecución, no de sintaxis.

## Columna ambigua: el mismo nombre existe en varias tablas del JOIN

SELECT nombreFROM empleados eJOIN sucursales s ON e.id_sucursal = s.id_sucursal;-- Error: la columna 'nombre' es ambigua (existe en varias tablas).-- Usa alias.columna, p. ej. e.nombre.

Tanto empleados como sucursales tienen una columna llamada nombre (el nombre del empleado, y el nombre de la sucursal). Al escribir solo nombre sin indicar de cuál tabla, el motor no puede decidir cuál de las dos quisiste — y, a diferencia de adivinar, reporta el error. La solución siempre es calificar la columna con su alias: e.nombre o s.nombre.

Consulta

¿Ambigua?

Por qué

SELECT nombre FROM empleados e JOIN sucursales s ON ...

Sí

'nombre' existe en ambas tablas.

SELECT e.nombre FROM empleados e JOIN sucursales s ON ...

No

El alias e. deja claro cuál 'nombre' se pide.

SELECT puesto FROM empleados e JOIN sucursales s ON ...

No

'puesto' solo existe en empleados.

La ambigüedad depende exclusivamente de qué tablas participan en la consulta: puesto nunca es ambigua en AutoPrisma porque solo empleados la tiene, pero nombre sí lo es en cualquier consulta que combine dos o más de las tablas que la tienen (sucursales, empleados, clientes también tiene nombre).

## GROUP BY inválido: una columna que no está agrupada ni agregada

SELECT id_sucursal, nombre, COUNT(*) AS empleados_totalesFROM empleadosGROUP BY id_sucursal;-- Error: la columna 'nombre' debe aparecer en GROUP BY o estar dentro-- de una función de agregación, como SUM(...) o COUNT(...).

La regla de GROUP BY (introducida en 3.3.2) es estricta: toda columna que aparece en el SELECT y NO está en GROUP BY debe estar dentro de una función de agregación (COUNT, SUM, AVG, MIN, MAX). nombre no cumple ninguna de las dos condiciones — no está en el GROUP BY y no está dentro de una función — así que el motor no sabe qué valor de nombre mostrar para un grupo que puede tener VARIAS filas con nombres distintos.

Dos formas válidas de corregirlo, según lo que realmente se necesite:

-- Opción 1: agregar la columna al GROUP BY (si tiene sentido agrupar también por ella)SELECT id_sucursal, nombre, COUNT(*) AS empleados_totalesFROM empleadosGROUP BY id_sucursal, nombre;-- Opción 2: envolverla en una función de agregación (si solo se quiere UN valor representativo)SELECT id_sucursal, MIN(nombre) AS un_nombre, COUNT(*) AS empleados_totalesFROM empleadosGROUP BY id_sucursal;

Ejemplo cotidiano

Es como pedir 'el color del carro' después de agrupar carros por marca: si una marca tiene carros de varios colores, la pregunta no tiene una sola respuesta — hay que decidir si agrupar también por color, o pedir un resumen (como 'cuántos colores distintos' en vez de 'el color').

## Cómo distinguir columna ambigua de GROUP BY inválido

Pista en el mensaje de error

Causa probable

"es ambigua (existe en varias tablas)"

La misma columna existe en dos o más tablas del FROM/JOIN; falta el alias.

"debe aparecer en GROUP BY o estar dentro de una función de agregación"

Hay GROUP BY en la consulta y una columna del SELECT no está agrupada ni agregada.

Error común

Confundir estos dos errores porque ambos mencionan 'columna' en el mensaje. La ambigüedad es sobre DE QUÉ TABLA viene la columna (se resuelve con un alias); el error de GROUP BY es sobre CÓMO RESUMIR una columna dentro de un grupo (se resuelve agregándola al GROUP BY o envolviéndola en una función).

Buena práctica

En cualquier consulta con JOIN, calificar SIEMPRE las columnas con su alias (e.nombre, no solo nombre), aunque en ese momento no exista ambigüedad — evita que la consulta se rompa después, si alguien agrega una tabla nueva con una columna del mismo nombre.

Listo para la certificación

El objetivo ITS 5.2 agrupa 'columna ambigua' y 'GROUP BY inválido' como los dos errores lógicos/runtime más representativos de una consulta de recuperación de datos. Ante cualquiera de los dos, la sentencia es sintácticamente correcta — el problema está en cómo se relacionan las columnas con las tablas o con la agrupación.
