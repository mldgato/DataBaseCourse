# 1.3.3 Tipos numéricos: enteros, exactos y aproximados

No todos los números son iguales. Un identificador, un precio y una medida científica tienen necesidades distintas. Por eso los tipos numéricos se dividen en tres grupos.

## Enteros (números sin decimales)

INTEGER (o INT), SMALLINT y BIGINT guardan números enteros, sin parte decimal. Se usan para identificadores, contadores, edades o años. La diferencia entre ellos es el rango: SMALLINT para valores pequeños, INTEGER para la mayoría de casos, y BIGINT para cantidades enormes.

## Decimales exactos

DECIMAL(p, s) (equivalente a NUMERIC) guarda números con decimales de forma exacta. La p es la precisión (total de dígitos) y la s la escala (dígitos decimales). Así, DECIMAL(10, 2) admite hasta 10 dígitos con 2 decimales: perfecto para dinero, donde cada centavo debe ser exacto.

## Decimales aproximados (punto flotante)

FLOAT, REAL y DOUBLE guardan números con decimales de forma aproximada, usando notación de punto flotante. Son adecuados para valores científicos o medidas donde una pequeñísima imprecisión no importa, pero nunca deben usarse para dinero.

Error común

Guardar precios con FLOAT. El punto flotante introduce errores diminutos: por ejemplo, 0.1 + 0.2 no da exactamente 0.3, sino 0.30000000000000004. En dinero eso es inaceptable. Para valores monetarios usa siempre DECIMAL.

Dato

Tipo recomendado

Por qué

id_cliente

INTEGER

Número entero, sin decimales.

anio

SMALLINT

Entero de rango pequeño.

precio

DECIMAL(10,2)

Dinero: exactitud al centavo.

comision_pct

DECIMAL(4,2)

Porcentaje exacto (p. ej. 4.50).

medición sensor

FLOAT

Valor científico aproximado.
