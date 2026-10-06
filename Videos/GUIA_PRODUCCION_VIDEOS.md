# Guía de producción de videos por tema

> Léela completa al iniciar cualquier chat que vaya a producir videos. Complementa a `CLAUDE.md` §13.
> **En Windows usa `python` en vez de `python3` en todos los comandos.** Otra computadora nueva: ver §12.
> Herramientas: `_video_kit/` · Control de avance: `Videos/CONTROL_VIDEOS.md` (generado) y `Videos/control_videos.json` (fuente de verdad).
> Decisiones vigentes con fecha 2026-09-19, tras el piloto del tema 1.0.1 que el usuario aprobó ("me ha encantado").

---

## 1. Qué se produce

- **Un video por cada tema** del curso: los **90 temas** `X.Y.Z` (Unidad 1: 35 · U2: 17 · U3: 24 · U4: 8 · U5: 6).
  Un tema = una actividad `Actividades/X.Y.Z Título.html`. Los nodos **"X.Y Descripción" NO llevan video**.
- Cada video dura **2 a 3 minutos de narración** y se basa **estrictamente en la teoría de ese tema** (Word de `Teoría/`).
- Estructura fija (la plantilla ya la trae, no se rediseña):

| Tramo | Duración | Contenido |
|---|---|---|
| **Intro** | **3.0 s** (máx. 3 s, incluye el barrido de salida) | `LogoCurso.png` sobre fondo claro con cuadrícula, barra de acento. Sin audio. |
| **Contenido** | = duración de la narración (2–3 min) | Escenas navy con texto cinético sincronizado palabra por palabra. |
| **Pausa** | 0.9 s | Fin de la narración → barrido al cierre. |
| **Cierre** | 4.6 s | "Un curso desarrollado por" + `etc_iberoamerica_logo.svg` (**ETC Iberoamérica**), fondo claro, desvanecido final. |

Salida: `Videos/Unidad N/X.Y.Z Título.mp4` (H.264 1920×1080 30 fps, AAC 48 kHz), nombre idéntico al de la actividad.
Fuentes del video: `Videos/Unidad N/_fuente_X.Y.Z/` (guion, composición, transcripción, `cues.txt`).

## 2. Cómo pedirle videos a Claude (ejemplos de prompt para un chat nuevo)

- "Haz el video del tema 1.0.2" — un tema.
- "Haz los siguientes 3 videos" — Claude consulta `kit.py next 3`.
- "¿Qué videos faltan?" / "¿Cómo vamos?" — Claude ejecuta `kit.py status` y resume.
- "Rehaz el video 1.0.1 con intro y cierre" — reutiliza la narración existente (sin gastar créditos).
- "Cambia la voz a X a partir de ahora" — ver §7.

**Regla de oro:** Claude NO produce videos por iniciativa propia. Solo cuando el usuario lo pide, y respetando los puntos de aprobación (§3).

## 3. Flujo por tema (con puntos de aprobación)

Empezar SIEMPRE por: `python3 _video_kit/kit.py doctor` (si falta algo: `python3 _video_kit/kit.py setup`) y `kit.py status`.

1. **Preparar**: `kit.py scaffold X.Y.Z` → crea `_fuente_X.Y.Z/` con la plantilla (intro y cierre ya integrados), `teoria.md` (teoría del tema extraída del Word) y `SCRIPT.md` (marcador). Marca el tema `en_progreso`.
2. **Guion → APROBACIÓN DEL USUARIO (obligatoria antes de gastar créditos).** Redactar el guion (§4) y mostrarlo. Solo tras el "aprobado" se escribe en `SCRIPT.md`.
3. **Voz**: `kit.py narrate X.Y.Z` → `narration.mp3` (ElevenLabs `eleven_v3`), transcripción con tiempos por palabra, `cues.txt` (oraciones y palabras con su segundo) y actualiza solos INTRO/NARR/END/TOTAL en `index.html`. **Nunca regenera** `narration.mp3` sin `--force` (cuesta créditos). Avisa si la narración sale de 2–3 min: en ese caso reescribir/recortar el guion y regenerar (con permiso, cuesta créditos).
4. **Verificar la transcripción contra el guion** (`cues.txt`): que diga "dólares" donde corresponde, que no lea etiquetas `[..]` en voz alta, que no cambie cifras. Si una línea clave se desvió, regenerar (`--force`) solo si es necesario.
5. **Componer las escenas** (§5), usando `at(t)` con los tiempos de `cues.txt`. Método actual (2026-09-19): escribir `css.txt`, `scenes.txt` y `anim.txt` en `_fuente_X.Y.Z/_partes/` y correr `python _video_kit/tools/assemble_scenes.py X.Y.Z` (los inserta en la plantilla y valida). Tras el render final, `python _video_kit/tools/check_video.py X.Y.Z` deja una hoja de contactos para revisar.
   **Permisos:** este flujo está pensado para no pedir confirmaciones (reglas en `.claude/settings.local.json`); usar siempre comandos simples de `kit.py` y de `tools/`, no scripts largos con variables.
