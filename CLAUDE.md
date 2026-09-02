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
- **`218759776-...MTA-98-364.pdf`** — libro antiguo; cantera de contenido a reescribir (no copiar literal).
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

Además del Word, **cada lección tiene una versión HTML de su contenido teórico** (una por lección, NO por tema, y NO es una página web: es un **fragmento** sin `<html>`/`<head>`/`<body>`). Se pega en el editor HTML de la plataforma (es un TinyMCE; hay que activar la casilla **"Allow html styles"** para que respete los estilos).

Reglas del fragmento:
- **CSS EN LÍNEA en cada etiqueta** con el atributo `style`. NADA de `<style>`, hoja aparte ni JavaScript.
- Es solo el contenido: **empieza en "Descripción de la lección"** (se omite la portada del Word: rótulo de unidad, título y línea de objetivo).
- Mismo look sobrio del Word: encabezados navy `#1f3864` / steel `#2e5496`, texto `#1e293b`, tablas con cabecera navy, recuadros con barra izquierda steel sobre `#eaf0f8`, bloque de código oscuro, código en línea con chip gris. **Sin emojis.**
- Mapeo de encabezados: título de tema (`el.h1`)→`<h2>`; subtítulo (`el.h2`)→`<h3>`; sub-subtítulo (`el.h3`)→`<h4>`.

**Cómo generarlo (recomendado, desde el Word ya hecho):**
```bash
cd _generadores
python3 docx2html.py "../Unidad N - .../Teoría/Lección X.Y - Título.docx" "../Unidad N - .../Contenido HTML/Lección X.Y - Título.html"
```
`docx2html.py` convierte el `.docx` (fuente autoritativa) al fragmento, así **HTML y Word nunca se desincronizan**. Funciona aunque se haya perdido el script `leccionXY.js` (a las Lecciones 1.0–1.3 les pasó: solo quedaba el `.docx`). Alternativa desde el código fuente: `lib-leccion-html.js` (mismo API `el` que `lib-leccion.js` pero devuelve HTML) — úsalo solo si prefieres regenerar desde `leccionXY.js`.

## 6. Estándar de PREGUNTAS (Word)

- **2 a 5 preguntas POR TEMA** (según el contenido). Tres tipos: **`mc`** (opción múltiple, 1 correcta), **`ms`** (selección múltiple, varias), **`cloze`** (arrastrar y soltar palabras en un párrafo: huecos `{1}{2}...` + banco de palabras + línea de respuestas). Clave de respuestas resaltada en verde. **SIN emojis.**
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
- `quiz.js` → **`QuizChoice(sel,{options:[{label,ok,fb}]})`** y **`QuizSort(sel,{items:[{label,cat}],cats:[{id,label}],hint})`**. Reportan a `Xp` usando el selector como id.
- `sql-ui.js` → **`renderSchema(sel,tablas,meta)`**, **`makePlayground(sel,sqlInicial)`** (no evaluable), **`makeExercise(sel,{starter,solution,hint,orderSensitive})`** (evaluable). Usa `SQLMini` + `AUTOPRISMA`.
- `motor-sql.js` → global **`SQLMini.execute(sql, db)`**: mini-motor SQL propio. Soporta SELECT con alias, INNER/LEFT/RIGHT/FULL/CROSS JOIN, WHERE (=,<>,<,>,<=,>=,AND,OR,NOT,IS NULL), ORDER BY, `*`, `t.*`. Cadenas en comilla simple. Errores en español.
- `datos.js` → global **`AUTOPRISMA`** = `{schema, data}` (ver §8).
- En las actividades, los emojis **sí** están permitidos (a diferencia de los Word).

### 7.5 Cómo crear una actividad nueva (método recomendado: copiar plantilla)
La forma más fiable es **copiar una actividad existente del mismo tipo** y cambiar solo lo propio:
- Tipo con SQL (simulador): copiar **`Unidad 1 .../Actividades/1.1.2 Registros y filas.html`**.
- Tipo solo conceptual (quiz): copiar **`.../1.1.1 Entidades.html`**.
En la copia, cambia únicamente: el `<title>`, el breadcrumb del `.head`, el markup de los `.step`, el `window.Xp.init({id:"its-bd-X.Y.Z", title:"..."})` y el `<script>` de configuración final (los `QuizChoice`/`makeExercise`/etc.). **No toques los bloques `<style>`/`<script>` compartidos** (son idénticos en todas, provienen de `_fuente-assets/`).

### 7.6 Si cambia el DISEÑO o el CONTRATO (afecta a todas)
Edita `_fuente-assets/*` y re-genera. El inliner `_fuente-assets/build_single.py` (también en `_generadores/`) toma actividades en forma modular (`index.html` + `assets/`) y produce el `.html` único; su registro (slug/código/título) está dentro del script y hay que ampliarlo por lección. Si las modulares ya no existen, propaga el cambio re-inyectando los bloques compartidos en cada `.html`.

