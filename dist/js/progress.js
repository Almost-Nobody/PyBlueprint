/* js/progress.js — localStorage progress wrapper
   Keeps: completed lesson IDs, unlocked theme names.
   Can be swapped for a real backend later without touching the rest of the code.
*/

const STORAGE_KEY = 'pyteach-progress';
const THEMES_KEY = 'pyteach-unlocked-themes';

/** Load progress from localStorage. */
export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { completed: [], unlockedThemes: ['nature'] };
  } catch {
    return { completed: [], unlockedThemes: ['nature'] };
  }
}

/** Save progress to localStorage. */
export function save(prog) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
  } catch {
    /* localStorage disabled — silently swallow; we’ll re-use stale data next load */
  }
}

/** Mark a lesson as completed; return updated progress object. */
export function markCompleted(lessonId) {
  const prog = load();
  if (!prog.completed.includes(lessonId)) prog.completed.push(lessonId);
  save(prog);
  return prog;
}

/** Get the list of completed lesson IDs. */
export function completed() {
  return load().completed;
}

/** Get the list of unlocked theme names. */
export function unlockedThemes() {
  return [...(load().unlockedThemes || ['nature'])];
}

/** Mark a theme as unlocked. */
export function unlockTheme(name) {
  const prog = load();
  if (!prog.unlockedThemes.includes(name)) prog.unlockedThemes.push(name);
  save(prog);
  return prog;
}

/** Is a given lesson locked based on completed lessons? */
export function isLessonLocked(lessonId, allLessonIds) {
  const prog = load();
  if (prog.completed.includes(lessonId)) return false;
  // The first lesson is always unlocked
  if (allLessonIds.indexOf(lessonId) === 0) return false;
  // Otherwise it's locked until the previous lesson is completed
  const idx = allLessonIds.indexOf(lessonId);
  const prevId = allLessonIds[idx - 1];
  return !prog.completed.includes(prevId);
}