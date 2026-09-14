/* Genera el Word de referencia técnica: "Guía de estilos — Contenido HTML de las lecciones".
   Documenta el estándar de §5b de CLAUDE.md (paleta, tipografía, mapeo de elementos), extraído
   de la fuente autoritativa _generadores/docx2html.py, con ejemplo de código HTML+CSS por elemento.
   Uso: node guia-estilos-contenido-html.js "../Nueva documentación/Guía de Estilos - Contenido HTML.docx" */
const { el, pack, C } = require('./lib-leccion.js');
const {
  Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, AlignmentType
} = require('docx');

const out = process.argv[2] || '../Nueva documentación/Guía de Estilos - Contenido HTML.docx';

function plain(t, o = {}) {
  return new Paragraph({ spacing: { after: o.after ?? 120, line: 276 }, children: [new TextRun({ text: t, size: o.size || 21, color: o.color, bold: o.bold, italics: o.italics })] });
}

// Tabla de muestras de color: Nombre | Hex (celda coloreada) | Uso en el HTML generado
function swatchTable(rows) {
  const widths = [2400, 1500, 5460];
  const headCells = ['Color', 'Muestra', 'Dónde se usa en el HTML'].map((t, j) =>
    new TableCell({ width: { size: widths[j], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: C.NAVY }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, color: 'FFFFFF', size: 19 })] })] })
  );
  const body = rows.map(r => new TableRow({
    children: [
      new TableCell({ width: { size: widths[0], type: WidthType.DXA }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [new Paragraph({ children: [new TextRun({ text: r.name, bold: true, size: 20 })] })] }),
      new TableCell({
        width: { size: widths[1], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: r.hex },
        borders: { top: { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' }, bottom: { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' }, left: { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' }, right: { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' } },
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '#' + r.hex, bold: true, color: r.onDark ? 'FFFFFF' : '1E2F3F', size: 19 })] })]
      }),
      new TableCell({ width: { size: widths[2], type: WidthType.DXA }, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [new Paragraph({ spacing: { line: 264 }, children: [new TextRun({ text: r.use, size: 19 })] })] }),
    ]
  }));
  return new Table({ width: { size: 9360, type: WidthType.DXA }, columnWidths: widths, rows: [new TableRow({ tableHeader: true, children: headCells }), ...body] });
}

const meta = {
  runningHead: 'Guía de estilos — Contenido HTML  ·  Curso ITS Databases',
};

const children = [];

// ---------- Portada / título ----------
children.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: 'REFERENCIA TÉCNICA · PLATAFORMA SMART C3', bold: true, size: 18, color: C.STEEL, characterSpacing: 30 })] }));
children.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: 'Guía de estilos: Contenido HTML de las lecciones', bold: true, size: 40, color: C.NAVY })] }));
children.push(new Paragraph({
  spacing: { after: 60 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: C.STEEL, space: 6 } },
  children: [new TextRun({ text: 'Estándar de diseño (paleta, tipografía y CSS inline) de los fragmentos que se suben a la sección "ebook" del content manager — ver CLAUDE.md §5b/§5c.', italics: true, size: 21, color: C.GREY })]
}));
children.push(el.sp(160));
children.push(el.p('Este documento describe, elemento por elemento, cómo debe verse y codificarse cada fragmento de **Contenido HTML** (la teoría de cada tema, dividida por archivo, que se pega en el editor Monaco de la plataforma). No aplica a las **Actividades interactivas** (que tienen su propio look tipo Tailwind, ver §7.3 de CLAUDE.md) ni al **Word de Teoría** (paleta sobria navy/steel independiente, ver §5). Cada valor documentado aquí se extrajo directamente de `_generadores/docx2html.py`, que es la fuente autoritativa que genera estos fragmentos a partir del Word — así que este documento y el código nunca deberían desincronizarse; si cambia uno, debe actualizarse el otro.'));

