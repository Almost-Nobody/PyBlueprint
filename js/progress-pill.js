/* js/progress-pill.js — small progress pill in the top-right of the header.
   Shows a percentage (like a phone battery). Hover or tap expands a popover
   with the details ("Lesson 1: step 3 of 6"). Reaches 100% when the lesson is done.
   Uses theme CSS variables. Works on phones (tap, not just hover).
   createProgressPill() returns { update(lessonIndex, stepIdx, total) }.
*/

const LESSON_NAMES = ['print()', 'Lists', 'Loops', 'if / else'];

/** Build the pill DOM and return its update helper. */
export function createProgressPill() {
  const el = document.getElementById('progress-pill');
  if (!el) return { update() {} };

  const pill = document.createElement('div');
  pill.className = 'progress-pill';
  pill.setAttribute('tabindex', '0');
  pill.setAttribute('role', 'button');
  pill.setAttribute('aria-expanded', 'false');
  pill.setAttribute('aria-haspopup', 'true');

  const fill = document.createElement('div');
  fill.className = 'progress-pill-fill';

  const pct = document.createElement('span');
  pct.className = 'progress-pill-pct';

  const pop = document.createElement('div');
  pop.className = 'progress-popover hidden';

  pill.appendChild(fill);
  pill.appendChild(pct);
  pill.appendChild(pop);
  el.appendChild(pill);

  let open = false;

  const toggle = () => {
    open = !open;
    pill.classList.toggle('open', open);
    pill.setAttribute('aria-expanded', String(open));
    pop.classList.toggle('hidden', !open);
  };

  pill.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });
  pill.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'Escape' && open) { toggle(); }
  });

  // Close on outside click or Escape
  document.addEventListener('click', () => { if (open) toggle(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) toggle();
  });

  function update(lessonIndex, stepIdx, total) {
    const safeTotal = Math.max(1, total);
    const safeStep = Math.max(0, Math.min(safeTotal, stepIdx));
    const percent = Math.round((safeStep / safeTotal) * 100);

    fill.style.width = percent + '%';
    pct.textContent = percent + '%';

    const lessonName = LESSON_NAMES[lessonIndex] || ('Lesson ' + (lessonIndex + 1));
    const detail = safeStep >= safeTotal
      ? lessonName + ' — complete'
      : lessonName + ': step ' + safeStep + ' of ' + safeTotal;
    pop.textContent = detail;
  }

  return { update };
}