# 1.3.1 Qué son los tipos de datos y por qué importan

Cuando creas una columna, no basta con darle un nombre: también debes decir qué clase de valor va a guardar. ¿Números? ¿Texto? ¿Fechas? Esa clase de valor es el tipo de dato, y elegirlo bien es una de las decisiones más importantes del diseño.

## ¿Qué es un tipo de dato?

Un tipo de dato define la clase de valores que una columna puede almacenar y las operaciones que se pueden hacer con ellos. Por ejemplo, una columna de tipo numérico solo admite números y permite sumarlos o promediarlos; una columna de tipo fecha solo admite fechas válidas y permite calcular la diferencia de días entre dos.

Ejemplo cotidiano

Los tipos de dato son como los recipientes de una cocina: no guardas sopa en una bolsa de papel ni especias en un balde. Cada contenido pide su envase adecuado. Del mismo modo, cada dato necesita el tipo que mejor lo represente.

## Por qué importan: tres razones

1. Integridad de los datos

El tipo actúa como un filtro: impide guardar valores inválidos. Si la columna precio es numérica, la base de datos rechazará que alguien escriba "cien mil" o "abc". Así, los datos se mantienen limpios y confiables desde el momento de guardarlos.

2. Comportamiento correcto

Las operaciones solo funcionan bien con el tipo adecuado. Si guardas los precios como texto, al ordenarlos la base de datos los compara letra por letra: "100" quedaría antes que "99" (porque "1" es menor que "9"), un orden claramente incorrecto. Guardados como número, se ordenan y suman correctamente.

3. Almacenamiento eficiente

Cada tipo ocupa una cantidad definida de espacio. Elegir un tipo más grande de lo necesario desperdicia almacenamiento, y ese desperdicio se multiplica por millones de filas. Elegir bien el tipo ahorra espacio y hace la base de datos más rápida.

Error común

Usar texto para todo “por si acaso”. Es cómodo al principio, pero rompe el orden, impide los cálculos y desperdicia espacio. Guarda cada dato con el tipo que le corresponde.

Listo para la certificación

El objetivo ITS 1.3 evalúa la definición e importancia de los tipos de dato, cómo afectan al almacenamiento, y los tipos para texto, números, fechas/horas y valores booleanos. Los veremos uno por uno.
