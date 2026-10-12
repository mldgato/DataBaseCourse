# CLAUDE.md — Guía maestra del curso

> Este archivo lo lee Claude Code al abrir una sesión en esta carpeta. Sirve para que **cualquier instancia nueva** continúe el curso con el mismo estándar aunque se haya comprimido el contexto.
> Si algo aquí contradice una instrucción nueva del usuario, gana el usuario (y conviene actualizar este archivo).
> **Última actualización: 2026-10-05.** Contiene solo lo vigente; el historial detallado vive en git.

---

## 0. REGLA ABSOLUTA — SOLO T-SQL (SQL Server). NADA DE MYSQL.

**El examen de certificación (ITS Databases, Certiport) evalúa EXCLUSIVAMENTE T-SQL / Microsoft SQL Server.** Todo lo que el alumno lee, practica o responde (teoría Word, Contenido HTML, Actividades, Preguntas, Evaluación Objetiva H5P, videos, proyectos, el simulador `motor-sql.js`) usa **únicamente sintaxis de SQL Server**. No se enseña, no se muestra como correcta y no se practica sintaxis de MySQL/MariaDB/PostgreSQL/Oracle. Excepciones toleradas: una mención comparativa breve y explícita ("en MySQL se escribe X, pero en SQL Server Y") o un distractor claramente incorrecto — nunca como la forma que se practica ni como respuesta correcta.

| MySQL (PROHIBIDO) | SQL Server (USAR) |
|---|---|
| `LIMIT n` | `SELECT TOP n` |
| `CALL proc(args)` | `EXEC proc args` |
| `CREATE PROCEDURE p (IN a INT, OUT b INT) BEGIN ... END` | `CREATE PROCEDURE p @a INT, @b INT OUTPUT AS BEGIN ... END` |
| `SET p_out = ...` | `SET @b = ...` / `SELECT @b = ...` |
| `CREATE FUNCTION f(a INT) RETURNS INT BEGIN RETURN ...; END` | `CREATE FUNCTION f(@a INT) RETURNS INT AS BEGIN RETURN ...; END` (se invoca `dbo.f(...)`) |
| `ALTER TABLE t ADD COLUMN c ...` | `ALTER TABLE t ADD c ...` |
| `ALTER TABLE t MODIFY COLUMN c ...` | `ALTER TABLE t ALTER COLUMN c ...` |
| `AUTO_INCREMENT` | `IDENTITY(1,1)` |
| `BOOLEAN` / `TINYINT(1)` | `BIT` (`1`/`0`) |
| `NOW()` / `IFNULL()` | `GETDATE()` / `ISNULL()` |
| `` `identificador` `` con backticks | `[identificador]` |
| `ENGINE=InnoDB`, `utf8mb4`, `DELIMITER` | no existen en T-SQL |
| `GRANT rol TO a, b` | `CREATE ROLE` + `ALTER ROLE r ADD MEMBER u` (uno por usuario) |
| `mysqldump`, `mysql -u` | `BACKUP DATABASE` / `RESTORE DATABASE` |
| `DESCRIBE t`, `SHOW TABLES` | `sp_help t`, `SELECT * FROM sys.tables` |
| `ERROR 1064/1146/1452...` | `Msg 102/208/547...` (Level, State) |
| `CREATE DATABASE IF NOT EXISTS` | `IF DB_ID('x') IS NOT NULL DROP DATABASE x` |

**Antes de dar CUALQUIER contenido por terminado:** `python3 _generadores/audit_mysql.py [--lines] [--mentions] [carpetas]` debe dar 0 hits reales (ignora el motor embebido en las actividades; `ctx_mysql.py archivo...` muestra cada hit con contexto; lo que quede debe ser un distractor o una advertencia explícita). Si aparece algo, corregir **en las tres capas** (Word → Contenido HTML → Actividad), re-inyectar preguntas, re-subir a la plataforma y, si es un video ya narrado, re-narrarlo.
Lección histórica: las auditorías de 2026-09-29 buscaron frases ("examen usa ANSI") y dialectos obvios, y se les escapó la sintaxis de objetos almacenados (`CALL`, `IN/OUT`, `ADD COLUMN`...); por eso existe `audit_mysql.py`.

---

## 1. El proyecto

Curso **"Fundamentos de Bases de Datos"** para la certificación **IT Specialist — Databases (ITS201)**, sucesora del MTA 98-364. Máx. 40 horas. **Escenario único de todos los ejemplos: la concesionaria "AutoPrisma"** (prohibido usar la palabra "nova"). ANSI SQL es solo el estándar abstracto de referencia; donde los motores difieren se practica siempre la forma SQL Server.

Estructura: **Unidades** (= los 5 dominios oficiales) → **Lecciones** (= sub-objetivos oficiales + alguna de apoyo) → **Temas** (unidad mínima; cada tema tiene actividad interactiva, preguntas y video).

**Estado: curso COMPLETO** — 5 unidades, 90 temas, todo el material producido y subido a la plataforma (ver §6).

