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
    let localDB = SQL.cloneDB(DB);
    function run() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe una consulta.</div>'; return; }
      try {
        const res = SQL.executeScript(sql, localDB);
        if (res && res.ddl) out.innerHTML = '<div class="msg ok"><span class="ic">✓</span>' + esc(res.message) + "</div>" + renderTableState(tableState(localDB, res.table), res.table);
        else if (res && res.dml) out.innerHTML = '<div class="msg ok"><span class="ic">✓</span>' + esc(res.message) + "</div>" + renderTable(SQL.execute("SELECT * FROM " + res.table, localDB));
        else out.innerHTML = renderTable(res);
      } catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; }
    }
    $(".run", el).addEventListener("click", run);
    $(".reset", el).addEventListener("click", () => { ta.value = initialSQL || ""; out.innerHTML = ""; localDB = SQL.cloneDB(DB); });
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

  // ---------- Ejercicios de DDL (CREATE / ALTER / DROP TABLE) ----------
  function tableState(db, table) {
    const schema = db.schema[table]; if (!schema) return null;
    return { schema, meta: db.meta[table] || { types: {}, notNull: [], pk: [], unique: [], fks: [] } };
  }
  function canonState(s) {
    if (!s) return "null";
    const m = s.meta;
    const fks = (m.fks || []).map(f => ({ cols: f.cols.slice().sort(), refTable: f.refTable, refCols: f.refCols.slice().sort() }))
      .sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : 1);
    return JSON.stringify({
      schema: s.schema, types: m.types || {},
      notNull: (m.notNull || []).slice().sort(),
      pk: (m.pk || []).slice().sort(),
      unique: (m.unique || []).slice().sort(),
      fks,
    });
  }
  function renderTableState(state, table) {
    if (!state) return '<div class="msg bad"><span class="ic">✗</span>La tabla <code>' + esc(table) + "</code> no existe.</div>";
    const m = state.meta;
    let h = '<div class="tablebox"><table class="data"><thead><tr><th>Columna</th><th>Tipo</th><th>Restricciones</th></tr></thead><tbody>';
    state.schema.forEach(c => {
      const badges = [];
      if ((m.pk || []).includes(c)) badges.push("PK");
      if ((m.notNull || []).includes(c) && !(m.pk || []).includes(c)) badges.push("NOT NULL");
      if ((m.unique || []).includes(c)) badges.push("UNIQUE");
      (m.fks || []).forEach(f => { if (f.cols.includes(c)) badges.push("FK → " + f.refTable + "(" + f.refCols.join(",") + ")"); });
      h += "<tr><td>" + esc(c) + "</td><td>" + esc(m.types[c] || "") + "</td><td>" + esc(badges.join(", ")) + "</td></tr>";
    });
    h += "</tbody></table></div>";
    return h;
  }

  window.makeExerciseDDL = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    const baseDB = opts.baseDB ? SQL.cloneDB(opts.baseDB) : SQL.cloneDB(DB);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn soft reset" type="button">Reiniciar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu sentencia SQL.</div>'; return; }
      let db1 = SQL.cloneDB(baseDB), got;
      try { SQL.executeScript(sql, db1); got = tableState(db1, opts.table); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = tableState(dbE, opts.table); } catch (e) { expected = undefined; }
      const ok = expected !== undefined && canonState(got) === canonState(expected);
      if (window.Xp) window.Xp.record(sel, ok);
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! La estructura resultante coincide con lo esperado.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + renderTableState(got, opts.table);
    }
    $(".check", el).addEventListener("click", check);
    $(".reset", el).addEventListener("click", () => { ta.value = opts.starter || ""; out.innerHTML = ""; });
    $(".sol", el).addEventListener("click", () => {
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = tableState(dbE, opts.table); } catch (e) { expected = null; }
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + renderTableState(expected, opts.table);
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };

  // ---------- Ejercicios de VISTAS (CREATE / ALTER / DROP VIEW) ----------
  // Se evalúa por RESULTADO, no por texto: tras correr el script del alumno,
  // se consulta "SELECT * FROM <viewName>" (o se comprueba que la vista ya no
  // exista, si opts.expectDropped) y se compara contra la misma consulta sobre
  // el resultado de opts.solution. Así, dos SELECT distintos pero equivalentes
  // dentro de la vista cuentan como correctos.
  window.makeExerciseView = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    const baseDB = opts.baseDB ? SQL.cloneDB(opts.baseDB) : SQL.cloneDB(DB);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn soft reset" type="button">Reiniciar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function viewOutcome(db1) {
      if (opts.expectDropped) return { dropped: !(db1.views && opts.viewName in db1.views) };
      return { rows: SQL.execute("SELECT * FROM " + opts.viewName, db1) };
    }
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu sentencia SQL.</div>'; return; }
      let db1 = SQL.cloneDB(baseDB), got;
      try { SQL.executeScript(sql, db1); got = viewOutcome(db1); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = viewOutcome(dbE); } catch (e) { expected = undefined; }
      let ok = false;
      if (expected !== undefined) {
        ok = opts.expectDropped ? (got.dropped === expected.dropped && got.dropped === true)
          : canon(got.rows, opts.orderSensitive) === canon(expected.rows, opts.orderSensitive);
      }
      if (window.Xp) window.Xp.record(sel, ok);
      let bodyHtml;
      if (opts.expectDropped) {
        bodyHtml = got.dropped ? "<p class='hint'>La vista ya no existe.</p>" : "<p class='hint'>La vista todavía existe.</p>";
      } else {
        bodyHtml = renderTable(got.rows);
      }
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto!</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + bodyHtml;
    }
    $(".check", el).addEventListener("click", check);
    $(".reset", el).addEventListener("click", () => { ta.value = opts.starter || ""; out.innerHTML = ""; });
    $(".sol", el).addEventListener("click", () => {
      let dbE = SQL.cloneDB(baseDB), expected, ok2 = true;
      try { SQL.executeScript(opts.solution, dbE); expected = viewOutcome(dbE); } catch (e) { ok2 = false; }
      const bodyHtml = !ok2 ? "" : (opts.expectDropped ? (expected.dropped ? "<p class='hint'>La vista queda eliminada.</p>" : "") : renderTable(expected.rows));
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + bodyHtml;
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };

  // ---------- Ejercicios de PROCEDIMIENTOS y FUNCIONES (CREATE PROCEDURE/FUNCTION + CALL) ----------
  // El alumno escribe el script completo (CREATE ... + una sentencia final de
  // prueba: CALL para procedimientos, o SELECT fn(...) para funciones) en un
  // solo textarea; se evalúa por el RESULTADO de esa última sentencia, igual
  // que makeExercise, no por comparación de texto SQL.
  function renderRoutineResult(res) {
    if (!res) return "";
    if (res.call) {
      let h = '<p class="hint">' + esc(res.message) + "</p>";
      if (res.resultSet) h += renderTable(res.resultSet);
      const outKeys = Object.keys(res.outParams || {});
      if (outKeys.length) {
        h += '<div class="tablebox"><table class="data"><thead><tr><th>Parámetro OUTPUT</th><th>Valor</th></tr></thead><tbody>';
        outKeys.forEach(k => { const v = res.outParams[k]; h += "<tr><td>" + esc(k) + "</td><td>" + (v === null || v === undefined ? '<span class="null">NULL</span>' : esc(v)) + "</td></tr>"; });
        h += "</tbody></table></div>";
      }
      return h;
    }
    if (res.columns) return renderTable(res);
    if (res.ddl) return '<p class="hint">' + esc(res.message) + "</p>";
    return "";
  }
  function canonRoutine(res, orderSensitive) {
    if (!res) return "null";
    if (res.call) {
      const outSorted = {};
      Object.keys(res.outParams || {}).sort().forEach(k => { outSorted[k] = res.outParams[k]; });
      return JSON.stringify({ call: true, result: res.resultSet ? canon(res.resultSet, orderSensitive) : null, out: outSorted });
    }
    if (res.columns) return JSON.stringify({ sel: canon(res, orderSensitive) });
    return JSON.stringify({ ddl: true, message: res.message });
  }

  // ---------- Ejercicios de ÍNDICES (CREATE / DROP INDEX) ----------
  // Se evalúa por el ESTADO final del índice con nombre opts.indexName: tabla,
  // tipo (CLUSTERED/NONCLUSTERED), UNIQUE y columnas (con dirección ASC/DESC).
  function indexState(db, name) {
    const idx = db.indexes && db.indexes[name];
    if (!idx) return null;
    return { table: idx.table, type: idx.type, unique: !!idx.unique, columns: idx.columns.map(c => ({ name: c.name, dir: c.dir })) };
  }
  function canonIndex(s) {
    if (!s) return "null";
    return JSON.stringify({ table: s.table, type: s.type, unique: s.unique, columns: s.columns });
  }
  function renderIndexState(state, name) {
    if (!state) return '<div class="msg bad"><span class="ic">✗</span>El índice <code>' + esc(name) + "</code> no existe.</div>";
    let h = '<div class="tablebox"><table class="data"><thead><tr><th>Índice</th><th>Tabla</th><th>Tipo</th><th>Columnas</th></tr></thead><tbody>';
    h += "<tr><td>" + esc(name) + "</td><td>" + esc(state.table) + "</td><td>" + esc(state.type) + (state.unique ? " · UNIQUE" : "") + "</td><td>" + esc(state.columns.map(c => c.name + " " + c.dir).join(", ")) + "</td></tr>";
    h += "</tbody></table></div>";
    return h;
  }

  window.makeExerciseIndex = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    const baseDB = opts.baseDB ? SQL.cloneDB(opts.baseDB) : SQL.cloneDB(DB);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn soft reset" type="button">Reiniciar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu sentencia SQL.</div>'; return; }
      let db1 = SQL.cloneDB(baseDB), got;
      try { SQL.executeScript(sql, db1); got = indexState(db1, opts.indexName); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = indexState(dbE, opts.indexName); } catch (e) { expected = undefined; }
      const ok = expected !== undefined && canonIndex(got) === canonIndex(expected);
      if (window.Xp) window.Xp.record(sel, ok);
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! El índice resultante coincide con lo esperado.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + renderIndexState(got, opts.indexName);
    }
    $(".check", el).addEventListener("click", check);
    $(".reset", el).addEventListener("click", () => { ta.value = opts.starter || ""; out.innerHTML = ""; });
    $(".sol", el).addEventListener("click", () => {
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = indexState(dbE, opts.indexName); } catch (e) { expected = null; }
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + renderIndexState(expected, opts.indexName);
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };

  window.makeExerciseRoutine = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    const baseDB = opts.baseDB ? SQL.cloneDB(opts.baseDB) : SQL.cloneDB(DB);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn soft reset" type="button">Reiniciar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu código SQL.</div>'; return; }
      let db1 = SQL.cloneDB(baseDB), got;
      try { got = SQL.executeScript(sql, db1); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let dbE = SQL.cloneDB(baseDB), expected;
      try { expected = SQL.executeScript(opts.solution, dbE); } catch (e) { expected = undefined; }
      let ok = false;
      try { ok = expected !== undefined && canonRoutine(got, opts.orderSensitive) === canonRoutine(expected, opts.orderSensitive); } catch (e) { ok = false; }
      if (window.Xp) window.Xp.record(sel, ok);
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! El resultado coincide con lo esperado.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + renderRoutineResult(got);
    }
    $(".check", el).addEventListener("click", check);
    $(".reset", el).addEventListener("click", () => { ta.value = opts.starter || ""; out.innerHTML = ""; });
    $(".sol", el).addEventListener("click", () => {
      let dbE = SQL.cloneDB(baseDB), expected;
      try { expected = SQL.executeScript(opts.solution, dbE); } catch (e) { expected = null; }
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + renderRoutineResult(expected);
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };

  // ---------- Ejercicios de DML (INSERT / futuro UPDATE / DELETE) ----------
  // Se evalúa por el ESTADO FINAL de la tabla completa (SELECT * FROM opts.table),
  // no por texto: dos sentencias distintas que dejan la tabla en el mismo estado
  // cuentan como correctas, igual criterio que makeExerciseView/makeExerciseIndex.
  window.makeExerciseDML = function (sel, opts) {
    const el = $(sel); if (!el) return;
    if (window.Xp) window.Xp.declare(sel);
    const baseDB = opts.baseDB ? SQL.cloneDB(opts.baseDB) : SQL.cloneDB(DB);
    el.innerHTML =
      '<textarea class="sql" spellcheck="false">' + esc(opts.starter || "") + "</textarea>" +
      '<div class="row"><button class="btn check" type="button">Comprobar</button>' +
      '<button class="btn soft reset" type="button">Reiniciar</button>' +
      '<button class="btn ghost sol" type="button">Ver solución</button></div><div class="out"></div>';
    const ta = $("textarea", el), out = $(".out", el);
    function tableSnapshot(db1) { return SQL.execute("SELECT * FROM " + opts.table, db1); }
    function check() {
      const sql = ta.value.trim();
      if (!sql) { out.innerHTML = '<div class="msg bad"><span class="ic">✗</span>Escribe tu sentencia SQL.</div>'; return; }
      let db1 = SQL.cloneDB(baseDB), got;
      try { SQL.executeScript(sql, db1); got = tableSnapshot(db1); }
      catch (e) { out.innerHTML = '<div class="msg err"><span class="ic">⚠</span>' + esc(e.message) + "</div>"; return; }
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = tableSnapshot(dbE); } catch (e) { expected = undefined; }
      const ok = expected !== undefined && canon(got, opts.orderSensitive) === canon(expected, opts.orderSensitive);
      if (window.Xp) window.Xp.record(sel, ok);
      out.innerHTML = (ok
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! La tabla queda exactamente como se esperaba.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Aún no coincide.' + (opts.hint ? " " + esc(opts.hint) : "") + "</div>") + renderTable(got);
    }
    $(".check", el).addEventListener("click", check);
    $(".reset", el).addEventListener("click", () => { ta.value = opts.starter || ""; out.innerHTML = ""; });
    $(".sol", el).addEventListener("click", () => {
      let dbE = SQL.cloneDB(baseDB), expected;
      try { SQL.executeScript(opts.solution, dbE); expected = tableSnapshot(dbE); } catch (e) { expected = null; }
      out.innerHTML = '<pre><code>' + esc(opts.solution) + "</code></pre>" + renderTable(expected);
    });
    ta.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") check(); });
  };
})();