// ---------- 1. Propósito y alcance ----------
children.push(el.h2('1. Qué es un "Contenido HTML" y por qué tiene reglas propias'));
children.push(el.p('Cada tema del curso (por ejemplo "2.1.1 CREATE TABLE con sintaxis ANSI SQL") tiene un archivo `.html` en la carpeta `Contenido HTML/` de su unidad. NO es una página web completa: es un **fragmento** — una secuencia de `<h2>`, `<h3>`, `<p>`, `<table>`, etc., sin `<html>`, `<head>` ni `<body>` — pensado para pegarse dentro del editor de contenido de la plataforma (Smart C3), que internamente usa TinyMCE con un modo de código real (Monaco) cuando se activa la casilla **"Allow html styles"**.'));
children.push(el.p('La plataforma **sanea (elimina) cualquier bloque `<style>` o `<script>` suelto** al guardar — esto se confirmó en pruebas de campo directas sobre la plataforma real. Por eso todo el diseño de estos fragmentos depende por completo del atributo `style=""` **en cada etiqueta individualmente**: no hay hoja de estilos aparte, no hay clases CSS, no hay JavaScript. Esta guía documenta exactamente qué valor de `style` lleva cada tipo de elemento, para que cualquier fragmento nuevo — escrito a mano o revisado — sea consistente con los ya publicados.'));

// ---------- 2. Reglas no negociables ----------
children.push(el.h2('2. Reglas no negociables de la plataforma'));
[
  'Todo el CSS va **en línea**, dentro del atributo `style=""` de cada etiqueta. Nada de `<style>...</style>` ni de archivos `.css` aparte.',
  'Nada de JavaScript. Cualquier interactividad tiene que lograrse con HTML nativo — el único patrón usado hasta ahora es `<details>/<summary>` ("clic para revelar"), opcional por tema.',
  'Nada de selectores que dependan de un bloque `<style>` aparte: `:hover`, `::before`, `@keyframes`, clases CSS, etc. no sobreviven al guardar. Cualquier efecto visual (gradientes, sombras, transiciones simples) debe ir como propiedad válida dentro de un `style=""`, nunca como selector.',
  'La moneda se expresa siempre con el símbolo `$` (nunca "quetzales" ni otro símbolo local) — la plataforma es internacional.',
  'Sin emojis en el texto de prosa (título, párrafos, recuadros). Se acepta un emoji puntual (rombo azul como viñeta de tarjeta, signo de interrogación decorado en preguntas) solo como marcador de UI dentro de un elemento interactivo tipo tarjeta/pregunta, nunca como decoración de texto normal.',
].forEach(t => children.push(el.li(t)));
children.push(el.sp(100));

// ---------- 3. Paleta de colores ----------
children.push(el.h2('3. Paleta de colores'));
children.push(el.p('Tomada del logo de IT Specialist (Certiport). Sustituyó, el 2026-09-10, a la paleta navy/steel original (`#1f3864`/`#2e5496`), que se conserva únicamente para el Word de Teoría (§5) y para las Actividades.'));
children.push(swatchTable([
  { name: 'Navy', hex: '123A5C', onDark: true, use: 'Color del <h2> (título de tema), de las negritas de énfasis en texto (<strong>), fondo del <th> (cabecera de tabla) y color del <h4> (subtítulo interno en negrita).' },
  { name: 'Azul (Steel)', hex: '1A6FA3', onDark: true, use: 'Color del <h3> (subtítulo), texto del <code> en línea, barra izquierda + rótulo (título) de los recuadros callout, y el número en los párrafos numerados ("1.  ").' },
  { name: 'Tinta de cuerpo', hex: '1E2F3F', onDark: true, use: 'Color de texto en <p>, <li>, <td> y en el cuerpo de los recuadros callout.' },
  { name: 'Fondo claro', hex: 'EAF4FB', onDark: false, use: 'Fondo de los recuadros callout: Error común, Buena práctica, Listo para la certificación, Ejemplo cotidiano.' },
  { name: 'Línea / borde', hex: 'E2E8F0', onDark: false, use: 'Borde de las celdas <td> y del <code> en línea. Mismo valor hex reutilizado como color del TEXTO dentro de los bloques <pre><code> — dos roles distintos, una coincidencia de valor.' },
  { name: 'Fondo de código', hex: '0F172A', onDark: true, use: 'Fondo de los bloques <pre> (código de varias líneas).' },
  { name: 'Chip de código', hex: 'F1F5F9', onDark: false, use: 'Fondo del <code> en línea (dentro de un párrafo).' },
  { name: 'Blanco', hex: 'FFFFFF', onDark: false, use: 'Color del texto en <th>, y fondo de cada <td>.' },
  { name: 'Fondo de página', hex: 'FBFDFF', onDark: false, use: 'Fondo del div contenedor EXTERIOR (ver §5), con líneas de cuadrícula sutil en #E3EDF5 cada 26px de paso.' },
]));
children.push(el.sp(140));