---

## 2. Archivos de referencia

- **`ITS OD 201 Databases 0525.pdf`** — objetivos oficiales (5 dominios, 19 sub-objetivos). Fuente de verdad del examen.
- **`218759776-...MTA-98-364.pdf`** — libro antiguo (cantera de contenido; reescribir, nunca copiar literal). Consulta con `fitz` (pymupdf) antes de escribir cada lección. Páginas (índice 0-based): Lección 1 (20–45) tipos de BD, DDL, SSMS → U1.0/U2.1; Lección 2 (46–73) tipos de datos, vistas, procedimientos → U1.3/U2.2/U2.3; Lección 3 (74–95) SELECT, joins, INSERT/UPDATE/DELETE → U3/U4; Lección 4 (96–125) normalización, claves, índices → U1.4/U1.5/U2.4; Lección 5 (126–153) seguridad, respaldos → U1.6.
- **`Temario-Curso-ITS-Databases.md`/`.docx`** — temario completo; **léelo para el mapa del curso**.
- **`Nueva documentación/`**: `Xperienceed_HTML_Task_Content_Manager_Guide_ES.docx` + `task.html` (contrato técnico de la plataforma); `Evaluacion_BD_con_respuestas.docx` (40 preguntas reales de certificación); `Auditoria_Cobertura_Evaluacion_BD.xlsx`.
- **`Matriz_Trazabilidad_AutoPrisma.xlsx`** (la nuestra) y `Matriz_Trazabilidad_ITS.xlsx` (de un compañero).
- Herramientas: PDFs con `fitz`; .docx con `zipfile`+regex sobre `word/document.xml`; .xlsx con `openpyxl`. No hay LibreOffice/pandoc/pdftotext.

---

## 3. Estructura de carpetas

```
DataBaseCourse/
├── CLAUDE.md  Temario-Curso-ITS-Databases.(md|docx)  Matriz_Trazabilidad_*.xlsx
├── _fuente-assets/    runtime de las actividades (estilos.css deck.js quiz.js sql-ui.js motor-sql.js datos.js xperienceed.js)
├── _generadores/      generadores de Word (Node+docx), docx2html.py, inject_preguntas.py, refresh_shared_blocks.py, tests, audit_mysql.py
├── _video_kit/        kit de videos (kit.py, plantilla, logos, tools/)
├── Videos/            guía, control y fuentes de los 90 videos
└── Unidad N - Nombre/
    ├── Teoría/ (Word)   Contenido HTML/ (fragmentos)   Preguntas/ (Word)
    ├── Actividades/ ("X.Y.Z Título.html", UNO por tema)   Proyecto/
```
Los `.docx` se generan con `cd _generadores && npm install docx` (solo la primera vez) y `node leccionXY.js "salida.docx"`.

### Proyectos integradores (todos en SQL Server)
- **Unidad 1 "Clínica Vitalis"**: el alumno escribe su script T-SQL desde cero. Archivos: `proyecto1_sqlserver.js` (Word, con apéndice de instalación SSMS/Azure Data Studio, `.\SQLEXPRESS`, roles de dos niveles, `BACKUP DATABASE`), `solucion_sqlserver.sql`.
- **Unidad 5 "Biblioteca Municipal Horizonte"**: troubleshooting puro, 7 bugs deliberados con los mensajes reales de SQL Server (Msg 102/208/156/209/156/547/515): `proyecto5_sqlserver.js`, `arranque_sqlserver.sql`, `solucion_sqlserver.sql`.
- **Unidades 2, 3 y 4: sin proyecto integrador** (pendiente aparte, nunca se construyeron).
- Las versiones MySQL originales están archivadas en `_obsoleto_mysql/` (no entregar ni subir; ver su LEEME).

---

## 4. Los entregables de cada lección

1. **Teoría** (Word) 2. **Preguntas** (Word) 3. **Actividades** (HTML, una por tema) 4. **Contenido HTML** (fragmentos de la teoría para el ebook) 5. **Videos** (§8). Más, por unidad, el proyecto y la Evaluación Objetiva H5P.

### 4.1 Teoría (Word)
- **Extensa** (~40–50k caracteres por lección), **sin emojis**, sobria (navy `1F3864` / steel `2E5496`). Generar con `_generadores/lib-leccion.js` (copiar `PLANTILLA-leccion.js` → `leccionXY.js`).
- Inicio (lo arma `head()` con `meta`): Descripción (`meta.intro`), Objetivos generales (`meta.objectives`), Palabras clave (`meta.keywords`). Sin "Términos clave" ni "Preguntas de repaso" al final.
- Por tema: varios párrafos (el "por qué"), ejemplo con AutoPrisma, tabla comparativa y/o bloque SQL, recuadros "Error común", "Buena práctica" y "Listo para la certificación". Cierra con "Resumen de la lección".
- Verificar ausencia de emojis (ningún code point > 0x2600).

