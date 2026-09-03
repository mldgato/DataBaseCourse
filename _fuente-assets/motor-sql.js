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

  function executeSelect(sql, db, _resolving) {
    _resolving = _resolving || new Set();
    const ast = parse(sql);
    // schema/data locales (copia superficial): permiten resolver vistas sin mutar
    // el db original ni contaminar otras consultas.
    const schema = Object.assign({}, db.schema);
    const data = Object.assign({}, db.data);
    const tables = {}; // alias -> {name}
    function reg(ref) {
      if (!(ref.name in data)) {
        if (db.views && ref.name in db.views) {
          if (_resolving.has(ref.name)) throw err("La vista '" + ref.name + "' depende de sí misma (referencia circular).");
          const nextResolving = new Set(_resolving); nextResolving.add(ref.name);
          const sub = executeSelect(db.views[ref.name], db, nextResolving);
          schema[ref.name] = sub.columns.slice();
          data[ref.name] = sub.rows.map(r => { const o = {}; sub.columns.forEach((c, i) => o[c] = r[i]); return o; });
        } else {
          const viewNames = db.views ? Object.keys(db.views) : [];
          throw err("No encuentro la tabla ni la vista '" + ref.name + "'. Tablas disponibles: " + Object.keys(db.data).join(", ") + (viewNames.length ? ". Vistas disponibles: " + viewNames.join(", ") : "") + ".");
        }
      }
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

  /* ============================================================
     Extensión DDL: CREATE TABLE / ALTER TABLE / DROP TABLE / TRUNCATE TABLE.
     Cada sentencia opera sobre el objeto db { schema, data, meta } que se le
     pase (mutándolo in-place). Usa cloneDB() para no tocar AUTOPRISMA global.
     ============================================================ */

  function ddlTokens(sql) { return tokenize(sql); }

  function parseDataType(toks, pRef) {
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el tipo de dato de la columna.");
    let type = toks[pRef.p++].v.toUpperCase();
    if (toks[pRef.p] && toks[pRef.p].t === "(") {
      pRef.p++;
      const nums = [];
      while (toks[pRef.p] && toks[pRef.p].t !== ")") {
        if (toks[pRef.p].t === "num") { nums.push(toks[pRef.p].v); pRef.p++; }
        else if (toks[pRef.p].t === ",") { pRef.p++; }
        else throw err("Tipo de dato mal formado: se esperaba un número entre paréntesis, p. ej. VARCHAR(50).");
      }
      if (!toks[pRef.p]) throw err("Falta el paréntesis de cierre en el tipo de dato.");
      pRef.p++;
      type += "(" + nums.join(",") + ")";
    }
    return type;
  }

  // Definición de columna: nombre tipo [NOT NULL|NULL] [PRIMARY KEY] [UNIQUE] [DEFAULT valor]
  function parseColumnDef(toks, pRef) {
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Se esperaba el nombre de una columna.");
    const name = toks[pRef.p++].v;
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const type = parseDataType(toks, pRef);
    const col = { name, type, notNull: false, pk: false, unique: false, def: undefined };
    for (;;) {
      const tk = toks[pRef.p];
      if (!tk) break;
      const w = upv(tk);
      if (w === "NOT" && upv(toks[pRef.p + 1]) === "NULL") { col.notNull = true; pRef.p += 2; continue; }
      if (w === "NULL") { col.notNull = false; pRef.p += 1; continue; }
      if (w === "PRIMARY" && upv(toks[pRef.p + 1]) === "KEY") { col.pk = true; col.notNull = true; pRef.p += 2; continue; }
      if (w === "UNIQUE") { col.unique = true; pRef.p += 1; continue; }
      if (w === "DEFAULT") {
        pRef.p += 1;
        const vt = toks[pRef.p];
        if (!vt) throw err("Falta el valor después de DEFAULT.");
        if (vt.t === "num" || vt.t === "str") { col.def = vt.v; pRef.p += 1; }
        else if (vt.t === "id" && vt.v.toUpperCase() === "NULL") { col.def = null; pRef.p += 1; }
        else throw err("El valor de DEFAULT no es válido.");
        continue;
      }
      break;
    }
    return col;
  }

  function parseIdentList(toks, pRef) {
    if (!toks[pRef.p] || toks[pRef.p].t !== "(") throw err("Se esperaba una lista de columnas entre paréntesis.");
    pRef.p++;
    const cols = [];
    for (;;) {
      if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Se esperaba el nombre de una columna.");
      cols.push(toks[pRef.p++].v);
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')'.");
    pRef.p++;
    return cols;
  }

  function newTableMeta() { return { types: {}, notNull: [], pk: [], unique: [], fks: [] }; }

  function parseCreateTable(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "TABLE") throw err("Se esperaba TABLE después de CREATE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de CREATE TABLE.");
    const name = toks[pRef.p++].v;
    if (db.data[name]) throw err("La tabla '" + name + "' ya existe.");
    if (!toks[pRef.p] || toks[pRef.p].t !== "(") throw err("Falta la lista de columnas entre paréntesis después del nombre de la tabla.");
    pRef.p++;
    const cols = [];
    const meta = newTableMeta();
    for (;;) {
      const w = upv(toks[pRef.p]);
      if (w === "PRIMARY" && upv(toks[pRef.p + 1]) === "KEY") {
        pRef.p += 2;
        meta.pk = meta.pk.concat(parseIdentList(toks, pRef));
      } else if (w === "FOREIGN" && upv(toks[pRef.p + 1]) === "KEY") {
        pRef.p += 2;
        const fcols = parseIdentList(toks, pRef);
        if (upv(toks[pRef.p]) !== "REFERENCES") throw err("Se esperaba REFERENCES después de FOREIGN KEY (...).");
        pRef.p++;
        if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla referenciada después de REFERENCES.");
        const refTable = toks[pRef.p++].v;
        const refCols = parseIdentList(toks, pRef);
        meta.fks.push({ cols: fcols, refTable, refCols });
      } else if (w === "UNIQUE") {
        pRef.p += 1;
        meta.unique = meta.unique.concat(parseIdentList(toks, pRef));
      } else {
        const col = parseColumnDef(toks, pRef);
        cols.push(col.name);
        meta.types[col.name] = col.type;
        if (col.notNull) meta.notNull.push(col.name);
        if (col.pk) meta.pk.push(col.name);
        if (col.unique) meta.unique.push(col.name);
      }
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' de CREATE TABLE.");
    pRef.p++;
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia CREATE TABLE.");
    db.schema[name] = cols;
    db.data[name] = [];
    db.meta[name] = meta;
    return { ddl: true, action: "CREATE", table: name, message: "Tabla '" + name + "' creada con " + cols.length + " columna(s)." };
  }

  function requireTable(db, name, verb) {
    if (!db.data[name]) throw err("No encuentro la tabla '" + name + "'" + (verb ? " para " + verb : "") + ". Tablas disponibles: " + Object.keys(db.data).join(", ") + ".");
  }
  function requireColumn(db, table, col) {
    if (db.schema[table].indexOf(col) === -1) throw err("La columna '" + col + "' no existe en la tabla '" + table + "'.");
  }
  function removeFromArr(arr, v) { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); }

  function parseAlterTable(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "TABLE") throw err("Se esperaba TABLE después de ALTER.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de ALTER TABLE.");
    const name = toks[pRef.p++].v;
    requireTable(db, name, "ALTER TABLE");
    const meta = db.meta[name] || (db.meta[name] = newTableMeta());
    const action = upv(toks[pRef.p]);

    if (action === "ADD") {
      pRef.p++;
      const w = upv(toks[pRef.p]);
      if (w === "PRIMARY" && upv(toks[pRef.p + 1]) === "KEY") {
        pRef.p += 2; meta.pk = meta.pk.concat(parseIdentList(toks, pRef));
        return { ddl: true, action: "ALTER", table: name, message: "Clave primaria agregada a '" + name + "'." };
      }
      if (w === "FOREIGN" && upv(toks[pRef.p + 1]) === "KEY") {
        pRef.p += 2; const fcols = parseIdentList(toks, pRef);
        if (upv(toks[pRef.p]) !== "REFERENCES") throw err("Se esperaba REFERENCES después de FOREIGN KEY (...).");
        pRef.p++;
        const refTable = toks[pRef.p++].v;
        const refCols = parseIdentList(toks, pRef);
        meta.fks.push({ cols: fcols, refTable, refCols });
        return { ddl: true, action: "ALTER", table: name, message: "Clave foránea agregada a '" + name + "'." };
      }
      if (w === "UNIQUE") { pRef.p += 1; meta.unique = meta.unique.concat(parseIdentList(toks, pRef)); return { ddl: true, action: "ALTER", table: name, message: "Restricción UNIQUE agregada a '" + name + "'." }; }
      if (w === "COLUMN") pRef.p++;
      const col = parseColumnDef(toks, pRef);
      if (db.schema[name].indexOf(col.name) !== -1) throw err("La columna '" + col.name + "' ya existe en la tabla '" + name + "'.");
      db.schema[name].push(col.name);
      (db.data[name] || []).forEach(r => { r[col.name] = col.def !== undefined ? col.def : null; });
      meta.types[col.name] = col.type;
      if (col.notNull) meta.notNull.push(col.name);
      if (col.pk) meta.pk.push(col.name);
      if (col.unique) meta.unique.push(col.name);
      return { ddl: true, action: "ALTER", table: name, message: "Columna '" + col.name + "' agregada a '" + name + "'." };
    }

    if (action === "DROP") {
      pRef.p++;
      if (upv(toks[pRef.p]) === "COLUMN") pRef.p++;
      if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la columna después de DROP COLUMN.");
      const colName = toks[pRef.p++].v;
      requireColumn(db, name, colName);
      removeFromArr(db.schema[name], colName);
      (db.data[name] || []).forEach(r => { delete r[colName]; });
      delete meta.types[colName];
      removeFromArr(meta.notNull, colName); removeFromArr(meta.pk, colName); removeFromArr(meta.unique, colName);
      return { ddl: true, action: "ALTER", table: name, message: "Columna '" + colName + "' eliminada de '" + name + "'." };
    }

    if (action === "MODIFY" || action === "ALTER") {
      pRef.p++;
      if (upv(toks[pRef.p]) === "COLUMN") pRef.p++;
      const col = parseColumnDef(toks, pRef);
      requireColumn(db, name, col.name);
      meta.types[col.name] = col.type;
      removeFromArr(meta.notNull, col.name); if (col.notNull) meta.notNull.push(col.name);
      if (col.pk && meta.pk.indexOf(col.name) === -1) meta.pk.push(col.name);
      if (col.unique && meta.unique.indexOf(col.name) === -1) meta.unique.push(col.name);
      return { ddl: true, action: "ALTER", table: name, message: "Columna '" + col.name + "' modificada en '" + name + "'." };
    }

    throw err("Después de ALTER TABLE se esperaba ADD, DROP o MODIFY.");
  }

  function parseDropTable(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "TABLE") throw err("Se esperaba TABLE después de DROP.");
    pRef.p++;
    let ifExists = false;
    if (upv(toks[pRef.p]) === "IF" && upv(toks[pRef.p + 1]) === "EXISTS") { ifExists = true; pRef.p += 2; }
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de DROP TABLE.");
    const name = toks[pRef.p++].v;
    if (!db.data[name]) {
      if (ifExists) return { ddl: true, action: "DROP", table: name, message: "La tabla '" + name + "' no existía; no se hizo nada." };
      throw err("No se puede eliminar: la tabla '" + name + "' no existe.");
    }
    delete db.schema[name]; delete db.data[name]; delete db.meta[name];
    return { ddl: true, action: "DROP", table: name, message: "Tabla '" + name + "' eliminada." };
  }

  function parseTruncateTable(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) === "TABLE") pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de TRUNCATE TABLE.");
    const name = toks[pRef.p++].v;
    requireTable(db, name, "TRUNCATE TABLE");
    db.data[name] = [];
    return { ddl: true, action: "TRUNCATE", table: name, message: "Se vaciaron los datos de '" + name + "' (la tabla sigue existiendo)." };
  }

  /* ---------- VIEW: CREATE VIEW / ALTER VIEW / DROP VIEW ---------- */

  // Reconstruye una sub-lista de tokens como texto SQL válido (no preserva el
  // formato original, pero el tokenizer no distingue espacios: alcanza para
  // volver a parsear el SELECT que define la vista).
  function tokensToSQL(toks, from) {
    const parts = [];
    for (let i = from; i < toks.length; i++) {
      const t = toks[i];
      if (t.t === "id") parts.push(t.v);
      else if (t.t === "num") parts.push(String(t.v));
      else if (t.t === "str") parts.push("'" + String(t.v).replace(/'/g, "''") + "'");
      else if (t.t === "star") parts.push("*");
      else if (t.t === "op") parts.push(t.v);
      else parts.push(t.t); // "," "(" ")"
    }
    return parts.join(" ");
  }

  function parseCreateView(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "VIEW") throw err("Se esperaba VIEW después de CREATE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la vista después de CREATE VIEW.");
    const name = toks[pRef.p++].v;
    if (db.data[name]) throw err("Ya existe una tabla llamada '" + name + "'; no puedes crear una vista con el mismo nombre.");
    if (db.views && db.views[name]) throw err("La vista '" + name + "' ya existe. Usa ALTER VIEW para redefinirla o DROP VIEW para eliminarla primero.");
    if (upv(toks[pRef.p]) !== "AS") throw err("Falta AS después del nombre de la vista (CREATE VIEW nombre AS SELECT ...).");
    pRef.p++;
    const selectSQL = tokensToSQL(toks, pRef.p);
    if (!selectSQL.trim()) throw err("Falta la sentencia SELECT después de AS.");
    executeSelect(selectSQL, db); // valida que el SELECT sea correcto antes de guardar la vista
    if (!db.views) db.views = {};
    db.views[name] = selectSQL;
    pRef.p = toks.length;
    return { ddl: true, action: "CREATE_VIEW", table: name, message: "Vista '" + name + "' creada." };
  }

  function parseAlterView(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "VIEW") throw err("Se esperaba VIEW después de ALTER.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la vista después de ALTER VIEW.");
    const name = toks[pRef.p++].v;
    if (!db.views || !db.views[name]) throw err("No se puede modificar: la vista '" + name + "' no existe. Usa CREATE VIEW para crearla primero.");
    if (upv(toks[pRef.p]) !== "AS") throw err("Falta AS después del nombre de la vista (ALTER VIEW nombre AS SELECT ...).");
    pRef.p++;
    const selectSQL = tokensToSQL(toks, pRef.p);
    if (!selectSQL.trim()) throw err("Falta la sentencia SELECT después de AS.");
    executeSelect(selectSQL, db);
    db.views[name] = selectSQL;
    pRef.p = toks.length;
    return { ddl: true, action: "ALTER_VIEW", table: name, message: "Vista '" + name + "' modificada." };
  }

  function parseDropView(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "VIEW") throw err("Se esperaba VIEW después de DROP.");
    pRef.p++;
    let ifExists = false;
    if (upv(toks[pRef.p]) === "IF" && upv(toks[pRef.p + 1]) === "EXISTS") { ifExists = true; pRef.p += 2; }
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la vista después de DROP VIEW.");
    const name = toks[pRef.p++].v;
    if (!db.views || !db.views[name]) {
      if (ifExists) return { ddl: true, action: "DROP_VIEW", table: name, message: "La vista '" + name + "' no existía; no se hizo nada." };
      throw err("No se puede eliminar: la vista '" + name + "' no existe.");
    }
    delete db.views[name];
    return { ddl: true, action: "DROP_VIEW", table: name, message: "Vista '" + name + "' eliminada." };
  }

  function executeDDL(sql, db) {
    if (!db.meta) db.meta = {};
    if (!db.views) db.views = {};
    const toks = ddlTokens(sql);
    const pRef = { p: 0 };
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const kw = upv(toks[pRef.p]);
    if (!kw) throw err("Sentencia vacía o no reconocida.");
    pRef.p++;
    const sub = upv(toks[pRef.p]);
    let res;
    if (kw === "CREATE") {
      if (sub === "TABLE") res = parseCreateTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseCreateView(toks, pRef, db);
      else throw err("Después de CREATE se esperaba TABLE o VIEW.");
    } else if (kw === "ALTER") {
      if (sub === "TABLE") res = parseAlterTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseAlterView(toks, pRef, db);
      else throw err("Después de ALTER se esperaba TABLE o VIEW.");
    } else if (kw === "DROP") {
      if (sub === "TABLE") res = parseDropTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseDropView(toks, pRef, db);
      else throw err("Después de DROP se esperaba TABLE o VIEW.");
    } else if (kw === "TRUNCATE") res = parseTruncateTable(toks, pRef, db);
    else throw err("No entiendo la sentencia: debe empezar con SELECT, CREATE, ALTER, DROP o TRUNCATE.");
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");
    return res;
  }

  function cloneDB(db) {
    return {
      schema: JSON.parse(JSON.stringify(db.schema)),
      data: JSON.parse(JSON.stringify(db.data)),
      meta: JSON.parse(JSON.stringify(db.meta || {})),
      views: JSON.parse(JSON.stringify(db.views || {})),
    };
  }

  function splitStatements(sql) {
    const out = []; let cur = "", inStr = false;
    for (let i = 0; i < sql.length; i++) {
      const c = sql[i];
      if (c === "'" ) { inStr = !inStr; cur += c; continue; }
      if (c === ";" && !inStr) { if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
      cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function executeScript(sql, db) {
    const stmts = splitStatements(sql);
    if (!stmts.length) throw err("Escribe al menos una sentencia SQL.");
    let last = null;
    for (const s of stmts) last = execute(s, db);
    return last;
  }

  function execute(sql, db) {
    const trimmed = sql.trim();
    const m = /^([A-Za-z]+)/.exec(trimmed);
    const first = m ? m[1].toUpperCase() : "";
    if (first === "SELECT") return executeSelect(sql, db);
    if (["CREATE", "ALTER", "DROP", "TRUNCATE"].includes(first)) return executeDDL(sql, db);
    throw err("No entiendo la sentencia: debe empezar con SELECT, CREATE, ALTER, DROP o TRUNCATE.");
  }

  const api = { execute, executeScript, executeSelect, executeDDL, cloneDB, parse, tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SQLMini = api;
})(typeof window !== "undefined" ? window : globalThis);