// ---------- 4. Tipografía ----------
children.push(el.h2('4. Tipografía'));
children.push(el.table(
  ['Uso', 'font-family', 'Dónde se declara'],
  [
    ['Prosa (títulos, párrafos, listas, tablas, callouts)', 'helvetica, arial, sans-serif', 'UNA sola vez, en el div contenedor interno (§5) — el resto de etiquetas la hereda por cascada; ninguna otra etiqueta fija su propia font-family.'],
    ['Código (en línea y en bloque)', "Consolas, 'Courier New', monospace", 'En cada <code> y <pre>, explícitamente — es la única excepción a la herencia.'],
  ],
  { widths: [3400, 3200, 2760] }
));
children.push(el.sp(140));

// ---------- 5. El contenedor ----------
children.push(el.h2('5. El contenedor: dos divs anidados'));
children.push(el.p('TODO fragmento va envuelto en dos `<div>`. El **externo** no lleva `max-width`: es solo fondo — un degradado de cuadrícula sutil que se extiende al ancho real que le dé la plataforma. El **interno** fija un ancho de lectura cómodo (900px) y es quien declara la `font-family` que hereda el resto del fragmento.'));
children.push(el.code([
  '<div style="width:100%;box-sizing:border-box;background-color:#fbfdff;',
  '  background-image:linear-gradient(#e3edf5 1px, transparent 1px),',
  '  linear-gradient(90deg, #e3edf5 1px, transparent 1px);',
  '  background-size:26px 26px;padding:28px 0 32px;">',
  '<div style="max-width:900px;margin:0 auto;padding:0 24px;',
  '  box-sizing:border-box;font-family:helvetica,arial,sans-serif;">',
  '',
  '  ...contenido del tema (h2, h3, p, table, etc.)...',
  '',
  '</div>',
  '</div>',
]));
children.push(el.callout('Por qué dos divs y no uno', 'El externo resuelve el fondo de cuadrícula sin limitar el ancho (se ve completo aunque el contenedor de la plataforma sea muy ancho). El interno resuelve la legibilidad: sin `max-width:900px`, el texto queda pegado a los bordes del área de contenido y las líneas se vuelven demasiado largas en pantallas anchas.'));
children.push(el.sp(140));