### 4.2 Preguntas (Word)
- 2–5 por tema, **siete tipos**: `mc`, `ms`, `cloze`, `sort`, `match` (con `<select>`), `order` (ordenar arrastrando) y `dragmatch` (emparejar arrastrando). Mezclar tipos. Clave en verde, sin emojis. Generar con `lib-preguntas.js` (copiar `PLANTILLA-preguntas.js`).
- Se **embeben siempre** en la actividad (§4.4); no son un documento aparte.

### 4.3 Contenido HTML (ebook de la plataforma)
- **Fragmentos** (no páginas): sin `<html>/<head>/<body>`, para pegar en el editor de la plataforma. **Un archivo por tema**, con **el mismo nombre que su actividad**; más `Lección X.Y - Introducción.html` y `Lección X.Y - Resumen.html` (el Resumen NO se sube).
- Generación: `python3 docx2html.py --split "Teoría/Lección X.Y - Título.docx" "Contenido HTML" "X.Y"` (lee la carpeta `Actividades/` hermana para nombrar; avisa si el número de temas no coincide). **Orden correcto: primero Actividades, luego `--split`.**
- **⚠️ NUNCA regenerar con `--split` una lección que ya tiene el retrofit interactivo** (tarjetas/timeline): borra el `<style>/<script>` aplicado a mano. En ese caso corregir con **edición quirúrgica del `.html`**, o usar `_generadores/regen_html_tsql.py [--write]` (regenera desde el Word, reaplica `add_flashcards.py` y muestra el diff de texto antes de escribir).
- Todo fragmento va envuelto en **dos divs**: externo con fondo de cuadrícula (`#fbfdff` + dos `linear-gradient` `#e3edf5`, 26 px, sin `max-width`) e interno `max-width:900px; padding:0 24px; font-family:helvetica,arial,sans-serif`. `docx2html.py` ya lo genera (`wrap_container`).
- **Paleta:** navy `#123a5c` (encabezados, negritas, cabecera de tablas), azul `#1a6fa3` (subtítulos, acentos, código en línea), texto `#1e2f3f`, fondo de recuadros `#eaf4fb`; código oscuro `#0f172a`/`#e2e8f0`. Cada `<td>` lleva `background:#ffffff`. **Moneda: `$`** (nunca "quetzales"). Sin emojis en prosa. Encabezados: título de tema → `<h2>`, subtítulo → `<h3>`, sub-subtítulo → `<h4>`.
- **CSS en línea** para prosa simple; `<style>`/`<script>` reales **sí funcionan** en el editor Monaco ("Allow html styles" marcada, sin llegar a cargar el WYSIWYG TinyMCE) y se usan para tarjetas flip (glosarios/clasificaciones, sin íconos) y timeline/stepper (solo procesos secuenciales reales).
- **Regla de contenido:** el Contenido HTML es repaso/glosario/exploración; **nada evaluativo** (sin quizzes, V/F ni feedback de acierto): eso es exclusivo de las Actividades (§4.4).
- Estado: retrofit aplicado a las Unidades 1–5 donde había tablas utilizables (los temas sin tabla de clasificación se dejaron sin tocar a propósito: "nunca forzar interactividad").

### 4.4 Actividades (HTML) — plataforma Xperienceed
**Formato:** UN `.html` autocontenido por tema (CSS en `<style>`, JS en `<script>`, sin carpeta `assets/`), nombre `Actividades/X.Y.Z Título.html` (`/` → `-`). Se carga en un iframe y se comunica por `postMessage`.

**Contrato obligatorio:**
- Entrada: escuchar `message` (objeto o JSON string); si `data.type === "html-task-start"`, restaurar paso/`completed` desde `data.payload`.
- Salida al pulsar Finalizar: `window.parent.postMessage(JSON.stringify({type:"html-task-result", payload:{score:{max,raw}, list:[{id:"its-bd-X.Y.Z", title, correct:"true"/"false" (STRING), userResponse:"completed", attempt:1}]}}), "*")`. Evitar envíos duplicados. `max` = nº de ejercicios evaluables (si no hay, completación 1/1). Botón "Finalizar actividad" en el último paso. Sin depender del DOM del padre.

**Diseño:** tipo Tailwind (slate + índigo), **sin scroll de página**, formato "deck" de pasos con Anterior/Siguiente y dots. Badge `practica` (índigo) o `analogia` (ámbar). Repaso mínimo al inicio. Los emojis sí se permiten aquí.

