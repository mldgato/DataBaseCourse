# Manifiesto de subida — Contenido HTML a smartc3.co (Unidades 1, 2 y 3.1)

Generado el 2026-09-10. Sirve para ejecutar el flujo del `CLAUDE.md` §5c (editor Monaco, "Allow html styles") sin tener que volver a mapear árbol ↔ archivo local. Ejecutar en orden: Unidad → Lección → nodos en el orden listado (Introducción primero, luego los temas 1, 2, 3...).

**Contexto importante:** las Unidades 1 (42 nodos) y 2 (21 nodos) ya estaban subidas a la plataforma desde el 2026-09-05, pero con el diseño VIEJO (navy `#1f3864`/steel `#2e5496`, sin fondo de cuadrícula, sin Helvetica). El 2026-09-10 se rediseñaron los 87 archivos locales (nueva paleta azul, tipografía Helvetica, fondo de cuadrícula, moneda en `$`) — así que subir estos 63 nodos ahora es un **REEMPLAZO** (sobrescribir lo que ya está), no una subida nueva. Los 12 nodos de la Unidad 3 / Lección 3.1 nunca se han subido — para esos sí es la **primera subida**.

- **Total de nodos a subir/reemplazar: 75** (63 reemplazo + 12 nuevos).
- **NO subir los archivos `... - Resumen.html`** — no existe nodo para ellos en el árbol (regla ya vigente, confirmada de nuevo aquí).
- Cada nodo de introducción se llama **"X.Y Descripción"** en el árbol de la plataforma, no "Introducción" — corresponde a `Lección X.Y - Introducción.html`.
- Los nombres de los nodos de tema en el árbol pueden no coincidir palabra por palabra con el nombre del archivo local (el árbol usa el título largo del Temario, el archivo usa un nombre corto) — **emparejar por el número X.Y.Z que aparece al inicio del nombre del nodo, no por el texto completo**.
- Antes de pegar en cada nodo: confirmar con una captura que el título de la pantalla dice el tema correcto (bug conocido: el editor a veces muestra contenido del tema anterior — nunca hay que fiarse de lo que se ve, siempre reemplazo total con `model.setValue(...)`).

## Plantilla de script (igual que CLAUDE.md §5c)

```js
var newVal = "...HTML EXACTO del archivo local, con \" y \n escapados...";
var cbs = Array.from(document.querySelectorAll('input[type=checkbox]')).filter(function(el){var r=el.getBoundingClientRect();return r.width>0&&r.height>0;});
if (cbs[0] && !cbs[0].checked) cbs[0].click();
await new Promise(function(r){setTimeout(r,600);});
var editors = window.monaco.editor.getEditors();
var model = editors[0].getModel();
model.setValue(newVal);
await new Promise(function(r){setTimeout(r,300);});
var btns = Array.from(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim().toUpperCase()==='SAVE';});
btns[btns.length-1].click();
"done"
```

## Unidad I — Diseño de Bases de Datos (`Unidad 1 - Diseño de Bases de Datos/Contenido HTML/`) — REEMPLAZO, 42 nodos

### Lección 1.0 — Introducción a las bases de datos (7)
- [ ] Lección 1.0 - Introducción.html
- [ ] 1.0.1 Datos frente a información.html
- [ ] 1.0.2 De la hoja de cálculo a la base de datos.html
- [ ] 1.0.3 Tipos de bases de datos.html
- [ ] 1.0.4 El DBMS y el modelo cliente-servidor.html
- [ ] 1.0.5 Familias de comandos SQL.html
- [ ] 1.0.6 Preparar el entorno de práctica.html

### Lección 1.1 — Diseñar tablas (5)
- [ ] Lección 1.1 - Introducción.html
- [ ] 1.1.1 Entidades.html
- [ ] 1.1.2 Registros y filas.html
- [ ] 1.1.3 Campos y columnas.html
- [ ] 1.1.4 Taller de diseño.html

### Lección 1.2 — Claves primarias (5)
- [ ] Lección 1.2 - Introducción.html
- [ ] 1.2.1 Clave primaria.html
- [ ] 1.2.2 Claves naturales y sustitutas.html
- [ ] 1.2.3 Claves compuestas.html
- [ ] 1.2.4 Elegir la clave primaria.html

### Lección 1.3 — Tipos de datos (7)
- [ ] Lección 1.3 - Introducción.html
- [ ] 1.3.1 Qué son los tipos de datos.html
- [ ] 1.3.2 Tipos de texto.html
- [ ] 1.3.3 Tipos numéricos.html
- [ ] 1.3.4 Fecha y hora.html
- [ ] 1.3.5 Valores booleanos.html
- [ ] 1.3.6 Elegir el tipo de dato.html

