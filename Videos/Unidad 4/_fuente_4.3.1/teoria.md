# 4.3.1 DELETE con WHERE

INSERT agrega filas, UPDATE modifica filas que ya existen; DELETE las elimina por completo. Es la tercera y última operación DML del objetivo ITS 4, y también la más definitiva: una fila eliminada con DELETE desaparece de la tabla.

## Sintaxis

DELETE FROM <tabla>WHERE <condición>;

A diferencia de UPDATE, DELETE no tiene SET (no hay valores que cambiar, solo filas que desaparecen). El WHERE funciona exactamente igual que en SELECT y UPDATE: admite comparaciones, AND/OR/NOT, BETWEEN, IN, LIKE, todo lo aprendido desde la Lección 3.2.

-- Eliminar una venta específicaDELETE FROM ventasWHERE id_venta = 4;

El motor confirma con un mensaje ('1 fila eliminada de...'), igual que INSERT y UPDATE confirman cuántas filas afectaron.

## DELETE puede eliminar varias filas a la vez

-- Eliminar todas las ventas por debajo de 145000DELETE FROM ventasWHERE precio_venta < 145000;

id_venta

precio_venta (antes)

¿se elimina?

1

142000

Sí

2

148000

No

3

205000

No

4

133000

Sí

5

141000

Sí

De las 5 ventas de AutoPrisma, 3 cumplen la condición y se eliminan; las otras 2 (con precio_venta de 148000 y 205000) permanecen intactas.

Ejemplo cotidiano

Es como depurar un archivero: se revisa cada carpeta contra un criterio (¿tiene más de 5 años? ¿pertenece a un cliente dado de baja?) y se retiran del archivero solo las que cumplen — las demás se quedan donde están.

## Si el WHERE no coincide con ninguna fila

Igual que con UPDATE, un DELETE cuyo WHERE no coincide con ninguna fila no es un error: el motor reporta '0 filas eliminadas' y la tabla queda intacta.

Error común

Confundir DELETE con DROP o TRUNCATE (tema 4.3.2): DELETE elimina FILAS (la tabla sigue existiendo, vacía o no); DROP elimina la TABLA completa (estructura incluida).

Buena práctica

Igual que con UPDATE (Lección 4.2), antes de ejecutar un DELETE con una condición, correr primero el SELECT equivalente con el mismo WHERE para confirmar qué filas se eliminarían.

Listo para la certificación

El objetivo ITS 4.3 se centra en DELETE de una sola tabla con WHERE. Practica leer una sentencia DELETE y predecir, sin ejecutarla, cuántas y cuáles filas desaparecerían.