// ---------- 6. Mapeo de elementos: tabla resumen ----------
children.push(el.h2('6. Mapeo de elementos: tabla resumen'));
children.push(el.p('Equivalencia entre el estilo del Word de origen y la etiqueta HTML que produce `docx2html.py`, con los valores exactos de fuente, tamaño, color y peso.'));
children.push(el.table(
  ['Origen (Word)', 'Etiqueta', 'Tamaño', 'Color', 'Peso', 'Otras propiedades'],
  [
    ['Heading 1 (título de tema)', '<h2>', '22px', 'Navy #123a5c', '700', 'margin:26px 0 10px; line-height:1.25'],
    ['Heading 2 (subtítulo)', '<h3>', '18px', 'Azul #1a6fa3', '700', 'margin:22px 0 8px'],
    ['Línea toda en negrita navy (el.h3 del Word)', '<h4>', '16px', 'Navy #123a5c', '700', 'margin:18px 0 6px'],
    ['Párrafo normal', '<p>', '15px', 'Tinta #1e2f3f', '400', 'line-height:1.6; text-align:justify; margin:0 0 12px'],
    ['Viñeta de lista', '<li> dentro de <ul>', '15px', 'Tinta #1e2f3f', '400', 'margin:5px 0; line-height:1.6'],
    ['Párrafo que empieza "N.  "', '<p><strong>N. </strong>…</p>', '15px', 'Número en azul, texto en tinta', '700 en el número', 'margin:0 0 8px; padding-left:4px'],
    ['Texto en negrita azul-navy (Word)', '<strong>', 'heredado', 'Navy #123a5c', '700', '—'],
    ['Texto con fuente Consolas (Word)', '<code>', '0.92em', 'Azul sobre chip #f1f5f9', '400', 'border 1px solid #e2e8f0; radius 4px; padding 1px 5px'],
    ['Bloque de código (relleno #0F172A en Word)', '<pre><code>', '13.5px', '#e2e8f0 sobre fondo #0f172a', '400', 'padding:14px 16px; radius:10px; line-height:1.55'],
    ['Tabla — fila de cabecera (relleno #1F3864)', '<th>', '14px (heredado de <table>)', 'Blanco sobre Navy', '700', 'padding:8px 12px; border 1px solid navy'],
    ['Tabla — celda de datos', '<td>', '14px', 'Tinta sobre blanco', '400', 'padding:7px 12px; border 1px solid #e2e8f0'],
    ['Callout de una celda (relleno #EAF0F8)', '<div> tarjeta con 2 <p>', '12.5px rótulo / 14.5px cuerpo', 'Azul (rótulo) / Tinta (cuerpo)', '700 el rótulo', 'borde izq. 4px solid azul; fondo #eaf4fb; radius 8px'],
  ],
  { widths: [2600, 1750, 1150, 1450, 800, 2610] }
));
children.push(el.sp(160));

// ---------- 6.x Detalle por elemento ----------
children.push(el.h2('7. Detalle por elemento, con ejemplo de código'));
children.push(el.p('En cada caso, el ejemplo es exactamente el `style=""` que produce el generador (solo re-formateado en varias líneas para que se lea cómodo aquí; el HTML es válido igual con o sin esos saltos de línea dentro del atributo).'));

children.push(el.h3('7.1 — Título de tema (H2)'));
children.push(el.p('Word: párrafo con estilo "Heading 1". Es el único encabezado que SÍ se incluye en el archivo de cada tema (a diferencia de la versión de un solo fragmento por lección, ya descontinuada).'));
children.push(el.code([
  '<h2 style="margin:26px 0 10px;color:#123a5c;font-size:22px;',
  '  font-weight:700;line-height:1.25;">',
  '  2.1.1  CREATE TABLE con sintaxis ANSI SQL',
  '</h2>',
]));

children.push(el.h3('7.2 — Subtítulo (H3)'));
children.push(el.p('Word: párrafo con estilo "Heading 2". Divide el tema en sub-secciones (p. ej. "Sintaxis", "Ejemplo", "Errores comunes").'));
children.push(el.code([
  '<h3 style="margin:22px 0 8px;color:#1a6fa3;font-size:18px;',
  '  font-weight:700;">Sintaxis</h3>',
]));

children.push(el.h3('7.3 — Sub-subtítulo (H4)'));
children.push(el.p('Word: un párrafo cuyo texto está ENTERO en negrita y color navy (`el.h3` en `lib-leccion.js`) — no es un estilo de encabezado real de Word, se detecta por formato.'));
children.push(el.code([
  '<h4 style="margin:18px 0 6px;color:#123a5c;font-size:16px;',
  '  font-weight:700;">Por qué importa el orden de las columnas</h4>',
]));

