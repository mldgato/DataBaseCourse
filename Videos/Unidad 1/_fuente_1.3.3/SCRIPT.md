[curious] No todos los números son iguales. Un identificador, un precio y una medida científica tienen necesidades distintas. Por eso los tipos numéricos se dividen en tres grupos: enteros, decimales exactos y decimales aproximados.

[warmly] Primero, los enteros: números sin parte decimal. Los tipos son INT, SMALLINT y BIGINT. Se usan para identificadores, contadores, edades o años. La diferencia entre ellos es el rango: SMALLINT para valores pequeños, INT para la mayoría de los casos, y BIGINT para cantidades enormes.

Segundo, los decimales exactos. DECIMAL de p, coma, s, equivalente a NUMERIC, guarda números con decimales de forma exacta. La p es la precisión, el total de dígitos, y la s es la escala, los dígitos decimales. Así, DECIMAL de diez y dos admite hasta diez dígitos, con dos decimales: perfecto para dinero, donde cada centavo debe ser exacto. En Oracle, este tipo se llama NUMBER.

[warmly] Tercero, los decimales aproximados, o de punto flotante: FLOAT, REAL y DOUBLE. Guardan números con decimales de forma aproximada. Son adecuados para valores científicos, o medidas donde una pequeñísima imprecisión no importa. Pero nunca deben usarse para dinero.

Y aquí va el error común: guardar precios con FLOAT. El punto flotante introduce errores diminutos. Por ejemplo, cero punto uno más cero punto dos no da exactamente cero punto tres, sino cero punto tres seguido de una larga cola de ceros y un cuatro al final. En dinero eso es inaceptable. Para valores monetarios, usa siempre DECIMAL.

Veamos las recomendaciones para AutoPrisma. El identificador de cliente: un entero. El año: un SMALLINT, un entero de rango pequeño. El precio: DECIMAL de diez y dos, con exactitud al centavo. La comisión, como porcentaje exacto, por ejemplo cuatro punto cincuenta: DECIMAL de cuatro y dos. Y la medición de un sensor: FLOAT, un valor científico aproximado.

[softly] En el siguiente tema veremos las fechas y las horas.
