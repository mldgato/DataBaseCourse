# CLAUDE.md — Guía maestra de producción del curso

> Este archivo lo lee Claude Code automáticamente al abrir una sesión en esta carpeta.
> Sirve para que **cualquier instancia nueva del chat** continúe el curso con el mismo estándar,
> aunque se haya comprimido el contexto. Si algo aquí contradice una instrucción nueva del usuario,
> gana la instrucción del usuario (y conviene actualizar este archivo).

---

## 1. El proyecto en una frase

Curso **"Fundamentos de Bases de Datos"** para la certificación **IT Specialist — Databases (ITS201, Certiport)**, sucesora del MTA 98-364. Duración **máx. 40 horas**. SQL en **ANSI SQL** (neutro entre MySQL / SQL Server / Oracle). **Escenario único de TODOS los ejemplos: la concesionaria "AutoPrisma"** (prohibido usar la palabra "nova" en cualquier parte).

Estructura pedagógica: **Unidades** (= los 5 dominios oficiales) → **Lecciones** (= sub-objetivos oficiales, + alguna lección de "apoyo") → **Temas** (unidad mínima; cada tema tiene una actividad interactiva y preguntas).

---

## 2. Archivos de referencia (en esta carpeta)

- **`ITS OD 201 Databases 0525.pdf`** — objetivos oficiales (5 dominios, 19 sub-objetivos). Fuente de verdad del examen.
- **`218759776-...MTA-98-364.pdf`** — libro antiguo (160 páginas, sin TOC embebido); cantera de contenido a reescribir (no copiar literal). **Consulta OBLIGATORIA antes de escribir cada `leccionXY.js`** (decisión del usuario, 2026-09-03): busca y lee con `fitz` las páginas de la lección MTA correspondiente (mapeo abajo) y úsalas como referencia de contenido/orden pedagógico y ejemplos a adaptar — nunca copiar literal; siempre reescribir con el escenario AutoPrisma, en ANSI SQL, y acoplado al sub-objetivo ITS vigente (que puede no coincidir 1:1 con el objetivo MTA original). No existe (ni hace falta crear) una versión `.md` del libro: se consulta el PDF directamente, sección por sección, cada vez que se necesita.

  **Mapeo aproximado MTA → ITS** (páginas en índice `fitz` 0-based; el libro no tiene divisiones más finas que "Lección N", así que dentro de cada rango hay que ubicar el sub-tema por el título de sección):
  | Lección MTA (páginas) | Contenido MTA | Unidad/Lección ITS relacionada |
  |---|---|---|
  | Lección 1 (20–45) | Tipos de BD (plana/jerárquica/relacional), hojas de cálculo vs. tablas, SQL Server Management Studio, DML, **DDL: USE/CREATE/GO/ALTER/DROP/TRUNCATE/DELETE**, tablas del sistema | U1.0 (intro), **U2.1** (CREATE/ALTER/DROP) |
  | Lección 2 (46–73) | Tipos de datos, crear y usar tablas, **vistas**, **procedimientos almacenados y funciones** | U1.3 (tipos de datos), **U2.2** (vistas), **U2.3** (procedimientos/funciones) |
  | Lección 3 (74–95) | Consultas SELECT y joins, INSERT, UPDATE, DELETE, integridad referencial | **U3.1–3.2** (recuperación), **U4.1–4.3** (DML) |
  | Lección 4 (96–125) | Normalización (1FN–4FN), claves principales/externas/compuestas, **índices agrupados y no agrupados** | U1.4 (relaciones/claves), U1.5 (normalización), **U2.4** (índices) |
  | Lección 5 (126–153) | Seguridad de bases de datos, cuentas/roles, respaldos y restauración | U1.6 (protección de datos) |

  Ejemplo de consulta puntual: `python3 -c "import fitz; d=fitz.open('218759776-...pdf'); print(d[47].get_text())"` para leer una página concreta, o iterar el rango de la lección buscando el título de sección con `re.search`.
- **`Temario-Curso-ITS-Databases.md`** y **`.docx`** — TEMARIO COMPLETO (todas las unidades/lecciones/temas). **Léelo para el mapa del curso.**
- **`Nueva documentación/Xperienceed_HTML_Task_Content_Manager_Guide_ES.docx`** + **`task.html`** — contrato técnico de la plataforma (ver §7).
- **`Matriz_Trazabilidad_AutoPrisma.xlsx`** — matriz de trazabilidad NUESTRA. **`Matriz_Trazabilidad_ITS.xlsx`** — la de un compañero (cubre los 19 objetivos oficiales; lo único que le falta frente a nuestro plan son los fundamentos de la Lección 1.0, que no son objetivos oficiales).

Para leer PDFs: `python3` con `fitz` (pymupdf). Para .docx: `zipfile` + regex sobre `word/document.xml`. Para .xlsx: `openpyxl` (`pip3 install openpyxl`). **No hay LibreOffice/pandoc/pdftotext.**

---

## 3. Estructura de carpetas

```
Curso ITS Base de Datos/
├── CLAUDE.md                     ← este archivo
├── Temario-Curso-ITS-Databases.(md|docx)
├── Matriz_Trazabilidad_*.xlsx
├── Nueva documentación/          ← guía Xperienceed + task.html de ejemplo
├── _fuente-assets/               ← runtime de las actividades (CSS/JS compartido) + build_single.py
│   ├── estilos.css  deck.js  quiz.js  sql-ui.js  motor-sql.js  datos.js  xperienceed.js
│   └── build_single.py
├── _generadores/                 ← generadores de los Word (Node + docx) y plantillas
│   ├── lib-leccion.js  lib-preguntas.js  build_single.py
│   ├── lib-leccion-html.js  docx2html.py   ← versión HTML del contenido (§5b)
│   ├── PLANTILLA-leccion.js  PLANTILLA-preguntas.js  proyectoN.js
│   └── node_modules/  (docx; crear con `npm install docx`)
└── Unidad N - Nombre/
    ├── Teoría/         → Lección X.Y - Título.docx
    ├── Contenido HTML/ → "Lección X.Y - Título.html"  (fragmento HTML de la teoría, §5b)
    ├── Preguntas/      → Lección X.Y - Preguntas.docx
    ├── Actividades/    → "X.Y.Z Título.html"  (UN archivo único por tema)
    └── Proyecto/       → enunciado .docx + arranque.sql + solucion.sql (§3b)
```

---

## 3b. Proyecto integrador por unidad (decisión del usuario)

Cada unidad cierra con **un proyecto INDEPENDIENTE** (autoconclusivo, no evolutivo) que se trabaja en **MySQL 8.x real** (no el simulador). Cada proyecto usa un **escenario NUEVO** distinto de AutoPrisma (para que el alumno aplique, no copie). Va en `Unidad N .../Proyecto/`. Entregables que produzco: **enunciado en Word** (escenario, tareas por objetivo, entregables, **rúbrica /100**, y **apéndice "Cómo usar MySQL"**), **`arranque.sql`** (andamiaje guiado con bloques `TODO` que el alumno completa; la parte no comentada debe ejecutar sin errores) y **`solucion.sql`** (referencia docente completa). Generador del Word: `_generadores/proyectoN.js` (usa `pack`+`el` de `lib-leccion.js`). Notas MySQL vs ANSI a incluir: `AUTO_INCREMENT`, `ENGINE=InnoDB` (para FK), `BOOLEAN`=`TINYINT(1)`, `utf8mb4`, roles con `CREATE ROLE`/`GRANT rol TO user`/`SET DEFAULT ROLE`, respaldo con `mysqldump`. **Unidad 1: proyecto "Clínica Vitalis" ya hecho.**

## 4. Tres entregables por lección

1. **Teoría** → un Word por lección en `Unidad N .../Teoría/`.
2. **Preguntas** → un Word por lección en `Unidad N .../Preguntas/`.
3. **Actividades** → un `.html` autocontenido por tema en `Unidad N .../Actividades/`.

