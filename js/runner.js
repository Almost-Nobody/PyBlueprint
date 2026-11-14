let pyodide = null;
async function load() {
  if (pyodide) return pyodide;
  await new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
    s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
  pyodide = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/" });
  return pyodide;
}
let inputResolver = null;
window.showInputPrompt = (promptText) => new Promise((resolve) => {
  const overlay = document.getElementById("py-input-overlay");
  const label = document.getElementById("py-input-label");
  const field = document.getElementById("py-input-field");
  if (!overlay || !field) { resolve(window.prompt(promptText || "Input:") || ""); return; }
  inputResolver = resolve;
  label.textContent = promptText || "Type your answer:";
  field.value = "";
  overlay.style.display = "flex";
  field.focus();
});
window.submitInput = () => {
  const overlay = document.getElementById("py-input-overlay");
  const field = document.getElementById("py-input-field");
  const value = field ? field.value : "";
  if (overlay) overlay.style.display = "none";
  if (inputResolver) { const r = inputResolver; inputResolver = null; r(value); }
};
document.addEventListener("keydown", (e) => {
  const overlay = document.getElementById("py-input-overlay");
  if (e.key === "Enter" && overlay && overlay.style.display === "flex") { e.preventDefault(); window.submitInput(); }
});
export async function runPython(code) {
  const py = await load();
  const answers = [];
  for (;;) {
    const queue = [...answers];
    let need = null;
    let out = "";
    py.setStdout({ batched: (t) => { out += t + "\n"; } });
    py.setStderr({ batched: () => {} });
    const ns = py.toPy({});
    ns.set("input", (p) => {
      if (queue.length) return String(queue.shift());
      need = p == null ? "" : String(p);
      throw new Error("__NEED_INPUT__");
    });
    let result = null;
    try {
      await py.runPythonAsync(code, { globals: ns });
      result = { ok: true, out };
    } catch (e) {
      if (need === null) {
        const lines = String(e.message || e).trim().split("\n");
        result = { ok: false, out: "Python says: " + lines[lines.length - 1] };
      }
    } finally {
      ns.destroy();
    }
    if (result) return result;
    answers.push(await window.showInputPrompt(need));
  }
}
