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
- **CSS EN LÍNEA en cada etiqueta** con el atributo `style`. NADA de `<style>`, hoja aparte ni JavaScript. **Confirmado en la plataforma real (2026-09-10, prueba de campo con `_generadores/prueba-css-js-contenido-html.html`): el editor de Contenido HTML sanea tanto `<style>` como `<script>` sueltos — ni los estilos ni la interactividad JS sobrevivieron al guardar.** Esta restricción es un hecho de la plataforma, no solo una convención del curso: no volver a intentarlo. Cualquier interactividad tiene que lograrse con HTML nativo (ver más abajo) y cualquier efecto visual (incluidos fondos con gradientes, sombras, transiciones simples) tiene que ir como propiedad CSS válida dentro del propio atributo `style=""` de cada etiqueta — eso sí funciona, porque no depende de un bloque `<style>` aparte ni de selectores (`:hover`, `::before`, `@keyframes`, etc., que si dependen de un bloque `<style>`, no sobreviven).
- **Paleta e tipografía (decisión del usuario, 2026-09-10, sustituye la paleta original):** navy `#123a5c` (encabezados, negritas, cabecera de tablas), azul `#1a6fa3` (subtítulos, acentos, barra izquierda de recuadros, texto de código en línea), texto de cuerpo `#1e2f3f`, fondo claro de recuadros `#eaf4fb` — tomados del logo de IT Specialist (Certiport), en vez del navy/steel `#1f3864`/`#2e5496` originales. El bloque de código oscuro (`#0f172a`/`#e2e8f0`) y el chip gris de código en línea (`#f1f5f9`/`#e2e8f0` de fondo/borde) se mantienen sin cambio — son neutros y ya coexisten bien con la paleta nueva. **Tipografía:** `font-family: helvetica, arial, sans-serif;` en el contenedor interno (ver contenedor abajo); como el resto de etiquetas de prosa no fija su propia `font-family`, la heredan automáticamente — el único elemento que la fija aparte es el código (`Consolas,'Courier New',monospace`, intencional, no tocar). **Sin emojis** en el texto de prosa (título, párrafos, recuadros de Error común/Buena práctica/Listo para la certificación); se acepta un emoji puntual (🔹, ❓) únicamente como marcador de UI dentro de elementos interactivos tipo tarjeta/pregunta (ver siguiente punto), no como decoración de texto normal.
- **Interactividad con `<details>/<summary>` (decisión del usuario, 2026-09-10, opcional por tema):** como no hay JavaScript disponible, la única interactividad real posible es HTML nativo de "clic para revelar": tarjetas de términos clave (`<details>` por término, con el nombre en el `<summary>` y la definición dentro) y preguntas de autoevaluación tipo "toca para ver la respuesta razonada" (mismo patrón, con un emoji ❓ en el `<summary>`). Implementado por ahora solo en `1.0.1 Datos frente a información.html` como piloto aprobado por el usuario; no es obligatorio replicarlo en los demás temas salvo que se pida explícitamente — agregarlo bien (con contenido específico del tema, no genérico) es trabajo de contenido adicional por tema, no un cambio mecánico.
- **Moneda: usar `$` (no "quetzales" ni otro símbolo local)** — la plataforma es internacional y `$` se reconoce como dólar/peso/etc. en la mayoría de países hispanohablantes, a diferencia de "quetzales" (Guatemala) que no se entiende fuera de ese país. Verificado 2026-09-10: de los 87 fragmentos de Contenido HTML de las Unidades 1–3, solo `1.0.1 Datos frente a información.html` mencionaba moneda explícita ("4500 quetzales", agregado ese mismo día) — ya corregido a `$4,500`. Los nombres de ciudad como "Quetzaltenango" (parte del dataset AutoPrisma, no moneda) no se tocaron. Si se sigue usando `4500` sin símbolo en textos futuros está bien (es lo que ya predomina en el curso); si se pone símbolo, que sea `$`.
- Mapeo de encabezados: título de tema (`el.h1`)→`<h2>` (SÍ se incluye en el archivo del tema, a diferencia de la versión de un solo fragmento); subtítulo (`el.h2`)→`<h3>`; sub-subtítulo (`el.h3`)→`<h4>`.
- El archivo de Introducción y el de cada tema empiezan sin nada de portada del Word (se omite el rótulo de unidad, título y línea de objetivo de la primera página).
- **Todo el fragmento va envuelto en DOS contenedores anidados** (actualizado 2026-09-10; antes era uno solo, ver historial abajo):
  ```html
  <div style="width:100%;box-sizing:border-box;background-color:#fbfdff;background-image:linear-gradient(#e3edf5 1px, transparent 1px),linear-gradient(90deg, #e3edf5 1px, transparent 1px);background-size:26px 26px;padding:28px 0 32px;">
  <div style="max-width:900px;margin:0 auto;padding:0 24px;box-sizing:border-box;font-family:helvetica,arial,sans-serif;">
  ...contenido...
  </div>
  </div>
  ```
  El **div externo** no lleva `max-width`: es puro fondo, un gradiente-cuadrícula sutil (`background-image` con dos `linear-gradient`, 26px de paso) que se extiende a lo ancho de lo que sea que la plataforma le dé de contenedor (decisión del usuario, 2026-09-10 — "me encantó" el efecto de cuadrícula, pedido explícitamente sin restricción de ancho para que no se sienta encajonado). El **div interno** es el contenedor original de 2026-09-05 (motivo documentado abajo, sin cambios), y además ahora lleva la `font-family` nueva. **`_generadores/docx2html.py` ya genera este patrón de dos divs automáticamente** (función `wrap_container`, con la paleta nueva integrada) — no requiere ningún paso manual adicional al generar lecciones nuevas desde 3.2 en adelante. Los 87 fragmentos ya existentes de las Unidades 1–3 se migraron con un script de una sola vez (2026-09-10): swap de los 4 colores (`#1f3864→#123a5c`, `#2e5496→#1a6fa3`, `#eaf0f8→#eaf4fb`, `#1e293b→#1e2f3f`) + reemplazo del wrapper viejo por el nuevo de dos divs; verificado que no quedó ningún color viejo y que el conteo de `<div>`/`</div>` cuadra en los 87 archivos.
  Historial del contenedor original (2026-09-05, sigue vigente para el div interno): sin él, el texto queda pegado a los bordes del área de contenido de la plataforma al publicarse (los fragmentos son una secuencia plana de `<h2>/<h3>/<p>/<div>` sin margen horizontal propio). `max-width:900px` fija un ancho de lectura cómodo (~70-80 caracteres/línea) que no depende de qué tan ancho sea el contenedor de la plataforma; `padding:0 24px` + `box-sizing:border-box` garantizan un margen mínimo también en pantallas angostas. Se descartó `width:90%; margin:0 auto` (alternativa evaluada primero) porque en contenedores muy anchos deja líneas de texto demasiado largas.

