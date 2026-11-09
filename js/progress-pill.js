/* js/progress-pill.js — progress pill in the header top-right.
   Shows percentage (max 90% from scroll, 100% only when task solved).
   Tap/click expands a popover with details. Uses theme variables.
   createProgressPill() returns { update({sectionsViewed, totalSections, taskDone}) }.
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

  document.addEventListener('click', () => { if (open) toggle(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle(); });

  /**
   * Update the pill.
   * @param {{sectionsViewed: number, totalSections: number, taskDone: boolean}} opts
   */
  function update({ sectionsViewed, totalSections, taskDone }) {
    const scrollProgress = totalSections > 0 ? sectionsViewed / totalSections : 0;
    const percent = taskDone ? 100 : Math.round(scrollProgress * 90);

    const fill = pill.querySelector('.progress-pill-fill');
    const pct = pill.querySelector('.progress-pill-pct');
    const pop = pill.querySelector('.progress-popover');

    if (fill) fill.style.width = percent + '%';
    if (pct) pct.textContent = percent + '%';

    const lessonName = LESSON_NAMES[0] || 'Lesson 1';
    const detail = taskDone
      ? lessonName + ' — complete'
      : lessonName + ': ' + sectionsViewed + ' of ' + totalSections + ' sections';
    if (pop) pop.textContent = detail;
  }

  return { update };
}