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
  // Cada token guarda `start` (índice de carácter en el `sql` original):
  // lo usa readParenGroupExpr() para extraer el texto crudo de una
  // subconsulta dentro de IN (...) / ANY (...) / ALL (...) sin tener que
  // reconstruirlo a partir de los tokens.
  function tokenize(sql) {
    const toks = [];
    let i = 0, n = sql.length;
    const isW = c => /\s/.test(c);
    const isD = c => /[0-9]/.test(c);
    const isIdS = c => /[A-Za-z_@]/.test(c);
    const isId = c => /[A-Za-z0-9_.@]/.test(c);
    while (i < n) {
      const c = sql[i];
      if (isW(c)) { i++; continue; }
      const start = i;
      if (c === "'") { // string literal
        let j = i + 1, s = "";
        while (j < n) {
          if (sql[j] === "'" && sql[j + 1] === "'") { s += "'"; j += 2; continue; }
          if (sql[j] === "'") break;
          s += sql[j++];
        }
        if (j >= n) throw err("Cadena de texto sin cerrar: falta una comilla simple (').");
        toks.push({ t: "str", v: s, start }); i = j + 1; continue;
      }
      if (isD(c) || (c === "." && isD(sql[i + 1]))) {
        let j = i, s = "";
        while (j < n && /[0-9.]/.test(sql[j])) s += sql[j++];
        toks.push({ t: "num", v: parseFloat(s), start }); i = j; continue;
      }
      if (isIdS(c)) {
        let j = i, s = "";
        while (j < n && isId(sql[j])) s += sql[j++];
        toks.push({ t: "id", v: s, start }); i = j; continue;
      }
      if (c === "[") {
        // Identificador entre corchetes, estilo T-SQL: [Machine], [Machine].[Name].
        // Es un identificador normal (mismo token "id" de siempre); solo cambia
        // cómo se delimita el nombre. No se admite mezclar corchete con un
        // segmento sin corchetes (p. ej. t.[Name]) — el curso solo enseña la
        // forma totalmente entre corchetes o la forma totalmente sin ellos.
        let j = i + 1, s1 = "";
        while (j < n && sql[j] !== "]") s1 += sql[j++];
        if (j >= n) throw err("Falta el corchete de cierre ']' en un identificador entre corchetes, por ejemplo [Machine].");
        j++;
        let value = s1;
        if (sql[j] === "." && sql[j + 1] === "[") {
          let k = j + 2, s2 = "";
          while (k < n && sql[k] !== "]") s2 += sql[k++];
          if (k >= n) throw err("Falta el corchete de cierre ']' en un identificador entre corchetes, por ejemplo [Machine].");
          value += "." + s2; j = k + 1;
        }
        toks.push({ t: "id", v: value, start }); i = j; continue;
      }
      // operators
      const two = sql.substr(i, 2);
      if (two === "<=" || two === ">=" || two === "<>" || two === "!=") { toks.push({ t: "op", v: two === "!=" ? "<>" : two, start }); i += 2; continue; }
      if ("=<>+-/".includes(c)) { toks.push({ t: "op", v: c, start }); i++; continue; }
      if (c === "(" || c === ")") { toks.push({ t: c, start }); i++; continue; }
      if (c === ",") { toks.push({ t: ",", start }); i++; continue; }
      if (c === "*") { toks.push({ t: "star", start }); i++; continue; }
      if (c === ";") { i++; continue; }
      if (c === '"') throw err("En SQL el texto va entre comillas simples, no dobles. Escribe 'Toyota' en lugar de \"Toyota\".");
      throw err("No entiendo el símbolo '" + c + "'.");
    }
    return toks;
  }

  const KW = new Set(["SELECT", "DISTINCT", "FROM", "WHERE", "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "CROSS", "JOIN", "ON", "ORDER", "BY", "AS", "AND", "OR", "NOT", "ASC", "DESC", "IS", "NULL", "UNION", "INTERSECT", "ALL", "LIKE", "BETWEEN", "IN", "TOP", "LIMIT", "ANY", "GROUP", "HAVING"]);
  // Funciones de agregación (Lección 3.3): se evalúan sobre un GRUPO de filas
  // (todas las de un GROUP BY, o toda la tabla si no hay GROUP BY), no sobre
  // una sola fila — por eso reciben trato especial en evalScalar/resolve.
  const AGG_FNS = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);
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
    let distinct = false;
    if (isKw("DISTINCT")) { eatKw("DISTINCT"); distinct = true; }
    // TOP n (o TOP (n)) — sintaxis de SQL Server.
    let top = null;
    if (isKw("TOP")) {
      eatKw("TOP");
      let paren = false;
      if (peek() && peek().t === "(") { next(); paren = true; }
      if (!peek() || peek().t !== "num") throw err("TOP necesita un número, por ejemplo TOP 5.");
      top = next().v;
      if (paren) { if (!peek() || peek().t !== ")") throw err("Falta el paréntesis de cierre ')' después de TOP (n)."); next(); }
    }

    // ---- expresión escalar (aritmética + - * /, paréntesis, columnas,
    // literales, llamadas a función CONCAT/NULLIF/funciones de usuario).
    // Se usa tanto en la lista del SELECT (columnas calculadas) como en
    // WHERE/ON (ver parseVal más abajo, que delega aquí).
    function parseScalarExpr() { return parseSAdd(); }
    function parseSAdd() {
      let l = parseSMul();
      for (;;) {
        const tk = peek();
        if (tk && tk.t === "op" && (tk.v === "+" || tk.v === "-")) { next(); const r = parseSMul(); l = { op: tk.v, l, r }; continue; }
        break;
      }
      return l;
    }
    function parseSMul() {
      let l = parseSUnary();
      for (;;) {
        const tk = peek();
        if (tk && tk.t === "star") { next(); const r = parseSUnary(); l = { op: "*", l, r }; continue; }
        if (tk && tk.t === "op" && tk.v === "/") { next(); const r = parseSUnary(); l = { op: "/", l, r }; continue; }
        break;
      }
      return l;
    }
    function parseSUnary() {
      const tk = peek();
      if (tk && tk.t === "op" && tk.v === "-") { next(); return { op: "neg", l: parseSUnary() }; }
      return parseSAtom();
    }
    function parseSAtom() {
      const tk = peek();
      if (!tk) throw err("Se esperaba un valor o una expresión.");
      if (tk.t === "(") { next(); const e = parseScalarExpr(); if (!peek() || peek().t !== ")") throw err("Falta el paréntesis de cierre ')'."); next(); return e; }
      if (tk.t === "num" || tk.t === "str") { next(); return { op: "lit", value: tk.v }; }
      if (tk.t === "id") {
        if (up(tk.v) === "NULL") { next(); return { op: "lit", value: null }; }
        const idv = next().v;
        if (peek() && peek().t === "(") {
          next();
          const args = [];
          // COUNT(*): el único caso donde '*' es válido como argumento de una función.
          if (peek() && peek().t === "star") {
            if (up(idv) !== "COUNT") throw err("El símbolo '*' solo es válido dentro de COUNT(*).");
            next();
            args.push({ op: "star" });
          } else if (!(peek() && peek().t === ")")) {
            do { args.push(parseScalarExpr()); } while (peek() && peek().t === "," && next());
          }
          if (!peek() || peek().t !== ")") throw err("Falta el paréntesis de cierre ')' en la llamada a '" + idv + "'.");
          next();
          return { op: "call", name: idv, args };
        }
        return { op: "ref", ref: idv };
      }
      throw err("Se esperaba un valor o una expresión, pero apareció '" + (tk.v || tk.t) + "'.");
    }

    // select list
    const selectList = [];
    do {
      if (peek() && peek().t === "star") { next(); selectList.push({ kind: "star" }); }
      else if (peek() && peek().t === "id" && peek().v.endsWith(".") && toks[p + 1] && toks[p + 1].t === "star") {
        const idv = next().v; next();
        selectList.push({ kind: "tstar", table: idv.slice(0, -1) });
      } else {
        const node = parseScalarExpr();
        let alias = null;
        if (isKw("AS")) { eatKw("AS"); if (!peek() || peek().t !== "id") throw err("Falta el nombre del alias después de AS."); alias = next().v; }
        else if (peek() && peek().t === "id" && !KW.has(up(peek().v))) { alias = next().v; }
        selectList.push({ kind: "expr", node, alias });
      }
    } while (peek() && peek().t === "," && next());

    // FROM es opcional: permite SELECT solo con funciones/literales, p. ej.
    // SELECT fn_precio_descuento(200000, 10). Si no hay FROM, no hay JOIN/WHERE/ORDER BY.
    function readTableRef() {
      if (!peek() || peek().t !== "id") throw err("Falta el nombre de la tabla después de FROM/JOIN.");
      const name = next().v;
      let alias = name;
      if (isKw("AS")) { eatKw("AS"); alias = next().v; }
      else if (peek() && peek().t === "id" && !KW.has(up(peek().v))) alias = next().v;
      return { name, alias };
    }
    let from = null;
    const joins = [];
    if (isKw("FROM")) {
    eatKw("FROM");
    from = readTableRef();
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
    }

    let where = null;
    if (isKw("WHERE")) { eatKw("WHERE"); where = parseExpr(); }

    // GROUP BY col1, col2, ... : agrupa las filas (ya filtradas por WHERE)
    // que comparten los mismos valores en esas columnas.
    let groupBy = [];
    if (isKw("GROUP")) {
      eatKw("GROUP"); eatKw("BY");
      do {
        if (!peek() || peek().t !== "id") throw err("Falta la columna después de GROUP BY.");
        groupBy.push(next().v);
      } while (peek() && peek().t === "," && next());
    }

    // HAVING: como WHERE, pero se evalúa DESPUÉS de agrupar (puede usar
    // funciones de agregación, algo que WHERE no puede hacer).
    let having = null;
    if (isKw("HAVING")) { eatKw("HAVING"); having = parseExpr(); }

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

    // LIMIT no existe en T-SQL (CLAUDE.md §0): se rechaza con una pista hacia TOP.
    const limit = null;
    if (isKw("LIMIT")) throw err("LIMIT no es sintaxis de SQL Server. Para limitar filas usa TOP justo después de SELECT, por ejemplo SELECT TOP 5 ... FROM ... ORDER BY ...;");

    if (p < toks.length) throw err("Sobra texto al final de la consulta cerca de '" + (toks[p].v || toks[p].t) + "'.");
    return { selectList, from, joins, where, groupBy, having, orderBy, distinct, top, limit };

    // ---- expression parser (boolean) ----
    function parseExpr() { return parseOr(); }
    function parseOr() { let l = parseAnd(); while (isKw("OR")) { eatKw("OR"); const r = parseAnd(); l = { op: "OR", l, r }; } return l; }
    function parseAnd() { let l = parseNot(); while (isKw("AND")) { eatKw("AND"); const r = parseNot(); l = { op: "AND", l, r }; } return l; }
    function parseNot() { if (isKw("NOT")) { eatKw("NOT"); return { op: "NOT", l: parseNot() }; } return parseCmp(); }

    // IN (...) / ANY (...) / ALL (...): si lo primero dentro del paréntesis
    // es SELECT, se trata como subconsulta (se extrae el texto SQL crudo
    // usando los offsets de carácter de los tokens, sin volver a tokenizar
    // nada); si no, es una lista de valores separados por comas. Asume que
    // el '(' de apertura ya fue consumido por el llamador.
    function readParenGroupExpr() {
      if (isKw("SELECT")) {
        const startChar = peek().start;
        let depth = 1, j = p;
        while (depth > 0) {
          if (j >= toks.length) throw err("Falta un paréntesis de cierre ')' en la subconsulta.");
          if (toks[j].t === "(") depth++;
          else if (toks[j].t === ")") depth--;
          j++;
        }
        const endChar = toks[j - 1].start;
        const subquery = sql.slice(startChar, endChar);
        p = j;
        return { subquery };
      }
      const list = [];
      if (!(peek() && peek().t === ")")) {
        do { list.push(parseVal()); } while (peek() && peek().t === "," && next());
      }
      if (!peek() || peek().t !== ")") throw err("Falta el paréntesis de cierre ')'.");
      next();
      return { list };
    }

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
      // NOT opcional antes de LIKE / BETWEEN / IN (p. ej. WHERE ciudad NOT LIKE 'Guate%')
      let neg = false;
      if (isKw("NOT")) { eatKw("NOT"); neg = true; }
      if (isKw("LIKE")) {
        eatKw("LIKE");
        const pattern = parseVal();
        return { op: neg ? "NOTLIKE" : "LIKE", l, r: pattern };
      }
      if (isKw("BETWEEN")) {
        eatKw("BETWEEN");
        const lo = parseVal();
        if (!isKw("AND")) throw err("BETWEEN necesita 'AND' entre los dos valores, por ejemplo: BETWEEN 100000 AND 200000.");
        eatKw("AND");
        const hi = parseVal();
        return { op: neg ? "NOTBETWEEN" : "BETWEEN", l, lo, hi };
      }
      if (isKw("IN")) {
        eatKw("IN");
        if (!peek() || peek().t !== "(") throw err("Falta '(' después de IN.");
        next();
        const grp = readParenGroupExpr();
        return { op: neg ? "NOTIN" : "IN", l, list: grp.list, subquery: grp.subquery };
      }
      if (neg) throw err("Después de NOT se esperaba LIKE, BETWEEN o IN.");
      if (!peek() || peek().t !== "op") throw err("Falta un operador de comparación (=, <>, <, >, <=, >=).");
      const o = next().v;
      // ANY / ALL después de un operador de comparación: expr > ANY (subconsulta)
      if (isKw("ANY") || isKw("ALL")) {
        const quant = up(next().v);
        if (!peek() || peek().t !== "(") throw err("Falta '(' después de " + quant + ".");
        next();
        const grp = readParenGroupExpr();
        return { op: quant, cmp: o, l, list: grp.list, subquery: grp.subquery };
      }
      const r = parseVal();
      return { op: o, l, r };
    }
    function parseVal() { return parseScalarExpr(); }
  }

  // ---------- executor ----------
  function resolve(ctx, ref) {
    // Contexto de GRUPO (Lección 3.3, ver executeSingleSelect): una columna
    // simple solo puede resolverse si es una de las columnas del GROUP BY —
    // igual que en SQL real, donde toda columna no agregada debe estar
    // agrupada. Delega en la fila representante del grupo (__rep).
    if (ctx.__group) {
      if (!ctx.__groupRefs.has(ref)) throw err("La columna '" + ref + "' debe aparecer en GROUP BY o estar dentro de una función de agregación, como SUM(...) o COUNT(...).");
      return resolve(ctx.__rep, ref);
    }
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

  function likeToRegExp(pattern) {
    // % = cualquier secuencia (incluida vacía), _ = un solo carácter.
    // No distingue mayúsculas/minúsculas (igual que el collation por
    // defecto de SQL Server, que es lo que se enseña en la lección).
    let out = "^";
    for (const ch of pattern) {
      if (ch === "%") out += ".*";
      else if (ch === "_") out += ".";
      else out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    return new RegExp(out + "$", "i");
  }

  function compareOp(a, b, op) {
    switch (op) {
      case "=": return a === b;
      case "<>": return a !== b;
      case "<": return a < b;
      case ">": return a > b;
      case "<=": return a <= b;
      case ">=": return a >= b;
    }
    return false;
  }

  // Conjunto de valores para IN / ANY / ALL: de una lista literal, o
  // ejecutando la subconsulta (sin correlación con la fila externa —
  // simplificación didáctica) y tomando su primera columna.
  function resolveValueSet(node, ctx, db) {
    if (node.subquery) {
      const sub = executeSelect(node.subquery, db);
      if (sub.columns.length !== 1) throw err("La subconsulta dentro de IN/ANY/ALL debe devolver una sola columna.");
      return sub.rows.map(r => r[0]);
    }
    return node.list.map(v => evalScalar(v, ctx, db));
  }

  function evalExpr(node, ctx, db) {
    switch (node.op) {
      case "OR": return evalExpr(node.l, ctx, db) || evalExpr(node.r, ctx, db);
      case "AND": return evalExpr(node.l, ctx, db) && evalExpr(node.r, ctx, db);
      case "NOT": return !evalExpr(node.l, ctx, db);
      case "ISNULL": return evalScalar(node.l, ctx, db) === null;
      case "ISNOTNULL": return evalScalar(node.l, ctx, db) !== null;
      case "LIKE": case "NOTLIKE": {
        const a = evalScalar(node.l, ctx, db), pat = evalScalar(node.r, ctx, db);
        if (a === null || pat === null) return false;
        const matched = likeToRegExp(String(pat)).test(String(a));
        return node.op === "LIKE" ? matched : !matched;
      }
      case "BETWEEN": case "NOTBETWEEN": {
        const v = evalScalar(node.l, ctx, db), lo = evalScalar(node.lo, ctx, db), hi = evalScalar(node.hi, ctx, db);
        if (v === null || lo === null || hi === null) return false;
        const inRange = v >= lo && v <= hi;
        return node.op === "BETWEEN" ? inRange : !inRange;
      }
      case "IN": case "NOTIN": {
        const v = evalScalar(node.l, ctx, db);
        if (v === null) return false;
        const included = resolveValueSet(node, ctx, db).includes(v);
        return node.op === "IN" ? included : !included;
      }
      case "ANY": case "ALL": {
        const v = evalScalar(node.l, ctx, db);
        if (v === null) return false;
        const values = resolveValueSet(node, ctx, db).filter(x => x !== null);
        if (node.op === "ANY") return values.length > 0 && values.some(x => compareOp(v, x, node.cmp));
        return values.every(x => compareOp(v, x, node.cmp)); // ALL sobre conjunto vacío es verdadero (estándar SQL)
      }
      default: {
        const a = evalScalar(node.l, ctx, db), b = evalScalar(node.r, ctx, db);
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

  // Expresión escalar: literal, columna, aritmética +-*/, o llamada a
  // función (CONCAT/NULLIF integradas, o una función de usuario CREATE
  // FUNCTION). '+' con cualquier operando string concatena (JS nativo);
  // con NULL de por medio, el resultado es NULL (igual que en SQL real),
  // salvo dentro de CONCAT(), que trata NULL como cadena vacía.
  function evalScalar(node, ctx, db) {
    switch (node.op) {
      case "lit": return node.value;
      case "ref": return resolve(ctx, node.ref);
      case "neg": { const v = evalScalar(node.l, ctx, db); return v === null ? null : -v; }
      case "+": { const a = evalScalar(node.l, ctx, db), b = evalScalar(node.r, ctx, db); return (a === null || b === null) ? null : a + b; }
      case "-": { const a = evalScalar(node.l, ctx, db), b = evalScalar(node.r, ctx, db); return (a === null || b === null) ? null : a - b; }
      case "*": { const a = evalScalar(node.l, ctx, db), b = evalScalar(node.r, ctx, db); return (a === null || b === null) ? null : a * b; }
      case "/": { const a = evalScalar(node.l, ctx, db), b = evalScalar(node.r, ctx, db); if (a === null || b === null) return null; if (b === 0) throw err("División entre cero."); return a / b; }
      case "call": {
        // Dentro de un contexto de GRUPO, COUNT/SUM/AVG/MIN/MAX se evalúan
        // sobre TODAS las filas del grupo (ctx.__rows), no sobre una sola
        // fila — por eso NO se evalúan los argumentos de antemano como en
        // el caso normal, sino que se delega en evalAgg().
        if (ctx.__group && AGG_FNS.has(up(node.name))) return evalAgg(node, ctx, db);
        return evalCall(node.name, node.args.map(a => evalScalar(a, ctx, db)), db);
      }
    }
    throw err("Expresión no soportada.");
  }

  function evalAgg(node, ctx, db) {
    const fn = up(node.name);
    const rows = ctx.__rows;
    if (fn === "COUNT") {
      if (node.args[0] && node.args[0].op === "star") return rows.length;
      return rows.filter(r => evalScalar(node.args[0], r, db) !== null).length;
    }
    const vals = rows.map(r => evalScalar(node.args[0], r, db)).filter(v => v !== null);
    if (fn === "SUM") return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
    if (fn === "AVG") return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    if (fn === "MIN") return vals.length ? vals.reduce((a, b) => (a < b ? a : b)) : null;
    if (fn === "MAX") return vals.length ? vals.reduce((a, b) => (a > b ? a : b)) : null;
    throw err("Función de agregación no soportada: " + node.name + ".");
  }

  // Detecta si una expresión escalar contiene, en cualquier nivel, una
  // llamada a COUNT/SUM/AVG/MIN/MAX — se usa para decidir si una consulta
  // es de agregación aunque no tenga GROUP BY (p. ej. SELECT COUNT(*) FROM t).
  function hasAgg(node) {
    if (!node) return false;
    if (node.op === "call") { if (AGG_FNS.has(up(node.name))) return true; return (node.args || []).some(hasAgg); }
    if (node.op === "neg") return hasAgg(node.l);
    if (node.l || node.r) return hasAgg(node.l) || hasAgg(node.r);
    return false;
  }

  function evalCall(name, args, db) {
    const upper = name.toUpperCase();
    if (upper === "CONCAT") return args.map(a => (a === null || a === undefined) ? "" : String(a)).join("");
    if (upper === "NULLIF") {
      if (args.length !== 2) throw err("NULLIF necesita exactamente 2 argumentos: NULLIF(valor1, valor2).");
      return args[0] === args[1] ? null : args[0];
    }
    if (upper === "ISNULL") {
      // Sintaxis T-SQL: ISNULL(expr, valor_si_null). Distinta de IS NULL
      // (el operador de comparación) y de COALESCE (que acepta N argumentos).
      if (args.length !== 2) throw err("ISNULL necesita exactamente 2 argumentos: ISNULL(expresión, valor_si_es_null).");
      return (args[0] === null || args[0] === undefined) ? args[1] : args[0];
    }
    if (upper === "GETDATE") {
      if (args.length !== 0) throw err("GETDATE() no recibe argumentos.");
      const d = new Date();
      return d.toISOString().slice(0, 19).replace("T", " ");
    }
    const fname = bareName(name);
    const fn = db.functions && db.functions[fname];
    if (!fn) {
      const userFns = db.functions ? Object.keys(db.functions) : [];
      throw err("No encuentro la función '" + name + "'. Disponibles: CONCAT, NULLIF, ISNULL, GETDATE" + (userFns.length ? ", " + userFns.join(", ") : "") + ".");
    }
    if (args.length !== fn.params.length) throw err("La función '" + name + "' espera " + fn.params.length + " argumento(s), se recibieron " + args.length + ".");
    const scope = {};
    fn.params.forEach((p, i) => { scope[p.name.toLowerCase()] = args[i]; });
    return callFunction(fn, scope, db);
  }

  function nullRow(table, schema) { const data = {}, cols = {}; schema[table].forEach(c => { data[c] = null; cols[c] = true; }); return { data, __cols: cols, __table: table }; }
  function mkRow(table, obj, schema) { const cols = {}; schema[table].forEach(c => cols[c] = true); return { data: obj, __cols: cols, __table: table }; }

  function executeSingleSelect(sql, db, _resolving) {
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
    if (ast.from) reg(ast.from);
    ast.joins.forEach(j => reg(j.table));

    // start contexts (sin FROM: una única fila de contexto vacío, p. ej. SELECT fn(1))
    let ctxs = ast.from ? data[ast.from.name].map(r => ({ [ast.from.alias]: mkRow(ast.from.name, r, schema) })) : [{}];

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
            if (evalExpr(j.on, ctx, db)) { out.push(ctx); matched = true; rightMatched.add(ri); }
          });
          if (!matched && (j.type === "LEFT" || j.type === "FULL")) out.push(Object.assign({}, c, { [rAlias]: nullRow(rName, schema) }));
        });
        if (j.type === "FULL") rightRows.forEach((rr, ri) => { if (!rightMatched.has(ri)) { const c = {}; for (const a in tables) if (a !== rAlias) c[a] = nullRow(tables[a], schema); c[rAlias] = mkRow(rName, rr, schema); out.push(c); } });
      } else if (j.type === "RIGHT") {
        rightRows.forEach(rr => {
          let matched = false;
          ctxs.forEach(c => { const ctx = Object.assign({}, c, { [rAlias]: mkRow(rName, rr, schema) }); if (evalExpr(j.on, ctx, db)) { out.push(ctx); matched = true; } });
          if (!matched) { const c = {}; for (const a in tables) if (a !== rAlias) c[a] = nullRow(tables[a], schema); c[rAlias] = mkRow(rName, rr, schema); out.push(c); }
        });
      }
      ctxs = out;
    }

    // WHERE
    if (ast.where) ctxs = ctxs.filter(c => evalExpr(ast.where, c, db));

    // GROUP BY / funciones de agregación (Lección 3.3): si la consulta
    // agrupa, o usa COUNT/SUM/AVG/MIN/MAX en el SELECT o en HAVING, se
    // sustituyen las filas individuales de `ctxs` por "contextos de grupo".
    // El resto del pipeline (proyección, ORDER BY, DISTINCT, TOP/LIMIT) no
    // cambia ni una línea: sigue operando sobre `ctxs`, ahora contextos de
    // grupo en vez de filas — resolve()/evalScalar() ya saben distinguirlos
    // (ver ctx.__group más arriba).
    const selectHasAgg = ast.selectList.some(item => item.kind === "expr" && hasAgg(item.node));
    const isAggQuery = ast.groupBy.length > 0 || selectHasAgg || !!ast.having;
    if (isAggQuery) {
      if (ast.selectList.some(item => item.kind === "star" || item.kind === "tstar")) {
        throw err("No se puede usar * en una consulta con GROUP BY o funciones de agregación; especifica las columnas que agrupas o las funciones de agregación.");
      }
      const groups = new Map(), order = [];
      ctxs.forEach(ctx => {
        const key = ast.groupBy.map(ref => JSON.stringify(resolve(ctx, ref))).join("");
        if (!groups.has(key)) { groups.set(key, { rep: ctx, rows: [] }); order.push(key); }
        groups.get(key).rows.push(ctx);
      });
      // Sin GROUP BY, toda la tabla es un solo grupo: si además no quedó
      // ninguna fila (por el WHERE), igual debe producirse ESA fila de
      // resultado (COUNT=0, SUM/AVG/MIN/MAX=NULL), como en un motor real.
      if (order.length === 0 && ast.groupBy.length === 0) { groups.set("", { rep: {}, rows: [] }); order.push(""); }
      const groupRefs = new Set(ast.groupBy);
      ctxs = order.map(key => { const g = groups.get(key); return { __group: true, __rows: g.rows, __rep: g.rep, __groupRefs: groupRefs }; });
      if (ast.having) ctxs = ctxs.filter(c => evalExpr(ast.having, c, db));
    }

    // projection
    const aliasesInOrder = ast.from ? [ast.from.alias, ...ast.joins.map(j => j.table.alias)] : [];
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
        // kind === "expr": columna simple, expresión calculada, concatenación o
        // llamada a función (CONCAT/NULLIF/función de usuario) — todo vía evalScalar.
        const node = item.node;
        let name;
        if (item.alias) name = item.alias;
        else if (node.op === "ref") name = node.ref.indexOf(".") >= 0 ? node.ref.split(".")[1] : node.ref;
        else if (node.op === "call") name = node.name.toUpperCase();
        else name = "col" + (columns.length + 1);
        pushCol(name, ctx => evalScalar(node, ctx, db));
      }
    });

    let rows = ctxs.map(ctx => getters.map(g => g(ctx)));

    // ORDER BY: si el nombre coincide con un alias/columna ya proyectada en
    // el SELECT, se ordena por ESE valor calculado; si no, se resuelve como
    // columna real de las tablas (comportamiento anterior). Esto permite
    // ORDER BY sobre un alias de columna calculada (p. ej. precio_con_iva) o,
    // en la Lección 3.3, sobre el alias de una función de agregación.
    if (ast.orderBy.length) {
      const keyG = ast.orderBy.map(o => {
        const idx = columns.indexOf(o.ref);
        if (idx >= 0) return { g: (ctx, row) => row[idx], dir: o.dir };
        return { g: ctx => resolve(ctx, o.ref), dir: o.dir };
      });
      const paired = ctxs.map((ctx, idx) => ({ ctx, row: rows[idx] }));
      paired.sort((A, B) => {
        for (const k of keyG) {
          let a = k.g(A.ctx, A.row), b = k.g(B.ctx, B.row);
          if (a === null && b === null) continue;
          if (a === null) return 1; if (b === null) return -1;
          if (a < b) return k.dir === "DESC" ? 1 : -1;
          if (a > b) return k.dir === "DESC" ? -1 : 1;
        }
        return 0;
      });
      rows = paired.map(x => x.row);
    }

    // DISTINCT: se aplica al final sobre las filas ya proyectadas (y ya
    // ordenadas, si hay ORDER BY) — el resultado sigue ordenado porque
    // quitar duplicados de una lista ordenada preserva el orden relativo.
    if (ast.distinct) rows = dedupeRows(rows);

    // TOP / LIMIT: se aplican al final, después de ORDER BY y DISTINCT
    // (igual que en un motor real). Solo puede venir uno de los dos.
    if (ast.top !== null) rows = rows.slice(0, ast.top);
    if (ast.limit !== null) rows = rows.slice(0, ast.limit);

    return { columns, rows };
  }

  function dedupeRows(rows) {
    const seen = new Set(); const out = [];
    rows.forEach(r => { const k = JSON.stringify(r); if (!seen.has(k)) { seen.add(k); out.push(r); } });
    return out;
  }

  // Divide el stream de tokens en segmentos por UNION / UNION ALL / INTERSECT
  // de nivel superior (fuera de cualquier paréntesis), para combinar varios
  // SELECT en un solo resultado.
  function splitSetOps(toks) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const segments = []; const ops = [];
    let depth = 0, start = 0;
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (t.t === "(") depth++;
      else if (t.t === ")") depth--;
      else if (depth === 0 && (upv(t) === "UNION" || upv(t) === "INTERSECT")) {
        segments.push(toks.slice(start, i));
        let op = upv(t), consumeTo = i + 1;
        if (op === "UNION" && upv(toks[i + 1]) === "ALL") { op = "UNION ALL"; consumeTo = i + 2; }
        ops.push(op);
        start = consumeTo; i = consumeTo - 1;
      }
    }
    segments.push(toks.slice(start));
    return { segments, ops };
  }

  // Punto de entrada público de SELECT: soporta un único SELECT (delega en
  // executeSingleSelect) o varios combinados con UNION/UNION ALL/INTERSECT.
  // UNION elimina duplicados; UNION ALL los conserva; INTERSECT deja solo las
  // filas presentes en TODOS los SELECT combinados. Todas las consultas deben
  // proyectar el mismo número de columnas (se usan los nombres del primer SELECT).
  function executeSelect(sql, db, _resolving) {
    const toks = tokenize(sql);
    const { segments, ops } = splitSetOps(toks);
    if (segments.length === 1) return executeSingleSelect(sql, db, _resolving);
    const results = segments.map(segToks => executeSingleSelect(tokensToSQL(segToks, 0), db, _resolving));
    const ncols = results[0].columns.length;
    results.forEach(r => { if (r.columns.length !== ncols) throw err("Todas las consultas combinadas con UNION/INTERSECT deben tener el mismo número de columnas."); });
    const columns = results[0].columns;
    let rows = results[0].rows.slice();
    for (let i = 0; i < ops.length; i++) {
      const nextRows = results[i + 1].rows;
      if (ops[i] === "UNION ALL") rows = rows.concat(nextRows);
      else if (ops[i] === "UNION") rows = dedupeRows(rows.concat(nextRows));
      else if (ops[i] === "INTERSECT") {
        const nextSet = new Set(nextRows.map(r => JSON.stringify(r)));
        rows = dedupeRows(rows).filter(r => nextSet.has(JSON.stringify(r)));
      }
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
      if (w === "COLUMN") throw err("En SQL Server no se escribe la palabra COLUMN después de ADD: usa ALTER TABLE " + name + " ADD nombre_columna TIPO;");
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
      if (upv(toks[pRef.p]) !== "COLUMN") throw err("En SQL Server se escribe ALTER TABLE " + name + " DROP COLUMN nombre_columna; (la palabra COLUMN es obligatoria).");
      pRef.p++;
      if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la columna después de DROP COLUMN.");
      const colName = toks[pRef.p++].v;
      requireColumn(db, name, colName);
      removeFromArr(db.schema[name], colName);
      (db.data[name] || []).forEach(r => { delete r[colName]; });
      delete meta.types[colName];
      removeFromArr(meta.notNull, colName); removeFromArr(meta.pk, colName); removeFromArr(meta.unique, colName);
      return { ddl: true, action: "ALTER", table: name, message: "Columna '" + colName + "' eliminada de '" + name + "'." };
    }

    if (action === "MODIFY") throw err("MODIFY no existe en SQL Server. Para cambiar el tipo de una columna usa ALTER TABLE " + name + " ALTER COLUMN nombre_columna NUEVO_TIPO;");
    if (action === "ALTER") {
      pRef.p++;
      if (upv(toks[pRef.p]) !== "COLUMN") throw err("En SQL Server se escribe ALTER TABLE " + name + " ALTER COLUMN nombre_columna NUEVO_TIPO; (la palabra COLUMN es obligatoria).");
      pRef.p++;
      const col = parseColumnDef(toks, pRef);
      requireColumn(db, name, col.name);
      meta.types[col.name] = col.type;
      removeFromArr(meta.notNull, col.name); if (col.notNull) meta.notNull.push(col.name);
      if (col.pk && meta.pk.indexOf(col.name) === -1) meta.pk.push(col.name);
      if (col.unique && meta.unique.indexOf(col.name) === -1) meta.unique.push(col.name);
      return { ddl: true, action: "ALTER", table: name, message: "Columna '" + col.name + "' modificada en '" + name + "'." };
    }

    throw err("Después de ALTER TABLE se esperaba ADD, DROP COLUMN o ALTER COLUMN.");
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
    Object.keys(db.meta).forEach(childTable => {
      if (childTable === name) return;
      const childMeta = db.meta[childTable];
      (childMeta.fks || []).forEach(fk => {
        if (fk.refTable === name) throw err("No se puede eliminar la tabla '" + name + "': la tabla '" + childTable + "' tiene una clave foránea que la referencia (" + childTable + "." + fk.cols.join(", ") + " → " + name + "." + fk.refCols.join(", ") + "). Elimina primero esa clave foránea (o la tabla '" + childTable + "'), y después vuelve a intentar el DROP TABLE.");
      });
    });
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

  /* ---------- INSERT (DML, Lección 4.1) ----------
     INSERT INTO tabla [(col1, col2, ...)] VALUES (v1, v2, ...) [, (v1, v2, ...)]*
     INSERT INTO tabla [(col1, col2, ...)] SELECT ...
     Valida NOT NULL (incluida la PK, que es NOT NULL implícita), PK duplicada,
     UNIQUE duplicado y FK inexistente — el tema 4.1.3 es justamente "insertar
     respetando restricciones". */

  function parseInsertValue(toks, pRef) {
    const tk = toks[pRef.p];
    if (!tk) throw err("Se esperaba un valor en VALUES.");
    if (tk.t === "op" && tk.v === "-") {
      pRef.p++;
      const n = toks[pRef.p];
      if (!n || n.t !== "num") throw err("Se esperaba un número después de '-'.");
      pRef.p++;
      return -n.v;
    }
    if (tk.t === "num") { pRef.p++; return tk.v; }
    if (tk.t === "str") { pRef.p++; return tk.v; }
    if (tk.t === "id" && up(tk.v) === "NULL") { pRef.p++; return null; }
    throw err("Valor no soportado en VALUES: '" + (tk.v || tk.t) + "'. Usa números, texto entre comillas simples, o NULL.");
  }

  function validateRowConstraints(db, table, row, meta, excludeRow) {
    const notNullCols = new Set((meta.notNull || []).concat(meta.pk || []));
    notNullCols.forEach(c => {
      if (row[c] === null || row[c] === undefined) throw err("La columna '" + c + "' de '" + table + "' es NOT NULL, pero no se le dio un valor (quedó en NULL).");
    });
    if (meta.pk && meta.pk.length) {
      const key = meta.pk.map(c => row[c]);
      const dup = db.data[table].some(r => r !== excludeRow && meta.pk.every((c, i) => r[c] === key[i]));
      if (dup) throw err("Ya existe una fila en '" + table + "' con esa clave primaria (" + meta.pk.join(", ") + " = " + key.join(", ") + ").");
    }
    (meta.unique || []).forEach(c => {
      if (row[c] === null) return; // NULL no viola UNIQUE
      const dup = db.data[table].some(r => r !== excludeRow && r[c] === row[c]);
      if (dup) throw err("Ya existe una fila en '" + table + "' con " + c + " = " + JSON.stringify(row[c]) + " (columna UNIQUE).");
    });
    (meta.fks || []).forEach(fk => {
      const vals = fk.cols.map(c => row[c]);
      if (vals.every(v => v === null)) return; // FK en NULL se permite (la relación es opcional)
      const refData = db.data[fk.refTable];
      if (!refData) throw err("La tabla referenciada '" + fk.refTable + "' no existe.");
      const found = refData.some(r => fk.refCols.every((rc, i) => r[rc] === vals[i]));
      if (!found) throw err("El valor (" + vals.join(", ") + ") para la clave foránea (" + fk.cols.join(", ") + ") no existe en '" + fk.refTable + "' (" + fk.refCols.join(", ") + "). Inserta primero la fila referenciada, o revisa el valor.");
    });
  }

  function executeInsert(sql, db) {
    const toks = tokenize(sql);
    const pRef = { p: 0 };
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "INSERT") throw err("La sentencia debe empezar con INSERT.");
    pRef.p++;
    if (upv(toks[pRef.p]) !== "INTO") throw err("Se esperaba INTO después de INSERT.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de INSERT INTO.");
    const table = toks[pRef.p++].v;
    requireTable(db, table, "INSERT INTO");
    const schema = db.schema[table];
    const meta = db.meta[table] || newTableMeta();

    let cols = null;
    if (toks[pRef.p] && toks[pRef.p].t === "(") {
      pRef.p++;
      cols = [];
      for (;;) {
        if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta un nombre de columna en la lista de INSERT.");
        const c = toks[pRef.p++].v;
        requireColumn(db, table, c);
        cols.push(c);
        if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
        break;
      }
      if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' en la lista de columnas.");
      pRef.p++;
    }
    const targetCols = cols || schema.slice();

    if (upv(toks[pRef.p]) === "VALUES") {
      pRef.p++;
      const rowsToInsert = [];
      for (;;) {
        if (!toks[pRef.p] || toks[pRef.p].t !== "(") throw err("Falta '(' después de VALUES.");
        pRef.p++;
        const vals = [];
        for (;;) {
          vals.push(parseInsertValue(toks, pRef));
          if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
          break;
        }
        if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' en VALUES.");
        pRef.p++;
        if (vals.length !== targetCols.length) throw err("VALUES tiene " + vals.length + " valor(es), pero se esperaban " + targetCols.length + " (según " + (cols ? "la lista de columnas indicada" : "el número de columnas de la tabla") + ").");
        rowsToInsert.push(vals);
        if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
        break;
      }
      if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia INSERT cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");
      let inserted = 0;
      rowsToInsert.forEach(vals => {
        const row = {};
        schema.forEach(c => { row[c] = null; });
        targetCols.forEach((c, i) => { row[c] = vals[i]; });
        validateRowConstraints(db, table, row, meta);
        db.data[table].push(row);
        inserted++;
      });
      return { dml: true, action: "INSERT", table, rows: inserted, message: inserted + " fila" + (inserted === 1 ? "" : "s") + " insertada" + (inserted === 1 ? "" : "s") + " en '" + table + "'." };
    }

    if (upv(toks[pRef.p]) === "SELECT") {
      const selectSQL = tokensToSQL(toks, pRef.p);
      const result = executeSelect(selectSQL, db);
      if (result.columns.length !== targetCols.length) throw err("El SELECT devuelve " + result.columns.length + " columna(s), pero se esperaban " + targetCols.length + " para coincidir con " + (cols ? "la lista de columnas indicada" : "las columnas de la tabla") + ".");
      let inserted = 0;
      result.rows.forEach(r => {
        const row = {};
        schema.forEach(c => { row[c] = null; });
        targetCols.forEach((c, i) => { row[c] = r[i]; });
        validateRowConstraints(db, table, row, meta);
        db.data[table].push(row);
        inserted++;
      });
      return { dml: true, action: "INSERT", table, rows: inserted, message: inserted + " fila" + (inserted === 1 ? "" : "s") + " insertada" + (inserted === 1 ? "" : "s") + " en '" + table + "' desde el SELECT." };
    }

    throw err("Después de INSERT INTO " + table + (cols ? " (...)" : "") + " se esperaba VALUES o SELECT.");
  }

  /* ---------- UPDATE (DML, Lección 4.2) ----------
     UPDATE tabla SET col1 = expr1 [, col2 = expr2 ...] [WHERE condición]
     En vez de duplicar la gramática de expresiones (aritmética, CONCAT,
     LIKE/BETWEEN/IN/ANY/ALL...) que ya tiene SELECT, cada valor de SET y la
     condición de WHERE se extraen como texto crudo (por offsets de token,
     igual que ya hace readParenGroupExpr con las subconsultas de IN/ANY/ALL)
     y se re-parsean como un SELECT sintético ("SELECT <expr>" / "SELECT 1
     FROM tabla WHERE <condición>"), reutilizando parse()/evalScalar()/
     evalExpr() tal cual. Valida cada fila resultante con
     validateRowConstraints() como INSERT, en dos fases (validar TODAS las
     filas afectadas, luego escribir TODAS) para que el UPDATE sea "todo o
     nada": si una sola fila viola una restricción, ninguna se modifica. */

  function executeUpdate(sql, db) {
    const toks = tokenize(sql);
    const pRef = { p: 0 };
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "UPDATE") throw err("La sentencia debe empezar con UPDATE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de UPDATE.");
    const table = toks[pRef.p++].v;
    requireTable(db, table, "UPDATE");
    const meta = db.meta[table] || newTableMeta();
    if (upv(toks[pRef.p]) !== "SET") throw err("Se esperaba SET después de UPDATE " + table + ".");
    pRef.p++;

    // ---- lista SET: col = <expresión>, col2 = <expresión>, ... ----
    const assignments = [];
    for (;;) {
      if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta un nombre de columna en SET.");
      const col = toks[pRef.p++].v;
      requireColumn(db, table, col);
      if (!toks[pRef.p] || toks[pRef.p].v !== "=") throw err("Se esperaba '=' después de '" + col + "' en SET.");
      pRef.p++;
      const exprStart = pRef.p;
      let depth = 0;
      while (pRef.p < toks.length) {
        const t = toks[pRef.p];
        if (t.t === "(") depth++;
        else if (t.t === ")") depth--;
        else if (depth === 0 && t.t === ",") break;
        else if (depth === 0 && upv(t) === "WHERE") break;
        pRef.p++;
      }
      if (pRef.p === exprStart) throw err("Falta el valor para la columna '" + col + "' en SET.");
      const endChar = pRef.p < toks.length ? toks[pRef.p].start : sql.length;
      const exprText = sql.slice(toks[exprStart].start, endChar).trim();
      let exprAst;
      try { exprAst = parse("SELECT " + exprText).selectList[0].node; }
      catch (e) { throw err("Valor inválido para '" + col + "' en SET: " + e.message); }
      assignments.push({ col, exprAst });
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }

    // ---- WHERE opcional: el resto de la sentencia es la condición ----
    let whereAst = null;
    if (upv(toks[pRef.p]) === "WHERE") {
      pRef.p++;
      if (pRef.p >= toks.length) throw err("Falta la condición después de WHERE.");
      const whereText = sql.slice(toks[pRef.p].start).trim();
      try { whereAst = parse("SELECT 1 FROM " + table + " WHERE " + whereText).where; }
      catch (e) { throw err("Condición WHERE inválida: " + e.message); }
      pRef.p = toks.length;
    }
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia UPDATE cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");

    // ---- fase 1: calcular y validar TODAS las filas afectadas ----
    const planned = [];
    db.data[table].forEach(row => {
      const ctx = { [table]: mkRow(table, row, db.schema) };
      if (whereAst && !evalExpr(whereAst, ctx, db)) return;
      const newRow = Object.assign({}, row);
      assignments.forEach(a => { newRow[a.col] = evalScalar(a.exprAst, ctx, db); });
      validateRowConstraints(db, table, newRow, meta, row);
      planned.push({ row, newRow });
    });

    // ---- fase 2: aplicar (ya validado todo, no puede fallar) ----
    planned.forEach(({ row, newRow }) => { assignments.forEach(a => { row[a.col] = newRow[a.col]; }); });

    const n = planned.length;
    return { dml: true, action: "UPDATE", table, rows: n, message: n + " fila" + (n === 1 ? "" : "s") + " actualizada" + (n === 1 ? "" : "s") + " en '" + table + "'." };
  }

  /* ---------- DELETE (DML, Lección 4.3) ----------
     DELETE FROM tabla [WHERE condición]
     El WHERE se extrae y reparsea igual que en UPDATE (texto crudo por
     offsets de token → SELECT sintético → parse()), sin duplicar gramática.
     Antes de borrar, cada fila candidata se valida con
     checkNoReferencingRows() (tema 4.3.3: integridad referencial — no se
     puede borrar una fila si otra tabla todavía la referencia por FK), en
     dos fases (validar TODAS las candidatas, luego borrar TODAS) para que
     un DELETE sea "todo o nada", igual criterio que INSERT/UPDATE. */

  function checkNoReferencingRows(db, table, row) {
    for (const childTable in db.meta) {
      const childMeta = db.meta[childTable];
      (childMeta.fks || []).forEach(fk => {
        if (fk.refTable !== table) return;
        const childRows = db.data[childTable] || [];
        const found = childRows.some(r => fk.refCols.every((rc, i) => r[fk.cols[i]] === row[rc]));
        if (found) throw err("No se puede eliminar esta fila de '" + table + "': todavía hay filas en '" + childTable + "' que la referencian (" + childTable + "." + fk.cols.join(", ") + " → " + table + "." + fk.refCols.join(", ") + "). Elimina primero esas filas, o actualiza su clave foránea.");
      });
    }
  }

  function executeDelete(sql, db) {
    const toks = tokenize(sql);
    const pRef = { p: 0 };
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "DELETE") throw err("La sentencia debe empezar con DELETE.");
    pRef.p++;
    if (upv(toks[pRef.p]) !== "FROM") throw err("Se esperaba FROM después de DELETE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de DELETE FROM.");
    const table = toks[pRef.p++].v;
    requireTable(db, table, "DELETE FROM");

    let whereAst = null;
    if (upv(toks[pRef.p]) === "WHERE") {
      pRef.p++;
      if (pRef.p >= toks.length) throw err("Falta la condición después de WHERE.");
      const whereText = sql.slice(toks[pRef.p].start).trim();
      try { whereAst = parse("SELECT 1 FROM " + table + " WHERE " + whereText).where; }
      catch (e) { throw err("Condición WHERE inválida: " + e.message); }
      pRef.p = toks.length;
    }
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia DELETE cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");

    // ---- fase 1: encontrar candidatas y validar integridad referencial ----
    const candidates = [];
    db.data[table].forEach(row => {
      const ctx = { [table]: mkRow(table, row, db.schema) };
      if (whereAst && !evalExpr(whereAst, ctx, db)) return;
      checkNoReferencingRows(db, table, row);
      candidates.push(row);
    });

    // ---- fase 2: eliminar (ya validado todo, no puede fallar) ----
    candidates.forEach(row => removeFromArr(db.data[table], row));

    const n = candidates.length;
    return { dml: true, action: "DELETE", table, rows: n, message: n + " fila" + (n === 1 ? "" : "s") + " eliminada" + (n === 1 ? "" : "s") + " de '" + table + "'." };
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

  /* ---------- INDEX: CREATE INDEX / DROP INDEX ----------
     CREATE [UNIQUE] [CLUSTERED|NONCLUSTERED] INDEX nombre ON tabla (col [ASC|DESC], ...)
     DROP INDEX [IF EXISTS] nombre ON tabla
     No acelera nada de verdad (es un simulador didáctico): solo valida sintaxis,
     guarda metadatos en db.indexes[nombre] = {table, columns:[{name,dir}], type, unique}
     y hace cumplir la regla real "solo un índice CLUSTERED por tabla". Si no se
     indica CLUSTERED/NONCLUSTERED, se asume NONCLUSTERED (igual que en SQL Server). */

  function parseIndexColumnList(toks, pRef) {
    if (!toks[pRef.p] || toks[pRef.p].t !== "(") throw err("Se esperaba la lista de columnas del índice entre paréntesis.");
    pRef.p++;
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const cols = [];
    for (;;) {
      if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Se esperaba el nombre de una columna en la lista del índice.");
      const name = toks[pRef.p++].v;
      let dir = "ASC";
      if (upv(toks[pRef.p]) === "ASC") { dir = "ASC"; pRef.p++; }
      else if (upv(toks[pRef.p]) === "DESC") { dir = "DESC"; pRef.p++; }
      cols.push({ name, dir });
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' en la lista de columnas del índice.");
    pRef.p++;
    return cols;
  }

  function parseCreateIndex(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    let unique = false, type = "NONCLUSTERED";
    if (upv(toks[pRef.p]) === "UNIQUE") { unique = true; pRef.p++; }
    if (upv(toks[pRef.p]) === "CLUSTERED") { type = "CLUSTERED"; pRef.p++; }
    else if (upv(toks[pRef.p]) === "NONCLUSTERED") { type = "NONCLUSTERED"; pRef.p++; }
    if (upv(toks[pRef.p]) !== "INDEX") throw err("Se esperaba INDEX después de CREATE [UNIQUE] [CLUSTERED|NONCLUSTERED].");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre del índice después de CREATE INDEX.");
    const name = toks[pRef.p++].v;
    if (db.indexes && db.indexes[name]) throw err("El índice '" + name + "' ya existe.");
    if (upv(toks[pRef.p]) !== "ON") throw err("Falta ON <tabla> después del nombre del índice.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de ON.");
    const table = toks[pRef.p++].v;
    requireTable(db, table, "CREATE INDEX");
    const columns = parseIndexColumnList(toks, pRef);
    columns.forEach(c => requireColumn(db, table, c.name));
    if (type === "CLUSTERED") {
      const already = Object.keys(db.indexes || {}).find(k => db.indexes[k].table === table && db.indexes[k].type === "CLUSTERED");
      if (already) throw err("La tabla '" + table + "' ya tiene un índice CLUSTERED ('" + already + "'); solo se permite uno por tabla. Usa NONCLUSTERED o elimina primero el índice existente.");
    }
    if (!db.indexes) db.indexes = {};
    db.indexes[name] = { table, columns, type, unique };
    return { ddl: true, action: "CREATE_INDEX", table: name, message: "Índice '" + name + "' (" + type + (unique ? ", UNIQUE" : "") + ") creado sobre '" + table + "'." };
  }

  function parseDropIndex(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "INDEX") throw err("Se esperaba INDEX después de DROP.");
    pRef.p++;
    let ifExists = false;
    if (upv(toks[pRef.p]) === "IF" && upv(toks[pRef.p + 1]) === "EXISTS") { ifExists = true; pRef.p += 2; }
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre del índice después de DROP INDEX.");
    const name = toks[pRef.p++].v;
    if (upv(toks[pRef.p]) === "ON") { pRef.p++; if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la tabla después de ON."); pRef.p++; }
    if (!db.indexes || !db.indexes[name]) {
      if (ifExists) return { ddl: true, action: "DROP_INDEX", table: name, message: "El índice '" + name + "' no existía; no se hizo nada." };
      throw err("No se puede eliminar: el índice '" + name + "' no existe.");
    }
    delete db.indexes[name];
    return { ddl: true, action: "DROP_INDEX", table: name, message: "Índice '" + name + "' eliminado." };
  }

  /* ---------- PROCEDURE / FUNCTION / CALL ----------
     Sintaxis T-SQL (SQL Server) — NUNCA MySQL (ver CLAUDE.md §0):
       CREATE PROCEDURE nombre @p TIPO [, @q TIPO OUTPUT ...] AS BEGIN <sentencias> END
       CREATE FUNCTION  [dbo.]nombre (@p TIPO, ...) RETURNS TIPO AS BEGIN RETURN <expr>; END
       DROP PROCEDURE|FUNCTION [IF EXISTS] nombre
       DECLARE @v TIPO;   EXEC nombre arg1, @v OUTPUT;   SELECT @v;
     Dentro del cuerpo solo se admiten: SELECT (el último es el resultado del
     procedimiento), SET @parametro_output = <expr | (SELECT ...)> y, en funciones,
     RETURN <expr | (SELECT ...)>. No hay IF/WHILE/variables locales en esta
     versión del simulador — alcanza para los sub-objetivos de la Lección 2.3
     (qué son, parámetros de entrada/OUTPUT, valores de retorno, procedimiento vs función). */

  // Expresión aritmética escalar (+,-,*,/, paréntesis, identificadores de
  // parámetro, literales). No interviene en absoluto en el WHERE/SELECT
  // normal: se usa solo para RETURN/SET dentro de procedimientos y funciones.
  function parseArithExpr(toks, pRef) {
    function factor() {
      const tk = toks[pRef.p];
      if (!tk) throw err("Se esperaba un valor o una expresión.");
      if (tk.t === "op" && tk.v === "-") { pRef.p++; return { op: "neg", l: factor() }; }
      if (tk.t === "(") { pRef.p++; const e = expr(); if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' en la expresión."); pRef.p++; return e; }
      if (tk.t === "num" || tk.t === "str") { pRef.p++; return { op: "lit", value: tk.v }; }
      if (tk.t === "id") { pRef.p++; return { op: "ref", ref: tk.v }; }
      throw err("Expresión no válida cerca de '" + (tk.v || tk.t) + "'.");
    }
    function term() {
      let l = factor();
      for (;;) {
        const tk = toks[pRef.p];
        if (tk && tk.t === "star") { pRef.p++; l = { op: "*", l, r: factor() }; continue; }
        if (tk && tk.t === "op" && tk.v === "/") { pRef.p++; l = { op: "/", l, r: factor() }; continue; }
        break;
      }
      return l;
    }
    function expr() {
      let l = term();
      for (;;) {
        const tk = toks[pRef.p];
        if (tk && tk.t === "op" && (tk.v === "+" || tk.v === "-")) { pRef.p++; l = { op: tk.v, l, r: term() }; continue; }
        break;
      }
      return l;
    }
    return expr();
  }
  function evalArith(node, scope) {
    switch (node.op) {
      case "lit": return node.value;
      case "ref":
        { const k = node.ref.charAt(0) === "@" ? node.ref.toLowerCase() : node.ref;
          if (!(k in scope)) throw err("Msg 137: debe declarar la variable escalar o parámetro '" + node.ref + "' dentro de la expresión.");
          return scope[k]; }
      case "neg": return -evalArith(node.l, scope);
      case "+": return evalArith(node.l, scope) + evalArith(node.r, scope);
      case "-": return evalArith(node.l, scope) - evalArith(node.r, scope);
      case "*": return evalArith(node.l, scope) * evalArith(node.r, scope);
      case "/": { const b = evalArith(node.r, scope); if (b === 0) throw err("División entre cero."); return evalArith(node.l, scope) / b; }
    }
    throw err("Operador no soportado en la expresión.");
  }

  // Reemplaza, a nivel de token, los identificadores que coincidan con un
  // parámetro del procedimiento/función por su valor literal, para poder
  // reutilizar executeSelect() tal cual en el cuerpo (SELECT ... WHERE col = p_param).
  function substituteParams(sqlText, scope) {
    const toks = tokenize(sqlText);
    const out = toks.map(t => {
      const key = t.t === "id" && t.v.charAt(0) === "@" ? t.v.toLowerCase() : (t.t === "id" ? t.v : null);
      if (t.t === "id" && Object.prototype.hasOwnProperty.call(scope, key)) {
        const val = scope[key];
        if (val === null || val === undefined) return { t: "id", v: "NULL" };
        if (typeof val === "number") return { t: "num", v: val };
        return { t: "str", v: String(val) };
      }
      return t;
    });
    return tokensToSQL(out, 0);
  }

  // Evalúa el lado derecho de un RETURN o un SET: puede ser "(SELECT ...)"
  // (subconsulta escalar: se toma la primera fila/primera columna) o una
  // expresión aritmética sobre los parámetros en scope.
  function evalRHS(rhs, db, scope) {
    const stripped = rhs.trim().replace(/^\((.*)\)$/s, "$1").trim();
    if (/^SELECT\b/i.test(stripped)) {
      const subst = substituteParams(stripped, scope);
      const r = executeSelect(subst, db);
      if (!r.rows.length) return null;
      return r.rows[0][0];
    }
    const toks = tokenize(rhs);
    const pRef = { p: 0 };
    const ast = parseArithExpr(toks, pRef);
    if (pRef.p < toks.length) throw err("Expresión no válida cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");
    return evalArith(ast, scope);
  }

  function callFunction(fn, scope, db) {
    const stmts = splitStatements(fn.body);
    if (!stmts.length) throw err("La función no tiene ninguna sentencia en su cuerpo.");
    let ret;
    stmts.forEach(stmt => {
      const trimmed = stmt.trim();
      const mReturn = /^RETURN\s+(.*)$/is.exec(trimmed);
      if (mReturn) { ret = evalRHS(mReturn[1].trim(), db, scope); return; }
      throw err("Dentro del cuerpo de una función solo se admite RETURN en esta versión del simulador (sentencia no reconocida: '" + trimmed + "').");
    });
    if (ret === undefined) throw err("La función '" + (fn.name || "") + "' no ejecutó ningún RETURN.");
    return ret;
  }

  // Lista de parámetros estilo T-SQL: @nombre TIPO [OUTPUT], con o sin paréntesis.
  //   CREATE PROCEDURE p @id INT, @total INT OUTPUT AS ...
  //   CREATE FUNCTION f (@id INT) RETURNS INT AS ...
  function parseParamList(toks, pRef) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const paren = !!(toks[pRef.p] && toks[pRef.p].t === "(");
    if (paren) pRef.p++;
    const params = [];
    if (paren && toks[pRef.p] && toks[pRef.p].t === ")") { pRef.p++; return params; }
    if (!paren && (upv(toks[pRef.p]) === "AS" || upv(toks[pRef.p]) === "RETURNS")) return params;
    for (;;) {
      const tk = toks[pRef.p];
      if (!tk || tk.t !== "id" || tk.v.charAt(0) !== "@") {
        throw err("En T-SQL el nombre de cada parámetro empieza con @, por ejemplo @id_sucursal INT. (Escribir IN/OUT antes del nombre es sintaxis de MySQL, no de SQL Server.)");
      }
      const name = tk.v; pRef.p++;
      const type = parseDataType(toks, pRef);
      let mode = "IN";
      const w = upv(toks[pRef.p]);
      if (w === "OUTPUT" || w === "OUT") { mode = "OUT"; pRef.p++; }
      params.push({ name, mode, type });
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    if (paren) {
      if (!toks[pRef.p] || toks[pRef.p].t !== ")") throw err("Falta el paréntesis de cierre ')' en la lista de parámetros.");
      pRef.p++;
    }
    return params;
  }

  // Nombre sin el prefijo de esquema "dbo." (T-SQL: dbo.fn_precio).
  function bareName(n) { return String(n).replace(/^dbo\./i, ""); }

  function extractBody(toks, pRef) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "BEGIN") throw err("Se esperaba BEGIN para iniciar el cuerpo del procedimiento/función.");
    pRef.p++;
    const start = pRef.p;
    let depth = 1;
    while (pRef.p < toks.length) {
      const w = upv(toks[pRef.p]);
      if (w === "BEGIN") depth++;
      else if (w === "END") { depth--; if (depth === 0) break; }
      pRef.p++;
    }
    if (depth !== 0) throw err("Falta END para cerrar el bloque BEGIN...END.");
    const bodyToks = toks.slice(start, pRef.p);
    pRef.p++; // consume END
    return tokensToSQL(bodyToks, 0);
  }

  // Cuerpo estilo T-SQL: "AS BEGIN ... END" (o, solo en procedimientos, "AS <sentencias>").
  function extractAsBody(toks, pRef, kind) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "AS") throw err("Falta la palabra AS antes del cuerpo: CREATE " + kind + " nombre ... AS BEGIN ... END.");
    pRef.p++;
    if (upv(toks[pRef.p]) === "BEGIN") return extractBody(toks, pRef);
    if (kind === "FUNCTION") throw err("El cuerpo de una función escalar va entre BEGIN y END.");
    const rest = toks.slice(pRef.p); pRef.p = toks.length;
    return tokensToSQL(rest, 0);
  }

  function parseCreateProcedure(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "PROCEDURE") throw err("Se esperaba PROCEDURE después de CREATE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre del procedimiento después de CREATE PROCEDURE.");
    const name = bareName(toks[pRef.p++].v);
    if (db.procedures && db.procedures[name]) throw err("Msg 2714: ya existe un procedimiento llamado '" + name + "' en la base de datos.");
    const params = parseParamList(toks, pRef);
    const body = extractAsBody(toks, pRef, "PROCEDURE");
    if (pRef.p < toks.length) throw err("Sobra texto al final de CREATE PROCEDURE.");
    if (!db.procedures) db.procedures = {};
    db.procedures[name] = { name, params, body };
    return { ddl: true, action: "CREATE_PROC", table: name, message: "Procedimiento '" + name + "' creado." };
  }

  function parseCreateFunction(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "FUNCTION") throw err("Se esperaba FUNCTION después de CREATE.");
    pRef.p++;
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la función después de CREATE FUNCTION.");
    const name = bareName(toks[pRef.p++].v);
    if (db.functions && db.functions[name]) throw err("Msg 2714: ya existe una función llamada '" + name + "' en la base de datos.");
    const params = parseParamList(toks, pRef);
    params.forEach(p => { if (p.mode !== "IN") throw err("Las funciones solo admiten parámetros de entrada: quita OUTPUT de '" + p.name + "' (usa procedimientos para parámetros OUTPUT)."); });
    if (upv(toks[pRef.p]) !== "RETURNS") throw err("Falta RETURNS <tipo> después de los parámetros de CREATE FUNCTION.");
    pRef.p++;
    const returns = parseDataType(toks, pRef);
    const body = extractAsBody(toks, pRef, "FUNCTION");
    if (pRef.p < toks.length) throw err("Sobra texto al final de CREATE FUNCTION.");
    if (!db.functions) db.functions = {};
    db.functions[name] = { name, params, returns, body };
    return { ddl: true, action: "CREATE_FUNC", table: name, message: "Función '" + name + "' creada." };
  }

  function parseDropProcedure(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "PROCEDURE") throw err("Se esperaba PROCEDURE después de DROP.");
    pRef.p++;
    let ifExists = false;
    if (upv(toks[pRef.p]) === "IF" && upv(toks[pRef.p + 1]) === "EXISTS") { ifExists = true; pRef.p += 2; }
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre del procedimiento después de DROP PROCEDURE.");
    const name = bareName(toks[pRef.p++].v);
    if (!db.procedures || !db.procedures[name]) {
      if (ifExists) return { ddl: true, action: "DROP_PROC", table: name, message: "El procedimiento '" + name + "' no existía; no se hizo nada." };
      throw err("No se puede eliminar: el procedimiento '" + name + "' no existe.");
    }
    delete db.procedures[name];
    return { ddl: true, action: "DROP_PROC", table: name, message: "Procedimiento '" + name + "' eliminado." };
  }

  function parseDropFunction(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[pRef.p]) !== "FUNCTION") throw err("Se esperaba FUNCTION después de DROP.");
    pRef.p++;
    let ifExists = false;
    if (upv(toks[pRef.p]) === "IF" && upv(toks[pRef.p + 1]) === "EXISTS") { ifExists = true; pRef.p += 2; }
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre de la función después de DROP FUNCTION.");
    const name = bareName(toks[pRef.p++].v);
    if (!db.functions || !db.functions[name]) {
      if (ifExists) return { ddl: true, action: "DROP_FUNC", table: name, message: "La función '" + name + "' no existía; no se hizo nada." };
      throw err("No se puede eliminar: la función '" + name + "' no existe.");
    }
    delete db.functions[name];
    return { ddl: true, action: "DROP_FUNC", table: name, message: "Función '" + name + "' eliminada." };
  }

  /* ---- EXEC / DECLARE (T-SQL) ----
     DECLARE @v TIPO [= valor] [, @w TIPO ...]   -> variable de sesión (db.vars)
     EXEC|EXECUTE nombre [arg [, arg ...]]       -> arg: literal, @variable, @param = valor,
                                                    y "@variable OUTPUT" para parámetros de salida.
     SELECT @v [AS alias] [, ...]                -> lee variables de sesión. */
  function parseExecArgs(toks, pRef) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const args = [];
    for (;;) {
      if (pRef.p >= toks.length) break;
      let tk = toks[pRef.p], named = null;
      if (tk.t === "id" && tk.v.charAt(0) === "@" && toks[pRef.p + 1] && toks[pRef.p + 1].t === "op" && toks[pRef.p + 1].v === "=") {
        named = tk.v.toLowerCase(); pRef.p += 2; tk = toks[pRef.p];
      }
      if (!tk) throw err("Falta el valor de un argumento en EXEC.");
      let a;
      if (tk.t === "num" || tk.t === "str") { a = { kind: "lit", value: tk.v }; pRef.p++; }
      else if (tk.t === "id" && tk.v.charAt(0) === "@") { a = { kind: "var", name: tk.v.toLowerCase() }; pRef.p++; }
      else if (tk.t === "id" && tk.v.toUpperCase() === "NULL") { a = { kind: "lit", value: null }; pRef.p++; }
      else throw err("Argumento no válido en EXEC: usa un valor ('Kia', 3) o una variable (@total). En SQL Server los argumentos no van entre paréntesis.");
      a.output = false; a.named = named;
      const w = upv(toks[pRef.p]);
      if (w === "OUTPUT" || w === "OUT") { a.output = true; pRef.p++; }
      args.push(a);
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    return args;
  }

  function executeDeclare(toks, pRef, db) {
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    pRef.p++; // DECLARE
    if (!db.vars) db.vars = {};
    const names = [];
    for (;;) {
      const tk = toks[pRef.p];
      if (!tk || tk.t !== "id" || tk.v.charAt(0) !== "@") throw err("DECLARE necesita el nombre de una variable que empiece con @, por ejemplo DECLARE @total INT;");
      pRef.p++;
      parseDataType(toks, pRef);
      let init = null;
      if (toks[pRef.p] && toks[pRef.p].t === "op" && toks[pRef.p].v === "=") {
        pRef.p++;
        const v = toks[pRef.p];
        if (!v || (v.t !== "num" && v.t !== "str")) throw err("El valor inicial de DECLARE debe ser un número o un texto.");
        init = v.v; pRef.p++;
      }
      db.vars[tk.v.toLowerCase()] = init; names.push(tk.v);
      if (toks[pRef.p] && toks[pRef.p].t === ",") { pRef.p++; continue; }
      break;
    }
    if (pRef.p < toks.length) throw err("Sobra texto al final de DECLARE.");
    return { ddl: true, action: "DECLARE", table: names.join(", "), message: "Variable " + names.join(", ") + " declarada." };
  }

  function executeExec(toks, pRef, db) {
    pRef.p++; // EXEC / EXECUTE
    if (!db.vars) db.vars = {};
    if (!toks[pRef.p] || toks[pRef.p].t !== "id") throw err("Falta el nombre del procedimiento después de EXEC.");
    const name = bareName(toks[pRef.p++].v);
    if (!db.procedures || !db.procedures[name]) throw err("Msg 2812: no se encontró el procedimiento almacenado '" + name + "'. Procedimientos disponibles: " + Object.keys(db.procedures || {}).join(", ") + ".");
    const proc = db.procedures[name];
    const args = parseExecArgs(toks, pRef);
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia EXEC cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");

    const bound = {};
    let posIdx = 0;
    args.forEach(a => {
      let param;
      if (a.named) {
        param = proc.params.find(p => p.name.toLowerCase() === a.named);
        if (!param) throw err("Msg 8145: el procedimiento '" + name + "' no tiene un parámetro llamado " + a.named + ".");
      } else {
        param = proc.params[posIdx++];
        if (!param) throw err("Msg 8144: el procedimiento '" + name + "' recibió demasiados argumentos (espera " + proc.params.length + ").");
      }
      bound[param.name.toLowerCase()] = a;
    });

    const scope = {};
    const outTargets = {};
    proc.params.forEach(p => {
      const key = p.name.toLowerCase();
      const a = bound[key];
      if (!a) throw err("Msg 201: el procedimiento '" + name + "' espera el parámetro " + p.name + ", que no se proporcionó.");
      if (p.mode === "OUT") {
        if (a.kind !== "var" || !a.output) throw err("El parámetro " + p.name + " es de salida: pásalo como una variable declarada seguida de OUTPUT, por ejemplo EXEC " + name + " ..., @resultado OUTPUT;");
        if (!(a.name in db.vars)) throw err("Msg 137: debe declarar la variable escalar '" + a.name + "' (DECLARE " + a.name + " TIPO;).");
        scope[key] = db.vars[a.name];
        outTargets[key] = a.name;
      } else {
        if (a.kind === "var") {
          if (!(a.name in db.vars)) throw err("Msg 137: debe declarar la variable escalar '" + a.name + "' (DECLARE " + a.name + " TIPO;).");
          scope[key] = db.vars[a.name];
        } else scope[key] = a.value;
      }
    });

    const outNames = proc.params.filter(p => p.mode === "OUT").map(p => p.name.toLowerCase());
    const outValues = {};
    let resultSet = null;
    const bodyStmts = splitStatements(proc.body);
    if (!bodyStmts.length) throw err("El procedimiento no tiene ninguna sentencia en su cuerpo.");
    bodyStmts.forEach(stmt => {
      const trimmed = stmt.trim();
      const mSet = /^SET\s+(@[A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/is.exec(trimmed);
      if (mSet) {
        const varName = mSet[1].toLowerCase();
        if (outNames.indexOf(varName) === -1) throw err("SET solo puede asignar un parámetro OUTPUT del procedimiento; '" + mSet[1] + "' no lo es.");
        outValues[varName] = evalRHS(mSet[2].trim(), db, scope);
        scope[varName] = outValues[varName];
        return;
      }
      if (!/^SELECT\b/i.test(trimmed)) throw err("Dentro del cuerpo de un procedimiento solo se admiten SELECT y SET @parametro = ... en esta versión del simulador (sentencia no reconocida: '" + trimmed + "').");
      const subst = substituteParams(trimmed, scope);
      resultSet = executeSelect(subst, db);
    });

    const outParams = {};
    proc.params.forEach(p => {
      const key = p.name.toLowerCase();
      if (p.mode === "OUT") {
        const v = key in outValues ? outValues[key] : scope[key];
        db.vars[outTargets[key]] = v;
        outParams[p.name] = v;
      }
    });
    return { ddl: false, call: true, procedure: name, message: "Procedimiento '" + name + "' ejecutado.", resultSet, outParams };
  }

  // SELECT @v [AS alias] [, @w ...] sin FROM: devuelve variables de sesión.
  function trySelectVariables(sql, db) {
    const toks = tokenize(sql);
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    if (upv(toks[0]) !== "SELECT") return null;
    let p = 1; const cols = [], vals = [];
    for (;;) {
      const tk = toks[p];
      if (!tk || tk.t !== "id" || tk.v.charAt(0) !== "@") return null;
      p++;
      let alias = "(Sin nombre de columna)";
      if (upv(toks[p]) === "AS") { p++; if (!toks[p] || toks[p].t !== "id") return null; alias = toks[p].v; p++; }
      const key = tk.v.toLowerCase();
      if (!db.vars || !(key in db.vars)) throw err("Msg 137: debe declarar la variable escalar '" + tk.v + "' (DECLARE " + tk.v + " TIPO;).");
      cols.push(alias); vals.push(db.vars[key]);
      if (toks[p] && toks[p].t === ",") { p++; continue; }
      break;
    }
    if (p < toks.length) return null;
    return { columns: cols, rows: [vals] };
  }

  function executeDDL(sql, db) {
    if (!db.meta) db.meta = {};
    if (!db.views) db.views = {};
    if (!db.procedures) db.procedures = {};
    if (!db.functions) db.functions = {};
    if (!db.indexes) db.indexes = {};
    const toks = ddlTokens(sql);
    const pRef = { p: 0 };
    const upv = t => (t && t.t === "id" ? t.v.toUpperCase() : null);
    const kw = upv(toks[pRef.p]);
    if (!kw) throw err("Sentencia vacía o no reconocida.");
    pRef.p++;
    const sub = upv(toks[pRef.p]);
    const isIndexStart = sub === "INDEX" || sub === "UNIQUE" || sub === "CLUSTERED" || sub === "NONCLUSTERED";
    let res;
    if (kw === "CREATE") {
      if (sub === "TABLE") res = parseCreateTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseCreateView(toks, pRef, db);
      else if (sub === "PROCEDURE") res = parseCreateProcedure(toks, pRef, db);
      else if (sub === "FUNCTION") res = parseCreateFunction(toks, pRef, db);
      else if (isIndexStart) res = parseCreateIndex(toks, pRef, db);
      else throw err("Después de CREATE se esperaba TABLE, VIEW, PROCEDURE, FUNCTION o [UNIQUE] [CLUSTERED|NONCLUSTERED] INDEX.");
    } else if (kw === "ALTER") {
      if (sub === "TABLE") res = parseAlterTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseAlterView(toks, pRef, db);
      else throw err("Después de ALTER se esperaba TABLE o VIEW.");
    } else if (kw === "DROP") {
      if (sub === "TABLE") res = parseDropTable(toks, pRef, db);
      else if (sub === "VIEW") res = parseDropView(toks, pRef, db);
      else if (sub === "PROCEDURE") res = parseDropProcedure(toks, pRef, db);
      else if (sub === "FUNCTION") res = parseDropFunction(toks, pRef, db);
      else if (sub === "INDEX") res = parseDropIndex(toks, pRef, db);
      else throw err("Después de DROP se esperaba TABLE, VIEW, PROCEDURE, FUNCTION o INDEX.");
    } else if (kw === "TRUNCATE") res = parseTruncateTable(toks, pRef, db);
    else throw err("No entiendo la sentencia: debe empezar con SELECT, CREATE, ALTER, DROP, TRUNCATE o EXEC.");
    if (pRef.p < toks.length) throw err("Sobra texto al final de la sentencia cerca de '" + (toks[pRef.p].v || toks[pRef.p].t) + "'.");
    return res;
  }

  function cloneDB(db) {
    return {
      schema: JSON.parse(JSON.stringify(db.schema)),
      data: JSON.parse(JSON.stringify(db.data)),
      meta: JSON.parse(JSON.stringify(db.meta || {})),
      views: JSON.parse(JSON.stringify(db.views || {})),
      procedures: JSON.parse(JSON.stringify(db.procedures || {})),
      functions: JSON.parse(JSON.stringify(db.functions || {})),
      indexes: JSON.parse(JSON.stringify(db.indexes || {})),
      vars: JSON.parse(JSON.stringify(db.vars || {})),
    };
  }

  // Divide en sentencias por ";" de nivel superior, respetando cadenas y sin
  // partir dentro de un bloque BEGIN...END (necesario para CREATE PROCEDURE/
  // FUNCTION, cuyo cuerpo trae sus propios ";" internos).
  function splitStatements(sql) {
    const out = []; let cur = "", inStr = false, depth = 0, i = 0, n = sql.length;
    while (i < n) {
      const c = sql[i];
      if (c === "'") { inStr = !inStr; cur += c; i++; continue; }
      if (!inStr && /[A-Za-z_]/.test(c)) {
        let j = i, w = "";
        while (j < n && /[A-Za-z0-9_]/.test(sql[j])) w += sql[j++];
        const uw = w.toUpperCase();
        if (uw === "BEGIN") depth++;
        else if (uw === "END") depth = Math.max(0, depth - 1);
        cur += w; i = j; continue;
      }
      if (c === ";" && !inStr && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ""; i++; continue; }
      cur += c; i++;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  // Quita comentarios T-SQL (-- hasta fin de línea y /* ... */) respetando las
  // cadenas entre comillas simples.
  function stripComments(sql) {
    let out = "", i = 0, n = sql.length, inStr = false;
    while (i < n) {
      const c = sql[i], d = sql[i + 1];
      if (inStr) { out += c; if (c === "'") inStr = false; i++; continue; }
      if (c === "'") { inStr = true; out += c; i++; continue; }
      if (c === "-" && d === "-") { while (i < n && sql[i] !== "\n") i++; continue; }
      if (c === "/" && d === "*") { i += 2; while (i < n && !(sql[i] === "*" && sql[i + 1] === "/")) i++; i += 2; out += " "; continue; }
      out += c; i++;
    }
    return out;
  }

  function executeScript(sql, db) {
    sql = stripComments(sql);
    const stmts = splitStatements(sql);
    if (!stmts.length) throw err("Escribe al menos una sentencia SQL.");
    let last = null;
    for (const s of stmts) last = execute(s, db);
    return last;
  }

  function execute(sql, db) {
    sql = stripComments(sql);
    const trimmed = sql.trim();
    const m = /^([A-Za-z]+)/.exec(trimmed);
    const first = m ? m[1].toUpperCase() : "";
    if (first === "SELECT") { const sv = /^\s*SELECT\s+@/i.test(sql) ? trySelectVariables(sql, db) : null; return sv || executeSelect(sql, db); }
    if (["CREATE", "ALTER", "DROP", "TRUNCATE"].includes(first)) return executeDDL(sql, db);
    if (first === "INSERT") return executeInsert(sql, db);
    if (first === "UPDATE") return executeUpdate(sql, db);
    if (first === "DELETE") return executeDelete(sql, db);
    if (first === "EXEC" || first === "EXECUTE") {
      if (!db.procedures) db.procedures = {};
      return executeExec(tokenize(sql), { p: 0 }, db);
    }
    if (first === "DECLARE") return executeDeclare(tokenize(sql), { p: 0 }, db);
    if (first === "CALL") throw err("CALL es sintaxis de MySQL. En SQL Server un procedimiento se ejecuta con EXEC nombre argumentos; (por ejemplo EXEC sp_precio_vehiculo 3, @precio OUTPUT;).");
    throw err("No entiendo la sentencia: debe empezar con SELECT, CREATE, ALTER, DROP, TRUNCATE, INSERT, UPDATE, DELETE, DECLARE o EXEC.");
  }

  const api = { execute, executeScript, executeSelect, executeDDL, cloneDB, parse, tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.SQLMini = api;
})(typeof window !== "undefined" ? window : globalThis);
