/* js/app.js — small starter that wires the lesson page together.
   Loads lesson data, renders hero + sections, initializes scroll animations,
   progress pill, and final task. Under ~40 lines.
*/

import * as engine from './engine.js';
import * as progress from './progress.js';
import { initScrollAnimations, getScrollProgress } from './scroll-animator.js';
import { createProgressPill } from './progress-pill.js';
import { renderHero, renderSections, getSectionElements } from './lesson-renderer.js';
import { renderFinalTask } from './final-task.js';
import { renderCelebration } from './celebration.js';
import { getAll } from './data/lessons.js';

const ALL = getAll();
const LESSON_IDX = 0; // Lesson 1 (Episode 1)
const lesson = ALL[LESSON_IDX];

let pill = null;
let sections = [];
let taskDone = false;

const ui = {
  hero: document.getElementById('lesson-hero') || document.querySelector('.lesson-hero'),
  sectionsContainer: document.getElementById('sections-container'),
  taskArea: document.getElementById('task-area'),
  progressPill: document.getElementById('progress-pill'),
};

async function init() {
  // Render hero + sections
  renderHero(ui.hero || document.querySelector('.lesson-hero'), lesson);
  renderSections(document.getElementById('sections-container'), lesson.sections);

  // Scroll animations
  sections = getSectionElements(document);
  initScrollAnimations(sections);

  // Progress pill
  pill = createProgressPill();
  updatePill(); // initial paint

  // Final task
  const taskArea = document.getElementById('task-area');
  if (taskArea) {
    renderFinalTask(taskArea, lesson.finalTask, onTaskSolved, LESSON_IDX);
  }

  // Scroll progress for pill
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hide scroll hint when user scrolls
  const hint = document.querySelector('.scroll-hint');
  if (hint) window.addEventListener('scroll', () => hint.classList.add('faded'), { once: true });

  // Pyodide in background
  engine.ensurePyodide().catch(() => {});
}

function onTaskSolved() {
  taskDone = true;
  updatePill();
  // Show celebration
  const taskArea = document.getElementById('task-area');
  if (taskArea) {
    renderCelebration(taskArea, lesson.celebration, onContinue, LESSON_IDX);
  }
}

function onContinue() {
  const next = LESSON_IDX + 1;
  if (next < ALL.length) location.reload(); // placeholder for next lesson
}

function onScroll() {
  if (!taskDone) updatePill();
}

function updatePill() {
  const totalSections = sections.length;
  const sectionsViewed = Array.from(sections).filter(s =>
    s.classList.contains('visible') || s.getBoundingClientRect().top < window.innerHeight * 0.8
  ).length;
  pill.update({ sectionsViewed, totalSections, taskDone });
}



if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
