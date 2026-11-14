let pyodide = null;
async function load() {
  if (pyodide) return pyodide;
  await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  pyodide = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/" });
  return pyodide;
}
export async function runPython(code, inputs = []) {
  const py = await load();
  const queue = [...inputs];
  let out = "";
  py.setStdout({ batched: t => { out += t + "\n"; } });
  py.setStderr({ batched: () => {} });
  const ns = py.toPy({});
  ns.set("input", () => (queue.length ? String(queue.shift()) : ""));
  try { await py.runPythonAsync(code, { globals: ns }); return { stdout: out, error: null }; }
  catch (e) { const l = String(e.message || e).trim().split("\n"); return { stdout: out, error: l[l.length - 1] }; }
  finally { ns.destroy(); }
}
