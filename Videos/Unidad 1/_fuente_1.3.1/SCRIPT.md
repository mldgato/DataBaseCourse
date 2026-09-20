[curious] Cuando creas una columna, no basta con darle un nombre. También debes decir qué clase de valor va a guardar. ¿Números? ¿Texto? ¿Fechas? Esa clase de valor se llama tipo de dato, y elegirlo bien es una de las decisiones más importantes del diseño.

[warmly] Un tipo de dato define la clase de valores que una columna puede almacenar, y las operaciones que se pueden hacer con ellos. Una columna de tipo numérico solo admite números, y permite sumarlos o promediarlos. Una columna de tipo fecha solo admite fechas válidas, y permite calcular la diferencia de días entre dos. Piensa en los recipientes de una cocina: no guardas sopa en una bolsa de papel, ni especias en un balde. Cada contenido pide su envase adecuado, y cada dato necesita el tipo que mejor lo represente.

Hay tres razones por las que esto importa. La primera: la integridad de los datos. El tipo actúa como un filtro que impide guardar valores inválidos. Si la columna precio es numérica, la base de datos rechazará que alguien escriba "cien mil" o "abc". Así, los datos se mantienen limpios y confiables desde que se guardan.

[warmly] La segunda: el comportamiento correcto. Las operaciones solo funcionan bien con el tipo adecuado. Si guardas los precios como texto, al ordenarlos la base de datos los compara letra por letra, y "100" quedaría antes que "99", porque el uno es menor que el nueve. Un orden claramente incorrecto. Guardados como número, se ordenan y se suman correctamente.

La tercera: el almacenamiento eficiente. Cada tipo ocupa una cantidad definida de espacio. Elegir un tipo más grande de lo necesario desperdicia almacenamiento, y ese desperdicio se multiplica por millones de filas. Elegir bien el tipo ahorra espacio y hace la base de datos más rápida.

Un error común es usar texto para todo, por si acaso. Es cómodo al principio, pero rompe el orden, impide los cálculos y desperdicia espacio. Guarda cada dato con el tipo que le corresponde.

[softly] En los próximos temas veremos los tipos uno por uno: texto, números, fechas y horas, y valores booleanos. Empecemos por el texto.
