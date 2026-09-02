/* Widgets SQL del curso: esquema, playground y ejercicios autoevaluados.
   Requiere motor-sql.js (SQLMini) y datos.js (AUTOPRISMA). */
(function () {
  "use strict";
  const DB = window.AUTOPRISMA, SQL = window.SQLMini;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  function renderTable(res) {
    if (!res || !res.columns) return "";
    let h = '<div class="tablebox"><table class="data"><thead><tr>';
    res.columns.forEach(c => h += "<th>" + esc(c) + "</th>");
    h += "</tr></thead><tbody>";
    if (!res.rows.length) h += '<tr><td colspan="' + res.columns.length + '" style="text-align:center;color:var(--muted)">(sin filas)</td></tr>';
    res.rows.forEach(r => { h += "<tr>"; r.forEach(v => h += (v === null || v === undefined) ? '<td class="null">NULL</td>' : "<td>" + esc(v) + "</td>"); h += "</tr>"; });
    h += "</tbody></table></div><div class='hint'>" + res.rows.length + " fila(s)</div>";
    return h;
  }
  function canon(res, orderSensitive) {
    const idx = res.columns.map((c, i) => [c.toLowerCase(), i]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    const cols = idx.map(x => x[0]);
    let rows = res.rows.map(r => idx.map(x => r[x[1]]));
    const key = r => JSON.stringify(r);
    if (!orderSensitive) rows = rows.slice().sort((a, b) => key(a) < key(b) ? -1 : 1);
    return JSON.stringify({ cols, rows });
  }

  window.renderSchema = function (sel, tables, meta) {
    const el = $(sel); if (!el) return; meta = meta || {};
    let h = '<div class="schema">';
    tables.forEach(t => {
      h += '<div class="tcard"><div class="h">' + esc(t) + "</div><ul>";
      DB.schema[t].forEach(col => {
        const m = meta[t] || {}; let cls = "";
        if (m.pk && m.pk.includes(col)) cls = "pk"; else if (m.fk && m.fk.includes(col)) cls = "fk";
        h += "<li><span class='" + cls + "'>" + esc(col) + "</span></li>";
      });
      h += "</ul></div>";
    });
    el.innerHTML = h + "</div>";
  };

  window.makePlayground = function (sel, initialSQL) {
    const el = $(sel); if (!el) return;
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(initialSQL || "") + "</textarea>" +
      '<div class="row"><button class="btn run" type="button">▶ Ejecutar</button>' +
      '<button class="btn soft reset" type="button">Restaurar</button>' +
      '<span class="hint">Ctrl/Cmd + Enter</span></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function run() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe una consulta.</div>'; return; }
      try { out.innerHTML = renderTable(SQL.execute(sql, DB)); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; }
    }
    $(".run", el).addEventListener("click", run);
    $(".reset", el).addEventListener("click", () => { ta.value = initialSQL || ""; out.innerHTML = ""; });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run(); });
  };

  window.makeExercise = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    let expected = null; try { expected = SQL.execute(opts.solution, DB); } catch (e) { expected = null; }
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu consulta.</div>'; return; }
      let res; try { res = SQL.execute(sql, DB); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let ok = false; try { ok = expected && canon(res, opts.orderSensitive) === canon(expected, opts.orderSensitive); } catch (e) { ok = false; }
      if (window.Xp) window.Xp.record(sel, ok);
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! Devuelve exactamente el resultado esperado.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + renderTable(res);
    }
    $(".check", el).addEventListener("click", check);
    $(".sol", el).addEventListener("click", () => {
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + renderTable(expected);
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };
})();