**Runtime compartido (`_fuente-assets/`):**
- `xperienceed.js` → `Xp` (`init/declare/record/finalizar`). `deck.js` → stepper + botón Finalizar.
- `quiz.js` → `QuizChoice`, `QuizSort`, `QuizMulti`, `QuizCloze`, `QuizMatch`, `QuizOrder`, `QuizDragMatch` (reportan a `Xp`).
- `sql-ui.js` → `renderSchema`, `makePlayground` (no evaluable), `makeExercise`, `makeExerciseDDL`, `makeExerciseView`, `makeExerciseRoutine`, `makeExerciseIndex`, `makeExerciseDML`: todos evalúan **por resultado/estado final, no por texto**.
- `datos.js` → `AUTOPRISMA` = `{schema, data, meta}` (meta con PK/NOT NULL/FK de las 5 tablas).
- **`motor-sql.js` (`SQLMini`) — simulador T-SQL estricto.** Soporta: SELECT con alias/columnas calculadas/aritmética, INNER/LEFT/RIGHT/FULL/CROSS JOIN, WHERE (comparaciones, AND/OR/NOT, LIKE, BETWEEN, IN con lista o subconsulta, ANY/ALL, IS NULL), `TOP n`/`TOP (n)`, DISTINCT, UNION/UNION ALL/INTERSECT, `CONCAT`/`NULLIF`/`ISNULL`/`GETDATE`, COUNT/SUM/AVG/MIN/MAX, GROUP BY/HAVING, ORDER BY (también por alias), identificadores `[entre corchetes]`; DDL (CREATE/ALTER/DROP/TRUNCATE TABLE con `ADD col`, `DROP COLUMN`, `ALTER COLUMN`; vistas; `CREATE [UNIQUE] [CLUSTERED|NONCLUSTERED] INDEX` con la regla "un solo clustered por tabla"; `DROP TABLE` bloqueado si otra tabla la referencia por FK); rutinas T-SQL (`CREATE PROCEDURE @p TIPO [OUTPUT] AS`, `CREATE FUNCTION dbo.f(@p) RETURNS ... AS BEGIN RETURN ...`, `DECLARE @v`, `EXEC [@p=valor] [@v OUTPUT]`, `SELECT @v`); DML con validación de restricciones y atomicidad todo-o-nada (INSERT VALUES/SELECT, UPDATE, DELETE con chequeo de integridad referencial); comentarios `--` y `/* */`. Rechaza con mensaje explicativo `CALL`, `IN/OUT p_x`, `ADD COLUMN`, `MODIFY` y `LIMIT`. Sin transacciones. Pruebas: `node _generadores/test_tsql_routines.js` (27 casos con regresión).
- Cada actividad **embebe una copia congelada** del runtime. Tras cambiar `_fuente-assets/`, correr `refresh_shared_blocks.py entrada.html salida.html` en las que se quieran actualizar (quita el paso Evaluación) y luego `inject_preguntas.py` (sin `--force`).

**Crear una actividad nueva:** copiar una existente del mismo tipo (con SQL: `1.1.2 Registros y filas.html` o `3.3.1 COUNT, SUM, AVG, MIN, MAX.html`; conceptual: `1.1.1 Entidades.html` o `2.1.4 DROP TABLE, TRUNCATE y DELETE.html`), refrescar con `refresh_shared_blocks.py` y cambiar solo `<title>`, breadcrumb, pasos, `Xp.init({id:"its-bd-X.Y.Z", ...})` y el script de configuración final.

**Verificar:** `node _generadores/test_activity_smoke.js "actividad.html"` (jsdom: errores de consola, `html-task-result`, restauración) y `test_activity_21.js` (ejecuta las soluciones explícitas; todas deben dar `msg ok`). jsdom no simula arrastre real: para `order`/`dragmatch` mover nodos del DOM en el test.

**Preguntas embebidas (§4.2) en cada actividad:** `python3 _generadores/inject_preguntas.py "../Unidad N - Nombre"` agrega el último paso "Evaluación" con las preguntas del `.docx` de su tema (idempotente; delimitado por `PREGUNTAS-LECCION:BEGIN/END`). `--force` solo es seguro en actividades inyectadas con la versión actual del script.

**Actividad de repaso "X.Y Descripción":** cada lección tiene `Actividades/X.Y Descripción.html` (3 pasos: Descripción+Objetivos, un `QuizMatch` con hasta 6 palabras clave —única parte evaluable, `max=1`—, cierre). Se generan con `extract_intro_data.py` (→ `intro_data.json`) y `build_descripcion_activities.py` (regenera TODAS; revertir con `git checkout` las lecciones cuyo runtime no deba cambiar). Existen las 20 lecciones (1.0–1.6, 2.1–2.4, 3.1–3.3, 4.1–4.3, 5.1–5.3).

---

## 5. Plataforma Smart C3 (Claude in Chrome, nunca por API)

Producto **Databases**. La sesión la inicia el usuario; **Claude nunca inicia sesión ni escribe contraseñas**. Con dos Chrome conectados usar `list_connected_browsers`/`select_browser` y elegir el que tiene sesión (preguntar al usuario). **Cuatro subidas independientes** (si el usuario pide "subir la lección X" sin más, preguntar cuál):

| Qué | Sección | Nota |
|---|---|---|
| Contenido HTML | `content-manager/ebook` | Introducción + temas (nunca Resumen) |
| Actividades | `content-manager/tasks` | una Task HTML por tema + por "X.Y Descripción" |
| Evaluación Objetiva | `content-manager/tasks` (H5P) | 20 preguntas por unidad |
| Videos | `content-manager/resources` (H5P Interactive Video) | un recurso por tema; procedimiento en `Videos/GUIA_PRODUCCION_VIDEOS.md` §15 |

