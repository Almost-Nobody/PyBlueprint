/* js/final-task.js — final coding task for a lesson.
   The learner types their own code, presses Run, and Pyodide checks the real
   output. On success it calls onSuccess(). On failure it shows a friendly hint.
   Reuses engine.js (Pyodide) and progress.js (markCompleted).
*/

import * as engine from './engine.js';
import * as progress from './progress.js';

/**
 * Render the final task inside a container.
 * @param {HTMLElement} container
 * @param {{prompt:string, expected:string}} task
 * @param {(lessonIndex:number)=>void} onSuccess
 * @param {number} lessonIndex
 */
export function renderFinalTask(container, task, onSuccess, lessonIndex) {
  container.innerHTML = '';
  container.className = 'final-task';

  const prompt = document.createElement('p');
  prompt.className = 'task-prompt';
  prompt.textContent = task.prompt || 'Type the code and press Run.';

  const textarea = document.createElement('textarea');
  textarea.className = 'code-editor';
  textarea.setAttribute('spellcheck', 'false');
  textarea.value = task.starter || 'print("Hello World")';

  const runBtn = document.createElement('button');
  runBtn.className = 'btn btn-primary';
  runBtn.textContent = 'Run Code';

  const status = document.createElement('span');
  status.className = 'task-status';

  const output = document.createElement('div');
  output.className = 'output-box hidden';

  const hint = document.createElement('div');
  hint.className = 'task-hint hidden';

  const runRow = document.createElement('div');
  runRow.className = 'run-row';
  runRow.appendChild(runBtn);
  runRow.appendChild(status);
  container.appendChild(prompt);
  container.appendChild(textarea);
  container.appendChild(runRow);
  container.appendChild(output);
  container.appendChild(hint);

  let running = false;

  runBtn.addEventListener('click', async () => {
    if (running) return;
    running = true;
    runBtn.disabled = true;
    status.textContent = 'Loading Python…';
    output.className = 'output-box hidden';
    hint.className = 'task-hint hidden';

    try {
      const { out, err } = await engine.runCode(textarea.value.trim());
      if (err) {
        output.textContent = err;
        output.className = 'output-box error';
        status.textContent = 'Error';
        showHint(hint, 'Looks like Python could not run that. Try again?');
      } else {
        const actual = out.trim();
        output.textContent = out || '(no output)';
        output.className = 'output-box success';
        status.textContent = 'Output: ' + (actual || '(empty)');

        if (actual === task.expected) {
          status.textContent = 'Correct!';
          output.classList.add('solved');
          progress.markCompleted(lessonIndex);
          setTimeout(() => onSuccess(lessonIndex), 900);
        } else {
          showHint(hint, friendlyHint(task.expected, actual));
        }
      }
    } catch (e) {
      output.textContent = e instanceof Error ? e.message : String(e);
      output.className = 'output-box error';
      status.textContent = 'Exception';
      showHint(hint, 'Something went wrong. Please reload the page and try again.');
    } finally {
      running = false;
      runBtn.disabled = false;
    }
  });

  // Tab key inserts spaces inside the task editor
  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = textarea.selectionStart, en = textarea.selectionEnd;
      textarea.setRangeText('    ', s, en, 'end');
    }
  });
}

function showHint(hintEl, msg) {
  hintEl.textContent = msg;
  hintEl.className = 'task-hint';
}

function friendlyHint(expected, actual) {
  if (!actual) return 'Hint: nothing printed. Make sure you use print(...) with the text inside quotes.';
  if (actual !== expected) {
    return 'Hint: the output should be exactly "' + expected + '". Check your quotes and spelling.';
  }
  return '';
}