### Lección 1.4 — Relaciones (5)
- [ ] Lección 1.4 - Introducción.html
- [ ] 1.4.1 Claves foráneas.html
- [ ] 1.4.2 Tipos de relación.html
- [ ] 1.4.3 Diagramas entidad-relación (ERD).html
- [ ] 1.4.4 Integridad referencial.html

### Lección 1.5 — Normalización (6)
- [ ] Lección 1.5 - Introducción.html
- [ ] 1.5.1 Por qué normalizar.html
- [ ] 1.5.2 Primera Forma Normal (1FN).html
- [ ] 1.5.3 Segunda Forma Normal (2FN).html
- [ ] 1.5.4 Tercera Forma Normal (3FN).html
- [ ] 1.5.5 Taller de normalización.html

### Lección 1.6 — Protección de datos (7)
- [ ] Lección 1.6 - Introducción.html
- [ ] 1.6.1 Respaldos y restauración.html
- [ ] 1.6.2 Principio de mínimo privilegio.html
- [ ] 1.6.3 GRANT, WITH GRANT OPTION y REVOKE.html
- [ ] 1.6.4 Roles.html
- [ ] 1.6.5 Cifrado, hashing y enmascaramiento.html
- [ ] 1.6.6 Auditoría.html

## Unidad II — Gestión de Objetos con DDL (`Unidad 2 - Gestión de Objetos con DDL/Contenido HTML/`) — REEMPLAZO, 21 nodos

### Lección 2.1 — CREATE, ALTER y DROP de tablas (6)
- [ ] Lección 2.1 - Introducción.html
- [ ] 2.1.1 CREATE TABLE con sintaxis ANSI SQL.html
- [ ] 2.1.2 NULL frente a NOT NULL.html
- [ ] 2.1.3 ALTER TABLE- agregar, modificar y eliminar columnas.html
- [ ] 2.1.4 DROP TABLE, TRUNCATE y DELETE.html
- [ ] 2.1.5 Claves y restricciones al crear la tabla.html

### Lección 2.2 — Vistas (5)
- [ ] Lección 2.2 - Introducción.html
- [ ] 2.2.1 ¿Qué es una vista y para qué sirve.html
- [ ] 2.2.2 CREATE VIEW.html
- [ ] 2.2.3 ALTER VIEW y DROP VIEW.html
- [ ] 2.2.4 Casos de uso- seguridad y simplificación.html

### Lección 2.3 — Procedimientos almacenados y funciones (5)
- [ ] Lección 2.3 - Introducción.html
- [ ] 2.3.1 ¿Qué son y por qué usarlos.html
- [ ] 2.3.2 Parámetros de entrada y de salida.html
- [ ] 2.3.3 Valores de retorno.html
- [ ] 2.3.4 Procedimiento vs. función- cuándo usar cada uno.html

### Lección 2.4 — Índices clustered y non-clustered (5)
- [ ] Lección 2.4 - Introducción.html
- [ ] 2.4.1 ¿Qué es un índice y por qué acelera las búsquedas.html
- [ ] 2.4.2 Índice clustered.html
- [ ] 2.4.3 Índice non-clustered.html
- [ ] 2.4.4 Cuándo usar cada uno y sintaxis CREATE INDEX.html

## Unidad III — Recuperación de Datos (`Unidad 3 - Recuperación de Datos/Contenido HTML/`) — PRIMERA SUBIDA, 12 nodos

### Lección 3.1 — Consultas SELECT y combinación de tablas (12)
- [ ] Lección 3.1 - Introducción.html
- [ ] 3.1.1 SELECT básico- columnas y todas.html
- [ ] 3.1.2 Alias de columna y columnas calculadas.html
- [ ] 3.1.3 Concatenación- operador + y CONCAT.html
- [ ] 3.1.4 DISTINCT- eliminar duplicados.html
- [ ] 3.1.5 NULLIF.html
- [ ] 3.1.6 INNER JOIN.html
- [ ] 3.1.7 LEFT JOIN y RIGHT JOIN.html
- [ ] 3.1.8 FULL OUTER JOIN.html
- [ ] 3.1.9 CROSS JOIN.html
- [ ] 3.1.10 Self join.html
- [ ] 3.1.11 Combinar resultados- UNION e INTERSECT.html

## Verificación al terminar cada lección
Navegar a otro tema y regresar al que se acaba de guardar — si el HTML mostrado coincide con el archivo local, quedó bien guardado (bug conocido del editor, ver arriba).