**Cómo generarlo (recomendado, desde el Word ya hecho):**
```bash
cd _generadores
python3 docx2html.py --split "../Unidad N - .../Teoría/Lección X.Y - Título.docx" "../Unidad N - .../Contenido HTML" "X.Y"
```
`docx2html.py --split` lee el `.docx` (fuente autoritativa, así HTML y Word nunca se desincronizan), separa el contenido en cada encabezado de nivel de tema (`Heading1`), y para nombrar cada archivo de tema **lee la carpeta `Actividades/` hermana** (mismo Unidad N, ya debe existir con sus 5 —o N— actividades generadas primero) y empareja por orden; si el número de temas del `.docx` no coincide con el número de actividades en disco, el script imprime un `AVISO` — revísalo antes de dar la lección por terminada. Por eso el orden correcto es: generar primero las Actividades (paso 4 del checklist §10) y luego correr `docx2html.py --split` (o volver a correrlo si Actividades cambió después).

El modo de un solo fragmento sigue existiendo (`python3 docx2html.py "entrada.docx" "salida.html"`, sin `--split`) solo como utilidad de bajo nivel; **no lo uses como entregable final**, el estándar del curso es el modo `--split`. Alternativa desde el código fuente: `lib-leccion-html.js` (mismo API `el` que `lib-leccion.js` pero devuelve HTML) — úsalo solo si prefieres regenerar desde `leccionXY.js`.

**Retrofit ya aplicado (2026-09-05):** los 87 fragmentos ya generados de las Unidades 1, 2 y 3 (todas las Introducción/tema/Resumen existentes a esa fecha) se envolvieron a mano en el contenedor de arriba con un script de una sola vez; no hace falta repetirlo sobre esas unidades. Solo las lecciones generadas **después** de este cambio salen con el contenedor de forma automática vía `docx2html.py`; si algún archivo viejo llegara a regenerarse desde cero (no debería, ver §5b arriba), saldría igual gracias al `wrap_container` ya integrado.

## Dos subidas distintas e independientes a la plataforma (no confundir)

Smart C3 tiene **dos secciones separadas** donde se sube contenido del curso, cada una con su propia URL, su propio flujo, y que normalmente se hacen en momentos distintos (Contenido HTML primero, Actividades después o el mismo día pero como tarea aparte):

| | Qué se sube | Sección de Smart C3 | Detalle |
|---|---|---|---|
| **"ebook"** | Contenido HTML — los fragmentos de teoría (`Contenido HTML/`), Introducción + un archivo por tema | `content-manager/ebook` | §5c |
| **"Tasks"** | Actividades interactivas — el `.html` autocontenido de cada tema (`Actividades/`) | `content-manager/tasks` | §5e |

Ambas requieren que el outline (Unidad → Lección → Tema, §5d) ya exista de antemano. Si el usuario pide "subir la lección X" sin más, **preguntar cuál de las dos** (o si son ambas) antes de empezar, salvo que el contexto de la conversación ya lo deje claro.

## 5c. Subir el Contenido HTML a la plataforma (Smart C3 content manager)