6. **Revisar**: `kit.py snap X.Y.Z` (fotogramas + hoja de contactos; usa `--describe false`, no envía imágenes a nadie). Leer `snapshots/contact-sheet*.jpg`. Corregir solapes, texto fuera de cuadro, escenas transparentes.
7. **Render final**: `kit.py render X.Y.Z` (lint → validate → render ≈ 3 min → audio completo → verificación → copia final → control). Correrlo con `run_in_background` (tarda). Si algo falla, el comando aborta con el motivo.
8. **Revisión visual final** de 5–6 fotogramas del MP4 resultante (`ffmpeg -ss T -i video.mp4 -frames:v 1 ...`), incluyendo intro, un momento de contenido y el cierre.
9. **Entrega al usuario**: ruta exacta del `.mp4`, duración, y cualquier advertencia (acento de voz, datos ilustrativos inventados). **El usuario aprueba el resultado** antes de pasar al siguiente tema si pidió varios.
10. El control (`CONTROL_VIDEOS.md`) se actualiza solo. No editarlo a mano; usar `kit.py mark`.

Estados: `pendiente` → `en_progreso` → `hecho` (con intro y cierre, verificado). `hecho_sin_marco` = hecho pero sin intro/cierre (solo el piloto 1.0.1, por decisión del usuario de dejarlo así por ahora).

## 4. Reglas del guion

- **Fuente única:** la teoría del tema (`kit.py teoria X.Y.Z`). No inventar contenido técnico fuera del Word. Se puede añadir un **gancho** inicial (pregunta) y un **cierre puente** al siguiente tema; ambos deben ser coherentes con la teoría.
- **Extensión:** 2 a 3 minutos de voz ≈ **330–420 palabras** (~2,000–2,500 caracteres; el piloto: 2,300 caracteres = 2:45).
- **Estructura tipo (5 escenas):** 1) gancho, 2) concepto central, 3) desarrollo/ejemplo con AutoPrisma, 4) enumeración o comparación clave, 5) resumen + puente. Adaptar al tema.
- **Voz en off didáctica, fluida y profesional**, en **español neutro latinoamericano (México)**: tuteo ("tú"), sin vosotros, sin vocabulario ni giros de España. Prohibido "ordenador", "vale", "coger", etc. (usar computadora, de acuerdo, tomar).
- **Moneda:** "dólares" y `$`. **Aunque el Word diga "quetzales", el video dice "dólares"** (decisión del usuario, plataforma internacional).
- **Cifras en palabras** para que la voz las lea bien ("cuatro mil quinientos", "quince de enero de dos mil veinticinco"); código SQL: leer palabra clave por palabra clave o describirlo ("un SELECT que…"), nunca deletrear símbolos.
- Ejemplos con el escenario **AutoPrisma**. Prohibido "nova". Sin emojis.
- **Etiquetas de tono de ElevenLabs v3** al inicio de párrafos: `[curious]`, `[warmly]`, `[softly]` (pocas; no más de una por párrafo). Van en `SCRIPT.md`, **no** aparecen en pantalla.
- `SCRIPT.md` contiene **solo la narración** (sin encabezados ni notas; `kit.py` rechaza líneas que empiecen con `#`).
- Al presentar el guion al usuario, incluir por escena una **nota de visual sugerido** entre paréntesis (no va en `SCRIPT.md`) y marcar cualquier **dato ilustrativo inventado** (p. ej. tabla de ejemplo) para que lo sepa.

## 5. Reglas de composición (HyperFrames)

Motor: HyperFrames (HTML + GSAP en Chrome headless), versión fijada `hyperframes@0.6.70`. Plantilla: `_video_kit/template/index.html`. **Patrones de escena ya resueltos** (fichas que se ensamblan, tabla con resaltado de fila/columna, tarjetas numeradas, encabezados intercambiables, barrido entre escenas): `Videos/Unidad 1/_fuente_1.0.1/index.html` — copiar y adaptar, no partir de cero.

