[curious] Filtrar por un rango de valores es muy común: precios entre dos cifras, fechas entre dos días, años entre dos límites. Se puede escribir con dos comparaciones unidas por AND, pero SQL ofrece una forma más corta y más legible: BETWEEN.

[warmly] Estas dos consultas son equivalentes. La primera: WHERE precio mayor o igual a ciento cuarenta mil, AND precio menor o igual a ciento sesenta mil. La segunda: WHERE precio BETWEEN ciento cuarenta mil AND ciento sesenta mil.

Un detalle fundamental: BETWEEN siempre incluye ambos límites. Un vehículo que cuesta exactamente ciento cuarenta mil dólares, o exactamente ciento sesenta mil, sí aparece en el resultado. De los ocho vehículos de AutoPrisma, solo dos caen en ese rango: el Corolla, de ciento cuarenta y cinco mil, y el Civic, de ciento cincuenta mil. El resto queda fuera por estar por debajo o por encima.

Es como el filtro de rango de precio de una tienda en línea, con un deslizador de mínimo y máximo. BETWEEN es exactamente esa idea: dos límites, y todo lo que cae adentro, extremos incluidos.

[warmly] BETWEEN funciona con distintos tipos de datos. Con fechas: las ventas de febrero de dos mil veinticinco son las que tienen fecha BETWEEN primero de febrero AND veintiocho de febrero. Y con años: los vehículos de modelo dos mil veintidós o dos mil veintitrés se obtienen con anio BETWEEN dos mil veintidós AND dos mil veintitrés.

También puedes negarlo con NOT BETWEEN. Por ejemplo, los vehículos fuera de ese rango de precio, ya sea por debajo o por encima.

Y BETWEEN es, en sí mismo, una sola condición. Se combina con AND, OR y NOT igual que cualquier comparación simple. Por ejemplo, Toyotas con precio entre ciento cuarenta mil y trescientos mil: marca igual a Toyota, AND precio BETWEEN ciento cuarenta mil AND trescientos mil.

[warmly] Ahora, el error común: escribir el límite mayor primero. BETWEEN ciento sesenta mil AND ciento cuarenta mil no produce un error de sintaxis, pero tampoco selecciona nada, porque ningún valor puede ser a la vez mayor o igual a ciento sesenta mil y menor o igual a ciento cuarenta mil. El orden correcto siempre es: primero el valor menor, después el valor mayor.

Y una idea que ayuda a leer consultas: BETWEEN es azúcar sintáctico. Todo lo que hace se puede escribir también con mayor o igual y menor o igual unidos por AND. Reconocer esa equivalencia te permite leer cualquier consulta, sin importar cuál de las dos formas use.

[softly] En resumen, BETWEEN filtra un rango con ambos límites incluidos, el menor va primero, y se puede negar con NOT. En el siguiente tema veremos IN y NOT IN.
