[curious] Hasta la Unidad tres, todas las consultas leían datos que ya existían en AutoPrisma. Ahora aprenderás a modificarlos: agregarlos, cambiarlos y quitarlos. Eso se llama DML, lenguaje de manipulación de datos, en contraste con el DDL, que crea y modifica la estructura de las tablas, no sus filas. La primera operación es INSERT: agregar una fila nueva a una tabla que ya existe.

[warmly] La sintaxis es: INSERT INTO, el nombre de la tabla, y entre paréntesis la lista de columnas. Luego VALUES, y entre paréntesis la lista de valores. Las dos listas se corresponden en el mismo orden: el primer valor va a la primera columna, el segundo a la segunda, y así sucesivamente.

Por ejemplo, agregar una cuarta sucursal. INSERT INTO sucursales, con las columnas identificador, nombre y ciudad, VALUES cuatro, AutoPrisma Oriente, Zacapa. La tabla tenía tres filas, y ahora tiene cuatro. El motor lo confirma con un aviso: una fila afectada.

La lista de columnas es opcional. Si la omites, SQL asume que los valores vienen en el orden en que se creó la tabla. Pero es arriesgado. Un error común: omitirla y olvidar el orden exacto, o que alguien agregó una columna con ALTER TABLE. No hay error de sintaxis: los datos simplemente quedan en la columna equivocada, sin ningún aviso. Por eso, casi siempre conviene escribir la lista de columnas explícitamente.

[warmly] También puedes insertar varias filas en un solo INSERT, separando cada grupo de valores con una coma. Por ejemplo, dos empleados nuevos: Gloria Pu en la sucursal uno, y Hugo Xol en la tres, en una sola sentencia. El motor confirma: dos filas afectadas. Es más claro y, en un motor real, mucho más rápido que un INSERT por cada fila.

Y no es obligatorio dar valor para todas las columnas. Las que no mencionas quedan en NULL, siempre que la tabla lo permita. Si insertamos a Pedro Ical, de Chiquimula, sin indicar el correo electrónico, ese campo queda en NULL. Es como un formulario con campos opcionales: si no llenas el teléfono, el sistema lo guarda vacío, a menos que sea obligatorio. Las columnas obligatorias, las NOT NULL, las veremos en el tercer tema de esta lección.

[softly] En resumen, INSERT INTO VALUES agrega filas: con la lista de columnas, una o varias filas, y las columnas omitidas quedan en NULL. En el siguiente tema aprenderás a insertar filas copiándolas desde otra consulta.