---

## 5. Estándar de TEORÍA (Word)

- **EXTENSO** (~40–50k caracteres por lección). **SIN emojis.** Estilo sobrio navy (`1F3864`) / steel (`2E5496`).
- **Inicio de cada lección** (lo arma `head()` con el `meta`): **Descripción de la lección** (`meta.intro`), **Objetivos generales** (`meta.objectives`) y **Palabras clave** (`meta.keywords`, tabla término→significado). NO poner "Términos clave" ni "Preguntas de repaso" al final.
- **Por cada tema:** varios párrafos de explicación (el "por qué", no solo el "qué"), **ejemplo trabajado con AutoPrisma**, **tabla comparativa** y/o **bloque de código SQL**, y recuadros de **"Error común"**, **"Buena práctica"** y **"Listo para la certificación"**.
- Cierra con **"Resumen de la lección"**.
- **Generar con `_generadores/lib-leccion.js`.** Copia `PLANTILLA-leccion.js` → `leccionXY.js`, rellena y ejecuta:
  ```bash
  cd _generadores && npm install docx   # solo la primera vez
  node leccionXY.js "../Unidad N - .../Teoría/Lección X.Y - Título.docx"
  ```
- Verifica que quede sin emojis: extrae el texto y comprueba que no haya caracteres con code point > 0x2600.

## 5b. Versión HTML del contenido de teoría (para el editor de la plataforma)

Además del Word, **cada lección tiene una versión HTML de su contenido teórico**, que NO es una página web: son **fragmentos** sin `<html>`/`<head>`/`<body>`, para pegar en el editor HTML de la plataforma (es un TinyMCE; hay que activar la casilla **"Allow html styles"** para que respete los estilos).

**Estándar (decisión del usuario, 2026-09-03): DIVIDIDO POR TEMA, no un solo archivo por lección.** Así quedó ya la Unidad 1 (se tuvo que partir a mano porque originalmente se generaba un único fragmento por lección) y así se generan automáticamente todas las lecciones desde la 2.1 en adelante. Por cada lección, en `Contenido HTML/` van **N + 2 archivos**, donde N = nº de temas de la lección:
- `Lección X.Y - Introducción.html` → la cabecera: Descripción de la lección + Objetivos generales + Palabras clave.
- **un archivo por tema**, con **el mismo nombre de archivo (sin la extensión) que su actividad** en `Actividades/` (p. ej. `2.1.1 CREATE TABLE con sintaxis ANSI SQL.html`), para que Contenido HTML y Actividades siempre estén emparejados 1 a 1.
- `Lección X.Y - Resumen.html` → el cierre "Resumen de la lección".

Reglas de cada fragmento (igual en los tres tipos):
- **CSS EN LÍNEA en cada etiqueta** con el atributo `style`. NADA de `<style>`, hoja aparte ni JavaScript.
- Mismo look sobrio del Word: encabezados navy `#1f3864` / steel `#2e5496`, texto `#1e293b`, tablas con cabecera navy, recuadros con barra izquierda steel sobre `#eaf0f8`, bloque de código oscuro, código en línea con chip gris. **Sin emojis.**
- Mapeo de encabezados: título de tema (`el.h1`)→`<h2>` (SÍ se incluye en el archivo del tema, a diferencia de la versión de un solo fragmento); subtítulo (`el.h2`)→`<h3>`; sub-subtítulo (`el.h3`)→`<h4>`.
- El archivo de Introducción y el de cada tema empiezan sin nada de portada del Word (se omite el rótulo de unidad, título y línea de objetivo de la primera página).

**Cómo generarlo (recomendado, desde el Word ya hecho):**
```bash
cd _generadores
python3 docx2html.py --split "../Unidad N - .../Teoría/Lección X.Y - Título.docx" "../Unidad N - .../Contenido HTML" "X.Y"
```
`docx2html.py --split` lee el `.docx` (fuente autoritativa, así HTML y Word nunca se desincronizan), separa el contenido en cada encabezado de nivel de tema (`Heading1`), y para nombrar cada archivo de tema **lee la carpeta `Actividades/` hermana** (mismo Unidad N, ya debe existir con sus 5 —o N— actividades generadas primero) y empareja por orden; si el número de temas del `.docx` no coincide con el número de actividades en disco, el script imprime un `AVISO` — revísalo antes de dar la lección por terminada. Por eso el orden correcto es: generar primero las Actividades (paso 4 del checklist §10) y luego correr `docx2html.py --split` (o volver a correrlo si Actividades cambió después).

El modo de un solo fragmento sigue existiendo (`python3 docx2html.py "entrada.docx" "salida.html"`, sin `--split`) solo como utilidad de bajo nivel; **no lo uses como entregable final**, el estándar del curso es el modo `--split`. Alternativa desde el código fuente: `lib-leccion-html.js` (mismo API `el` que `lib-leccion.js` pero devuelve HTML) — úsalo solo si prefieres regenerar desde `leccionXY.js`.

## 6. Estándar de PREGUNTAS (Word)

- **2 a 5 preguntas POR TEMA** (según el contenido). **Siete tipos** (decisión del usuario, 2026-09-03: diversificar más allá de `mc`/`ms`/`cloze`, que dominaban ~60% de las preguntas del curso; `sort`/`match` se agregan desde la Lección 2.3 en adelante, `order`/`dragmatch` quedan listos desde la Lección 2.5/Unidad 3 en adelante — **no tocar las preguntas ya generadas de 1.0–2.4**):
  - **`mc`** — opción múltiple, 1 correcta.
  - **`ms`** — selección múltiple, varias correctas.
  - **`cloze`** — arrastrar y soltar palabras en un párrafo: huecos `{1}{2}...` + banco de palabras + línea de respuestas.
  - **`sort`** — clasificación: agrupar elementos en categorías (`cats:[...]`, `items:[{t,cat}]`). Reutiliza el widget `QuizSort` ya existente en `_fuente-assets/quiz.js` (usado desde antes en pasos de actividad, p. ej. 1.5 normalización).
  - **`match`** — emparejar elementos de dos columnas con **`<select>`** (`pairs:[{l,r}]`). Widget `QuizMatch`, mismo patrón que `QuizCloze`. No confundir con `dragmatch` (abajo): aquí no hay arrastre, es un desplegable por fila.
  - **`order`** (agregado 2026-09-03, a petición del usuario tras ver 2.3/2.4: quería un tipo de "ordenar pasos/secuencia" que no existía) — ordenar una secuencia **arrastrando y soltando** tarjetas verticales (Pointer Events, funciona con mouse y touch). `items:[...]` en el ORDEN CORRECTO; el widget `QuizOrder` los baraja al mostrarlos y evalúa leyendo el orden actual del DOM al comprobar.
  - **`dragmatch`** (agregado 2026-09-03, junto con `order`: el usuario aclaró que su idea original de "match" era justamente esto — arrastre real, no un `<select>`) — emparejar arrastrando: palabras sueltas (columna izquierda, `l`) se arrastran físicamente hacia su definición fija (columna derecha, `r`). Widget `QuizDragMatch`, con Pointer Events: la palabra se despega de su columna y se suelta sobre la definición correcta; si la casilla ya tenía otra palabra, esa vuelve a la bandeja. `match` (con `<select>`) sigue existiendo como alternativa más simple/accesible — se elige uno u otro según qué tan central sea la interacción de arrastre para el tema.
  - Mezclar tipos dentro de cada tema en vez de repetir el mismo tipo en las 2–5 preguntas.
- Clave de respuestas resaltada en verde. **SIN emojis.**
- **Generar con `_generadores/lib-preguntas.js`** (copia `PLANTILLA-preguntas.js` → `preguntasXY.js`).

---

## 7. Estándar de ACTIVIDADES (HTML) — Plataforma Xperienceed