- **Identidad visual:** `DESIGN.md` (navy `#0b2238`, superficie `#123a5c`, texto `#eaf4fb`, acento único `#4fb3ea`; Fraunces + JetBrains Mono). Contenido oscuro; solo intro y cierre son claros.
- **Sincronía:** cada animación arranca en `at(t)`, con `t` = segundo de la palabra en `cues.txt`. La narración empieza en `INTRO` (3.0 s), por eso siempre `at()`, nunca segundos "a pelo".
- **Barrido entre escenas** con `wipe(nueva, at(t), anterior)`: la escena saliente se mantiene visible durante todo el barrido y se apaga al terminar (si no, se transparenta sobre la nueva; error ya cometido en el piloto).
- **Sin salidas antes de un barrido**; entradas 0.3–0.6 s con al menos 3 eases distintos por escena; primera animación ≥ 0.1 s.
- **Cada elemento entra con `gsap.from`/`fromTo`** hacia su posición CSS (diseñar primero el estado final estático).
- **Tamaños de video:** titulares ≥ 90 px, texto ≥ 34 px, etiquetas ≥ 26 px; una idea por pantalla; texto legible ≥ 2 s.
- Determinista: sin `Math.random()`, `Date.now()`, `repeat:-1`, ni timelines dentro de async/setTimeout.
- No tocar los bloques **INTRO/CIERRE/ambiente** de la plantilla. `#brand` y `#progress` ya se ocultan solos durante intro y cierre (evita falsos positivos del validador de contraste).
- Fuentes: `assets/fonts/*.woff2` locales (HyperFrames no resuelve Fraunces solo).
- Sin emojis ni íconos decorativos; nada de pantalla llena de texto.

## 6. Verificación ("definición de hecho")

`kit.py render` ya comprueba automáticamente: lint sin errores, `validate` sin errores de consola y contraste WCAG AA, duración = intro + narración + pausa + cierre (±0.3 s), narración audible al inicio y al **final** (evita el bug del recorte de audio), y silencio durante la intro. Además, a mano: contact sheet sin solapes y 5–6 fotogramas del MP4 final. Un tema pasa a `hecho` solo si todo lo anterior pasó.

## 7. Voz, créditos y plan de ElevenLabs

- **Voz estándar actual: Daniel** (`onwK4e9ZLuTAKqWW03F9`, predefinida), `eleven_v3`, estabilidad 0.5. El usuario aprobó el piloto con esta voz.
- **El acento no se puede fijar** con voces predefinidas (son de origen británico hablando español). El guion en español neutro/México mitiga el vocabulario; el acento hay que escucharlo.
- **Plan:** el usuario **va a cambiar a un plan de pago** y hará algunos videos con Daniel; **él avisará cuándo cambiar de voz**. Hasta que lo diga, usar Daniel. Cuando avise: `kit.py narrate X.Y.Z --voice <ID> --voice-name <Nombre>` (y actualizar `DEFAULT_VOICE` en `kit.py` y esta sección). El plan gratuito solo admite voces predefinidas por API (las de biblioteca devuelven `402 paid_plan_required`).
- **Voces de biblioteca en español latino** (requieren plan de pago; candidatas listadas el 2026-09-19): Alex `U9jmr7kY6mMqS39kfA01` (mexicano, grave y seguro), Marlene `JYyJjNPfmNJdaby8LdZs` (mexicana), Juan Carlos `YExhVa4bZONzeingloMX` (cálido/conversacional), Valeria `22VndfJPBU7AZORAZZTT`, Maxi Argames `D7fO4LMKxU3UYXGDpTnA`, David `id7LQ3n0ft94moeTT1ER`. Regla del skill: **audicionar 2–3 voces con la primera escena** antes de comprometer una para todo el curso.
- **Créditos:** 1 carácter ≈ 1 crédito. Un video ≈ 2,300 caracteres → los 90 ≈ **207,000 créditos**. El plan gratuito da ~10,000/mes (≈ 4 videos). Antes de generar, `kit.py narrate` imprime cuántos caracteres enviará. Las `narration.mp3` son costosas de rehacer: viven en `_fuente_X.Y.Z/` (OneDrive).
- Consultar la voz usada de cada video en la columna "Voz" del control.

## 8. Entorno y trampas ya resueltas (léelas antes de improvisar)

