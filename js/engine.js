/* js/engine.js — Pyodide code runner
   Loads Pyodide from CDN (script tag in index.html defines global loadPyodide),
   provides runCode(src) -> { out, err }.
   User code is indented so it runs inside a try/finally that captures stdout.
*/

let pyodide = null;
let loadPromise = null;

/** Ensure Pyodide is loaded (idempotent). */
export async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!loadPromise) loadPromise = doLoad();
  return loadPromise;
}

async function doLoad() {
  const { loadPyodide } = globalThis;
  if (typeof loadPyodide !== 'function') {
    throw new Error('Pyodide failed to load. Check your internet connection and reload.');
  }
  pyodide = await loadPyodide();
  return pyodide;
}

/** Indent non-empty lines so they form a valid try-block body. */
function indent(code) {
  return code.split('\n').map(l => l.trim() === '' ? '' : '    ' + l).join('\n');
}

/**
 * Run user Python code in the browser.
 * Returns { out: string, err: string | null }.
 */
export async function runCode(src) {
  const py = await ensurePyodide();
  const wrapped = `
import sys, io, traceback
_buf = io.StringIO()
sys.stdout = _buf
_err = None
try:
${indent(src)}
except Exception:
    _err = traceback.format_exc()
finally:
    sys.stdout = sys.__stdout__
_out = _buf.getvalue()
_result = {'out': _out, 'err': _err}
_result
`.trim();
  const result = await py.runPythonAsync(wrapped);
  const out = result?.get?.('out');
  const err = result?.get?.('err');
  return {
    out: out != null ? String(out) : '',
    err: err != null ? String(err) : null,
  };
}