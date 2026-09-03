/* Controlador de pasos (deck) sin scroll de página.
   Estructura esperada:
   .deck > .step (uno o más)
   [data-dots] contenedor de puntos, [data-steplabel], [data-count],
   [data-prev], [data-next]. */
(function (global) {
  "use strict";
  function init(rootSel) {
    const root = (rootSel ? document.querySelector(rootSel) : document) || document;
    const steps = Array.from(root.querySelectorAll(".step"));
    if (!steps.length) return null;
    const dotsWrap = root.querySelector("[data-dots]");
    const label = root.querySelector("[data-steplabel]");
    const count = root.querySelector("[data-count]");
    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    let i = 0;

    let dots = [];
    if (dotsWrap) {
      steps.forEach((_, idx) => {
        const d = document.createElement("button");
        d.className = "dot"; d.type = "button";
        d.setAttribute("aria-label", "Ir al paso " + (idx + 1));
        d.addEventListener("click", () => go(idx));
        dotsWrap.appendChild(d);
      });
      dots = Array.from(dotsWrap.children);
    }

    function go(n) {
      i = Math.max(0, Math.min(steps.length - 1, n));
      steps.forEach((s, idx) => s.classList.toggle("active", idx === i));
      dots.forEach((d, idx) => { d.classList.toggle("on", idx === i); d.classList.toggle("done", idx < i); });
      if (label) label.textContent = "Paso " + (i + 1) + " de " + steps.length;
      if (count) count.textContent = (i + 1) + " / " + steps.length;
      if (prev) prev.disabled = i === 0;
      if (next) next.textContent = i === steps.length - 1 ? "Terminar ✓" : "Siguiente →";
      const active = steps[i]; if (active) active.scrollTop = 0;
    }

    if (prev) prev.addEventListener("click", () => go(i - 1));
    if (next) next.addEventListener("click", () => { if (i < steps.length - 1) go(i + 1); });
    document.addEventListener("keydown", e => {
      if (e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    });
    go(0);
    return { go, current: () => i };
  }
  global.Deck = { init };
})(window);