Todas requieren que el **outline** (Unidad → Lección → Tema) exista. El outline completo de las 5 unidades ya está creado (nodo "X.Y Descripción" por lección; sin nodo de Resumen ni de "Cierre").

**Outline** (`content-manager/outline`, "ADD OUTLINE ITEM"; "IMPORT OUTLINE" es un clonador, no sirve): Unidad con "Create at root level"; nombres: Unidad `"III. Recuperación de Datos"`, Lección = título corto, Tema `"X.Y.Z título"` sin emoji ni paréntesis de analogía. Trampas: la posición del dropdown "Outline Type" varía (capturar antes de clicar); verificar recargando (F5) y expandiendo; Escape cierra el modal completo (clicar el título para descartar overlays).

**Contenido HTML (ebook).** Editor con casilla **"Allow html styles"** → Monaco (pestañas HTML EDITOR/VIEWER). Método: `pbcopy < archivo` + seleccionar todo en Monaco + `cmd+v`, esperar 2 s, comparar longitud y SAVE; o `model.setValue(<salida de json.dumps>)` vía `javascript_tool` para archivos pequeños. **Siempre reemplazo completo** y siempre pasar antes por la pestaña "HTML EDITOR" (si no, `monaco.editor.getEditors()` viene vacío). Nunca fiarse de lo que se ve al cambiar de tema (bug de contenido obsoleto; el modal `<>` también miente): verificar con `getValue()` tras navegar y volver. La plataforma añade ~19–34 caracteres al guardar (marca `isUserHtml`). `navigator.clipboard.readText()` cuelga; un servidor local + `fetch` está bloqueado (Private Network Access).

**Actividades (Tasks).** Unidad → Courses: marcar `ITS: Databases (DB-FULL-01)` → tema → "+" → **HTML** → Title = nombre del archivo sin `.html` → pegar el `.html` (vía `pbcopy` + `cmd+v`; son 130–180 KB) → SAVE → icono **Certification Parameters** → Level = **Default** → SAVE → cerrar el modal (clic en su título) → **marcar el checkbox `DB-FULL-01` de la fila** (el primer clic tras cerrar el modal a veces no marca; hay que verificar). Tras pegar, comprobar que apareció el contenido (el primer intento a veces no toma).

**Evaluación Objetiva (H5P Question Set 1.20)**, "Unidad N: Assessments" → "Evaluación Objetiva": 20 preguntas diversificadas por unidad (MultiChoice, TrueFalse, Blanks, MarkTheWords, DragText, DragQuestion, Essay con palabras clave; aprobado 50 %). Método rápido: escribir en `localStorage.h5pClipboard` el JSON `{specific:{action:{library:"H5P.QuestionSet 1.20",params,...}},generic:"action"}` (plantilla = el Question Set de la Unidad 1) y en la Task: H5P Content → **Pegar** → título "Evaluación Objetiva" → Save → Courses → Certification Parameters (Default) → checkbox `DB-FULL-01`. Para editar uno existente: lápiz → botón Copiar (`button.h5peditor-copy-button` dentro del iframe `iframe.h5p-editor-iframe`) → modificar `h5pClipboard` → "Pegar y Reemplazar" → confirmar. Evitar `*` dentro de DragText/Blanks/Mark (choca con el marcador). En Drag and Drop: descripciones largas como elementos arrastrables y términos cortos como etiqueta de zona. Estado: las 5 unidades creadas (en Unidad 1 solo MultiChoice+DragText; diversificarla es opcional).

