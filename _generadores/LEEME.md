# _generadores — herramientas para producir los Word (y la matriz)

Fuente reproducible de los documentos del curso. Ver `../CLAUDE.md` §5, §6 y §10.

- `lib-leccion.js`   → librería de teoría (helpers `el`, `build`, `head`, `pack`).
- `lib-preguntas.js` → librería de preguntas (`buildQuestions`; tipos mc/ms/cloze).
- `PLANTILLA-leccion.js` / `PLANTILLA-preguntas.js` → copiar como `leccionXY.js` / `preguntasXY.js`.
- `build_single.py`  → inliner de actividades a archivo único (copia de `../_fuente-assets/`).

Preparar (una vez): `npm install docx`  (Node) · `pip3 install openpyxl` (para .xlsx).

Ejemplo:
    node leccion14.js "../Unidad 1 - Diseño de Bases de Datos/Teoría/Lección 1.4 - Relaciones entre tablas.docx"
    node preguntas14.js "../Unidad 1 - Diseño de Bases de Datos/Preguntas/Lección 1.4 - Preguntas.docx"