children.push(el.h3('7.4 — Párrafo normal'));
children.push(el.p('Texto justificado. El `<strong>` en negrita navy y el `<code>` en línea (ver 7.7) pueden aparecer mezclados dentro del mismo párrafo, igual que en el Word de origen.'));
children.push(el.code([
  '<p style="margin:0 0 12px;color:#1e2f3f;font-size:15px;',
  '  line-height:1.6;text-align:justify;">',
  '  La lista de columnas y la lista de valores se corresponden',
  '  <strong style="color:#123a5c;font-weight:700;">en el mismo orden</strong>:',
  '  el primer valor va a la primera columna indicada.',
  '</p>',
]));

children.push(el.h3('7.5 — Lista con viñetas'));
children.push(el.p('Los `<li>` consecutivos del Word se agrupan en un único `<ul>`.'));
children.push(el.code([
  '<ul style="margin:0 0 12px;padding-left:22px;">',
  '  <li style="margin:5px 0;color:#1e2f3f;font-size:15px;',
  '    line-height:1.6;">Cada fila representa un registro.</li>',
  '  <li style="margin:5px 0;color:#1e2f3f;font-size:15px;',
  '    line-height:1.6;">Cada columna representa un campo.</li>',
  '</ul>',
]));

children.push(el.h3('7.6 — Párrafo numerado ("N.  ")'));
children.push(el.p('Word: párrafo cuyo primer run es literalmente "N.  " en negrita (patrón `el.num` de `lib-leccion.js`). El número queda en azul, separado del resto del texto con dos espacios duros.'));
children.push(el.code([
  '<p style="margin:0 0 8px;padding-left:4px;color:#1e2f3f;',
  '  font-size:15px;line-height:1.6;">',
  '  <strong style="color:#1a6fa3;font-weight:700;">1.  </strong>',
  '  Verifica que la tabla exista antes de insertar datos.',
  '</p>',
]));

children.push(el.h3('7.7 — Código en línea'));
children.push(el.p('Palabras clave, nombres de tabla/columna o fragmentos SQL cortos mencionados dentro de un párrafo. En el Word de origen equivale a texto con fuente Consolas.'));
children.push(el.code([
  "<code style=\"font-family:Consolas,'Courier New',monospace;",
  '  background:#f1f5f9;border:1px solid #e2e8f0;border-radius:4px;',
  '  padding:1px 5px;color:#1a6fa3;font-size:0.92em;">sucursales</code>',
]));

children.push(el.h3('7.8 — Bloque de código (varias líneas)'));
children.push(el.p('Word: párrafo con relleno de fondo `#0F172A` (bloque de código de `lib-leccion.js`). Los saltos de línea del Word (`<w:br/>`) se preservan como saltos reales dentro del `<code>`.'));
children.push(el.code([
  '<pre style="margin:12px 0;background:#0f172a;color:#e2e8f0;',
  '  padding:14px 16px;border-radius:10px;overflow:auto;',
  "  font-family:Consolas,'Courier New',monospace;font-size:13.5px;",
  '  line-height:1.55;"><code style="font-family:inherit;',
  '  background:none;border:none;padding:0;color:inherit;">',
  'INSERT INTO sucursales (id_sucursal, nombre, ciudad)',
  "VALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
  '</code></pre>',
]));

