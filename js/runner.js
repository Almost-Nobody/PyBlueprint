let pyodide = null;
let inputResolver = null;

window.showInputPrompt = (promptText) => {
  return new Promise((resolve) => {
    inputResolver = resolve;
    const overlay = document.getElementById('py-input-overlay');
    const label = document.getElementById('py-input-label');
    const input = document.getElementById('py-input-field');
    label.textContent = promptText || '';
    input.value = '';
    overlay.style.display = 'flex';
    input.focus();
  });
};

window.submitInput = () => {
  const overlay = document.getElementById('py-input-overlay');
  const input = document.getElementById('py-input-field');
  const value = input.value;
  overlay.style.display = 'none';
  if (inputResolver) {
    inputResolver(value);
    inputResolver = null;
  }
};

export async function runPython(code) {
  if (!pyodide) {
    window.stdoutBuf = "";
    await new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    pyodide = await window.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
      stdin: () => window.showInputPrompt()
    });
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