Además de generarse localmente (§5b), el Contenido HTML debe **subirse manualmente a la plataforma real** donde lo ve el alumno. Esto se hace controlando el navegador Chrome del usuario (herramientas `mcp__claude-in-chrome__*` / skill `claude-in-chrome`), nunca por API. Flujo validado en sesión del 2026-09-05, con el que se subieron las Unidades 1 y 2 completas (63 temas).

**Plataforma:** `https://smartc3.co/content-manager/ebook` (el usuario ya tiene sesión iniciada en su Chrome; Claude opera esa sesión, no crea una propia). Producto: **Databases**.

**Navegación:** menú lateral eBook → árbol de Unidad → Lección → Tema. El árbol de la plataforma usa **nombres de lección en español** que no siempre coinciden literalmente con las carpetas locales (p. ej. la Unidad 2 aparece como "Gestión de Objetos con DDL", la Lección 2.1 como "CREATE, ALTER y DROP de tablas"), pero el orden y el contenido sí corresponden 1:1. El nodo de introducción de cada lección se llama **"X.Y Descripción"** en el árbol (no "Introducción") y corresponde a `Lección X.Y - Introducción.html`. **Los archivos `... - Resumen.html` NO se suben** (decisión del usuario, 2026-09-05) — no existe nodo para ellos en el árbol.

**El editor tiene dos modos:**
1. Por defecto, un WYSIWYG (TinyMCE) — no usar para pegar HTML crudo.
2. Al marcar la casilla **"Allow html styles"**, aparece un editor de código real (**Monaco**, el motor de VS Code) con pestañas "HTML EDITOR" / "HTML VIEWER". Este es el que hay que usar.

**⚠️ Bug de la plataforma — contenido obsoleto al cambiar de tema:** tanto el modal flotante antiguo "Source Code" (icono `<>` dentro del "···" del toolbar) como, a veces, el propio editor Monaco recién montado pueden mostrar el HTML del **tema anteriormente abierto**, no el del tema actual, incluso aunque el título de la pantalla ya diga el tema correcto. **Nunca te fíes de lo que se ve en pantalla para decidir si un tema "ya está actualizado".** La forma segura de trabajar es: siempre hacer un **reemplazo completo** del valor (`model.setValue(...)`) con el HTML que corresponde según el nombre del archivo local — nunca editar/parchear lo que aparece, y nunca usar el modal `<>` para verificar. Como es un reemplazo total, el contenido viejo que se ve en pantalla es irrelevante. Después de guardar, si quieres verificar, navega a otro tema y regresa: si el HTML mostrado en ese segundo vistazo coincide con el archivo local, quedó bien guardado.

**⚠️ Bug de la plataforma — Monaco no montado si no pasas por "HTML EDITOR" (encontrado 2026-09-12):** al cambiar de tema, si el panel queda mostrando la pestaña "HTML VIEWER" (o cualquier otra vista) en vez de "HTML EDITOR", `window.monaco.editor.getEditors()` devuelve un arreglo vacío y `editors[0].getModel()` truena. Por eso el script SIEMPRE debe hacer clic explícito en la pestaña **"HTML EDITOR"** antes de tocar `window.monaco` (ver paso 3 y la plantilla abajo, ya actualizada con ese clic) — no asumas que Monaco ya está montado solo porque el tema cambió de título.

**Flujo por tema (repetible):**
1. Clic en el tema en el árbol (confirmar con una captura que el título de la pantalla dice el tema correcto).
2. Leer el archivo local exacto en `Unidad N .../Contenido HTML/`.
3. Para el **escapado del HTML**, no lo hagas a mano: genera el literal ya escapado con Python, por ejemplo `python3 -c "import json,sys; print(json.dumps(open(sys.argv[1],encoding='utf-8').read()))" "ruta/al/archivo.html"` — la salida es un string JSON válido tal cual como literal de JavaScript (comillas dobles, `\"`, `\n`, etc. ya resueltos), mucho más confiable que escapar a mano en lecciones largas. Con eso arma y ejecuta con `javascript_tool` (o `mcp__claude-in-chrome__javascript_tool`) un único script que: hace clic en la pestaña **"HTML EDITOR"** (por el bug de arriba) → marca "Allow html styles" si no está marcada → espera a que monte Monaco → fija el HTML exacto → guarda. Plantilla (sustituir solo `newVal` por la salida de `json.dumps`):
   ```js
   var tabs = Array.from(document.querySelectorAll('button, [role=tab]')).filter(function(b){return b.textContent.trim().toUpperCase()==='HTML EDITOR';});
   if (tabs[0]) tabs[0].click();
   await new Promise(function(r){setTimeout(r,300);});
   var newVal = "...salida de json.dumps sobre el archivo local...";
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
4. Repetir con el siguiente tema. Cada 5-10 temas, o al terminar una lección, conviene verificar con una captura que el guardado persistió (navegar a otro tema y volver).

**Intentos descartados (no reintentar):**
- **Servidor HTTP local + `fetch()`** para traer el HTML sin pegarlo manualmente en el script: Chrome bloquea la petición desde el sitio público `https://smartc3.co` hacia `localhost` por la política **Private Network Access**, y el permiso que lo desbloquearía requiere una interacción humana real en el navegador — la llamada se queda colgada indefinidamente (~45s de timeout) sin que Claude pueda resolverlo. No sirve ni siquiera agregando los headers CORS/PNA en el servidor.
- **El modal flotante "Source Code"** (`···` → `<>` en el toolbar de TinyMCE): confirmado que muestra contenido del tema anterior, no del actual. No usarlo para leer ni para escribir.