**La plataforma es Xperienceed.** Carga cada actividad en un **iframe** y se comunica por `window.postMessage`. Cada actividad DEBE:

### 7.1 Formato: ARCHIVO ÚNICO autocontenido
- **UN solo `.html`** con el **CSS en `<style>`** y el **JS en `<script>`**, todo inline. **SIN carpeta `assets/`.** Nombre plano: `Unidad N .../Actividades/X.Y.Z Título.html` (si el título lleva `/`, sustitúyelo por `-` en el nombre de archivo).

### 7.2 Contrato Xperienceed (obligatorio)
- **Entrada** (plataforma → HTML): escuchar el evento `message`; aceptar `e.data` como objeto **o** cadena JSON (`JSON.parse`). Si `data.type === "html-task-start"`, leer `data.payload` y **restaurar** el estado (al menos el paso/`screen` y `completed`/`moduleCompleted`).
- **Salida** (HTML → plataforma), al pulsar Finalizar:
  ```js
  var result = { type: "html-task-result", payload: {
    score: { max: <n>, raw: <correctas> },
    list: [{ id: "its-bd-X.Y.Z", title: "Título", correct: "true"/"false", userResponse: "completed", attempt: 1 }]
  }};
  window.parent.postMessage(JSON.stringify(result), "*");
  ```
  **`correct` es STRING** ("true"/"false"), no booleano. Evitar envíos duplicados (bandera + botón deshabilitado).
- **Puntaje por desempeño**: `max` = nº de ejercicios evaluables; `raw` = correctos. Si no hay evaluables → completación (1/1).
- **Botón "Finalizar actividad"** en el ÚLTIMO paso.
- No depender del DOM de la página padre.

### 7.3 Diseño e interacción
- Look tipo **Tailwind** (paleta slate + acento índigo), **sin scroll de página**: formato "deck" de pasos que caben en pantalla, con Anterior/Siguiente y dots de progreso. Badge por tipo: `practica` (Práctica con datos, índigo) o `analogia` (Analogía / Taller, ámbar). Repaso mínimo al inicio; el resto de la teoría vive en el Word.

### 7.4 Runtime compartido (`_fuente-assets/`) — ya implementa todo el contrato
- `xperienceed.js` → global **`Xp`**: `Xp.init({id,title})`, `Xp.declare(id)`, `Xp.record(id,correcto)`, `Xp.finalizar()`, listener de `html-task-start`, banner de completado.
- `deck.js` → stepper; reporta el paso a `Xp` y crea el botón **Finalizar** en el último paso.
- `quiz.js` → **`QuizChoice(sel,{options:[{label,ok,fb}]})`**, **`QuizSort(sel,{items:[{label,cat}],cats:[{id,label}],hint})`**, **`QuizMulti(sel,{options:[{label,ok}],hint})`** (varias correctas), **`QuizCloze(sel,{paragraph,bank,answers,hint})`** (huecos `{1}{2}...` con `<select>` por banco de palabras), **`QuizMatch(sel,{pairs:[{l,r}],hint})`** (un `<select>` por elemento izquierdo, opciones = lado derecho), **`QuizOrder(sel,{items:[...orden correcto...],hint})`** (tarjetas verticales que se reordenan arrastrando con Pointer Events; evalúa leyendo el orden del DOM al comprobar) y **`QuizDragMatch(sel,{pairs:[{l,r}],hint})`** (palabras `l` arrastrables hacia definiciones fijas `r`, con Pointer Events — variante de emparejar con arrastre real, no `<select>`). Reportan a `Xp` usando el selector como id. `QuizMulti`/`QuizCloze` se agregaron el 2026-09-03 para el paso de "Evaluación" del §7.8; `QuizMatch` se agregó el mismo día para diversificar los tipos de pregunta desde la Lección 2.3 (§6); `QuizOrder`/`QuizDragMatch` se agregaron también el 2026-09-03, después de ver 2.3/2.4 terminadas, a petición del usuario (quería un tipo de "ordenar pasos" y una versión de "match" con arrastre real en vez de `<select>`) — ver §6 para el detalle de uso. **Nota de prueba:** `test_activity_smoke.js` no simula arrastre real (jsdom no calcula layout/`getBoundingClientRect`), así que para verificar la CORRECCIÓN de `order`/`dragmatch` (no solo que no truenen) hay que mover nodos del DOM directamente en el test (`list.appendChild(...)` en el orden correcto, o `slot.appendChild(chip)` en el slot correcto) y luego pulsar "Comprobar" — el widget lee el DOM al momento de comprobar, no un estado de arrastre en curso, así que esto valida la lógica de calificación igual de bien que un arrastre real.
- `sql-ui.js` → **`renderSchema(sel,tablas,meta)`**, **`makePlayground(sel,sqlInicial)`** (no evaluable), **`makeExercise(sel,{starter,solution,hint,orderSensitive})`** (evaluable), **`makeExerciseDDL`**, **`makeExerciseView`** y **`makeExerciseRoutine(sel,{starter,solution,hint,orderSensitive,baseDB})`** (agregado 2026-09-03 para la Lección 2.3: el alumno escribe en un solo textarea su `CREATE PROCEDURE`/`CREATE FUNCTION` seguido de una sentencia de prueba —`CALL ...` o `SELECT fn(...)`—, y se evalúa por el RESULTADO de esa última sentencia —resultSet + outParams para `CALL`, o el valor devuelto para una función—, igual criterio de "por resultado, no por texto" que `makeExerciseView`). Usa `SQLMini` + `AUTOPRISMA`.
- `motor-sql.js` → global **`SQLMini.execute(sql, db)`**: mini-motor SQL propio. Soporta SELECT con alias, INNER/LEFT/RIGHT/FULL/CROSS JOIN, WHERE (=,<>,<,>,<=,>=,AND,OR,NOT,IS NULL), ORDER BY, `*`, `t.*`. Cadenas en comilla simple. Errores en español. **Ampliado 2026-09-03 con PROCEDURE/FUNCTION/CALL** (decisión del usuario, para la Lección 2.3): `CREATE PROCEDURE nombre ([IN|OUT|INOUT] p TIPO, ...) BEGIN <sentencias> END`, `CREATE FUNCTION nombre ([IN] p TIPO, ...) RETURNS TIPO BEGIN <sentencias> END`, `DROP PROCEDURE|FUNCTION [IF EXISTS] nombre`, `CALL nombre(arg1, arg2, ...)` (argumentos: literales, o `@nombre` como placeholder para un parámetro OUT — no hay variables de sesión reales, el valor OUT se devuelve en `outParams` del resultado del CALL). Dentro del cuerpo `BEGIN...END` **solo se admiten SELECT y `SET out_param = <expr>`** (procedimientos) o **RETURN `<expr>`** (funciones) — sin IF/WHILE/variables locales en esta versión; alcanza para los sub-objetivos 2.3.1–2.3.4 (qué son, parámetros IN/OUT, valores de retorno, procedimiento vs función). `<expr>` puede ser una subconsulta escalar `(SELECT columna FROM tabla WHERE ...)` (se toma la primera fila/columna) o una expresión aritmética `+ - * /` con paréntesis sobre los parámetros del procedimiento/función — este parser aritmético es **nuevo y está completamente aislado** del `WHERE`/`SELECT` normal (no lo toca), para no arriesgar nada de lo ya construido en 1.0–2.2. Las funciones se invocan dentro de un `SELECT` normal como `SELECT fn(args) [AS alias] FROM tabla` (con argumentos columna o literal) o de forma independiente `SELECT fn(args)` (ahora **FROM es opcional** en `SELECT`, cambio aditivo que no afecta ningún SELECT con FROM ya existente). `cloneDB()` también clona `procedures`/`functions`. Probado con Node (motor) y jsdom (`makeExerciseRoutine`): casos correcto/equivalente-por-resultado/incorrecto/error de sintaxis, más regresión de SELECT+JOIN+WHERE y CREATE TABLE/VIEW clásicos.

  **Ampliado de nuevo 2026-09-03 para la Lección 3.1** (SELECT/JOINs — objetivo ITS 3.1 completo): a diferencia de la ampliación de 2.3 (que dejó el parser aritmético aislado, solo para el cuerpo de procedimientos/funciones), esta vez sí se tocó la gramática central de `SELECT`/`WHERE`/`ON`, porque el propio objetivo lo exige (columnas calculadas, concatenación). Es un cambio **aditivo y retrocompatible** (cualquier columna/literal simple sigue siendo una "expresión" trivial que se evalúa igual que antes) — verificado con una batería de 20 pruebas en Node que incluye regresión explícita de TODO lo construido hasta ahora (SELECT+JOIN clásicos, DDL de tabla, vistas, procedimientos, funciones, índices) más los casos nuevos. Se agregó:
  - **Columnas calculadas y aritmética** `+ - * /` con paréntesis, en el `SELECT` (p. ej. `precio * 1.16 AS precio_con_iva`) y también en `WHERE`/`ON` (p. ej. `WHERE precio * 0.9 > 100000`) — un solo parser de expresión escalar nuevo (`parseScalarExpr`/`evalScalar`, con `resolve()` para columnas) reemplaza el antiguo `parseVal`/`valOf` (que solo aceptaba literal o columna suelta) en ambos lugares. Sin alias, una columna calculada usa el nombre de respaldo `col1`, `col2`, ... (por eso el curso enseña usar siempre `AS`).
  - **Concatenación**: el operador `+` entre cadenas concatena (JS nativo); si CUALQUIER operando de `+`/`-`/`*`/`/` es `NULL`, el resultado es `NULL` (igual que ANSI SQL). **`CONCAT(a, b, ...)`** es distinto: trata `NULL` como cadena vacía (igual que en SQL Server) — contraste explícito que se enseña en el tema 3.1.3.
  - **`NULLIF(a, b)`**: regresa `NULL` si `a = b`, si no regresa `a`.
  - **`SELECT DISTINCT`**: se aplica al final, después de proyectar y de `ORDER BY` (quitar duplicados de una lista ya ordenada preserva el orden — simplificación válida para un simulador didáctico aunque no sea el orden de ejecución interno de un motor real).
  - **`UNION` / `UNION ALL` / `INTERSECT`**: nuevo punto de entrada público `executeSelect()` (el anterior, de un solo SELECT, se renombró a `executeSingleSelect()` internamente) detecta estas palabras clave a profundidad de paréntesis 0 y combina los resultados; `UNION` y `INTERSECT` eliminan duplicados, `UNION ALL` no. Exige el mismo número de columnas en todas las consultas combinadas (error amistoso si no). Como `executeSelect()` es también la función que resuelve vistas y subconsultas, una vista o un `RETURN (SELECT...)` de una función **puede** internamente usar `UNION`/`INTERSECT` sin trabajo adicional.
  - **Llamadas a función unificadas**: la vieja rama `kind:"func"` de la lista del `SELECT` (solo para funciones de usuario, con argumentos limitados a literal/columna) se eliminó y se reemplazó por la nueva expresión general, que además de funciones de usuario (`CREATE FUNCTION`) reconoce `CONCAT`/`NULLIF` como funciones integradas, con argumentos que pueden ser expresiones completas, no solo literales/columnas.
  - **Bug corregido de paso**: `t.*` (por ejemplo `SELECT v.* FROM vehiculos v`) estaba roto desde antes de esta sesión — el tokenizer separa `v.*` en dos tokens (`v.` + `*`) y el chequeo `idv.endsWith(".*")` original nunca podía ser verdadero, así que cualquier intento de usarlo lanzaba "Sobra texto al final de la consulta". Confirmado con `grep` que ninguna actividad ya construida (1.0–2.4) lo usaba, así que no hay ningún riesgo de regresión al corregirlo.