**Dialog Cards (Resources, H5P).** Ruta: `smartc3.co/content-manager/resources` → "Choose a product" = Databases → "Select an option to start" = `Course: ITS: Databases (DB-FULL-01)` → "Assessment or Unit" = la unidad → árbol: Unidad → Lección → Tema. Cada tema tiene dos recursos: el video (`X.Y.Z título`, tipo Interactive Video) y las tarjetas (`X.Y.Z título — Repaso`, tipo Dialog Cards). Para crear: "+" (ADD RESOURCE) → modal "Add Resource" → **Create new one** → **H5P** → buscar **Dialog Cards** → 3 a 5 tarjetas. Al abrir el lápiz de un recurso existente se abre el formulario "Add H5P Resource" del tipo, no el contenido guardado; los modales de H5P no siempre cierran con Escape ni con el título: recargar la página (no hay nada guardado) es la salida segura. Procedimiento confirmado (2026-10-12): en la fila del tema, botón "Create Resource" (+) → "Add H5P Resource" → buscar **Dialog Cards** en "Crear Contenido" → llenar Título, Encabezado y los diálogos (**Texto** = frente de la tarjeta, **Respuesta** = reverso; "Imagen" opcional) → SAVE → Close. Los campos Texto/Respuesta son editores enriquecidos: llenar primero Respuesta y después Texto evita que el campo de abajo se desplace. Vista previa del recurso: icono "Preview" de la fila (solo lectura).
Estado (verificado 2026-10-12 en el árbol): 1.0.1 tiene video y Dialog Cards (modelo de referencia, 4 tarjetas). **1.6.1 Dialog Cards** (5 tarjetas, sin imagen; fuente `_generadores/dialogcards/dialogcards_1.6.1.json`). Primer intento se creó con "Select an option to start" = **curso** (quedó "Is Course Resource: Yes") y se borró (2026-10-12). Repetido con **Product: Databases** (2026-10-12): ahora aparece "Is Course Resource: No" y en producto y en curso se ven video y Dialog Cards. Confirmado por el usuario como correcto para 1.6.1. **Lección 1.6 completa (1.6.1 a 1.6.6)** con el mismo método en producto (fuentes `_generadores/dialogcards/dialogcards_1.6.X.json`). **Unidad 2 completa** (2.1.1 a 2.4.4, 17 temas, 65 tarjetas) en Product: Databases, mismo método; fuentes en `_generadores/dialogcards/dialogcards_2.X.Y.json`. **Unidad 2 verificada en el árbol** (2026-10-12): los 17 temas tienen video y Dialog Cards. **Unidad 3 verificada en el árbol** (2026-10-12): los 24 temas tienen video y Dialog Cards; fuentes `_generadores/dialogcards/dialogcards_3.X.Y.json`. Al abrir el modal de un tema con el encabezado "Dialog Cards" visible, rellenar título y Encabezado **antes** de desplazar: si se desplaza primero, el clic en Texto cae sobre Encabezado (ocurrió en 3.2.1 y se corrigió). **Unidad 4 completa** (4.1.1 a 4.3.3, 8 temas, 32 tarjetas) con el mismo método; fuentes `_generadores/dialogcards/dialogcards_4.X.Y.json`. Verificado en el árbol que los 8 temas tienen recurso (desplegable); el contenido de cada tarjeta se revisó antes de SAVE. **Unidad 5 completa** (5.1.1 a 5.3.2, 6 temas, 24 tarjetas); fuentes `_generadores/dialogcards/dialogcards_5.X.Y.json`. Verificado en el árbol que los 6 temas tienen recurso. **Con esto, las cinco unidades tienen Dialog Cards** (1.6 y 2 a 5 en Product: Databases).
**Procedimiento completo y estado de las imágenes de Dialog Cards: `_generadores/dialogcards/PROCEDIMIENTO_IMAGENES.md`** (leerlo antes de subir imágenes). Resumen: **Imágenes en Dialog Cards (2026-10-12):** nueve tarjetas tienen imagen (fuentes `_generadores/dialogcards/img/*.png`, campos `imagen` e `imagen_alt` en el JSON), todas ya subidas a la plataforma: 1.6.1 (tarjeta diferencial), 2.1.4 (niveles DROP/TRUNCATE/DELETE), 2.2.2 (consulta de una vista), 2.4.2 (qué determina un clustered), 3.1.7 (LEFT JOIN), 3.1.10 (self join), 3.3.2 (GROUP BY), 4.3.3 (orden de cascada) y 5.3.2 (sentido de FK). **Revisión 2026-10-12:** la imagen del 4.3.3 sí está en la plataforma, pero sin `imagen_alt`. La imagen del 5.3.2 **se subió el 2026-10-12** con su `imagen_alt` (con el lápiz, sin borrar el recurso). El 4.3.3 queda sin `imagen_alt` en la plataforma por decisión del usuario (no es pendiente). El `imagen_alt` del 2.2.2 ya está en la plataforma (añadido con el lápiz, 2026-10-12). Editar un recurso con el lápiz sí muestra su contenido: para cambios menores no hace falta borrar y recrear. Procedimiento paso a paso y lecciones aprendidas en `PROCEDIMIENTO_IMAGENES.md`. Subida validada: en el iframe del editor parchear `HTMLInputElement.prototype.click` para que el click de "Añadir" de Imagen adjunte el `input[type=file]` a la página principal (`aria-label=captured-image`), y luego `file_upload` con ese ref. Si el click no crea input nuevo, repetir el parche antes de pulsar Añadir.
Sesión de Chrome: si aparecen dos navegadores conectados, la pestaña de trabajo estaba en "MacBook Air de Manuel" (usar `select_browser`); la extensión se puede desconectar a mitad de un modal, en cuyo caso se pierde lo no guardado.

**Videos (Resources).** Ver §8 y la guía §15. Atajo vigente: `_video_kit/tools/split_for_upload.sh` + helpers JS inyectados (≈6 llamadas por video). El primer clic tras `navigate` en los desplegables a veces no abre (esperar y reintentar); clic en un nodo ya expandido lo **cierra**; CLOSE colapsa el árbol.

