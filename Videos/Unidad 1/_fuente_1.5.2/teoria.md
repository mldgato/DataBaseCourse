# 1.5.2 Primera Forma Normal (1FN): eliminar grupos repetidos

Una tabla está en Primera Forma Normal (1FN) cuando cumple tres condiciones: cada celda contiene un solo valor (atomicidad), no hay grupos de datos repetidos, y cada fila es única (tiene clave primaria).

## El problema: varios valores en una celda

Observa esta tabla de pedidos, que guarda varios productos en una sola celda:

id_pedido

cliente

productos

1

María Gómez

Corolla, Llantas, Seguro

2

Luis Toc

Civic, Alarma

La columna productos viola la 1FN: guarda una lista. No se puede buscar fácilmente "todos los pedidos con Seguro", ni contar productos, ni relacionarlos. Lo mismo ocurre con los llamados grupos repetidos, como tener columnas producto1, producto2, producto3.

## La solución: un valor por celda, una fila por dato

Se coloca un producto por fila (normalmente en una tabla de detalle), de modo que cada celda tenga un único valor:

id_pedido

producto

1

Corolla

1

Llantas

1

Seguro

2

Civic

2

Alarma

Buena práctica

Si te encuentras separando valores con comas dentro de una celda, o numerando columnas (tel1, tel2…), es señal de que falta la 1FN: esos datos deben ir en filas separadas, cada uno en su propia celda.