- `datos.js` → global **`AUTOPRISMA`** = `{schema, data}` (ver §8).
- En las actividades, los emojis **sí** están permitidos (a diferencia de los Word).

### 7.5 Cómo crear una actividad nueva (método recomendado: copiar plantilla)
La forma más fiable es **copiar una actividad existente del mismo tipo** y cambiar solo lo propio:
- Tipo con SQL (simulador): copiar **`Unidad 1 .../Actividades/1.1.2 Registros y filas.html`**.
- Tipo solo conceptual (quiz): copiar **`.../1.1.1 Entidades.html`**.
En la copia, cambia únicamente: el `<title>`, el breadcrumb del `.head`, el markup de los `.step`, el `window.Xp.init({id:"its-bd-X.Y.Z", title:"..."})` y el `<script>` de configuración final (los `QuizChoice`/`makeExercise`/etc.). **No toques los bloques `<style>`/`<script>` compartidos** (son idénticos en todas, provienen de `_fuente-assets/`).

### 7.6 Si cambia el DISEÑO o el CONTRATO (afecta a todas)
Edita `_fuente-assets/*` y re-genera. El inliner `_fuente-assets/build_single.py` (también en `_generadores/`) toma actividades en forma modular (`index.html` + `assets/`) y produce el `.html` único; su registro (slug/código/título) está dentro del script y hay que ampliarlo por lección. Si las modulares ya no existen, propaga el cambio re-inyectando los bloques compartidos en cada `.html` — para eso existe `_generadores/refresh_shared_blocks.py entrada.html salida.html` (agregado 2026-09-03 al construir 2.3): toma una actividad YA CONSTRUIDA (de cualquier lección anterior, como plantilla estructural) y reemplaza sus 3 bloques `<script>` de `motor-sql.js`/`sql-ui.js`/`quiz.js` embebidos por el contenido ACTUAL de `_fuente-assets/`, además de quitar cualquier paso de Evaluación ya inyectado (para dejar el archivo en estado "recién copiado" y poder correrle `inject_preguntas.py` normal después, como si fuera nuevo). No toca `<style>`, `xperienceed.js`, `datos.js` ni `deck.js`. Es el paso obligatorio, al copiar una plantilla de una lección anterior (§7.5), cada vez que el motor/runtime haya avanzado desde que se construyó esa plantilla — si no se corre, la actividad nueva queda con el motor SQL viejo embebido y no tendrá las capacidades agregadas después (p. ej. `CREATE PROCEDURE`/`CALL`).

### 7.7 Verificar una actividad EN VIVO
El visor de esta herramienta muestra archivos FUERA del proyecto como snapshot (no ejecuta JS) al usar `navigate`. Para verlos ejecutándose: **editar el `.html` con Write/Edit** (el hook lo carga como `data:` y corre el JS), luego probar con `javascript_tool` **sin volver a navegar**. Prueba: (1) responder ejercicios, (2) ir al último paso, pulsar Finalizar, (3) capturar el mensaje con un listener de `message` (es asíncrono: léelo en una llamada posterior), (4) restaurar enviando `window.postMessage(JSON.stringify({type:'html-task-start',payload:{screen:1}}),'*')`.

Alternativa headless (sin navegador, recomendada para verificar MUCHAS actividades de una vez): `node _generadores/test_activity_smoke.js "ruta/actividad.html"` — carga el archivo con `jsdom`, interactúa con todos los widgets (incluida la sección de preguntas del §7.8), va al último paso, pulsa Finalizar y devuelve un JSON con errores de consola, `steps`, `pregCount` y el `html-task-result` capturado. También existe `test_activity_21.js`/`test_activity_22.js` (variante con soluciones SQL explícitas) como referencia.