**Estado de subida (2026-10-05): TODO subido y auditado** — Contenido HTML de las 5 unidades, Tasks (actividades + "Descripción"), Evaluaciones Objetivas y los 90 videos.

---

## 6. Estado del curso (2026-10-05)

| Unidad | Lecciones | Temas | Estado |
|---|---|---|---|
| 1 Diseño de BD | 1.0 (apoyo), 1.1–1.6 | 35 | completa |
| 2 DDL | 2.1 CREATE/ALTER/DROP, 2.2 Vistas, 2.3 Procedimientos/funciones, 2.4 Índices | 17 | completa |
| 3 Recuperación de datos | 3.1 SELECT+JOIN (11), 3.2 Ordenar/filtrar (9), 3.3 Agregación (4) | 24 | completa |
| 4 DML | 4.1 INSERT, 4.2 UPDATE, 4.3 DELETE | 8 | completa |
| 5 Solución de problemas | 5.1 DDL, 5.2 SELECT, 5.3 DML | 6 | completa |

Cada tema tiene: teoría (Word + Contenido HTML), preguntas, actividad con preguntas embebidas y video. Cada lección tiene su actividad "Descripción". Cada unidad tiene su Evaluación Objetiva H5P.

**Auditorías de cobertura:** el 2026-09-17 se auditó el curso contra las 40 preguntas reales de certificación (`Nueva documentación/`): 7 huecos de contenido corregidos (2.3.1 rendimiento, 1.6.1 tipos de respaldo, 2.1.3 `DROP CONSTRAINT`, 2.1.5 CHECK/CONSTRAINT, 2.3.4 trigger como distractor, 3.1.9 `FROM t1, t2`) y la Unidad 5 construida para cubrir las preguntas 33 y 40. Las correcciones T-SQL de 2026-09-29 y 2026-10-05 (motor, 1.0/1.2/1.3/1.6, 2.1.3, 2.3, 3.2.7, 4.3.3, 5.1, proyectos, H5P, 9 videos) están completas y subidas.

**Pendientes opcionales (nadie los pidió todavía):**
- Proyectos integradores de las Unidades 2, 3 y 4.
- Diversificar los tipos de pregunta de la Evaluación Objetiva de la Unidad 1.
- Videos que se podrían rehacer: 1.5.1 (narración de 3:12, fuera del rango) y 1.5.5 (cierre impreciso). Los videos 1.0–1.2 anteriores a la regla "sin mencionar la certificación" aún la mencionan.
- Los `build_21_activities.js` y `build_51_activities.py` quedaron desactualizados frente a los HTML editados a mano: **no regenerar desde ellos**.

---

## 7. Cómo producir una lección completa (checklist)

1. Leer sub-objetivos en el PDF oficial, temas en el Temario y las páginas del libro MTA (§2).
2. **Teoría:** `leccionXY.js` → `.docx`; verificar extensión y ausencia de emojis.
3. **Preguntas:** `preguntasXY.js` → `.docx`.
4. **Actividades:** una por tema (copiar plantilla, refrescar runtime, verificar con `test_activity_smoke.js`/`test_activity_21.js`). Después `inject_preguntas.py` (§4.4) y verificar en lote.
5. **Contenido HTML:** `docx2html.py --split` (una sola vez, antes del retrofit; ver aviso de §4.3) y, si se pide, retrofit de tarjetas/timeline.
6. Si faltan nodos, crear el outline (§5). Subir lo que el usuario pida (§5).
7. Correr `audit_mysql.py` (§0). Actualizar §6 de este archivo.
8. Videos: solo cuando el usuario los pida (§8).

---

## 8. Videos por tema

**Estado: 90/90 producidos y subidos** (U1 35 · U2 17 · U3 24 · U4 8 · U5 6). Cada tema `X.Y.Z` tiene un video de 2–3 min (voz en off + motion graphics); los nodos "X.Y Descripción" no llevan video.