**Nota operativa:** una llamada a `javascript_tool` puede fallar de forma transitoria con un error tipo "claude-sonnet-5[1m] is temporarily unavailable (timed out), so auto mode cannot determine the safety of ... right now" — es un timeout del clasificador de seguridad de auto mode, no un problema del script ni de la plataforma. Basta con reintentar la misma llamada sin cambios.

**Estado (actualizar conforme se avance):** Unidad 1 (42 temas), Unidad 2 (21 temas) y Unidad 3 Lección 3.1 (11 temas: Descripción + 3.1.1–3.1.8, 3.1.10, 3.1.11) completas en la plataforma. Además, el 2026-09-12 se re-subieron los 58 temas de Unidades 1–3 que tienen tabla, para propagar el fix de fondo blanco en `<td>` (ver §9) — verificado con spot-check visual tras la subida. Próximo: subir el resto de Unidad 3 (3.2, 3.3) y Unidades 4–5 cuando esas lecciones estén listas, con este mismo flujo.

## 5d. Crear el outline (Unidad → Lección → Tema) en la plataforma (Smart C3 outline builder)

Antes de poder subir Contenido HTML (§5c) a una Unidad/Lección/Tema, esos nodos deben **existir primero** en el árbol de la plataforma. Se crean con el mismo enfoque de Claude in Chrome (nunca por API). Flujo validado en sesión del 2026-09-05, con el que se creó el outline completo de las Unidades 3, 4 y 5 basándose únicamente en `Temario-Curso-ITS-Databases.md` — sin necesidad de tener aún Teoría/Preguntas/Actividades producidas para esas lecciones.

**Plataforma:** `https://smartc3.co/content-manager/outline` (misma sesión de Chrome del usuario). Producto: **Databases**.

**Estructura del árbol:** Unidad (`Unit`) → Lección (`Lesson`) → Tema (`Topic`), más un nodo `"X.Y Descripción"` (también tipo `Topic`) al inicio de cada lección, para la introducción. **No existe nodo para "Resumen"** — igual que en el contenido (§5c), no se sube ni se crea.

**"IMPORT OUTLINE" NO es un importador de archivo** — es en realidad "Clone Outline" (clona la estructura completa de otro producto). No sirve para generar el outline desde el Temario; hay que crear cada nodo a mano con "ADD OUTLINE ITEM".

**Convención de nombres** (deducida de cómo ya estaba armado el outline de las Unidades 1 y 2 — no es una copia mecánica del Temario, requiere el mismo criterio al crear unidades nuevas):
- **Unidad**: numeral romano + punto + título corto, sin "(Objetivo ITS N)" — p. ej. `"III. Recuperación de Datos"`.
- **Lección**: título corto, tipo sustantivo. A veces se abrevia respecto al Temario (p. ej. "Elegir la clave primaria" → "Claves primarias", "Agregar datos (funciones de agregación)" → "Funciones de agregación"); otras veces se deja igual si ya es un sustantivo corto (p. ej. "CREATE, ALTER y DROP de tablas"). Es un juicio editorial, no una transformación mecánica.
- **Tema**: `"X.Y.Z <título>"`, tomado del título del Temario pero **sin el emoji ni el paréntesis de analogía/ejemplo** al final (p. ej. "¿Qué es una vista y para qué sirve? — 🌍 (ventana / resumen filtrado)" → `"2.2.1 ¿Qué es una vista y para qué sirve?"`). Si el título del Temario trae una cláusula descriptiva larga después de los dos puntos, se puede acortar (p. ej. "De la hoja de cálculo a la base de datos: por qué Excel no basta" → "1.0.2 De la hoja de cálculo a la base de datos").