### 7.8 Preguntas de evaluación embebidas en cada actividad (decisión del usuario, 2026-09-03)
**Toda actividad interactiva debe incluir, como ÚLTIMO paso del deck, las preguntas de evaluación de su propio tema**, tomadas 1:1 del Word de `Preguntas/Lección X.Y - Preguntas.docx` de esa lección (el mismo documento que ya se genera por el estándar del §6 — **no se inventan preguntas nuevas para el HTML**, son las mismas, así que el Word y el interactivo nunca quedan desincronizados en contenido). Esto es obligatorio y se aplica retroactivamente: ya se hizo para **toda la Unidad 1 y la Unidad 2 (lecciones 2.1 y 2.2)** el 2026-09-03.

**Cómo se genera (automático, no a mano):**
1. Generar primero Teoría y Preguntas (Word) como de costumbre (§5/§6) y las Actividades (§7.5) — el pipeline necesita que ambas carpetas ya existan.
2. Correr, desde `_generadores/`:
   ```bash
   python3 inject_preguntas.py "../Unidad N - Nombre"          # inyecta en toda la unidad
   python3 inject_preguntas.py "../Unidad N - Nombre" --force  # re-inyecta si ya existía (reemplaza el paso viejo)
   ```
   El script (`inject_preguntas.py`, apoyado en `extract_preguntas_docx.py`) por cada actividad `X.Y.Z ....html`: abre `Preguntas/Lección X.Y - Preguntas.docx`, extrae el tema `X.Y.Z` (parseando `word/document.xml` — funciona tanto si la lección tiene fuente JS en `preguntasXY.js` como si no, ya que lee directamente el Word empaquetado) y agrega:
   - Un nuevo `<section class="step">` "Evaluación · Tema X.Y.Z" con una tarjeta `.callout` por pregunta (enunciado + contenedor `id="pregN"`), delimitado por comentarios `<!-- PREGUNTAS-LECCION:BEGIN/END -->` (así el script es **idempotente**: si ya existe, se salta salvo `--force`).
   - Un `<script>` con `QuizChoice` (redefinido con retroalimentación por defecto), `QuizMulti` (nuevo: varias correctas, checkboxes tipo chip + botón Comprobar) y `QuizCloze` (nuevo: complemento de huecos con `<select>` por cada `{n}`, poblado con el banco de palabras del Word) — insertado antes del bloque de `deck.js`.
   - Las llamadas `QuizChoice('#preg1', …)` / `QuizMulti('#preg2', …)` / `QuizCloze('#preg3', …)` al final del script de configuración, antes de `Deck.init(".frame")`, para que cada pregunta cuente en `score.max`/`score.raw` igual que cualquier otro ejercicio (§7.2).
3. Verificar en lote con el harness headless del §7.7 (`test_activity_smoke.js`) sobre todos los archivos de la unidad: sin errores de consola y `html-task-result` válido.
4. Tipos de pregunta → widget: `mc`→`QuizChoice`, `ms`→`QuizMulti`, `cloze`→`QuizCloze`, `sort`→`QuizSort`, `match`→`QuizMatch`, `order`→`QuizOrder`, `dragmatch`→`QuizDragMatch` (los cinco últimos agregados el 2026-09-03, ver §6). `QuizChoice`/`QuizMulti`/`QuizCloze`/`QuizMatch`/`QuizOrder`/`QuizDragMatch` se redefinen/definen dentro del `<script>` inyectado por `inject_preguntas.py` (no dependen de que la plantilla copiada ya los traiga); `QuizSort` **no se redefine ahí** — reutiliza directamente la copia que cada actividad ya trae embebida de `_fuente-assets/quiz.js` desde el §7.5. Aun así, **`quiz.js` también se mantiene actualizado** con los siete widgets como fuente canónica para actividades nuevas que ya nazcan con preguntas incluidas (y para que `refresh_shared_blocks.py`, §7.6, los traiga al copiar una plantilla anterior).
5. Este paso pasa a ser **parte obligatoria del checklist de producción de una lección** (ver §10, paso 4b) para todas las lecciones futuras (2.3 en adelante).
6. **Bug corregido (2026-09-03) en `inject_preguntas.py --force`:** la reinyección no eliminaba correctamente el `<script>` de apertura del bloque de widgets ni las líneas de invocación (`QuizChoice(...)`, etc.) previas a `Deck.init`, dejando contenido duplicado/huérfano que rompía el HTML al reemplazar preguntas ya inyectadas. Ahora las invocaciones también quedan delimitadas por marcadores (`/* PREGUNTAS-LECCION:INVOCATIONS:BEGIN/END */`) y el `--force` los limpia igual que hace con el paso "Evaluación". **Ojo:** este fix solo cubre archivos inyectados con la versión nueva del script; los ya generados en 1.0–2.2 tienen las invocaciones sin marcar, así que **no se debe correr `--force` sobre esas unidades** (tampoco hace falta, ya están completas).

---

## 8. Escenario AutoPrisma (dataset de `datos.js`)

Concesionaria con 3 sucursales. Tablas y claves (PK) y foráneas (FK):
- `sucursales(id_sucursal PK, nombre, ciudad)`
- `empleados(id_empleado PK, nombre, puesto, id_sucursal FK, comision_pct)`
- `clientes(id_cliente PK, nombre, ciudad, email)`
- `vehiculos(id_vehiculo PK, marca, modelo, anio, precio, id_sucursal FK, disponible)`
- `ventas(id_venta PK, id_vehiculo FK, id_cliente FK, id_empleado FK, fecha, precio_venta)`

Datos: 3 sucursales, 6 empleados, 5 clientes (uno con email NULL, y dos "Luis Toc" para ejemplos de clave), 8 vehículos (`disponible` 0/1), 5 ventas.

---

## 9. Estado del curso (actualizar al avanzar)

**Unidad 1 — Diseño de bases de datos:**
- ✅ **Lección 1.0** Introducción (apoyo) — teoría + preguntas + 6 actividades.
- ✅ **Lección 1.1** Diseñar tablas (OD 1.1) — teoría + preguntas + 4 actividades.
- ✅ **Lección 1.2** Claves primarias (OD 1.2) — teoría + preguntas + 4 actividades.
- ✅ **Lección 1.3** Tipos de datos (OD 1.3) — teoría + preguntas + 6 actividades.
- ✅ **Lección 1.4** Relaciones (OD 1.4) — teoría + preguntas + 4 actividades (1.4.1 claves foráneas, 1.4.2 tipos de relación, 1.4.3 ERD [con SVG], 1.4.4 integridad referencial). Verificada.
- ✅ **Lección 1.5** Normalización (OD 1.5) — teoría + preguntas + 5 actividades (1.5.1 por qué, 1.5.2 1FN, 1.5.3 2FN, 1.5.4 3FN, 1.5.5 taller). 1.5.1 faltaba en disco pese a estar documentada; se generó y verificó en vivo (quiz de clasificación + quiz de elección, botón Finalizar, restauración de estado) el 2026-09-02.
- ✅ **Lección 1.6** Protección de datos (OD 1.6) — teoría + preguntas + 6 actividades. **UNIDAD 1 COMPLETA** (7 lecciones, 35 actividades).
- ✅ **Proyecto integrador Unidad 1** — carpeta `Proyecto/`: enunciado Word ("Clínica Vitalis"), `arranque.sql` (andamiaje MySQL) y `solucion.sql` (referencia docente).
- ✅ **Contenido HTML Unidad 1** — carpeta `Contenido HTML/`: los 7 fragmentos HTML de teoría (uno por lección) para el editor de la plataforma (§5b).
- ✅ **Preguntas embebidas en las 35 actividades** (§7.8) el 2026-09-03, vía `python3 _generadores/inject_preguntas.py "../Unidad 1 - Diseño de Bases de Datos"`. Las preguntas de las lecciones 1.0–1.3 se extrajeron directamente del `.docx` (no hay `preguntasXY.js` fuente para esas 4 lecciones, se perdió/no se generó); 1.4–1.6 se extrajeron igual por Word (mismo camino que 1.0–1.3, aunque para esas si existe el `.js` fuente) para mantener un solo pipeline. Verificado en headless con `test_activity_smoke.js` sobre las 35: sin errores de consola, `html-task-result` válido con `score.max` incluyendo las preguntas nuevas; verificación adicional de corrección real (clics en la respuesta correcta ⇒ `Xp.items[...].correct === true`) en 1.4.1 (mc + ms + cloze).