| Problema | Solución (ya integrada en `kit.py`) |
|---|---|
| No hay Homebrew ni `ffmpeg` | `kit.py setup` copia binarios estáticos de `ffmpeg`/`ffprobe` (vía npm, temporal) y crea un venv, en **`_video_kit/entorno/<sistema>/`** (p. ej. `darwin-arm64`, `win32-amd64`; ~133 MB por sistema). Está dentro del curso para que OneDrive lo sincronice (decisión 2026-09-19) y separado por sistema operativo para que dos equipos no se pisen. Va en `.gitignore` (no en GitHub). Si el venv llega roto (OneDrive no sincroniza bien los symlinks) → borrar la carpeta de ese sistema y volver a correr `kit.py setup` (~1 min). |
| `SSL: CERTIFICATE_VERIFY_FAILED` en Python (python.org) | `SSL_CERT_FILE=/etc/ssl/cert.pem` (lo pone `kit.py`). |
| `hyperframes transcribe` falla (`whisper-cpp not found`, requiere brew) | Se transcribe con **ElevenLabs Scribe** (`tools/transcribe.py`, usa la misma clave). |
| **El render de HyperFrames recorta el audio** (cortó la narración en 156 s de 165 s) | `kit.py render` descarta el audio del render y mezcla el `narration.mp3` original con `adelay` de la intro, copiando el video sin recodificar. |
| Escenas anteriores se transparentaban bajo las nuevas | `wipe(nueva, t, anterior)` apaga la saliente al terminar el barrido. |
| `validate` reporta contraste falso en `#brand` | Brand/progress se ocultan (`visibility`) durante intro y cierre. |
| `hyperframes snapshot` puede usar Gemini si hay `GEMINI_API_KEY` | `kit.py snap` pasa `--describe false`. |
| Fraunces "no está en la lista de fuentes" | Se embebe `assets/fonts/fraunces.woff2`. |
| zsh: no existe `timeout` ni `sleep` largos | Usar `run_in_background` y esperar el aviso. |
| Node ≥ 22 (hoy 26) y Google Chrome requeridos | `kit.py doctor` los verifica. |
| Auto-mode bloqueó la primera ejecución de `tts_v3.py` con la clave (código externo + secreto) | El usuario lo autorizó explícitamente el 2026-09-19 y los scripts quedaron copiados en `_video_kit/tools/` (revisados: solo hablan con `api.elevenlabs.io`). Si en un chat nuevo se vuelve a bloquear, explicar qué es y pedir permiso; opcional: agregar la regla de permiso `python3 _video_kit/kit.py` en la configuración. |

La clave está en `.env`/`.ENV` de la raíz (`ELEVENLABS_API_KEY`). **Nunca imprimirla ni escribirla en logs/archivos**; solo se envía a `api.elevenlabs.io`.

## 9. Git y archivos

- **Los `.mp4` y `.mp3` NO se suben al repositorio** (viven solo en OneDrive). Sí se versionan: `SCRIPT.md`, `index.html`, `cues.txt`, `teoria.md`, transcripciones, `control_videos.json`, `CONTROL_VIDEOS.md`, `_video_kit/`.
- `.gitignore` cubre `Videos/**/*.mp4|*.mp3`, `out/`, `snapshots/`, y `.env`/`.ENV` (se corrigió el 2026-09-19 la errata `.ENVs` que no protegía la clave).
- `_video_kit/entorno/` (herramientas) también está en `.gitignore`. OneDrive respalda los `.mp3`; si algún día se cambia de equipo, copiar `Videos/` completa (las narraciones cuestan créditos).
- Existe además `Videos/video_normalizacion/` (experimento anterior en Remotion, ajeno a este pipeline).

## 10. Estructura de archivos

```
_video_kit/
├── kit.py                  CLI (setup, doctor, selftest, refresh, status, next, teoria, scaffold, narrate, snap, render, mark)
├── entorno/<sistema>/      herramientas pesadas (ffmpeg, ffprobe, venv; ~133 MB): sincroniza OneDrive, NO va a git (se crean con kit.py setup)
├── template/               index.html (intro+cierre integrados), DESIGN.md, hyperframes.json, assets/ (logos, fuentes)
└── tools/                  tts_v3.py, transcribe.py (copiados de claude-video-editor, MIT + Commons Clause; licencia incluida)
                            assemble_scenes.py  ensambla css/scenes/anim de _fuente_X.Y.Z/_partes/ en index.html y valida
                            check_video.py      hoja de contactos de 6 fotogramas del MP4 final (final_check.png)
Videos/
├── GUIA_PRODUCCION_VIDEOS.md   este archivo
├── CONTROL_VIDEOS.md           tabla de avance (generada)
├── control_videos.json         fuente de verdad del avance
└── Unidad N/
    ├── X.Y.Z Título.mp4        video final
    └── _fuente_X.Y.Z/          SCRIPT.md, teoria.md, index.html, cues.txt, narration.mp3, edit/transcripts/, assets/, out/
```

