# 1.6.1 Respaldos (backup) y restauración (restore)

Los datos son, muchas veces, el activo más valioso de una organización. Un fallo de hardware, un error humano o un ataque pueden destruirlos en segundos. La primera medida de protección es siempre la misma: tener copias.

## ¿Qué es un respaldo?

Un respaldo (o *backup*) es una copia de la base de datos guardada aparte, que permite recuperar la información si el original se daña o se pierde. La restauración (o *restore*) es el proceso inverso: volver a poner los datos a partir de un respaldo.

Ejemplo cotidiano

Es como hacer una copia de las fotos del teléfono en la nube. Si pierdes el teléfono, no pierdes las fotos: las restauras desde la copia. Sin respaldo, la pérdida es definitiva.

## Tipos de respaldo

No todos los respaldos copian lo mismo. El examen de certificación distingue con precisión estos tres tipos, y confundirlos es un error frecuente:

Tipo

Qué copia exactamente

Costo / velocidad

Respaldo completo (full)

TODOS los datos de la base de datos en ese momento.

El más lento y pesado; es la base de la que parten los demás.

Respaldo diferencial

Solo lo que cambió DESPUÉS del último respaldo completo (no desde el último respaldo de cualquier tipo).

Más rápido que el completo; crece con el tiempo hasta el siguiente completo.

Respaldo del registro de transacciones (transaction log)

Únicamente las transacciones ocurridas desde el último respaldo del registro — NO todos los datos.

El más ligero y frecuente; permite restaurar hasta un punto exacto en el tiempo.

Una variante cercana a la diferencial es el respaldo incremental, que copia lo que cambió desde el último respaldo de cualquier tipo (no siempre desde el último completo) — por eso un diferencial y un incremental no son sinónimos exactos, aunque ambos sean 'más chicos que un completo'.

- Frecuencia: cuanto más críticos los datos, más seguido se respalda.

- Regla 3-2-1: al menos 3 copias, en 2 medios distintos, con 1 fuera del sitio.

Error común

Pensar que el respaldo del registro de transacciones cubre 'todos los datos' (como el completo) o que el diferencial copia lo cambiado desde el último respaldo de CUALQUIER tipo. En realidad: el registro de transacciones solo guarda las transacciones desde el último respaldo del registro, y el diferencial se mide siempre contra el último respaldo COMPLETO, no contra el último respaldo de cualquier tipo. Además, nunca probar la restauración es igual de riesgoso: un respaldo que no se puede restaurar no sirve de nada.

Listo para la certificación

El objetivo ITS 1.6 pide identificar medidas de protección de datos: respaldo y restauración, mínimo privilegio, GRANT/REVOKE, roles, cifrado/hashing/enmascaramiento y auditoría. Sobre respaldos en particular, el examen suele plantear afirmaciones Verdadero/Falso que solo se resuelven distinguiendo bien completo, diferencial y registro de transacciones — no basta con saber que 'existen los respaldos'.
