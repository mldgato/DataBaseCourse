# 3.1.5 NULLIF()

NULLIF() es una función que compara dos valores y, si son iguales, obliga al resultado a ser NULL. Es la contraparte de comparar 'si son distintos, muéstrame el valor' — muy útil para evitar errores o para marcar casos especiales como 'sin dato válido'.

## Sintaxis y comportamiento

NULLIF(valor1, valor2)

¿valor1 es igual a valor2?

Resultado de NULLIF

Sí

NULL

No

valor1 (el primer argumento, sin cambios)

SELECT NULLIF(5, 5) AS a,   -- NULL, porque 5 = 5       NULLIF(5, 3) AS b;   -- 5, porque 5 <> 3

## El caso de uso clásico: evitar división entre cero

El uso más común de NULLIF es dentro de una división, para convertir un divisor igual a cero en NULL — y así evitar el error de 'división entre cero', ya que dividir por NULL da NULL en lugar de fallar:

SELECT precio / NULLIF(anio - 2020, 0) AS precio_por_anioFROM vehiculos;-- Si anio = 2020, (anio - 2020) es 0; NULLIF lo convierte en NULL-- y el resultado de esa fila es NULL en vez de un error.

## Ejemplo con AutoPrisma

Otro uso típico: tratar un valor 'centinela' (un valor especial usado para representar 'sin dato', en sistemas donde no se puede usar NULL directamente) como si fuera NULL de verdad. Por ejemplo, si una columna usara 0 para representar 'sin comisión asignada':

SELECT nombre, NULLIF(comision_pct, 0) AS comision_realFROM empleados;-- Un empleado con comision_pct = 0 mostrará NULL en comision_real,-- distinguiéndolo de un empleado con una comisión válida.

Error común

Confundir el orden de los argumentos. NULLIF(a, b) siempre regresa a (no b) cuando son distintos — el segundo argumento solo se usa para la comparación, nunca aparece en el resultado.

Listo para la certificación

El objetivo ITS 3.1 menciona NULLIF() de forma explícita. El caso de uso que más se pregunta es evitar la división entre cero: NULLIF(divisor, 0) dentro de una división.