**Flujo para crear un nodo:**
1. Seleccionar el nodo padre en el árbol (el modal "Add Outline Item" toma como `Parent` lo que esté seleccionado en ese momento). Para crear una **Unidad** nueva, en cambio, marcar la casilla **"Create at root level"** (deja el Parent en root; el "Outline Type" pasa a mostrar `Benchmark`/`Capstone Project`/`Summary Assessment`/`Unit`).
2. Clic en **"ADD OUTLINE ITEM"**.
3. Abrir el dropdown **"Outline Type"** y elegir el tipo correspondiente al nivel: `Unit` (root), `Lesson` (dentro de una Unit), `Topic` (dentro de una Lesson). **⚠️ El dropdown muestra siempre las mismas 4-6 opciones, pero su posición vertical en pantalla varía de una apertura a otra** (según el estado previo del modal) — **nunca asumas una coordenada fija: toma una captura del dropdown recién abierto antes de hacer clic en la opción**, o puedes seleccionar por error un tipo equivocado (pasó una vez: se creó — a tiempo de corregirlo — un ítem tipo "Practice Exercise" en vez de "Topic" por confiar en una coordenada de una apertura anterior).
4. Escribir el nombre en el campo (su etiqueta cambia según el tipo elegido: "Unit"/"Lesson"/"Topic").
5. Guardar con **"SAVE & CREATE NEW"** si el siguiente nodo es HERMANO del mismo padre y mismo tipo (mantiene Parent y Outline Type, solo limpia el campo de nombre — permite encadenar creaciones rápido) o con **"SAVE"** si es el último de ese grupo (cierra el modal).
6. **Verificar cada bloque de creaciones** (por lección, o al terminar una unidad) recargando la página (F5) y expandiendo el árbol — no basta con confiar en el toast de "successfully saved": un clic mal calculado en el dropdown puede resultar en 0 nodos creados, o en un nodo del tipo equivocado, sin que se note en la captura inmediata.

**Errores encontrados y cómo se evitaron:**
- **El checkbox "Create at root level" y el resto de los campos comparten filas muy próximas** — un clic pensado para descartar el dropdown desplegado a veces cae sobre ese checkbox y lo activa/desactiva sin querer, cambiando el `Parent` a "root" de golpe. Revisar siempre el campo `Parent:` en la parte superior del modal antes de guardar.
- **Un `SAVE & CREATE NEW` que en apariencia no limpió el campo** (mismo texto seguía visible en la captura inmediatamente posterior) resultó, en un caso, en que el guardado NO se había ejecutado realmente (el clic había caído en otro punto por el dropdown superpuesto) — el nodo simplemente no apareció después. La única forma confiable de confirmarlo es recargar y expandir el árbol, no fiarse del toast visible en la captura inmediata.
- **Pulsar Escape para cerrar un dropdown abierto en realidad cierra el modal COMPLETO** (se pierde todo lo tecleado) — en su lugar, hacer clic en cualquier área neutra del modal (p. ej. el título "Add Outline Item") para descartar el overlay del dropdown sin perder el formulario.

**Estado (actualizar conforme se avance):** Unidades **III** (Recuperación de Datos: 3 lecciones, 27 temas + descripciones), **IV** (Manipulación de Datos con DML: 3 lecciones, 11 temas + descripciones) y **V** (Solución de Problemas: 3 lecciones, 9 temas + descripciones) creadas en el outline el 2026-09-05, basándose únicamente en el Temario (antes de que existiera Teoría/Preguntas/Actividades de esas lecciones, salvo 3.1 que ya estaba). **No se incluyó un nodo para el "Cierre — Repaso y simulacro"** del Temario (decisión del usuario, 2026-09-05) por no pertenecer a un objetivo ITS específico. Próximo: subir Contenido HTML (§5c) a estos nodos conforme cada lección tenga su Teoría/Actividades producidas.

## 5e. Subir las Actividades interactivas a la plataforma (Smart C3 — sección Tasks)

Además del Contenido HTML (§5c, que va en el editor "ebook") y del árbol de temas (§5d, "outline"), cada tema interactivo de `Actividades/` se sube **también, por separado**, a la sección **Tasks** del content manager — es la pieza que realmente conecta la actividad HTML autocontenida con el curso para que el alumno la vea como ejercicio calificable. Flujo validado en sesión del 2026-09-13, con el que se subieron las 9 actividades de la Lección 3.2 y las 4 de la Lección 3.3 (13 en total).

**Plataforma:** `https://smartc3.co/content-manager/tasks` (misma sesión de Chrome del usuario). Producto: **Databases**.

**Navegación:** selector **"Assessment or Unit"** → elegir la Unidad (p. ej. "III. Recuperación de Datos", con nombres romanos como en §5d). Selector **"Courses"** → marcar el checkbox **"Databases Fundamentals (DB-FULL-01)"** (esto agrega una columna `DB-FULL-01` a la tabla, necesaria para el paso final de cada tema). Se despliega un árbol Unidad → Lección → Tema; el nodo de introducción de cada lección se llama **"X.Y Descripción"** igual que en §5c, y — igual que ahí — **no lleva Task** (no hay archivo de introducción en `Actividades/`, solo en `Contenido HTML/`), así que se empieza directo en el primer tema numerado (X.Y.1).