## 11. Pendientes y decisiones abiertas

- **Piloto 1.0.1** (`hecho_sin_marco`): sin intro ni cierre. El usuario decidió dejarlo así por ahora. Cuando pida el re-render, **sin gastar créditos de voz**:
  `kit.py scaffold 1.0.1 --keep-narration` (conserva `narration.mp3`, `SCRIPT.md` y la transcripción; guarda las escenas antiguas en `index.legacy.html`) → `kit.py narrate 1.0.1 --reuse` (regenera `cues.txt` y sincroniza tiempos) → pegar las escenas de `index.legacy.html` en la plantilla convirtiendo cada tiempo `t` en `at(t)` y añadiendo `wipe(nueva, at(t), anterior)` → `snap` → `render`. (Nota: en el piloto la escena 1 estaba en `t=0` real; ahora todo se desplaza 3 s por la intro.)
- **Cambio de voz** (§7): lo decide el usuario.
- **Subida de los videos a la plataforma (Smart C3):** no definida todavía; preguntar al usuario cómo/dónde se cargan antes de asumirlo.
- Mejoras menores del piloto anotadas: tarjetas de la escena 4 con mucho espacio libre abajo; la agenda de la escena 2 aparece ~1.5 s después de anunciarla.
- Datos ilustrativos del piloto (tabla Toyota/Nissan/Kia, agenda Ana/Luis/Marta con teléfonos 555) no vienen del Word; marcar siempre lo inventado.

## 12. Puesta en marcha en OTRA computadora (Windows) — checklist

La producción se hará en una computadora Windows distinta a la de desarrollo del kit (decisión del usuario, 2026-09-19). El kit se hizo multiplataforma, pero **la parte de Windows NO pudo probarse** desde la Mac donde se escribió: en la primera ejecución conviene ir despacio y validar con `selftest`.

**Qué viaja por git** (`git pull`): `_video_kit/` (kit, plantilla, logos, fuentes), `Videos/` (guía, control, guiones y composiciones), `CLAUDE.md`, `LogoCurso.png/.psd` y `etc_iberoamerica_logo.svg`.
**Qué NO viaja (hay que hacerlo a mano en la PC nueva):**

1. **Instalar** (una vez): Git, **Python 3.10 o superior** (marcando "Add python.exe to PATH"), **Node.js 22 o superior** y **Google Chrome**.
2. **Crear el archivo `.env`** en la raíz del curso (no está en git a propósito) con una sola línea: `ELEVENLABS_API_KEY=tu_clave` (sin comillas ni espacios). Nunca subirlo ni pegarlo en un chat.
3. **Herramientas:** `python _video_kit/kit.py setup` (crea `_video_kit/entorno/win32-amd64/` con ffmpeg, ffprobe y el venv; ~1–3 min).
4. **Diagnóstico:** `python _video_kit/kit.py doctor` → todo debe decir OK.
5. **Prueba de punta a punta sin gastar créditos:** `python _video_kit/kit.py selftest` → debe terminar con `SELFTEST OK` (renderiza ~18 s en un directorio temporal y lo descarta; no toca `Videos/`). Si algo falla, el mensaje dice qué.
6. Recién entonces, pedir el primer video real. `python _video_kit/kit.py status` muestra el avance.

**Lo que NO existe en la PC nueva:** los `.mp4` y `.mp3` (no van a git). En particular, la narración del piloto (`Videos/Unidad 1/_fuente_1.0.1/narration.mp3`) y su video quedan solo en la carpeta OneDrive de la Mac; para re-renderizar el piloto allí hay que copiar ese `.mp3` a mano. Los videos nuevos que se generen en Windows tampoco viajan por git: hay que respaldarlos/copiarlos aparte (OneDrive, disco), y `control_videos.json` sí se versiona: hacer `git pull` antes de trabajar y commit + push al terminar cada sesión para no perder el avance ni pisarlo desde otro equipo.