### 7.7 Verificar una actividad EN VIVO
El visor de esta herramienta muestra archivos FUERA del proyecto como snapshot (no ejecuta JS) al usar `navigate`. Para verlos ejecutándose: **editar el `.html` con Write/Edit** (el hook lo carga como `data:` y corre el JS), luego probar con `javascript_tool` **sin volver a navegar**. Prueba: (1) responder ejercicios, (2) ir al último paso, pulsar Finalizar, (3) capturar el mensaje con un listener de `message` (es asíncrono: léelo en una llamada posterior), (4) restaurar enviando `window.postMessage(JSON.stringify({type:'html-task-start',payload:{screen:1}}),'*')`.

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
- ✅ **Lección 1.5** Normalización (OD 1.5) — teoría + preguntas + 5 actividades (1.5.1 por qué, 1.5.2 1FN, 1.5.3 2FN, 1.5.4 3FN, 1.5.5 taller).
- ✅ **Lección 1.6** Protección de datos (OD 1.6) — teoría + preguntas + 6 actividades. **UNIDAD 1 COMPLETA** (7 lecciones, 35 actividades).
- ✅ **Proyecto integrador Unidad 1** — carpeta `Proyecto/`: enunciado Word ("Clínica Vitalis"), `arranque.sql` (andamiaje MySQL) y `solucion.sql` (referencia docente).
- ✅ **Contenido HTML Unidad 1** — carpeta `Contenido HTML/`: los 7 fragmentos HTML de teoría (uno por lección) para el editor de la plataforma (§5b).

**Unidades 2–5:** ⬜ pendientes. Ver el temario para sus lecciones/temas. **SIGUIENTE: Unidad 2 (DDL), Lección 2.1.** Nota: la U2+ ya puede usar de verdad el motor SQL (`SQLMini`) para CREATE/ALTER/DROP y consultas; considerar ampliar `motor-sql.js` si se necesitan sentencias que hoy no soporta (solo hace SELECT). Resumen:
- U2 Objetos con DDL: 2.1 crear/alterar/eliminar tablas, 2.2 vistas, 2.3 procedimientos/funciones, 2.4 índices.
- U3 Recuperación: 3.1 SELECT+JOINs (11 temas), 3.2 ordenar/filtrar (9 temas), 3.3 agregación.
- U4 DML: 4.1 INSERT, 4.2 UPDATE, 4.3 DELETE.
- U5 Solución de problemas: 5.1 DDL, 5.2 recuperación, 5.3 DML (+ cierre/simulacro).

**IMPORTANTE:** las 20 actividades de las Lecciones 1.0–1.3 YA están en formato archivo único con integración Xperienceed y verificadas. Las lecciones 1.4+ deben producirse **directamente en ese formato**.

---

## 10. Cómo producir una lección completa (checklist)

1. Leer los sub-objetivos de esa lección en `ITS OD 201 Databases 0525.pdf` y sus temas en el Temario.
2. **Teoría:** `leccionXY.js` con `lib-leccion.js` → generar el `.docx` en `Teoría/`. Verificar extensión (~40k) y ausencia de emojis.
2b. **Versión HTML de la teoría (§5b):** `python3 docx2html.py` sobre el `.docx` → fragmento en `Contenido HTML/`. Verificar que sea fragmento (sin `<body>`), que empiece en "Descripción de la lección" y sin emojis.
3. **Preguntas:** `preguntasXY.js` con `lib-preguntas.js` → `.docx` en `Preguntas/` (2–5 por tema, 3 tipos).
4. **Actividades:** una por tema. Copiar la plantilla de HTML del tipo adecuado (§7.5), adaptar contenido, poner `Xp.init` con `id: its-bd-X.Y.Z`. Verificar EN VIVO (§7.7): responde, Finaliza, confirma el `html-task-result`, prueba la restauración.
5. Actualizar el **estado** en §9 y, si el usuario lo pide, la matriz de trazabilidad.
6. Enviar al usuario los `.docx` con `SendUserFile` y reportar.

---

## 11. Convenciones y decisiones ya tomadas

- Escenario **AutoPrisma** en todo (nunca "nova").
- Word: **sin emojis**, sobrio. HTML de actividades: emojis permitidos.
- Actividades: **archivo único**, **puntaje por desempeño**, **botón Finalizar en el último paso**, id `its-bd-X.Y.Z`.
- Un archivo `.html` por tema, sueltos dentro de `Actividades/` (sin subcarpeta).
- Teoría y Preguntas: **un Word por lección**.
- Memoria persistente adicional del proyecto en el directorio de memoria de Claude (se carga sola); este `CLAUDE.md` es la fuente portable y editable por el usuario.

## 12. Notas de entorno

- `docx` (Node) no viene preinstalado: `cd _generadores && npm install docx`.
- `openpyxl` (Python) para .xlsx: `pip3 install openpyxl`.
- macOS bloquea (TCC) el acceso de las herramientas a `~/Downloads`: si el usuario comparte un archivo desde ahí, pídele que lo copie a esta carpeta.
- El área temporal (scratchpad) se borra entre sesiones: **guardar los scripts reutilizables dentro del proyecto** (`_generadores/`, `_fuente-assets/`), nunca solo en el scratchpad.