**Flujo por tema (repetible):**
1. En la fila del tema (p. ej. "3.2.1 WHERE y operadores de comparación"), clic en el botón **"+"** de la columna Actions → se abre el modal **"Add Task"** con varias opciones de tipo de task (Live In-App, XML, WordPress, H5P Content, Code Check, Captivate, iFrame, External Link, **HTML**, Custom Task...).
2. Clic en **HTML** → se abre un segundo modal, también llamado "Add Task", con: campo **Title**, campo **Topic** (ya viene prellenado con el tema correcto — no tocar), pestañas **HTML EDITOR** / **HTML VIEWER** (mismo editor Monaco que en §5c), y más abajo Description/Minutes/**"Is Task Visible?"** (toggle, viene ya en ON por defecto — no hace falta tocarlo).
3. En **Title**, escribir el nombre del archivo de la actividad **sin la extensión `.html`** (p. ej. `3.2.1 WHERE y operadores de comparación`), exactamente igual a como se ve en la carpeta `Actividades/`.
4. Pegar el contenido completo del archivo `.html` de la actividad en el editor Monaco (ver método recomendado más abajo — los archivos de actividad pesan 130-160 KB, demasiado para escribirlos o para embeberlos como string literal en una llamada de `javascript_tool`).
5. Bajar hasta el fondo del modal y pulsar **SAVE**.
6. Tras guardar, el botón "+" de esa fila se reemplaza por un grupo de iconos de acción: lápiz (Edit), un icono de cámara/ojo (Preview), un icono de pizarra/monitor (**Certification Parameters** — confirmar con `hover` antes de hacer clic la primera vez, el tooltip lo confirma), un basurero (Delete) y un icono de notas (otro más). Clic en el icono de **Certification Parameters**.
7. Se abre el modal **"Certification Values - <nombre del tema>"** con un único select **Level**. Desplegarlo — solo tiene una opción, **Default** — seleccionarla y pulsar **SAVE** (botón junto al select, dentro del mismo modal).
8. Cerrar el modal (clic en el título o fuera del cuadro, no usar Escape — igual que en §5d, Escape puede comportarse de forma inesperada en estos modales de Smart C3).
9. **Marcar el checkbox de la columna `DB-FULL-01`** en la fila del tema (el mismo checkbox que se activó arriba de la tabla para el curso, pero aquí es por-tema). Este paso **no lo describió originalmente el usuario** al explicar el flujo, pero se descubrió en esta sesión comparando contra temas de la Lección 3.1 ya subidos anteriormente: sin este checkbox marcado, la task queda creada pero visualmente "sin marcar" en esa columna, mientras que todas las tasks de 3.1 ya subidas SÍ lo tenían marcado — así que se volvió parte obligatoria del flujo, después de Certification Parameters, para dejar el tema en el mismo estado que los ya confirmados. El clic guarda solo (aparece el toast de "successfully saved"), no hace falta un botón Save aparte.
10. Repetir con el siguiente tema.

**Cómo pegar el contenido de forma confiable (sin escribirlo ni embeberlo en el script):** dado el tamaño de los archivos de actividad, la forma robusta es usar el portapapeles del sistema en vez de `model.setValue(...)` vía `javascript_tool` (que sí se usa en §5c para los fragmentos de Contenido HTML, mucho más chicos):
```bash
cat "Unidad N .../Actividades/X.Y.Z Título.html" | pbcopy
```
Luego, en el navegador: clic dentro del editor Monaco (línea 1) y `key` con `cmd+v`. **Aviso:** el primer intento de pegar justo después de abrir el modal a veces no toma efecto (el editor visualmente sigue en blanco) — tomar una captura después de pegar para confirmar que el contenido apareció (buscar la línea final con `window.Xp.init({id:"its-bd-X.Y.Z", ...})` cerca del principio del bloque de script, y `</html>` al final); si sigue vacío, repetir el clic + `cmd+v` una vez más, normalmente basta con el segundo intento.

**Verificación:** después de guardar cada task, una captura de pantalla de la fila del tema debe mostrar: el ícono `HTML` junto al nombre del sub-nodo (confirma que el tipo de task quedó bien), el ícono de ojo bajo "Is Visible" (visible), y el checkbox bajo `DB-FULL-01` marcado. Verificar esto en cada tema antes de pasar al siguiente evita descubrir errores solo hasta el final.

**Estado (actualizar conforme se avance):** Lección 3.1 (11 temas) ya estaba subida de una sesión anterior. Lecciones **3.2 (9 temas)** y **3.3 (4 temas)** subidas completas el 2026-09-13 — 13/13, siguiendo este flujo. Pendiente: Unidades 4 y 5 cuando tengan Actividades producidas.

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
- ✅ **Lección 3.2** Ordenar y filtrar datos (OD 3.2, **9 temas**) — teoría (~36,800 caracteres, sin emojis) + preguntas (27, 3 por tema) + 9 actividades, todas con `makePlayground` + `makeExercise`: 3.2.1 WHERE y operadores de comparación, 3.2.2 AND/OR/NOT, 3.2.3 ORDER BY, 3.2.4 LIKE y comodines, 3.2.5 BETWEEN, 3.2.6 IN/NOT IN, 3.2.7 TOP/LIMIT, 3.2.8 IS NULL/IS NOT NULL, 3.2.9 ANY/ALL. Generadores: `_generadores/leccion32.js`, `_generadores/preguntas32.js`; las 9 actividades se armaron con un script Python de una sola vez sobre copias de `3.1.6 INNER JOIN.html` refrescadas con `refresh_shared_blocks.py`. Verificado en headless: `test_activity_smoke.js` sin errores en las 9 (antes y después de inyectar preguntas con `inject_preguntas.py`), y verificación adicional de corrección real de las 9 soluciones embebidas con `test_activity_21.js` (todas califican `msg ok`). Contenido HTML generado en modo `--split` (11 archivos, sin AVISO de descuadre).
  - **Extensión del motor para 3.2:** `motor-sql.js` gana en `WHERE`: **`LIKE`/`NOT LIKE`** (comodines `%`/`_` traducidos a RegExp, insensible a mayúsculas), **`BETWEEN`/`NOT BETWEEN`**, **`IN`/`NOT IN`** (con lista literal o con subconsulta — ver más abajo), **`TOP n`/`TOP (n)`** (tras SELECT/DISTINCT) y **`LIMIT n`** (al final de la consulta; error amistoso si se usan ambos juntos), y **`ANY`/`ALL`** (comparación cuantificada contra una subconsulta o lista, con la regla estándar de que `ALL` sobre un conjunto vacío es verdadero y `ANY` es falso). Para IN/ANY/ALL con subconsulta, el tokenizer ahora guarda el offset de carácter (`start`) de cada token, lo que permite a `readParenGroupExpr()` extraer el texto SQL crudo de la subconsulta (entre el `(` y su `)` que hace juego, contando profundidad de paréntesis) sin tener que reconstruirlo a partir de tokens — la subconsulta se ejecuta luego con el mismo `executeSelect()` que ya resolvía vistas, así que es **no correlacionada** (no ve la fila externa), simplificación documentada en la teoría. De paso, **`ORDER BY` ahora también acepta el alias de una columna calculada** (antes solo columnas reales de las tablas) — cambio aditivo que además prepara el terreno para ordenar por el alias de una función de agregación en 3.3. Verificado con 34 pruebas en Node (31 de funciones nuevas + regresión explícita de JOIN/UNION/DDL/VIEW/PROCEDURE/FUNCTION/INDEX de las Unidades 1–3.1).
- ✅ **Lección 3.3** Agregar datos — funciones de agregación (OD 3.3, **4 temas**) — teoría (~16,400 caracteres, sin emojis, con todos los ejemplos numéricos verificados contra el motor antes de escribirlos) + preguntas (13) + 4 actividades: 3.3.1 COUNT/SUM/AVG/MIN/MAX, 3.3.2 GROUP BY, 3.3.3 HAVING (vs. WHERE), 3.3.4 Taller de reportes con agregación (combina JOIN + WHERE + GROUP BY + HAVING + ORDER BY). Generadores: `_generadores/leccion33.js`, `_generadores/preguntas33.js`; las 4 actividades se armaron igual que 3.2, copiando y refrescando `3.2.9 ANY y ALL.html`. Verificado en headless igual que 3.2: sin errores, preguntas inyectadas correctamente, las 4 soluciones embebidas califican `msg ok`. Contenido HTML en modo `--split` (6 archivos). **Con esta lección se completa la Unidad 3.**
  - **Extensión del motor para 3.3 (la más profunda desde 3.1 — toca la ejecución central del SELECT):** `motor-sql.js` gana `GROUP BY col1, col2, ...` y `HAVING <condición>` (mismo parser que WHERE, vía `parseExpr`), y las funciones **`COUNT`/`SUM`/`AVG`/`MIN`/`MAX`** (con `COUNT(*)` como único caso válido de `*` como argumento de función). Diseño: cuando la consulta agrupa o usa una agregación en el SELECT o el HAVING, las filas de `ctxs` se sustituyen por "contextos de grupo" (`{__group:true, __rows, __rep, __groupRefs}`) **antes** de la proyección — el resto del pipeline (proyección, `HAVING`, `ORDER BY`, `DISTINCT`, `TOP`/`LIMIT`) no cambió ni una línea, porque `resolve()` y el caso `"call"` de `evalScalar()` ya distinguen un contexto de grupo de una fila normal. `resolve()` en modo grupo exige que la columna esté en `GROUP BY` (si no, error amistoso — el mismo tipo de error que se enseñará en la Unidad 5); `SELECT *`/`t.*` junto con agregación también se rechaza con error amistoso. Sin `GROUP BY`, toda la tabla es un solo grupo (agregación de tabla completa, p. ej. `SELECT COUNT(*) FROM ventas`); si ese grupo queda vacío (por `WHERE`), igual produce una fila de resultado (`COUNT(*)=0`, `SUM`/`AVG`/`MIN`/`MAX`=`NULL`), como en un motor real. Verificado con 23 pruebas en Node (agregación de tabla completa, `GROUP BY` simple y con varias columnas, columna no agrupada → error, `SELECT *` + `GROUP BY` → error, `HAVING` con y sin `WHERE`, `ORDER BY` sobre alias de `SUM`, más regresión explícita de JOIN/LIKE/BETWEEN/IN/TOP/ANY-ALL/IS NULL/UNION/DDL/VIEW/PROCEDURE/FUNCTION/INDEX).
  - Las 20 actividades de Unidad 1, las 17 de Unidad 2 y las 11 de 3.1 **no se tocaron** (cada una embebe su propia copia congelada del motor); las 9 de 3.2 embeben el motor con `LIKE`/`BETWEEN`/`IN`/`TOP`/`LIMIT`/`ANY`/`ALL`; las 4 de 3.3 embeben el motor completo con agregación.

✅ **Rediseño de Contenido HTML aplicado a las Unidades 1, 2 y 3 (2026-09-10)** — los 87 fragmentos existentes (Unidad 1: 49, Unidad 2: 25, Unidad 3: 13) se migraron a la nueva paleta/tipografía/fondo de cuadrícula del §5b (ver ahí el detalle completo) mediante un script de una sola vez: swap de los 4 colores viejos y reemplazo del contenedor por el nuevo de dos divs. Se verificó que no quedó ningún color viejo (`#1f3864`/`#2e5496`/`#eaf0f8`/`#1e293b`) y que el HTML de los 87 archivos sigue balanceado. De paso se corrigió la única mención de moneda local del curso ("4500 quetzales" en `1.0.1 Datos frente a información.html`, agregada ese mismo día) a `$4,500`, por ser una plataforma internacional. `_generadores/docx2html.py` (función `wrap_container` + constantes de color) quedó actualizado para que las lecciones futuras (3.2 en adelante) salgan ya con el estándar nuevo sin parcheo manual. Pendiente si se pide: replicar la interactividad `<details>` (piloto en 1.0.1) en más temas — es trabajo de contenido por tema, no mecánico.

✅ **Fondo blanco en el cuerpo de las tablas de Contenido HTML (2026-09-12)** — el fondo de cuadrícula del contenedor (§5b) se traslucía a través de las celdas `<td>` de las tablas comparativas, porque ni la `<table>` ni los `<td>` tenían `background` propio (los `<th>` de cabecera sí, por su navy `#123a5c`). Se agregó `background:#ffffff;` al `style` de cada `<td>` (no a `<table>` ni a `<th>`, que ya se distinguen bien) en los **58 archivos** de Contenido HTML de las Unidades 1–3 que tienen tabla (674 celdas `<td>` en total), vía script de una sola vez. `_generadores/docx2html.py` (`render_table`) quedó actualizado con el mismo `background:#ffffff;` en el `<td>` que genera, así que las lecciones futuras (3.2 en adelante) salen ya con el fondo correcto sin parcheo manual.

**Unidades 4–5:** ⬜ contenido (Teoría/Preguntas/Actividades) pendiente. Ver el temario para sus lecciones/temas. **UNIDAD 3 COMPLETA (3.1, 3.2, 3.3 — 24 temas, 24 actividades). SIGUIENTE: Unidad 4 (Manipulación de Datos con DML) o subir el Contenido HTML de 3.2/3.3 a la plataforma (§5c) si se pide.**

✅ **Outline (estructura de nodos) de las Unidades III, IV y V ya creado en la plataforma** (§5d) el 2026-09-05 — Unit/Lesson/Topic + "X.Y Descripción" para las 9 lecciones nuevas (3.2, 3.3, 4.1–4.3, 5.1–5.3), listo para recibir Contenido HTML (§5c) en cuanto cada lección tenga su Teoría/Actividades. Sin nodo de "Cierre — Repaso y simulacro" (decisión del usuario).

Resumen:
- U3 Recuperación: 3.1 ✅ SELECT+JOINs (11 temas), 3.2 ✅ ordenar/filtrar (9 temas), 3.3 ✅ agregación (4 temas). **UNIDAD 3 COMPLETA.**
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
5a. **Si la Unidad/Lección/Tema aún no existen en el outline de la plataforma, crearlos primero (§5d)** — es un prerrequisito de 5b, no se puede subir contenido a un nodo que no existe.
5b. **Subir el Contenido HTML a la plataforma (§5c), si el usuario lo pide:** solo Introducción + temas (nunca el Resumen), siguiendo el flujo de §5c (Claude in Chrome + script de Monaco). Verificar cada tantos temas navegando a otro y regresando, por el bug de contenido obsoleto descrito en §5c.
5c'. **Subir las Actividades a la plataforma, sección Tasks (§5e), si el usuario lo pide** — es un proceso aparte del anterior (otra sección de Smart C3, "Tasks" no "ebook"): un tema a la vez, Add Task → HTML → título = nombre de archivo sin extensión → pegar el `.html` completo (vía portapapeles, no `javascript_tool`, por el tamaño) → Save → Certification Parameters → Default → Save → marcar el checkbox de la columna del curso (`DB-FULL-01`). Ver §5e para el detalle completo y los pasos que no son obvios a la primera.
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