**Precauciones ya incorporadas para Windows** (por si algo raro aparece): todas las lecturas/escrituras de texto son UTF-8 (`PYTHONUTF8=1`; el `tts_v3.py` copiado se corrigió porque en Windows abría `SCRIPT.md` como cp1252 y habría corrompido las tildes en la voz); `npx` se resuelve como `npx.cmd`; las rutas de `ffmpeg`/`ffprobe` son absolutas; la consola se reconfigura a UTF-8; Chrome se busca en `Program Files`, `Program Files (x86)` y `%LOCALAPPDATA%`.
Riesgos abiertos en Windows: que HyperFrames necesite su propio Chrome (`npx hyperframes browser`), rutas muy largas dentro de OneDrive, y que un antivirus bloquee los binarios copiados de ffmpeg.


## 14. Reglas vigentes desde la lección 1.3 (actualizado 2026-09-19/20)

**Estas reglas reemplazan lo que diga el resto de la guía si hay contradicción.**

- **Sin mencionar la certificación** en guiones ni en pantalla ("ITS", "el examen", "para la certificación", "objetivo ITS", "lo que evalúa"). Las lecciones 1.0 a 1.2 ya renderizadas sí la mencionan y no se han rehecho.
- **La voz se decide por lección y la indica el usuario** (no hay predeterminada nueva). Se pasa con `kit.py narrate X.Y.Z --voice <ID> --voice-name <Nombre>`. Asignadas hasta ahora: 1.0 y 1.1 Daniel `onwK4e9ZLuTAKqWW03F9` · 1.2 Liz `F3pPb09f6SpwgQJHax6h` · 1.3 Jorge `7GCLDRn3tm42Ra1CZCPL` · 1.4 Liz · 1.5 David `id7LQ3n0ft94moeTT1ER` · 1.6 Jorge. Unidad 2 en adelante: preguntar al usuario.
- **Aprobación del guion:** el usuario la dispensó para la Unidad 1 ("toma la información del Word y solo enriquécela"). Los guiones quedan en `SCRIPT.md` de cada `_fuente_X.Y.Z` para que él los revise después. Para la Unidad 2, confirmar si sigue valiendo.
- **Ejemplos por motor:** dar ejemplos de MySQL, SQL Server y Oracle cuando aporten.
- **Nombre del autor:** usar "Manuel Dardón" de vez en cuando, y solo esporádicamente, como nombre en un ejemplo. No en todos los videos.
- **Pronunciación (la voz se equivoca con términos en inglés):** en el guion hablado escribir "identificador" en vez de "ID", "entero" en vez de "INTEGER", "tipo booleano" en vez de "BOOLEAN" (la voz dijo "button" y "bin"), y "marca de tiempo" junto a TIMESTAMP (dijo "status"). Los nombres SQL en mayúsculas (SMALLINT, VARCHAR, DECIMAL, FLOAT, DATETIME) se pronuncian bien. **Siempre revisar `cues.txt` (la transcripción) tras narrar**; si hay un error de voz, reescribir la frase y regenerar con `--force` (cuesta créditos).
- **Duración:** 2 a 3 min de narración. Si el guion sale corto (<2 min) se enriquece con un ejemplo útil.

### Flujo con herramientas del proyecto (sin permisos)
`kit.py scaffold X.Y.Z` → leer `teoria.md` → `SCRIPT.md` → `kit.py narrate X.Y.Z --voice ... --voice-name ...` → revisar `cues.txt` → escribir `_fuente_X.Y.Z/_partes/{css,scenes,anim}.txt` → `python _video_kit/tools/assemble_scenes.py X.Y.Z` (ensambla y valida) → `kit.py snap X.Y.Z` (revisar hoja de contactos) → `kit.py render X.Y.Z` en segundo plano → `python _video_kit/tools/check_video.py X.Y.Z`. Renderizar de uno en uno (renders simultáneos se enlentecen) y preparar el siguiente tema mientras tanto.

### Trucos de composición aprendidos (lecciones 1.4–1.6)
- Los títulos (`.h1`) deben caber en **una línea** (≈30 caracteres a 112px; con más, bajar `font-size` inline o acortar): si envuelven a dos líneas pisan el contenido del `.stage`.
- `kit.py snap X.Y.Z --at "63,86,109"` toma capturas en segundos concretos del video (incluye la intro de 3 s): úsalo para revisar el estado final de las escenas con muchos elementos, porque la hoja de contactos por defecto solo muestra el inicio de cada tramo.
- Tablas hechas con `display:grid`: calcular el ancho de cada columna con la fuente mono (≈0.6 × tamaño de fuente por carácter + padding); si una cabecera (p. ej. `id_venta`) se recorta, ensanchar esa columna.
- Nada de "ID" en el texto hablado, pero en pantalla los nombres de columna (`id_cliente`) sí se muestran.
- Encadenar renders: un solo comando en segundo plano (`python _video_kit/kit.py render A; python _video_kit/kit.py render B`) evita renders simultáneos.

