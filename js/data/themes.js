/* js/data/themes.js — theme definitions for unlocked rewards.
   Each lesson can unlock a theme. Only "nature" is unlocked at launch;
   others appear later once the learner finishes the corresponding lesson.
*/

const THEMES = [
  { name: 'nature', displayName: 'Nature', unlockedBy: -1, unlockNote: 'Start here!' },
  { name: 'terminal', displayName: 'Terminal at Night', unlockedBy: -2, unlockNote: 'Complete all core lessons to unlock.' },
  { name: 'space', displayName: 'Deep Space', unlockedBy: -3, unlockNote: 'Complete all core lessons to unlock.' },
  { name: 'neon', displayName: 'Neon Forest', unlockedBy: -4, unlockNote: 'Complete all core lessons to unlock.' },
];

/** Get a theme by name. */
export function getTheme(name) {
  return THEMES.find(t => t.name === name) || null;
}

/** Get the theme unlocked by completing a lesson index (-1 means default nature). */
export function getThemeForLesson(lessonIdx) {
  const t = THEMES.find(x => x.unlockedBy === lessonIdx);
  return t ? t.name : null;
}

/** List all unlocked themes from progress. */
export function getUnlockedThemes() {
  const progress = window.__pyteachProgress || { unlockedThemes: ['nature'] };
  const set = new Set(progress.unlockedThemes || ['nature']);
  return [...set];
}

export { THEMES };
