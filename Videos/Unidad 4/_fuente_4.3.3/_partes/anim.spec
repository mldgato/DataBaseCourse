S 1 "x"
E a1 "una clave foránea" y
E a2 "delete respeta esa" xr
S 2 "veamos el caso bloqueado"
E code2 "la sucursal uno" y
E b1 "si escribes delete" xl
E b2 "todavía hay filas" chip
E b3 "si lo permitiera" xr
S 3 "la solución no es"
E c1 "eliminar primero las filas" xl
E c2 "o reasignar" xl
S 4 "veamos el primer camino"
E code4 "primero delete from ventas" y
E d1 "primero delete from ventas" xl
E d2 "segundo delete from vehículos" xl
E d3 "tercero delete from empleados" xl
E d4 "y al final ahora" xl
S 5 "el orden importa"
E e1 "primero la tabla más nieta" xl
E e2 "después las hijas" xl
E e3 "y al final la abuela" xr
E e4 "es exactamente al revés" xr
S 6 "es como cerrar una sucursal"
E f1 "es como cerrar" y
E f1d "primero los reubicas" y
S 7 "una mención"
E g1 "sql server permite declarar" y
E g1d "es una decisión" y
E g2 "y en un motor real" chip
S 8 "un error común es suponer"
E h1 "un error común es suponer" y
E h1d "uno bloqueado por" y
E h2 "y una buena práctica" y
E h2d "si el resultado es" y
S 9 "en resumen no puedes"
E i1 "no puedes eliminar" chip
E i2 "elimina primero a" chip
E i3 "en la siguiente" xr
