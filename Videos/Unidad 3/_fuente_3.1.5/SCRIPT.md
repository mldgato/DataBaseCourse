[warmly] NULLIF es una función que compara dos valores y, si son iguales, obliga al resultado a ser NULL. Es muy útil para evitar errores, o para marcar casos especiales como un dato sin valor válido.

[warmly] La sintaxis es NULLIF, abrir paréntesis, valor uno, coma, valor dos. Si valor uno es igual a valor dos, el resultado es NULL. Si no son iguales, el resultado es valor uno, sin cambios. Por ejemplo, NULLIF de cinco y cinco devuelve NULL, porque cinco es igual a cinco. Y NULLIF de cinco y tres devuelve cinco, porque son distintos.

[warmly] El caso de uso clásico es evitar la división entre cero. Dividir entre cero provoca un error, pero dividir entre NULL da NULL, sin fallar. Entonces, dentro de una división, NULLIF convierte un divisor igual a cero en NULL. Por ejemplo: SELECT precio, entre, NULLIF de año menos dos mil veinte, y cero, con el alias precio por año, FROM vehiculos. Si el año es dos mil veinte, la resta da cero, NULLIF lo convierte en NULL, y el resultado de esa fila es NULL en lugar de un error.

Otro uso típico es tratar un valor centinela como si fuera NULL de verdad. Un valor centinela es un valor especial que representa un dato sin valor. Por ejemplo, si una columna usara cero para indicar sin comisión asignada, SELECT nombre, NULLIF de comisión y cero, con el alias comisión real, FROM empleados. Un empleado con comisión cero mostrará NULL, y se distingue de uno con una comisión válida.

Un error común: confundir el orden de los argumentos. NULLIF de a y b siempre regresa a cuando son distintos. El segundo argumento solo se usa para comparar, y nunca aparece en el resultado.

[softly] En resumen, NULLIF devuelve NULL si los dos valores son iguales, y el primero si son distintos. Su uso más común es evitar la división entre cero. En el siguiente tema comenzaremos con los JOIN, para combinar tablas.
