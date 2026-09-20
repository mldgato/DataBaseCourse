[curious] Si la entidad es la clase de cosa, el concepto vehículo, ¿cómo llamamos a una cosa concreta de esa clase? Por ejemplo, ese Toyota Corolla del año dos mil veintidós, con su precio y su sucursal. A eso se le llama un registro.

[warmly] Un registro, o fila, representa una única instancia de la entidad y contiene todos sus datos. En una tabla, cada registro ocupa una fila. Mira la tabla vehículos de AutoPrisma. La primera fila describe un Toyota Corolla del dos mil veintidós. La segunda, un Toyota Hilux del dos mil veintitrés. Y la tercera, un Honda Civic del dos mil veintiuno. Cada fila es un vehículo específico del inventario. Si AutoPrisma tiene ocho vehículos en inventario, la tabla tendrá ocho filas: un registro por cada uno.

Ahora, dos ideas importantes sobre las filas. La primera: las filas no tienen un orden garantizado. Aunque en pantalla las veas en cierto orden, la base de datos no garantiza ninguno por defecto. Por eso no se dice "la tercera fila". Para referirse a un registro concreto se usa su clave primaria, que veremos en la siguiente lección. Y si quieres un orden específico al consultar, lo pides explícitamente con ORDER BY, que estudiaremos en la unidad tres.

[warmly] La segunda idea: cada fila es un registro completo. Una fila reúne, en un solo lugar, todos los datos de esa instancia. No se parte un vehículo en dos filas, ni se guardan dos vehículos en la misma fila. Esta correspondencia, una cosa igual a una fila, es la base de la integridad de los datos.

Y un detalle sobre el vocabulario: registro, fila, record, row y tupla se usan como equivalentes. En este curso usaremos sobre todo registro y fila.

[softly] En el siguiente tema veremos las columnas: los campos que describen cada registro.
