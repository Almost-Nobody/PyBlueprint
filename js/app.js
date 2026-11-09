/* js/app.js — small starter that wires the step flow together.
   Loads a lesson, renders its steps, runs the final task, shows celebration.
   Imports: step-nav, step-renderer, final-task, celebration, progress-pill.
*/

import * as engine from './engine.js';
import { createStepNav } from './step-nav.js';
import { renderStep } from './step-renderer.js';
import { renderFinalTask } from './final-task.js';
import { renderCelebration } from './celebration.js';
import { createProgressPill } from './progress-pill.js';
import { getAll } from './data/lessons.js';

const ALL = getAll();
let stepNav = null;     // step-nav instance
let removeKeys = null;  // keydown handler remover
let pill = null;        // progress pill helpers

const ui = {
  stepArea: document.getElementById('step-area'),
  navArea: document.getElementById('nav-area'),
  taskArea: document.getElementById('task-area'),
  title: document.getElementById('lesson-title'),
  subtitle: document.getElementById('lesson-subtitle'),
};

async function init() {
  pill = createProgressPill();
  stepNav = createStepNav(1); // placeholder; updated per lesson
  loadLesson(0);
  // Load Pyodide in the background so the lesson shows instantly.
  // The final task calls engine.runCode(), which waits for it on demand.
  engine.ensurePyodide().catch(() => {});
}

function loadLesson(idx) {
  const lesson = ALL[idx];
  if (!lesson) return;
  ui.title.textContent = lesson.title || ('Lesson ' + (idx + 1));
  ui.subtitle.textContent = lesson.subtitle || '';
  ui.taskArea.innerHTML = '';
  ui.stepArea.innerHTML = '';
  ui.navArea.innerHTML = '';
  renderStepFlow(lesson, 0);
}

function renderStepFlow(lesson, stepIdx) {
  const total = lesson.steps.length;
  stepNav = createStepNav(total + 1); // +1 for the final task screen
  ui.stepArea.innerHTML = '';
  ui.navArea.innerHTML = '';
  ui.taskArea.innerHTML = '';

  if (stepIdx < total) {
    renderStep(ui.stepArea, lesson.steps[stepIdx], stepIdx, lesson.steps);
    stepNav.renderNav(ui.navArea, stepIdx, total + 1, (i) => renderStepFlow(lesson, i));
    pill.update(idxOf(lesson), stepIdx, total + 1);
  } else if (stepIdx === total) {
    // Final task screen
    renderFinalTask(ui.taskArea, lesson.finalTask, onTaskSolved, idxOf(lesson), stepIdx);
    stepNav.renderNav(ui.navArea, stepIdx, total + 1, (i) => renderStepFlow(lesson, i));
    pill.update(idxOf(lesson), stepIdx, total + 1);
  } else {
    // Celebration screen
    renderCelebration(ui.taskArea, lesson.celebration, onContinue, idxOf(lesson));
    pill.update(idxOf(lesson), total + 1, total + 1);
  }

  if (removeKeys) removeKeys();
  removeKeys = stepNav.bindKeys(stepIdx, total + 1, (i) => renderStepFlow(lesson, i));
}

function onTaskSolved(lessonIndex) {
  const lesson = ALL[lessonIndex];
  renderStepFlow(lesson, lesson.steps.length + 1);
}

function onContinue(lessonIndex) {
  const next = lessonIndex + 1;
  if (next < ALL.length) loadLesson(next);
}

function idxOf(lesson) { return ALL.indexOf(lesson); }

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}