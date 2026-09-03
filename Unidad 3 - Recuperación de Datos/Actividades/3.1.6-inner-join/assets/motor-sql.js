/* ============================================================
   Mini-motor SQL (SELECT) para el curso ITS Databases.
   Soporta: SELECT (col, t.col, *, t.*, AS), FROM t [alias],
   [INNER|LEFT|RIGHT|FULL [OUTER]|CROSS] JOIN t [alias] ON cond,
   WHERE (=, <>, !=, <, >, <=, >=, AND, OR, NOT, paréntesis),
   ORDER BY col [ASC|DESC], ...
   Devuelve { columns:[], rows:[[...]] } o lanza Error con mensaje amistoso.
   ============================================================ */
(function (global) {
  "use strict";

  function err(msg) { const e = new Error(msg); e.friendly = true; return e; }

  // ---------- tokenizer ----------
  function tokenize(sql) {
    const toks = [];
    let i = 0, n = sql.length;
    const isW = c => /\s/.test(c);
    const isD = c => /[0-9]/.test(c);
    const isIdS = c => /[A-Za-z_]/.test(c);
    const isId = c => /[A-Za-z0-9_.]/.test(c);
    while (i < n) {
      const c = sql[i];
      if (isW(c)) { i++; continue; }
      if (c === "'") { // string literal
        let j = i + 1, s = "";
        while (j < n) {
          if (sql[j] === "'" && sql[j + 1] === "'") { s += "'"; j += 2; continue; }
          if (sql[j] === "'") break;
          s += sql[j++];
        }
        if (j >= n) throw err("Cadena de texto sin cerrar: falta una comilla simple (').");
        toks.push({ t: "str", v: s }); i = j + 1; continue;
      }
      if (isD(c) || (c === "." && isD(sql[i + 1]))) {
        let j = i, s = "";
        while (j < n && /[0-9.]/.test(sql[j])) s += sql[j++];
        toks.push({ t: "num", v: parseFloat(s) }); i = j; continue;
      }
      if (isIdS(c)) {
        let j = i, s = "";
        while (j < n && isId(sql[j])) s += sql[j++];
        toks.push({ t: "id", v: s }); i = j; continue;
      }
      // operators
      const two = sql.substr(i, 2);
      if (two === "<=" || two === ">=" || two === "<>" || two === "!=") { toks.push({ t: "op", v: two === "!=" ? "<>" : two }); i += 2; continue; }
      if ("=<>".includes(c)) { toks.push({ t: "op", v: c }); i++; continue; }
      if (c === "(" || c === ")") { toks.push({ t: c }); i++; continue; }
      if (c === ",") { toks.push({ t: "," }); i++; continue; }
      if (c === "*") { toks.push({ t: "star" }); i++; continue; }
      if (c === ";") { i++; continue; }
      if (c === '"') throw err("En SQL el texto va entre comillas simples, no dobles. Escribe 'Toyota' en lugar de \"Toyota\".");
      throw err("No entiendo el símbolo '" + c + "'.");
    }
    return toks;
  }

  const KW = new Set(["SELECT", "FROM", "WHERE", "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "CROSS", "JOIN", "ON", "ORDER", "BY", "AS", "AND", "OR", "NOT", "ASC", "DESC", "IS", "NULL"]);
  const up = s => (s || "").toUpperCase();

  // ---------- parser ----------
  function parse(sql) {
    const toks = tokenize(sql);
    let p = 0;
    const peek = () => toks[p];
    const next = () => toks[p++];
    const isKw = (w) => peek() && peek().t === "id" && up(peek().v) === w;
    const eatKw = (w) => { if (!isKw(w)) throw err("Se esperaba '" + w + "'."); p++; };

    if (!isKw("SELECT")) throw err("La consulta debe comenzar con SELECT.");
    eatKw("SELECT");

    // select list
    const selectList = [];
    do {
      if (peek() && peek().t === "star") { next(); selectList.push({ kind: "star" }); }
      else if (peek() && peek().t === "id") {
        const idv = next().v;
        // t.* ?
        if (idv.endsWith(".*")) { selectList.push({ kind: "tstar", table: idv.slice(0, -2) }); }
        else {
          let alias = null;
          if (isKw("AS")) { eatKw("AS"); if (!peek() || peek().t !== "id") throw err("Falta el nombre del alias después de AS."); alias = next().v; }
          else if (peek() && peek().t === "id" && !KW.has(up(peek().v))) { alias = next().v; }
          selectList.push({ kind: "col", ref: idv, alias });
        }
      } else throw err("No entiendo un elemento de la lista del SELECT.");
    } while (peek() && peek().t === "," && next());

    if (!isKw("FROM")) throw err("Falta la cláusula FROM (¿de qué tabla quieres leer?).");
    eatKw("FROM");

    // from + joins
    function readTableRef() {
      if (!peek() || peek().t !== "id") throw err("Falta el nombre de la tabla después de FROM/JOIN.");
      const name = next().v;
      let alias = name;
      if (isKw("AS")) { eatKw("AS"); alias = next().v; }
      else if (peek() && peek().t === "id" && !KW.has(up(peek().v))) alias = next().v;
      return { name, alias };
    }
    const from = readTableRef();
    const joins = [];
    while (peek() && peek().t === "id" && ["INNER", "LEFT", "RIGHT", "FULL", "CROSS", "JOIN"].includes(up(peek().v))) {
      let type = "INNER";
      if (isKw("INNER")) { eatKw("INNER"); type = "INNER"; }
      else if (isKw("LEFT")) { eatKw("LEFT"); if (isKw("OUTER")) eatKw("OUTER"); type = "LEFT"; }
      else if (isKw("RIGHT")) { eatKw("RIGHT"); if (isKw("OUTER")) eatKw("OUTER"); type = "RIGHT"; }
      else if (isKw("FULL")) { eatKw("FULL"); if (isKw("OUTER")) eatKw("OUTER"); type = "FULL"; }
      else if (isKw("CROSS")) { eatKw("CROSS"); type = "CROSS"; }
      eatKw("JOIN");
      const tr = readTableRef();
      let on = null;
      if (type !== "CROSS") {
        if (!isKw("ON")) throw err("El " + type + " JOIN necesita una condición ON (por ejemplo: ON a.id = b.id).");
        eatKw("ON");
        on = parseExpr();
      }
      joins.push({ type, table: tr, on });
    }

    let where = null;
    if (isKw("WHERE")) { eatKw("WHERE"); where = parseExpr(); }

    let orderBy = [];
    if (isKw("ORDER")) {
      eatKw("ORDER"); eatKw("BY");
      do {
        if (!peek() || peek().t !== "id") throw err("Falta la columna después de ORDER BY.");
        const ref = next().v; let dir = "ASC";
        if (isKw("ASC")) { eatKw("ASC"); } else if (isKw("DESC")) { eatKw("DESC"); dir = "DESC"; }
        orderBy.push({ ref, dir });
      } while (peek() && peek().t === "," && next());
    }

    if (p < toks.length) throw err("Sobra texto al final de la consulta cerca de '" + (toks[p].v || toks[p].t) + "'.");
    return { selectList, from, joins, where, orderBy };

    // ---- expression parser (boolean) ----
    function parseExpr() { return parseOr(); }
    function parseOr() { let l = parseAnd(); while (isKw("OR")) { eatKw("OR"); const r = parseAnd(); l = { op: "OR", l, r }; } return l; }
    function parseAnd() { let l = parseNot(); while (isKw("AND")) { eatKw("AND"); const r = parseNot(); l = { op: "AND", l, r }; } return l; }
    function parseNot() { if (isKw("NOT")) { eatKw("NOT"); return { op: "NOT", l: parseNot() }; } return parseCmp(); }
    function parseCmp() {
      if (peek() && peek().t === "(") { next(); const e = parseOr(); if (!peek() || peek().t !== ")") throw err("Falta un paréntesis de cierre ')'."); next(); return e; }
      const l = parseVal();
      // IS NULL / IS NOT NULL
      if (isKw("IS")) {
        eatKw("IS"); let neg = false;
        if (isKw("NOT")) { eatKw("NOT"); neg = true; }
        eatKw("NULL");
        return { op: neg ? "ISNOTNULL" : "ISNULL", l };
      }
      if (!peek() || peek().t !== "op") throw err("Falta un operador de comparación (=, <>, <, >, <=, >=).");
      const o = next().v;
      const r = parseVal();
      return { op: o, l, r };
    }
    function parseVal() {
      const tk = peek();
      if (!tk) throw err("Se esperaba un valor o una columna.");
      if (tk.t === "num") { next(); return { v: "lit", value: tk.v }; }
      if (tk.t === "str") { next(); return { v: "lit", value: tk.v }; }
      if (tk.t === "id") {
        if (up(tk.v) === "NULL") { next(); return { v: "lit", value: null }; }
        next(); return { v: "col", ref: tk.v };
      }
      throw err("Se esperaba un valor o una columna, pero apareció '" + (tk.v || tk.t) + "'.");
    }
  }

  // ---------- executor ----------
  function resolve(ctx, ref) {
    if (ref.indexOf(".") >= 0) {
      const [a, c] = ref.split(".");
      if (!(a in ctx)) throw err("No reconozco la tabla/alias '" + a + "'. Alias disponibles: " + Object.keys(ctx).join(", ") + ".");
      const row = ctx[a];
      if (row && !(c in row.__cols)) throw err("La tabla '" + a + "' no tiene la columna '" + c + "'.");
      return row ? row.data[c] : null;
    }
    // unqualified
    let found = null, count = 0;
    for (const a in ctx) { const row = ctx[a]; if (row && c_in(row, ref)) { found = row ? row.data[ref] : null; count++; } }
    function c_in(row, col) { return col in row.__cols; }
    if (count === 0) throw err("No existe la columna '" + ref + "' en ninguna tabla de la consulta.");
    if (count > 1) throw err("La columna '" + ref + "' es ambigua (existe en varias tablas). Usa alias.columna, p. ej. v." + ref + ".");
    return found;
  }

  function evalExpr(node, ctx) {
    switch (node.op) {
      case "OR": return evalExpr(node.l, ctx) || evalExpr(node.r, ctx);
      case "AND": return evalExpr(node.l, ctx) && evalExpr(node.r, ctx);
      case "NOT": return !evalExpr(node.l, ctx);
      case "ISNULL": return valOf(node.l, ctx) === null;
      case "ISNOTNULL": return valOf(node.l, ctx) !== null;
      default: {
        const a = valOf(node.l, ctx), b = valOf(node.r, ctx);
        if (a === null || b === null) return false;
        switch (node.op) {
          case "=": return a === b;
          case "<>": return a !== b;
          case "<": return a < b;
          case ">": return a > b;
          case "<=": return a <= b;
          case ">=": return a >= b;
        }
      }
    }
    throw err("Operador no soportado.");
  }
  function valOf(v, ctx) { return v.v === "lit" ? v.value : resolve(ctx, v.ref); }

  function nullRow(table, schema) { const data = {}, cols = {}; schema[table].forEach(c => { data[c] = null; cols[c] = true; }); return { data, __cols: cols, __table: table }; }
  function mkRow(table, obj, schema) { const cols = {}; schema[table].forEach(c => cols[c] = true); return { data: obj, __cols: cols, __table: table }; }

  function execute(sql, db) {
    const ast = parse(sql);
    const schema = db.schema, data = db.data;
    const tables = {}; // alias -> {name}
    function reg(ref) {
      if (!(ref.name in data)) throw err("No encuentro la tabla '" + ref.name + "'. Tablas disponibles: " + Object.keys(data).join(", ") + ".");
      if (ref.alias in tables) throw err("El alias '" + ref.alias + "' está repetido.");
      tables[ref.alias] = ref.name;
    }
    reg(ast.from);
    ast.joins.forEach(j => reg(j.table));

    // start contexts
    let ctxs = data[ast.from.name].map(r => ({ [ast.from.alias]: mkRow(ast.from.name, r, schema) }));

    for (const j of ast.joins) {
      const rAlias = j.table.alias, rName = j.table.name;
      const rightRows = data[rName];
      const out = [];
      if (j.type === "CROSS") {
        ctxs.forEach(c => rightRows.forEach(rr => out.push(Object.assign({}, c, { [rAlias]: mkRow(rName, rr, schema) }))));
      } else if (j.type === "INNER" || j.type === "LEFT" || j.type === "FULL") {
        const rightMatched = new Set();
        ctxs.forEach(c => {
          let matched = false;
          rightRows.forEach((rr, ri) => {
            const ctx = Object.assign({}, c, { [rAlias]: mkRow(rName, rr, schema) });
            if (evalExpr(j.on, ctx)) { out.push(ctx); matched = true; rightMatched.add(ri); }
          });
          if (!matched && (j.type === "LEFT" || j.type === "FULL")) out.push(Object.assign({}, c, { [rAlias]: nullRow(rName, schema) }));
        });
        if (j.type === "FULL") rightRows.forEach((rr, ri) => { if (!rightMatched.has(ri)) { const c = {}; for (const a in tables) if (a !== rAlias) c[a] = nullRow(tables[a], schema); c[rAlias] = mkRow(rName, rr, schema); out.push(c); } });
      } else if (j.type === "RIGHT") {
        rightRows.forEach(rr => {
          let matched = false;
          ctxs.forEach(c => { const ctx = Object.assign({}, c, { [rAlias]: mkRow(rName, rr, schema) }); if (evalExpr(j.on, ctx)) { out.push(ctx); matched = true; } });
          if (!matched) { const c = {}; for (const a in tables) if (a !== rAlias) c[a] = nullRow(tables[a], schema); c[rAlias] = mkRow(rName, rr, schema); out.push(c); }
        });
      }
      ctxs = out;
    }

    // WHERE
    if (ast.where) ctxs = ctxs.filter(c => evalExpr(ast.where, c));

    // projection
    const aliasesInOrder = [ast.from.alias, ...ast.joins.map(j => j.table.alias)];
    const columns = [];
    const getters = [];
    function pushCol(name, getter) { columns.push(name); getters.push(getter); }
    // detect duplicate simple names for star
    ast.selectList.forEach(item => {
      if (item.kind === "star") {
        const simpleCount = {};
        aliasesInOrder.forEach(a => schema[tables[a]].forEach(c => simpleCount[c] = (simpleCount[c] || 0) + 1));
        aliasesInOrder.forEach(a => schema[tables[a]].forEach(c => { const nm = simpleCount[c] > 1 ? a + "." + c : c; pushCol(nm, ctx => ctx[a] ? ctx[a].data[c] : null); }));
      } else if (item.kind === "tstar") {
        const a = item.table;
        if (!(a in tables)) throw err("No reconozco la tabla/alias '" + a + "' en '" + a + ".*'.");
        schema[tables[a]].forEach(c => pushCol(a + "." + c, ctx => ctx[a] ? ctx[a].data[c] : null));
      } else {
        const ref = item.ref;
        const name = item.alias || (ref.indexOf(".") >= 0 ? ref.split(".")[1] : ref);
        pushCol(name, ctx => resolve(ctx, ref));
      }
    });

    let rows = ctxs.map(ctx => getters.map(g => g(ctx)));

    // ORDER BY
    if (ast.orderBy.length) {
      const keyG = ast.orderBy.map(o => ({ g: ctx => resolve(ctx, o.ref), dir: o.dir }));
      const paired = ctxs.map((ctx, idx) => ({ ctx, row: rows[idx] }));
      paired.sort((A, B) => {
        for (const k of keyG) {
          let a = k.g(A.ctx), b = k.g(B.ctx);
          if (a === null && b === null) continue;
          if (a === null) return 1; if (b === null) return -1;
          if (a < b) return k.dir === "DESC" ? 1 : -1;
          if (a > b) return k.dir === "DESC" ? -1 : 1;
        }
        return 0;
      });
      rows = paired.map(x => x.row);
    }

    return { columns, rows };
  }

  const api = { execute, parse, tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SQLMini = api;
})(typeof window !== "undefined" ? window : globalThis);
