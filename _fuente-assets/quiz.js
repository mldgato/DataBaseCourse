/* Widgets de evaluación conceptual (sin SQL): elección y clasificación.
   Reportan su resultado a Xperienceed (window.Xp) usando el selector como id. */
(function () {
  "use strict";
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const declare = id => { if (window.Xp) window.Xp.declare(id); };
  const record = (id, ok) => { if (window.Xp) window.Xp.record(id, ok); };

  /* Elección simple. opts:{options:[{label,ok,fb}]} */
  window.QuizChoice = function (sel, opts) {
    const el = $(sel); if (!el) return;
    declare(sel);
    const box = document.createElement("div"); box.className = "row";
    const out = document.createElement("div"); out.className = "out"; out.style.marginTop = "10px";
    opts.options.forEach(o => {
      const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.innerHTML = o.label;
      b.addEventListener("click", () => {
        Array.from(box.children).forEach(x => x.classList.remove("sel")); b.classList.add("sel");
        out.innerHTML = '<div class="msg ' + (o.ok ? "ok" : "bad") + '"><span class="ic">' + (o.ok ? "✓" : "✗") + "</span>" + o.fb + "</div>";
        record(sel, o.ok);
      });
      box.appendChild(b);
    });
    el.appendChild(box); el.appendChild(out);
  };

  /* Clasificación. opts:{items:[{label,cat}], cats:[{id,label}], hint} */
  window.QuizSort = function (sel, opts) {
    const el = $(sel); if (!el) return;
    declare(sel);
    const state = {};
    const wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;flex-direction:column;gap:8px";
    opts.items.forEach((it, i) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap";
      const tag = document.createElement("span");
      tag.innerHTML = it.label; tag.style.cssText = "flex:1;min-width:150px;font-weight:600";
      row.appendChild(tag);
      opts.cats.forEach(cat => {
        const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = cat.label;
        b.style.padding = "5px 12px";
        b.addEventListener("click", () => {
          state[i] = cat.id;
          Array.from(row.querySelectorAll("button")).forEach(x => x.classList.remove("sel"));
          b.classList.add("sel");
        });
        row.appendChild(b);
      });
      wrap.appendChild(row);
    });
    const bar = document.createElement("div"); bar.className = "row"; bar.style.marginTop = "6px";
    const check = document.createElement("button"); check.type = "button"; check.className = "btn"; check.textContent = "Comprobar";
    bar.appendChild(check);
    const out = document.createElement("div"); out.className = "out"; out.style.marginTop = "10px";
    check.addEventListener("click", () => {
      let ok = 0, done = 0;
      opts.items.forEach((it, i) => {
        if (state[i] != null) done++;
        if (state[i] === it.cat) ok++;
      });
      if (done < opts.items.length) { out.innerHTML = '<div class="msg bad"><span class="ic">!</span>Clasifica todos los elementos antes de comprobar.</div>'; return; }
      const allOk = ok === opts.items.length;
      out.innerHTML = allOk
        ? '<div class="msg ok"><span class="ic">✓</span>¡Perfecto! Clasificaste correctamente los ' + ok + " elementos.</div>"
        : '<div class="msg bad"><span class="ic">✗</span>Acertaste ' + ok + " de " + opts.items.length + ". " + (opts.hint || "Revisa e inténtalo de nuevo.") + "</div>";
      record(sel, allOk);
    });
    el.appendChild(wrap); el.appendChild(bar); el.appendChild(out);
  };

  /* Selección múltiple (varias correctas), con botón Comprobar. opts:{options:[{label,ok}], hint} */
  window.QuizMulti = function (sel, opts) {
    const el = $(sel); if (!el) return;
    declare(sel);
    const state = {};
    const wrap = document.createElement("div"); wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start";
    opts.options.forEach((o, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.innerHTML = o.label;
      b.style.textAlign = "left";
      b.addEventListener("click", () => { state[i] = !state[i]; b.classList.toggle("sel", state[i]); });
      wrap.appendChild(b);
    });
    const bar = document.createElement("div"); bar.className = "row"; bar.style.marginTop = "6px";
    const check = document.createElement("button"); check.type = "button"; check.className = "btn"; check.textContent = "Comprobar";
    bar.appendChild(check);
    const out = document.createElement("div"); out.className = "out"; out.style.marginTop = "10px";
    check.addEventListener("click", () => {
      let allOk = true;
      opts.options.forEach((o, i) => { if (!!state[i] !== !!o.ok) allOk = false; });
      out.innerHTML = allOk
        ? '<div class="msg ok"><span class="ic">✓</span>¡Correcto! Marcaste exactamente las opciones correctas.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>No es correcto. ' + (opts.hint || "Revisa tu selección e inténtalo de nuevo.") + '</div>';
      record(sel, allOk);
    });
    el.appendChild(wrap); el.appendChild(bar); el.appendChild(out);
  };

  /* Completar huecos con banco de palabras (un <select> por hueco). opts:{paragraph, bank, answers, hint} */
  window.QuizCloze = function (sel, opts) {
    const el = $(sel); if (!el) return;
    declare(sel);
    const p = document.createElement("p");
    const parts = String(opts.paragraph).split(/\{(\d+)\}/);
    const selects = [];
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) { if (parts[i]) p.appendChild(document.createTextNode(parts[i])); }
      else {
        const idx = parseInt(parts[i], 10) - 1;
        const s = document.createElement("select");
        s.style.cssText = "font:inherit;font-weight:650;margin:0 3px;padding:4px 8px;border:1px solid var(--line-2);border-radius:8px;background:var(--surface-2);color:var(--ink)";
        const blank = document.createElement("option"); blank.value = ""; blank.textContent = "— elige —";
        s.appendChild(blank);
        opts.bank.forEach(w => { const o = document.createElement("option"); o.value = w; o.textContent = w; s.appendChild(o); });
        selects[idx] = s;
        p.appendChild(s);
      }
    }
    const bar = document.createElement("div"); bar.className = "row"; bar.style.marginTop = "10px";
    const check = document.createElement("button"); check.type = "button"; check.className = "btn"; check.textContent = "Comprobar";
    bar.appendChild(check);
    const out = document.createElement("div"); out.className = "out"; out.style.marginTop = "10px";
    check.addEventListener("click", () => {
      let ok = 0, done = 0;
      selects.forEach((s, i) => { if (s.value) done++; if (s.value === opts.answers[i]) ok++; });
      if (done < selects.length) { out.innerHTML = '<div class="msg bad"><span class="ic">!</span>Completa todos los huecos antes de comprobar.</div>'; return; }
      const allOk = ok === selects.length;
      out.innerHTML = allOk
        ? '<div class="msg ok"><span class="ic">✓</span>¡Perfecto! Completaste correctamente el párrafo.</div>'
        : '<div class="msg bad"><span class="ic">✗</span>Acertaste ' + ok + " de " + selects.length + ". " + (opts.hint || "Revisa e inténtalo de nuevo.") + '</div>';
      record(sel, allOk);
    });
    el.appendChild(p); el.appendChild(bar); el.appendChild(out);
  };
})();
