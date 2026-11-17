/* js/final-task.js — final coding task with attempt counter and hints.
   Checks Python output against expected. Shows hint after 2 wrong attempts,
   shows solution after 4 wrong attempts. Reuses engine.js (Pyodide).
*/

import * as engine from './engine.js';
import * as progress from './progress.js';

/**
 * Render the final task inside a container.
 * @param {HTMLElement} container
 * @param {{prompt:string, expected:string, starter:string}} task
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

  const solution = document.createElement('div');
  solution.className = 'task-solution hidden';

  const runRow = document.createElement('div');
  runRow.className = 'run-row';
  runRow.appendChild(runBtn);
  runRow.appendChild(status);

  container.appendChild(prompt);
  container.appendChild(textarea);
  container.appendChild(runRow);
  container.appendChild(output);
  container.appendChild(hint);
  container.appendChild(solution);

  let running = false;
  let attempts = 0;

  runBtn.addEventListener('click', async () => {
    if (running) return;
    running = true;
    runBtn.disabled = true;
    status.textContent = 'Loading Python…';
    output.className = 'output-box hidden';
    hint.className = 'task-hint hidden';
    solution.className = 'task-solution hidden';

    try {
      const { out, err } = await engine.runCode(textarea.value.trim());
      if (err) {
        output.textContent = err;
        output.className = 'output-box error';
        status.textContent = 'Error';
        attempts++;
        showHintIfNeeded();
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
          output.className = 'output-box error';
          status.textContent = 'Not quite right';
          attempts++;
          showHintIfNeeded();
        }
      }
    } catch (e) {
      output.textContent = e instanceof Error ? e.message : String(e);
      output.className = 'output-box error';
      status.textContent = 'Exception';
      attempts++;
      showHintIfNeeded();
    } finally {
      running = false;
      runBtn.disabled = false;
    }
  });

  function showHintIfNeeded() {
    if (attempts === 2) {
      hint.textContent = 'Hint: check the parentheses and quotation marks.';
      hint.className = 'task-hint';
    } else if (attempts === 4) {
      solution.textContent = 'Solution: print("Hello World")';
      solution.className = 'task-solution';
    }
  }

  // Tab key inserts spaces
  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = textarea.selectionStart, en = textarea.selectionEnd;
      textarea.setRangeText('    ', s, en, 'end');
    }
  });
}