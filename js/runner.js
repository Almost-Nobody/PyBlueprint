let pyodide = null;
export async function runPython(code) {
  if (!pyodide) {
    window.stdoutBuf = "";
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    pyodide = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/" });
  }
  window.stdoutBuf = "";
  pyodide.setStdout({ batched: (t) => { window.stdoutBuf += t + "\n"; } });
  try {
    await pyodide.runPythonAsync(code);
    return { ok: true, out: window.stdoutBuf };
  } catch (e) {
    const errLines = String(e.message || e).trim().split("\n");
    return { ok: false, out: "Python says: " + errLines[errLines.length - 1] };
  }
}