- **Guía completa (LEER antes de producir o subir cualquier video): `Videos/GUIA_PRODUCCION_VIDEOS.md`.** Control: `Videos/CONTROL_VIDEOS.md` (generado desde `Videos/control_videos.json`; `python3 _video_kit/kit.py status|next`). Fuentes por tema en `Videos/Unidad N/_fuente_X.Y.Z/`.
- **Producir solo cuando el usuario lo pide.** La aprobación del guion está **dispensada** (decisión del usuario: se escribe desde el Word y se revisa después; los guiones quedan en `SCRIPT.md`). La voz la fija el usuario (ElevenLabs `eleven_v3`): Daniel 1.0–1.1; Liz 1.2, 1.4, 2.2 y 2.4; Jorge 1.3, 1.6, 2.1 y las Unidades 3, 4 y 5; David 1.5 y 2.3. IDs de voz en la guía §14. Nombre del autor ("Manuel Dardón") solo esporádicamente en ejemplos.
- **Estructura fija:** intro de 3 s (`LogoCurso.png`) → contenido → cierre ~4.6 s (`etc_iberoamerica_logo.svg`), ambos claros. `.mp4`/`.mp3` **no van a git** (solo en OneDrive; `.gitignore` también protege `.env`); sí se versionan guiones, composiciones, control y `_video_kit/`.
- **Reglas del guion:** 330–460 palabras (2–3 min); español neutro de México; moneda "dólares"; cifras y código SQL en palabras ("identificador" en vez de "ID", "entero" en vez de "INTEGER", "tipo booleano"); **sin mencionar la certificación** ni "examen"; ejemplos con AutoPrisma; etiquetas de tono `[curious]`/`[warmly]`/`[softly]` solo en `SCRIPT.md`. **Revisar siempre `cues.txt` tras narrar** (la voz a veces lee la etiqueta de tono, deforma términos como "SELECT" o dice "autobrisma"): corregir con `narrate --force` (cuesta créditos; ~2,000–2,800 por video).
- **Flujo:** `kit.py scaffold X.Y.Z` → leer `teoria.md` → `SCRIPT.md` → `kit.py narrate X.Y.Z --voice <ID> --voice-name <Nombre>` → revisar `cues.txt` → `_partes/{css,scenes,anim.spec}` → `python3 _video_kit/tools/build_anim.py X.Y.Z` (genera `anim.txt` con los tiempos de `cues.txt`) → `assemble_scenes.py X.Y.Z` (ensambla y valida) → `tools/snap_ends.py X.Y.Z` (capturas al final de cada escena; revisar la hoja de contactos) → `kit.py render X.Y.Z` (de uno en uno, en segundo plano) → `tools/check_video.py X.Y.Z`. Sin `at()` "a pelo": todo tiempo sale de `cues.txt`.
- **Si hay que corregir una frase en un video con el método antiguo** (segundos `at()` fijados a mano, sin `_partes/`): hay que resincronizar a mano todo lo posterior a la frase editada.
- **Windows:** la guía §12 tiene la puesta en marcha (`.env` a mano, `python _video_kit/kit.py setup|doctor|selftest`). Aquí (macOS) se usa `python3`.
- **Subida:** guía §15 (Camino B para reemplazar un video: subir el nuevo como "Calidad 2", borrar el viejo, renombrar a "Calidad 1", SAVE, verificar tras recargar).

---

## 9. Convenciones y entorno

- Escenario **AutoPrisma** en todo (nunca "nova"). Word sin emojis; HTML de actividades con emojis permitidos. Actividades: archivo único, puntaje por desempeño, botón Finalizar al final, id `its-bd-X.Y.Z`. Un `.html` por tema suelto en `Actividades/`. Teoría y Preguntas: un Word por lección.
- **Dataset AutoPrisma (`datos.js`):** `sucursales(id_sucursal PK, nombre, ciudad)`, `empleados(id_empleado PK, nombre, puesto, id_sucursal FK, comision_pct)`, `clientes(id_cliente PK, nombre, ciudad, email)`, `vehiculos(id_vehiculo PK, marca, modelo, anio, precio, id_sucursal FK, disponible)`, `ventas(id_venta PK, id_vehiculo FK, id_cliente FK, id_empleado FK, fecha, precio_venta)`. 3 sucursales, 6 empleados (1 gerente + 5 vendedores), 5 clientes (Iván Roca sin email; dos "Luis Toc"), 8 vehículos (`disponible` 0/1), 5 ventas.
- `docx` (Node) no viene preinstalado; `openpyxl` con `pip3 install openpyxl`. macOS bloquea (TCC) el acceso a `~/Downloads`: pedir al usuario que copie el archivo a la carpeta. El scratchpad se borra entre sesiones: **guardar scripts reutilizables dentro del proyecto**.
- **Duplicación de carpetas por normalización Unicode (OneDrive/Windows) — forma canónica NFC.** Nombres con tilde/ñ pueden quedar trackeados en git en NFC y NFD a la vez (GitHub muestra carpetas duplicadas; en NTFS son dos carpetas reales). Diagnóstico: `git -c core.quotepath=false ls-files -z` → decodificar UTF-8 → agrupar por `unicodedata.normalize('NFC', ruta)`; grupos con más de una variante son duplicados (comparar `git rev-parse HEAD:<ruta>` antes de borrar). Corregir con `git rm` normal de la variante NFD. **Nunca `git add -A`/`git add .` a ciegas** tras un `git rm --cached`: revisar `git status`.
- `.gitignore`: `.DS_Store`, `node_modules/`, `__pycache__/`, `.mp4`/`.mp3`, `.env`. `_generadores/node_modules/` sigue trackeado (limpiable con `git rm -r --cached _generadores/node_modules`). Los duplicados de OneDrive con sufijo `(1)` son copias en conflicto de sincronización: consolidar sobre el archivo original y borrarlos.
- Un `.git/index.lock` vacío y viejo sin procesos de git activos es un resto: se puede borrar.
- Memoria persistente adicional en el directorio de memoria de Claude; este `CLAUDE.md` es la fuente portable y editable por el usuario.
