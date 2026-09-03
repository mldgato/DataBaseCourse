# _generadores — herramientas para producir los Word (y la matriz)

Fuente reproducible de los documentos del curso. Ver `../CLAUDE.md` §5, §6 y §10.

- `lib-leccion.js`   → librería de teoría (helpers `el`, `build`, `head`, `pack`).
- `lib-preguntas.js` → librería de preguntas (`buildQuestions`; tipos mc/ms/cloze).
- `PLANTILLA-leccion.js` / `PLANTILLA-preguntas.js` → copiar como `leccionXY.js` / `preguntasXY.js`.
- `build_single.py`  → inliner de actividades a archivo único (copia de `../_fuente-assets/`).
- `build_21_activities.js` → ensambla las 5 actividades de la Lección 2.1 a partir de los bloques compartidos de `_fuente-assets/` (motor SQL con DDL incluido) + config por tema.
- `test_activity_21.js` → harness headless (jsdom) para verificar una actividad: rellena ejercicios, pulsa Finalizar, captura el `html-task-result` y prueba la restauración de estado. Uso: `node test_activity_21.js "ruta.html" '{"#ex1":"SQL de la solución"}'`.

Preparar (una vez): `npm install docx`  (Node) · `pip3 install openpyxl` (para .xlsx) · `npm install jsdom` (solo para `test_activity_21.js`, verificación headless de actividades).

Ejemplo:
    node leccion14.js "../Unidad 1 - Diseño de Bases de Datos/Teoría/Lección 1.4 - Relaciones entre tablas.docx"
    node preguntas14.js "../Unidad 1 - Diseño de Bases de Datos/Preguntas/Lección 1.4 - Preguntas.docx"
