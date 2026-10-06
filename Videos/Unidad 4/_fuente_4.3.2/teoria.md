# 4.3.2 DELETE vs. TRUNCATE vs. DROP

Tres sentencias distintas eliminan datos en SQL, y es fácil confundirlas porque las tres 'quitan cosas' — pero actúan a niveles completamente diferentes: filas, todos los datos, o la tabla entera.

## Comparación

Sentencia

Qué elimina

Admite WHERE

¿La tabla sigue existiendo?

Tipo

DELETE FROM tabla [WHERE...]

Filas específicas (o todas, sin WHERE)

Sí

Sí, con las filas que quedaron

DML

TRUNCATE TABLE tabla

TODAS las filas de una vez

No

Sí, vacía

DDL

DROP TABLE tabla

La tabla completa (filas + estructura)

No

No — deja de existir

DDL

DELETE es DML (modifica datos) precisamente porque puede filtrar con WHERE, fila por fila, sin tocar la estructura. TRUNCATE y DROP son DDL (Lección 2.1): TRUNCATE vacía la tabla de un solo golpe (sin poder elegir filas), DROP la elimina por completo, estructura incluida — después de un DROP, ni siquiera se puede hacer SELECT * FROM tabla, porque la tabla ya no existe.

DELETE FROM ventas WHERE precio_venta < 145000;  -- quita solo algunas filasTRUNCATE TABLE ventas;                            -- vacía TODA la tabla, la tabla sigue existiendoDROP TABLE ventas;                                -- elimina la tabla por completo

## ¿Cuándo usar cada una?

Necesito...

Uso

Quitar solo algunas filas que cumplen una condición

DELETE ... WHERE

Vaciar toda la tabla, pero conservarla para seguir usándola

TRUNCATE TABLE

Eliminar la tabla por completo (ya no se necesita ni la estructura)

DROP TABLE

Ejemplo cotidiano

DELETE es sacar algunas carpetas específicas de un archivero; TRUNCATE es vaciar el archivero completo pero dejarlo en su lugar, listo para volver a usarse; DROP es deshacerse del archivero entero.

## Diferencia práctica adicional: velocidad e integridad referencial

Sobre una tabla real muy grande, TRUNCATE suele ser mucho más rápido que un DELETE sin WHERE (que técnicamente también elimina todas las filas), porque TRUNCATE no revisa fila por fila — de ahí que el objetivo ITS lo trate como una alternativa cuando se necesita vaciar TODA una tabla, no solo un subconjunto. En este simulador didáctico, ambas operaciones tienen el mismo costo (no hay diferencia de rendimiento real que demostrar), pero SÍ comparten una restricción real: ninguna de las dos puede completarse si otra tabla todavía tiene filas que referencian, por clave foránea, las filas que se intentan quitar — tema que se profundiza en 4.3.3.

Error común

Usar DROP TABLE cuando en realidad se quería vaciar la tabla (TRUNCATE) o quitar solo algunas filas (DELETE). DROP es irreversible en un sentido adicional: hay que volver a crear la tabla entera con CREATE TABLE (Lección 2.1) para recuperar la estructura.

Buena práctica

Si la duda es 'quiero vaciar la tabla pero seguir usándola', la respuesta casi siempre es TRUNCATE, no DROP + CREATE TABLE de nuevo — es más simple y no arriesga perder restricciones (PK, FK, NOT NULL) que había que volver a declarar.

Listo para la certificación

El objetivo ITS 4.3 espera que se distinga con claridad DELETE (DML, con WHERE, elimina filas) de TRUNCATE y DROP (DDL, sin WHERE, actúan sobre toda la tabla o la tabla misma).
