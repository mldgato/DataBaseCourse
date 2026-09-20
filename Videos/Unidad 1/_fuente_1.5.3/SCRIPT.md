[curious] Tu tabla ya tiene un valor por celda. ¿Está lista? Todavía no necesariamente. Puede tener otro problema más sutil: una columna que depende solo de una parte de la clave. Bienvenido a la segunda forma normal.

[warmly] Una tabla está en segunda forma normal cuando ya cumple la primera y, además, cada columna que no es clave depende de la clave primaria completa, no solo de una parte de ella.

Y ojo: esta regla solo tiene sentido cuando la clave primaria es compuesta, es decir, formada por varias columnas. Si una columna depende solo de una parte de esa clave, hay una dependencia parcial, y hay que eliminarla.

Veamos un ejemplo en AutoPrisma. Tenemos una tabla de detalle de venta, con clave compuesta: el número de venta más el número de vehículo. Sus columnas son: modelo del vehículo, y cantidad. En la venta uno, el vehículo uno es un Corolla, cantidad uno. En la misma venta, el vehículo siete es un Sentra, cantidad dos. Y en la venta dos, vuelve a aparecer el vehículo uno: otra vez un Corolla, cantidad uno.

[warmly] Fíjate en la columna modelo. ¿De qué depende realmente? Solo del vehículo, no de la venta. El modelo del vehículo uno siempre es Corolla, sin importar en qué venta aparezca. Es una dependencia parcial: depende de solo una parte de la clave. Por eso el dato se repite, y puede volverse inconsistente. Si un día corriges el nombre del modelo en una fila y olvidas la otra, la tabla se contradice.

La solución es mover esa columna a su propia tabla. El modelo pertenece a la tabla de vehículos, donde el número de vehículo sí es la clave primaria completa. Se elimina de la tabla de detalle, que queda solo con lo que depende de toda la clave, como la cantidad. Porque la cantidad sí depende de las dos cosas: de qué venta se trata, y de qué vehículo.

Una regla práctica para recordar: si la clave es compuesta, y una columna se puede determinar conociendo solo una parte de la clave, esa columna está en el lugar equivocado. Muévela a la tabla donde esa parte sea la clave primaria completa. Esto es igual en MySQL, SQL Server y Oracle.

[softly] En el siguiente tema veremos la tercera forma normal, que elimina otro tipo de dependencia.