children.push(el.h3('7.9 — Tabla comparativa'));
children.push(el.p('La primera fila del Word con relleno `#1F3864` se detecta como cabecera y se traduce a `<th>`; el resto son `<td>` con fondo blanco explícito (necesario para que no se transparente el fondo de cuadrícula del contenedor exterior, §5 — corregido el 2026-09-12).'));
children.push(el.code([
  '<table style="border-collapse:collapse;width:100%;margin:14px 0;',
  '  font-size:14px;">',
  '  <tr>',
  '    <th style="background:#123a5c;color:#ffffff;text-align:left;',
  '      padding:8px 12px;border:1px solid #123a5c;',
  '      font-weight:700;">id_sucursal</th>',
  '    <th style="background:#123a5c;color:#ffffff;text-align:left;',
  '      padding:8px 12px;border:1px solid #123a5c;',
  '      font-weight:700;">nombre</th>',
  '  </tr>',
  '  <tr>',
  '    <td style="padding:7px 12px;border:1px solid #e2e8f0;',
  '      background:#ffffff;color:#1e2f3f;vertical-align:top;">1</td>',
  '    <td style="padding:7px 12px;border:1px solid #e2e8f0;',
  '      background:#ffffff;color:#1e2f3f;vertical-align:top;">',
  '      AutoPrisma Centro</td>',
  '  </tr>',
  '</table>',
]));

children.push(el.h3('7.10 — Recuadro callout (Error común / Buena práctica / etc.)'));
children.push(el.p('Word: tabla de una sola celda con relleno `#EAF0F8` (patrón `el.callout` de `lib-leccion.js`). El primer párrafo de la celda es el rótulo (Error común, Buena práctica, Listo para la certificación, Ejemplo cotidiano); el resto es el cuerpo.'));
children.push(el.code([
  '<div style="margin:14px 0;border-left:4px solid #1a6fa3;',
  '  background:#eaf4fb;border-radius:8px;padding:12px 16px;">',
  '  <p style="margin:0 0 4px;color:#1a6fa3;font-weight:700;',
  '    text-transform:uppercase;font-size:12.5px;',
  '    letter-spacing:0.4px;">Error común</p>',
  '  <p style="margin:0;color:#1e2f3f;font-size:14.5px;',
  '    line-height:1.6;">Omitir la lista de columnas en un INSERT',
  '    y que el orden de la tabla haya cambiado.</p>',
  '</div>',
]));

children.push(el.h3('7.11 — Interactividad opcional: tarjetas <details>/<summary>'));
children.push(el.p('Único patrón de interactividad disponible, ya que la plataforma sanea cualquier `<script>`. Piloto aprobado por el usuario en `1.0.1 Datos frente a información.html`; no es obligatorio en los demás temas salvo pedido explícito, porque requiere contenido específico del tema (no es un cambio mecánico).'));
children.push(el.code([
  '<details style="margin:10px 0;border:1px solid #e2e8f0;',
  '  border-radius:8px;padding:8px 14px;background:#ffffff;">',
  '  <summary style="cursor:pointer;color:#1a6fa3;font-weight:700;">',
  '    Dato — clic para ver el significado</summary>',
  '  <p style="margin:8px 0 0;color:#1e2f3f;font-size:14.5px;',
  '    line-height:1.6;">Un valor crudo, sin contexto: por ejemplo,',
  "    el número 4500 solo, sin saber si es precio, kilometraje o año.</p>",
  '</details>',
]));

// ---------- 8. Checklist ----------
children.push(el.h2('8. Checklist rápido antes de publicar un fragmento'));
[
  '¿Todo el CSS está en `style=""` en cada etiqueta? ¿Cero `<style>` o `<script>` sueltos?',
  '¿El fragmento entero está envuelto en los dos `<div>` del §5, con la `font-family` helvetica/arial solo en el interno?',
  '¿Los colores usados están en la paleta del §3 (nada de `#1f3864`/`#2e5496`/`#eaf0f8`/`#1e293b`, la paleta vieja)?',
  '¿Cada `<td>` tiene `background:#ffffff` explícito?',
  '¿El nombre del archivo de cada tema coincide exactamente con el de su Actividad hermana en `Actividades/` (mismo nombre sin extensión)?',
  '¿Cero emojis en el texto de prosa? ¿Moneda con `$`, nunca "quetzales"?',
  '¿Se generó con `python3 docx2html.py --split` en vez de escribirse a mano, siempre que exista el Word de origen?',
].forEach(t => children.push(el.li(t)));

pack(meta, children, out).catch(e => { console.error(e); process.exit(1); });