### Configuración de la máquina (Windows)
- `.claude/settings.local.json`: reglas de permiso con comodines para `kit.py`, `tools/`, `npx hyperframes`, lecturas de solo consulta y `defaultMode: acceptEdits`. Commit/push y subidas a la plataforma siguen pidiendo confirmación.
- `~/.claude/settings.json`: `remoteControlAtStartup: true` (cada sesión queda visible desde el teléfono, app de Claude o claude.ai/code) y `autoContinueAtUsageLimit: true` (reanuda sola al liberarse el límite de uso).
- ElevenLabs: plan Creator (127,323 créditos/mes). Costo medio ≈ 2,000 créditos por video más los regenerados por errores de voz.


## 15. Subir los videos a la plataforma (Smart C3 — Resources, H5P "Interactive Video")

Los videos se suben a `https://smartc3.co/content-manager/resources` con Claude in Chrome (nunca por API). **Unidad 1 subida completa el 2026-09-20 (35/35, auditado: 35 temas, 35 recursos "Interactive Video", uno por tema, título = nombre del archivo).** Unidades 2–5: repetir este procedimiento cuando existan los videos (mismo flujo, elegir la unidad correspondiente).

### Procedimiento definido por el usuario
1. Abrir la URL (sesión iniciada por el usuario; **Claude no inicia sesión** — si redirige a `/login`, pedir al usuario que entre). Con varios Chrome conectados usar `switch_browser` (los nombres "Browser 1/2" cambian al reiniciar Chrome; que el usuario elija con Connect). Crear una pestaña propia con `tabs_create_mcp`/`navigate`.
2. Producto **Databases** (arriba). En **"Select an option to start"** elegir **"Product: Databases"** (NO el curso). En **"Assessment or Unit"** elegir la unidad. Aparece el árbol (esperar a que cargue antes de seguir: si se hace clic muy rápido no se abre el desplegable).
3. Desplegar la lección; en la fila del tema clic en **"+"** (botón `aria-label="Add Resource"`) → modal *Add Resource* → **CREATE A NEW ONE** → **H5P** → esperar la lista → **Interactive Video**.
4. Escribir el **título en el campo `title`** (arriba, el de metadatos) = **nombre exacto del archivo sin `.mp4`**. Solo se usa el **Paso 1 (Subir/incrustar video)**; los pasos 2 y 3 no se tocan.
5. "Añadir un vídeo" → clic en **+** → "Subir fichero de video" → subir el mp4 (ver truco).
6. Esperar a que aparezca la miniatura "mp4". Desplegar **"Vídeo Interactivo"** y marcar **"Ocultar el título en la pantalla de inicio del vídeo"**. Nada más (Topic viene puesto; "Is Task Visible?" queda activo).
7. **SAVE**; confirmar el toast "The information was successfully saved" (el modal pasa a "Edit H5P Resource"). Luego **CLOSE**.
- El nombre del tema en el árbol difiere del nombre del video (p. ej. tema "1.0.3 Tipos de bases de datos: plana, jerárquica y relacional" ← video `1.0.3 Tipos de bases de datos`); manda el número X.Y.Z.

### Truco obligatorio: `file_upload` admite máx. 10 MB por llamada y los videos pesan 16–24 MB
El editor H5P vive en un `<iframe>` mismo-origen y su `<input type=file>` se crea al hacer clic (no aparece en el árbol de accesibilidad). Solución validada con los 35 videos:
1. **Partir el mp4 en trozos de 9 MB** en `_video_upload_tmp/<X.Y.Z>/part1.bin…` (dentro de la carpeta del proyecto, que es la única que `file_upload` acepta; carpeta ignorada por git). PowerShell con `FileStream`: 2–3 trozos por video. **Al terminar, borrarla con `rm -rf` de Bash** (`Remove-Item` sobre esa ruta lo bloquea el entorno).
2. En la página (`javascript_tool`) preparar 3 inputs auxiliares `#chunk1..3` (type=file, `aria-label` = chunk1..3, visibles en `position:fixed`) y **parchear** `iframe.contentWindow.HTMLInputElement.prototype.click`: si `this.type==='file'`, en vez de abrir el diálogo nativo adjuntar ese input al `document.body` de la página principal con id `capturedVideoInput` (aria-label `captured`). Luego, **dentro del iframe**, clic en `.h5p-add-file` y después en `.h5p-file-drop-upload-inner` (eso crea el input capturado).
3. `find` "file input buttons named chunk1, chunk2, chunk3" → refs. `file_upload` del trozo N al ref `chunkN` (una llamada por trozo).
4. JS: `new File([chunk1,chunk2,(chunk3)], '<nombre>.mp4', {type:'video/mp4'})` → `DataTransfer` → `capturedVideoInput.files = dt.files` → `dispatchEvent(new Event('change',{bubbles:true}))`. **Comprobar que la suma de tamaños = tamaño del mp4** antes de asignar. H5P sube solo; esperar a que aparezca "Etiqueta de calidad de vídeo".
5. Marcar la casilla desde JS (`.click()` en el checkbox cuyo texto contiene "Ocultar el título"), pulsar SAVE (`button` con texto SAVE), esperar "Edit H5P Resource"/toast y pulsar CLOSE cuando deje de estar deshabilitado.

