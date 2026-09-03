/* Harness de verificación headless (jsdom) para las actividades de la Lección 2.1.
   Simula: carga de la página, respuesta a los ejercicios, ir al último paso,
   pulsar Finalizar, capturar el postMessage html-task-result, y probar restauración. */
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const file = process.argv[2];
const solutions = JSON.parse(process.argv[3] || "{}"); // { "#ex1": "SQL..." }

async function main() {
  const html = fs.readFileSync(file, "utf8");
  const dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable", url: "http://localhost/activity.html" });
  const { window } = dom;

  await new Promise(res => {
    if (window.document.readyState === "complete") return res();
    window.addEventListener("load", res);
  });
  await new Promise(res => setTimeout(res, 50));

  const messages = [];
  window.addEventListener("message", e => { messages.push(e.data); });

  const errors = [];
  window.addEventListener("error", e => errors.push(e.message));

  const report = { file: path.basename(file), errors, steps: window.document.querySelectorAll(".step").length };

  // Rellenar cada ejercicio con su solución y pulsar "Comprobar".
  for (const sel of Object.keys(solutions)) {
    const box = window.document.querySelector(sel);
    if (!box) { report["missing_" + sel] = true; continue; }
    const ta = box.querySelector("textarea.sql");
    const btn = box.querySelector(".check");
    if (!ta || !btn) { report["missing_widget_" + sel] = true; continue; }
    ta.value = solutions[sel];
    btn.dispatchEvent(new window.Event("click", { bubbles: true }));
    const msg = box.querySelector(".msg");
    report["result_" + sel] = msg ? msg.className : "(sin mensaje)";
  }

  // Ir al último paso y pulsar Finalizar.
  const deckApi = window.Xp && window.Xp._deck;
  if (deckApi) deckApi.go(report.steps - 1);
  await new Promise(res => setTimeout(res, 20));
  const finishBtn = window.document.querySelector(".btn.finish");
  report.finishVisible = finishBtn ? finishBtn.style.display !== "none" : false;
  if (finishBtn) finishBtn.dispatchEvent(new window.Event("click", { bubbles: true }));
  await new Promise(res => setTimeout(res, 20));

  const resultMsg = messages.find(m => {
    try { const d = typeof m === "string" ? JSON.parse(m) : m; return d && d.type === "html-task-result"; } catch (e) { return false; }
  });
  report.htmlTaskResult = resultMsg ? (typeof resultMsg === "string" ? JSON.parse(resultMsg) : resultMsg) : null;

  // Probar restauración: reenviar html-task-start con screen:1 y ver que el deck se mueva.
  window.postMessage(JSON.stringify({ type: "html-task-start", payload: { screen: 1 } }), "*");
  await new Promise(res => setTimeout(res, 20));
  report.restoredStep = window.Xp ? window.Xp.step : null;

  console.log(JSON.stringify(report, null, 2));
  window.close();
}

main().catch(e => { console.error("FATAL", e); process.exit(1); });