**Unidad 2 — Gestión de Objetos con DDL:**
- ✅ **Lección 2.1** CREATE, ALTER y DROP de tablas (OD 2.1) — teoría + preguntas + 5 actividades (2.1.1 CREATE TABLE, 2.1.2 NULL vs NOT NULL, 2.1.3 ALTER TABLE, 2.1.4 DROP/TRUNCATE/DELETE, 2.1.5 PK/FK/UNIQUE). Generadores: `_generadores/leccion21.js`, `_generadores/preguntas21.js`, `_generadores/build_21_activities.js`. Verificada en headless (jsdom, ver `_generadores/test_activity_21.js`): las 5 pasan sin errores de consola, evalúan correcto/incorrecto, envían `html-task-result` con el contrato correcto y restauran el paso desde `html-task-start`. **Contenido HTML regenerado en modo dividido por tema** (`docx2html.py --split`, ver §5b) el 2026-09-03: 7 archivos (Introducción + 5 temas + Resumen), emparejados por nombre con las 5 actividades; se creó ese modo del script porque originalmente generaba un solo fragmento por lección (así había quedado mal esta misma lección al principio) y el estándar real, ya usado en toda la Unidad 1, es un archivo por tema.
- **`_fuente-assets/motor-sql.js` (SQLMini) ampliado**: ahora soporta `CREATE TABLE`, `ALTER TABLE` (`ADD/DROP/MODIFY COLUMN`, restricciones), `DROP TABLE` y `TRUNCATE TABLE`, además del `SELECT` original. Nuevas funciones: `SQLMini.cloneDB(db)` (clona schema/data/meta para no mutar `AUTOPRISMA`), `SQLMini.executeScript(sql, db)` (varias sentencias separadas por `;`). `db.meta[tabla]` guarda `{types, notNull, pk, unique, fks}`.
- **`_fuente-assets/sql-ui.js` ampliado**: nuevo `makeExerciseDDL(sel, opts)` para ejercicios de DDL (compara la estructura resultante contra la solución, sobre clones aislados); `makePlayground` ahora también acepta DDL y muestra la estructura resultante.
- Las actividades de Unidad 1 **no se tocaron** (cada una lleva su propia copia embebida del motor viejo); las de 2.1 embeben el motor ampliado directamente.
- ✅ **Lección 2.2** Vistas (OD 2.2) — teoría + preguntas + 4 actividades (2.2.1 qué es una vista, 2.2.2 CREATE VIEW, 2.2.3 ALTER/DROP VIEW, 2.2.4 casos de uso seguridad/simplificación). Generadores: `_generadores/leccion22.js`, `_generadores/preguntas22.js`, `_generadores/build_22_activities.js`. Contenido HTML generado directamente en modo `--split` (6 archivos, sin AVISO de descuadre). Verificada en headless (jsdom, `_generadores/test_activity_22.js` + comprobaciones ad-hoc de los widgets QuizChoice/QuizSort de 2.2.1 y 2.2.4): las 4 pasan sin errores de consola, evalúan correcto/incorrecto, envían `html-task-result` con el contrato correcto y restauran el paso desde `html-task-start`.
- **`_fuente-assets/motor-sql.js` (SQLMini) ampliado con VISTAS**: `CREATE VIEW nombre AS <select>`, `ALTER VIEW` (redefine), `DROP VIEW [IF EXISTS]`. Las vistas se guardan como texto SQL en `db.views[nombre]` (no materializan filas) y se resuelven de forma perezosa y recursiva dentro de `executeSelect` cuando aparecen en `FROM`/`JOIN` (con detección de referencia circular); `cloneDB` ahora también clona `views`. `_fuente-assets/sql-ui.js` gana `makeExerciseView(sel, opts)`, que evalúa por **resultado** (consultando `SELECT * FROM` la vista, o comprobando que ya no exista si `opts.expectDropped`), no por comparación de texto SQL.
- Las actividades de 2.1 y de Unidad 1 **no se tocaron** y se probaron de nuevo tras el cambio (siguen embebiendo su propia copia del motor). Las de 2.2 embeben el motor con soporte de vistas.
- ✅ **Preguntas embebidas en las 9 actividades de 2.1 y 2.2** (§7.8) el 2026-09-03, vía `python3 _generadores/inject_preguntas.py "../Unidad 2 - Gestión de Objetos con DDL"`. Verificado en headless con `test_activity_smoke.js`: sin errores de consola, `html-task-result` válido.
- ✅ **Lección 2.3** Procedimientos almacenados y funciones (OD 2.3) — teoría (63,573 caracteres, sin emojis) + preguntas (12, con los 5 tipos: 4 mc, 2 ms, 2 cloze, 2 sort, 2 match) + 4 actividades (2.3.1 qué son/por qué [analogía máquina expendedora], 2.3.2 parámetros IN/OUT con `makeExerciseRoutine`, 2.3.3 RETURN/RETURNS con `makeExerciseRoutine`, 2.3.4 procedimiento vs. función con `QuizSort`+`QuizChoice`). Generadores: `_generadores/leccion23.js`, `_generadores/preguntas23.js`. Las 4 actividades se construyeron copiando plantillas de 2.2 (§7.5) y luego reemplazando sus 3 bloques `<script>` compartidos (motor-sql.js/sql-ui.js/quiz.js) por la versión ACTUAL de `_fuente-assets/` con `_generadores/refresh_shared_blocks.py` (nuevo, reutilizable — ver §7.6), ya que cada actividad ya construida embebe una copia congelada del runtime al momento de crearse (igual que pasó con 2.1/2.2 al ampliar el motor). Preguntas embebidas con `inject_preguntas.py` (sin `--force`, archivos nuevos) sobre toda la Unidad 2 — las 9 actividades de 2.1/2.2 se saltaron (`SKIP: already has questions injected`), intactas. Verificado en headless (`test_activity_smoke.js`): las 4 sin errores de consola, `html-task-result` válido; verificación adicional de corrección real del motor de procedimientos/funciones (`SQLMini`) con 10 casos en Node (incluida regresión de SELECT/JOIN/WHERE/DDL/VIEW clásicos) y de `makeExerciseRoutine`/`QuizSort`/`QuizMatch` con jsdom (correcto/incorrecto/error de sintaxis). Contenido HTML generado en modo `--split` (6 archivos, sin AVISO de descuadre).
- ✅ **Lección 2.4** Índices clustered y non-clustered (OD 2.4) — teoría (54,364 caracteres, sin emojis) + preguntas (12, con los 5 tipos) + 4 actividades (2.4.1 qué es un índice [analogía índice de un libro], 2.4.2 clustered con `makeExerciseIndex`, 2.4.3 non-clustered con `makeExerciseIndex`, 2.4.4 cuándo usar cada uno con `QuizSort`+`QuizChoice` + sintaxis completa). Generadores: `_generadores/leccion24.js`, `_generadores/preguntas24.js`. **UNIDAD 2 COMPLETA** (4 lecciones, 17 actividades). Igual que en 2.3, las 4 actividades se copiaron de plantillas de 2.3 (§7.5) y se refrescaron con `refresh_shared_blocks.py` (§7.6) para traer el motor con soporte de índices. Preguntas embebidas con `inject_preguntas.py` sobre toda la Unidad 2 — las 13 actividades de 2.1–2.3 se saltaron intactas. Verificado en headless (`test_activity_smoke.js`): las 4 sin errores de consola, `html-task-result` válido; motor de índices (`SQLMini`) probado con 11 casos en Node (incluida la regla real "solo un índice CLUSTERED por tabla" y regresión de SELECT/JOIN/DDL/VIEW/PROCEDURE/FUNCTION) y `makeExerciseIndex` con jsdom (correcto/incorrecto). Contenido HTML generado en modo `--split` (6 archivos, sin AVISO de descuadre).
  - **Extensión del motor para 2.4:** `motor-sql.js` ahora también soporta `CREATE [UNIQUE] [CLUSTERED|NONCLUSTERED] INDEX nombre ON tabla (columnas)` y `DROP INDEX [IF EXISTS] nombre ON tabla` — es un simulador didáctico: no acelera nada de verdad, solo valida sintaxis, guarda metadatos en `db.indexes[nombre] = {table, columns, type, unique}` y hace cumplir la regla real de que **solo puede existir un índice CLUSTERED por tabla** (error amistoso si se intenta un segundo). Si no se indica CLUSTERED/NONCLUSTERED, se asume NONCLUSTERED (igual que en SQL Server). `cloneDB()` también clona `indexes`. `sql-ui.js` gana `makeExerciseIndex(sel,{table?,indexName,starter,solution,hint,baseDB})`, que evalúa por el ESTADO final del índice con ese nombre (tabla, tipo, UNIQUE, columnas) — mismo criterio "por resultado, no por texto" que `makeExerciseView`/`makeExerciseRoutine`.
  - **Preparación técnica reutilizable para próximas lecciones:** `motor-sql.js` ya soporta `CREATE/DROP PROCEDURE`, `CREATE/DROP FUNCTION`, `CALL` e índices; `sql-ui.js` tiene `makeExerciseRoutine` y `makeExerciseIndex`; `_generadores/refresh_shared_blocks.py` permite refrescar los bloques compartidos de cualquier actividad ya construida al copiarla como plantilla para una lección nueva (ver §7.6) — evita tener que reescribir a mano motor-sql.js/sql-ui.js/quiz.js embebidos cuando el runtime avanzó desde que se creó el archivo fuente que se está copiando.