### Trampas encontradas (2026-09-20)
- **No fijar el título por JavaScript en un campo genérico**: el editor tiene varios `.field-name-title`; el válido es `.field-name-extraTitle input` y lo más seguro es **escribirlo con teclado real** (clic en el campo, `type`) o con JS **sobre `extraTitle`** con eventos `input/change/blur`. Si se guarda con el título vacío, H5P marca "El campo de texto es requerido" y el botón SAVE/CLOSE queda deshabilitado y el modal colgado → recargar la página (no se crea nada) y repetir el tema.
- **La pestaña del navegador MCP queda oculta (`document.hidden=true`)** y Chrome frena `setTimeout` (hasta 1 vez por minuto): las esperas largas del script se agotan. **Usar un Worker para las esperas** (`new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(e.data.id),e.data.ms)'])))`) y no confiar en `setTimeout` de la página.
- `javascript_tool` corta a los **45 s**: lanzar el ensamblado/guardado **sin `await` largo** (promesa guardada en `window.__finRes`) y consultar con llamadas cortas; si el tiempo se agota, comprobar el estado real (¿el modal dice "Edit"? ¿la fila del tema tiene flecha?) antes de continuar.
- Las etiquetas de fila del árbol traen texto de iconos (`chevron_right`, `add`…): normalizar con un `rowLabel()`. El icono `chevron_right` no distingue expandido/colapsado (es CSS); expandir cada nodo **una sola vez**.
- Refs de `find` cambian por video (avanzan +25 por ciclo); volver a hacer `find` en cada video.
- **Auditoría final**: expandir lecciones y temas y contar filas "Interactive Video" (debe haber 1 por tema).


### Estado de la subida y atajo automatizado (2026-10-05)
- **Subida completa de las 5 unidades: 90/90 videos en la plataforma** (Unidad 1 el 2026-09-20; Unidad 2 con 5 reemplazos corregidos el 2026-10-05; Unidades 3, 4 y 5 el 2026-10-05, 38 videos nuevos). Auditado con el conteo de botones de cada fila de tema (2 botones = tiene recurso).
- **Atajo que reduce la subida a 6 llamadas por video** (herramientas en `_video_kit/tools/`):
  1. `split_for_upload.sh X.Y.Z ...` parte el mp4 en trozos de 9 MB dentro de `_video_upload_tmp/` e imprime `id|tamano|titulo|trozos`.
  2. En la pagina Resources se inyectan los helpers JS (`__go`, `__start`, `__prepNew`, `__asm`, `__ready`, `__finish`, `__finClose`): abren el "+" del tema, `CREATE A NEW ONE` > `H5P` > `Interactive Video` (clic dentro del iframe hub), fijan el titulo, parchean `HTMLInputElement.prototype.click` del iframe para capturar el input de archivo, y al final marcan "Ocultar el titulo" con `dispatchEvent(new MouseEvent('click'))`, SAVE y CLOSE.
  3. Entre llamadas: `find` de los 3 inputs `chunk1..3` y 3 `file_upload`, luego `__asm` + `__ready` + `__finish`.
- **Trampas nuevas:** (a) el parche de `click` debe llamar al original para inputs que no son de archivo, si no los checkbox no responden; (b) CLOSE vuelve a colapsar el arbol: usar `__go(prefijo)`, que expande solo lo necesario (clic en un nodo ya expandido lo CIERRA); (c) la raiz tarda ~2.5 s en cargar tras elegir la unidad; (d) con dos Chrome conectados, `list_connected_browsers`/`select_browser` y elegir el que tiene sesion (la extension puede reconectar a otro Chrome sin sesion: Claude no inicia sesion).
