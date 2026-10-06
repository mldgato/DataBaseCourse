[curious] INSERT agrega filas. UPDATE modifica filas que ya existen. Y DELETE las elimina por completo. Es la tercera y última operación DML, y también la más definitiva: una fila eliminada con DELETE desaparece de la tabla.

[warmly] La sintaxis es sencilla: DELETE FROM, el nombre de la tabla, y WHERE, la condición. A diferencia de UPDATE, DELETE no tiene SET, porque no hay valores que cambiar, solo filas que desaparecen. El WHERE funciona igual que en SELECT y UPDATE: comparaciones, AND, OR, NOT, BETWEEN, IN, LIKE. Todo lo que ya aprendiste.

Un ejemplo: eliminar una venta específica. DELETE FROM ventas, WHERE identificador de venta igual a cuatro. El motor confirma con un mensaje: una fila eliminada.

[warmly] DELETE puede eliminar varias filas a la vez. Por ejemplo, todas las ventas por debajo de ciento cuarenta y cinco mil dólares: DELETE FROM ventas, WHERE precio de venta menor que ciento cuarenta y cinco mil.

Veamos cómo queda con las cinco ventas de AutoPrisma. La primera, de ciento cuarenta y dos mil, se elimina. La segunda, de ciento cuarenta y ocho mil, permanece. La tercera, de doscientos cinco mil, permanece. La cuarta, de ciento treinta y tres mil, se elimina. Y la quinta, de ciento cuarenta y un mil, también. En total, tres filas desaparecen y dos quedan intactas.

Es como depurar un archivero. Revisas cada carpeta contra un criterio, por ejemplo, ¿tiene más de cinco años? Y retiras solo las que cumplen. Las demás se quedan donde están.

[warmly] Igual que con UPDATE, si el WHERE no coincide con ninguna fila, no es un error. El motor reporta cero filas eliminadas y la tabla queda intacta.

Un error común es confundir DELETE con DROP o con TRUNCATE, que veremos en el siguiente tema. DELETE elimina filas: la tabla sigue existiendo, vacía o no. DROP elimina la tabla completa, estructura incluida.

Y una buena práctica, la misma que con UPDATE: antes de ejecutar un DELETE con una condición, corre primero el SELECT equivalente con el mismo WHERE. Así confirmas qué filas se eliminarían, antes de eliminarlas.

Y un último hábito: practica leer una sentencia DELETE y predecir, sin ejecutarla, cuántas y cuáles filas desaparecerían.

[softly] En resumen, DELETE elimina las filas que cumplen el WHERE y deja la tabla en su lugar. En el siguiente tema compararemos DELETE, TRUNCATE y DROP.