**Unidad 3 — Recuperación de Datos:**
- ✅ **Lección 3.1** Consultas SELECT y combinación de tablas (OD 3.1, **11 temas** — la lección más grande del curso hasta ahora) — teoría (114,081 caracteres, sin emojis) + preguntas (25, con los 7 tipos: 11 mc, 4 ms, 4 cloze, 2 sort, 2 match, 1 order, 1 dragmatch) + 11 actividades, todas con `makePlayground` + `makeExercise` (ejercicios SQL evaluados por resultado): 3.1.1 SELECT/*, 3.1.2 alias/columnas calculadas, 3.1.3 concatenación (+/CONCAT), 3.1.4 DISTINCT, 3.1.5 NULLIF, 3.1.6 INNER JOIN, 3.1.7 LEFT/RIGHT JOIN, 3.1.8 FULL OUTER JOIN, 3.1.9 CROSS JOIN, 3.1.10 self join, 3.1.11 UNION/INTERSECT. Generadores: `_generadores/leccion31.js`, `_generadores/preguntas31.js`; las 11 actividades se armaron con un script Python de una sola vez (sustitución de título/head/deck/script final sobre 11 copias hechas con `refresh_shared_blocks.py` desde 2.4.1) en vez de editar cada archivo a mano, dado el volumen. Verificado en headless (`test_activity_smoke.js`): las 11 sin errores de consola, `html-task-result` válido; verificación adicional de corrección real de los 11 ejercicios `makeExercise` con jsdom (todas las soluciones embebidas califican `ok`). Preguntas embebidas con `inject_preguntas.py` sobre toda la Unidad 3. Contenido HTML generado en modo `--split` (13 archivos, sin AVISO de descuadre). Todos los ejemplos de JOIN se verificaron contra el dataset real de AutoPrisma antes de escribirlos (p. ej. el ejemplo de LEFT JOIN usa vehículos sin vender, no clientes sin compras, porque en los datos actuales los 5 clientes SÍ tienen al menos una compra cada uno — usar clientes no habría mostrado ningún NULL).
  - **Extensión del motor para 3.1 (la más profunda hasta ahora — toca la gramática central de SELECT/WHERE/ON, no un área aislada):** nuevo parser de expresión escalar único (`parseScalarExpr`/`evalScalar`) que reemplaza el antiguo `parseVal`/`valOf` tanto en la lista del `SELECT` como en `WHERE`/`ON`. Agrega: **columnas calculadas** y aritmética `+ - * /` en SELECT y en WHERE/ON (p. ej. `precio * 1.16 AS ...`, `WHERE precio * 0.9 > ...`); **concatenación** con `+` (NULL contagia NULL) y **`CONCAT()`** (trata NULL como cadena vacía — contraste enseñado en 3.1.3); **`NULLIF(a,b)`**; **`SELECT DISTINCT`** (se aplica al final, después de ORDER BY); **`UNION`/`UNION ALL`/`INTERSECT`** vía un nuevo punto de entrada público `executeSelect()` que detecta estas palabras clave a profundidad de paréntesis 0 y delega en `executeSingleSelect()` (el SELECT de siempre, renombrado) — como también es la función que resuelve vistas y subconsultas, una vista o un `RETURN (SELECT...)` puede usar UNION/INTERSECT internamente sin trabajo extra. La vieja rama `kind:"func"` del SELECT (solo funciones de usuario, args limitados a literal/columna) se retiró y quedó unificada dentro de la expresión general (que además reconoce `CONCAT`/`NULLIF` como funciones integradas). **Cambio aditivo y retrocompatible**, verificado con 20 pruebas en Node que incluyen regresión explícita de TODO lo construido hasta ahora (SELECT+JOIN clásicos, DDL de tabla, vistas, procedimientos, funciones, índices). **De paso se corrigió un bug preexistente**: `t.*` (p. ej. `SELECT v.* FROM vehiculos v`) estaba roto desde antes de esta sesión — confirmado que ninguna actividad ya construida lo usaba, cero riesgo de regresión.
  - Las 21 actividades de 2.1–2.4 **no se tocaron** (cada una embebe su propia copia congelada del motor); las 11 de 3.1 embeben el motor con SELECT extendido.
  - ⬜ Lecciones 3.2 (ordenar y filtrar, 9 temas: WHERE, AND/OR/NOT, ORDER BY, LIKE, BETWEEN, IN/NOT IN, TOP/LIMIT, IS NULL, ANY/ALL) y 3.3 (agregación: COUNT/SUM/AVG/MIN/MAX, GROUP BY, HAVING) pendientes. **3.3 va a necesitar ampliar el motor de nuevo** (funciones de agregación y GROUP BY no existen todavía). 3.2 necesita IN/NOT IN, LIKE, BETWEEN, TOP/LIMIT, ANY/ALL — tampoco existen aún en `WHERE`.

**Unidades 4–5:** ⬜ pendientes. Ver el temario para sus lecciones/temas. **SIGUIENTE: Unidad 3, Lección 3.2 (Ordenar y filtrar datos).** Resumen:
- U3 Recuperación: 3.1 ✅ SELECT+JOINs (11 temas), 3.2 ⬜ ordenar/filtrar (9 temas), 3.3 ⬜ agregación.
- U4 DML: 4.1 INSERT, 4.2 UPDATE, 4.3 DELETE.
- U5 Solución de problemas: 5.1 DDL, 5.2 recuperación, 5.3 DML (+ cierre/simulacro).

**IMPORTANTE:** las 20 actividades de las Lecciones 1.0–1.3 YA están en formato archivo único con integración Xperienceed y verificadas. Las lecciones 1.4+ deben producirse **directamente en ese formato**.

---

## 10. Cómo producir una lección completa (checklist)

1. Leer los sub-objetivos de esa lección en `ITS OD 201 Databases 0525.pdf` y sus temas en el Temario. **Leer también, con `fitz`, las páginas del libro MTA correspondientes (mapeo en §2)** y usarlas de referencia de contenido/orden — nunca copiar literal, siempre adaptado a AutoPrisma/ANSI SQL y al sub-objetivo ITS vigente.
2. **Teoría:** `leccionXY.js` con `lib-leccion.js` → generar el `.docx` en `Teoría/`. Verificar extensión (~40k) y ausencia de emojis.
3. **Preguntas:** `preguntasXY.js` con `lib-preguntas.js` → `.docx` en `Preguntas/` (2–5 por tema, 3 tipos).
4. **Actividades:** una por tema. Copiar la plantilla de HTML del tipo adecuado (§7.5), adaptar contenido, poner `Xp.init` con `id: its-bd-X.Y.Z`. Verificar EN VIVO (§7.7) o con el harness headless (`test_activity_smoke.js`): responde, Finaliza, confirma el `html-task-result`, prueba la restauración.
4b. **Preguntas embebidas en la actividad (§7.8), obligatorio, justo después de tener Preguntas Y Actividades de la lección:** `python3 _generadores/inject_preguntas.py "../Unidad N - Nombre"` → agrega el paso final "Evaluación" a cada actividad de la unidad con las preguntas de su tema (tomadas del `.docx` del paso 3, sin reescribirlas). Verificar en lote con `test_activity_smoke.js` sobre cada archivo tocado.
5. **Versión HTML de la teoría (§5b), DESPUÉS de las Actividades:** `python3 docx2html.py --split "Teoría/Lección X.Y - Título.docx" "Contenido HTML" "X.Y"` → genera Introducción + un archivo por tema (nombrado igual que su Actividad) + Resumen. Revisar que no haya salido ningún `AVISO` de descuadre entre nº de temas del .docx y nº de actividades en disco, que cada fragmento empiece en su propio `<h2>`/"Descripción de la lección" y que no haya emojis.
6. Actualizar el **estado** en §9 y, si el usuario lo pide, la matriz de trazabilidad.
7. Enviar al usuario los `.docx` con `SendUserFile` y reportar.

---

## 11. Convenciones y decisiones ya tomadas

- Escenario **AutoPrisma** en todo (nunca "nova").
- Word: **sin emojis**, sobrio. HTML de actividades: emojis permitidos.
- Actividades: **archivo único**, **puntaje por desempeño**, **botón Finalizar en el último paso**, id `its-bd-X.Y.Z`.
- Un archivo `.html` por tema, sueltos dentro de `Actividades/` (sin subcarpeta).
- Teoría y Preguntas: **un Word por lección**.
- **Las preguntas del Word de Preguntas se embeben SIEMPRE en la actividad interactiva** (paso final "Evaluación", vía `inject_preguntas.py`, §7.8) — no son un documento aparte sin relación con el HTML.
- Memoria persistente adicional del proyecto en el directorio de memoria de Claude (se carga sola); este `CLAUDE.md` es la fuente portable y editable por el usuario.

## 12. Notas de entorno

- `docx` (Node) no viene preinstalado: `cd _generadores && npm install docx`.
- `openpyxl` (Python) para .xlsx: `pip3 install openpyxl`.
- macOS bloquea (TCC) el acceso de las herramientas a `~/Downloads`: si el usuario comparte un archivo desde ahí, pídele que lo copie a esta carpeta.
- El área temporal (scratchpad) se borra entre sesiones: **guardar los scripts reutilizables dentro del proyecto** (`_generadores/`, `_fuente-assets/`), nunca solo en el scratchpad.
- **Duplicación de carpetas por normalización Unicode (OneDrive) — recurrente, forma canónica elegida: NFC.** Nombres con tilde/ñ (p. ej. "Unidad 1 - Diseño...", "Nueva Documentación", "Descripción del curso.html") se pueden trackear en git con dos formas de bytes distintas para el mismo carácter visual: NFC precompuesto (`ñ` = un solo code point, U+00F1 — la que produce un teclado normal en Windows) vs. NFD descompuesto (`n` + tilde combinante, U+0303 — la que usa el filesystem de macOS/HFS+ internamente). Git compara rutas byte a byte, así que ambas formas conviven como archivos "distintos" aunque se vean idénticas, y **GitHub las muestra como carpetas duplicadas**.
  - **Historial de este bug:** apareció 2026-09-03 (origen: edición desde macOS), se corrigió ese mismo día quitando la variante NFC del índice con `git rm --cached` (dejando NFD, porque en macOS el archivo físico único se resuelve indistintamente bajo ambas formas y `--cached` no lo borraba del disco). Ese arreglo dejó archivos NFC **sin seguir** (`??` en `git status`) en el working tree de macOS; alguien corrió `git add`/`git add -A` sobre ellos en una sesión posterior en Windows (commit `91af78d "Actualización menor"`) y volvió a trackear la forma NFC completa, reintroduciendo los 107 archivos duplicados. Ese estado llegó a GitHub y de ahí se clonó a esta máquina Windows.
  - **Diferencia clave en Windows/OneDrive:** a diferencia de macOS, NTFS **no** resuelve NFC y NFD como el mismo archivo — son dos archivos/carpetas físicos independientes de verdad. Por eso, tras un `git clone` en Windows con ambas formas trackeadas, aparecen **dos carpetas reales** en disco (confirmado 2026-09-04: "Unidad 1 - Diseño..." y "Nueva Documentación" cada una duplicada, con timestamps de creación distintos). Aquí el fix correcto es `git rm` normal (no `--cached`) sobre la variante a eliminar, y luego borrar a mano la carpeta física que quedó vacía (git no versiona carpetas vacías, así que sobrevive en disco tras el `rm`) — en Windows, mejor localizar la carpeta por objeto (`Get-ChildItem` + comparar cuenta de archivos) que por nombre tecleado, porque el propio teclado/consola normalizan lo que escribes a NFC y no permiten dirigirte a la variante NFD por nombre literal.
  - **Diagnóstico reutilizable** (Python 3, cualquier plataforma): `git -c core.quotepath=false ls-files -z` (el `-z` y `core.quotepath=false` son necesarios: sin ellos git *escapa* los bytes no-ASCII como `\303\261` en vez de emitirlos, y una comparación con `unicodedata.normalize` sobre esas cadenas escapadas no detecta nada) → decodificar UTF-8 → agrupar por `unicodedata.normalize('NFC', ruta)` → cualquier grupo con más de una variante es un duplicado. Comparar el blob hash (`git rev-parse HEAD:<ruta>`) de cada variante antes de decidir cuál borrar: si son iguales, no hay pérdida de contenido; si difieren, hay que revisar cuál tiene el contenido bueno (pasó antes con la actividad 1.5.1 de la Unidad 1).
  - **Forma elegida como canónica: NFC** (la que produce un teclado en Windows/Linux, la que recomienda git/GitHub en general). Se abandona la elección anterior de NFD porque esa forma solo la produce el filesystem de macOS — mantenerla como estándar garantizaba que cada vez que alguien editara/guardara algo desde Windows se reintrodujera la duplicación, que es justo lo que pasó.
  - **Cómo evitar que vuelva a pasar:** nunca `git add -A` / `git add .` a ciegas después de un `git rm --cached` de este tipo — revisar primero qué archivos "nuevos" está por trackear (`git status`, o `git diff --cached --stat`) y confirmar que no sean la variante Unicode que ya se había quitado. Si alguien edita este curso desde macOS y crea carpetas/archivos con tilde o ñ, verificar con el diagnóstico de arriba antes de hacer push.
- **`.gitignore` agregado 2026-09-03**: `.DS_Store` y archivos de macOS, `node_modules/`, `__pycache__/`. Los `.DS_Store` que ya estaban trackeados se quitaron del índice (`git rm --cached`). `_generadores/node_modules/` (2218 archivos) sigue trackeado en el historial por ahora — no se tocó porque no fue parte de lo que pidió el usuario; si se pide limpiarlo, usar `git rm -r --cached _generadores/node_modules` (ya quedará ignorado hacia adelante gracias al `.gitignore`).
