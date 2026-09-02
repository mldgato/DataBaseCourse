/* Renderizador a HTML (fragmento, estilos EN LÍNEA en cada etiqueta) del MISMO
   contenido de teoría que produce el Word. Sin <html>/<head>/<body>: solo el
   contenido, para pegar en el editor HTML de la plataforma (activar "Allow html styles").

   Expone un objeto `el` con la MISMA API que lib-leccion.js (p, h1, h2, h3, li, num,
   q, sp, code, callout, table, opt, label) pero que devuelve CADENAS HTML, más
   `head(meta)` y `buildHtml(meta, body, outPath)`.

   Uso (ver gen-html.js): las lecciones exportan { meta, makeBody(el) }; este módulo
   recibe makeBody(el) y arma el fragmento. */
const fs = require("fs");

const NAVY = "#1f3864", STEEL = "#2e5496", INK = "#1e293b", MUTED = "#64748b",
      LINE = "#e2e8f0", LIGHT = "#eaf0f8", CHIP = "#f1f5f9", CODEBG = "#0f172a", CODEINK = "#e2e8f0";

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

// Convierte **negrita** y `código` a HTML con estilos en línea; escapa el resto.
function text(t) {
  let out = ""; const re = /(\*\*[^*]+\*\*|`[^`]+`)/g; let last = 0, m;
  while ((m = re.exec(t))) {
    out += esc(t.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) out += '<strong style="color:' + NAVY + ';font-weight:700;">' + esc(tok.slice(2, -2)) + "</strong>";
    else out += '<code style="font-family:Consolas,\'Courier New\',monospace;background:' + CHIP + ';border:1px solid ' + LINE + ';border-radius:4px;padding:1px 5px;color:' + STEEL + ';font-size:0.92em;">' + esc(tok.slice(1, -1)) + "</code>";
    last = re.lastIndex;
  }
  out += esc(t.slice(last));
  return out;
}

const el = {
  // el.h1 (título de tema / sección) -> <h2>; el.h2 -> <h3>; el.h3 -> <h4>
  h1: t => '<h2 style="margin:26px 0 10px;color:' + NAVY + ';font-size:22px;font-weight:700;line-height:1.25;">' + esc(t) + "</h2>",
  h2: t => '<h3 style="margin:22px 0 8px;color:' + STEEL + ';font-size:18px;font-weight:700;">' + esc(t) + "</h3>",
  h3: t => '<h4 style="margin:18px 0 6px;color:' + NAVY + ';font-size:16px;font-weight:700;">' + esc(t) + "</h4>",
  p: t => '<p style="margin:0 0 12px;color:' + INK + ';font-size:15px;line-height:1.6;text-align:justify;">' + text(t) + "</p>",
  li: t => '<li style="margin:5px 0;color:' + INK + ';font-size:15px;line-height:1.6;">' + text(t) + "</li>",
  num: (t, n) => '<p style="margin:0 0 8px;padding-left:4px;color:' + INK + ';font-size:15px;line-height:1.6;"><strong style="color:' + STEEL + ';font-weight:700;">' + n + ".&nbsp;&nbsp;</strong>" + text(t) + "</p>",
  q: t => '<p style="margin:0 0 8px;padding-left:4px;color:' + INK + ';font-size:15px;line-height:1.6;"><strong style="color:' + STEEL + ';">?&nbsp;&nbsp;</strong>' + text(t) + "</p>",
  sp: () => "",
  code: lines => '<pre style="margin:12px 0;background:' + CODEBG + ';color:' + CODEINK + ';padding:14px 16px;border-radius:10px;overflow:auto;font-family:Consolas,\'Courier New\',monospace;font-size:13.5px;line-height:1.55;"><code style="font-family:inherit;background:none;border:none;padding:0;color:inherit;">' + lines.map(esc).join("\n") + "</code></pre>",
  callout: (title, body) =>
    '<div style="margin:14px 0;border-left:4px solid ' + STEEL + ';background:' + LIGHT + ';border-radius:8px;padding:12px 16px;">' +
    '<p style="margin:0 0 4px;color:' + STEEL + ';font-weight:700;text-transform:uppercase;font-size:12.5px;letter-spacing:0.4px;">' + esc(title) + "</p>" +
    '<p style="margin:0;color:' + INK + ';font-size:14.5px;line-height:1.6;">' + text(body) + "</p></div>",
  table: (headers, rows) =>
    '<table style="border-collapse:collapse;width:100%;margin:14px 0;font-size:14px;">' +
    "<thead><tr>" + headers.map(h => '<th style="background:' + NAVY + ';color:#ffffff;text-align:left;padding:8px 12px;border:1px solid ' + NAVY + ';font-weight:700;">' + esc(h) + "</th>").join("") + "</tr></thead>" +
    "<tbody>" + rows.map(r => "<tr>" + r.map(c => '<td style="padding:7px 12px;border:1px solid ' + LINE + ';color:' + INK + ';vertical-align:top;">' + esc(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>",
  opt: (letter, t, correct) => '<p style="margin:0 0 5px;color:' + (correct ? "#1f7a3d" : INK) + ';font-size:15px;">' + '<strong>' + letter + ")</strong> " + text(t) + (correct ? ' <strong style="color:#1f7a3d;">(respuesta correcta)</strong>' : "") + "</p>",
  label: t => '<p style="margin:0 0 4px;color:' + STEEL + ';font-weight:700;font-style:italic;text-transform:uppercase;font-size:12px;">' + esc(t) + "</p>",
};

// Cabecera de lección (misma que el Word): Descripción + Objetivos + Palabras clave.
function head(meta) {
  const h = [];
  if (meta.intro) { h.push(el.h1("Descripción de la lección")); h.push(el.p(meta.intro)); }
  if (meta.objectives && meta.objectives.length) {
    h.push(el.h1("Objetivos generales"));
    h.push(el.p("Al finalizar esta lección, el participante será capaz de:"));
    meta.objectives.forEach(o => h.push(el.li(o)));
  }
  if (meta.keywords && meta.keywords.length) {
    h.push(el.h1("Palabras clave"));
    h.push(el.table(["Palabra clave", "Significado"], meta.keywords.map(k => [k.t, k.d])));
  }
  return h;
}

// Agrupa <li> consecutivos dentro de <ul>.
function join(items) {
  const parts = []; let run = [];
  const flush = () => { if (run.length) { parts.push('<ul style="margin:0 0 12px;padding-left:22px;">' + run.join("") + "</ul>"); run = []; } };
  items.filter(x => x).forEach(s => {
    if (s.startsWith("<li")) run.push(s);
    else { flush(); parts.push(s); }
  });
  flush();
  return parts.join("\n");
}

function buildHtml(meta, body, outPath) {
  const html = join(head(meta).concat(body));
  fs.writeFileSync(outPath, html + "\n");
  console.log("OK", outPath.split("/").pop(), html.length, "bytes");
}

module.exports = { el, head, buildHtml, text };
