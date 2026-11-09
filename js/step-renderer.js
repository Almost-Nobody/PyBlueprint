/* js/step-renderer.js — renders a single step of the lesson flow.
   Two step types:
     'explain' -> a flashcard that taps to expand more detail.
     'build'   -> the code line is built piece by piece, plus an explain card.
   Flashcards are the main interaction (tap on phones, hover on desktop).
*/

/**
 * Render one step into a container.
 * @param {HTMLElement} container
 * @param {object} step
 * @param {number} stepIndex  0-based index within the full steps array
 * @param {object[]} allSteps the full steps array (to know previous pieces)
 */
export function renderStep(container, step, stepIndex, allSteps) {
  container.innerHTML = '';
  if (step.type === 'explain') {
    renderExplain(container, step, stepIndex);
  } else if (step.type === 'build') {
    renderBuild(container, step, stepIndex, allSteps);
  }
}

function renderExplain(container, step, stepIndex) {
  const card = document.createElement('div');
  card.className = 'flashcard collapsed';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-expanded', 'false');

  const num = document.createElement('div');
  num.className = 'step-num';
  num.textContent = 'Step ' + (stepIndex + 1);

  const body = document.createElement('div');
  body.className = 'card-body';
  body.innerHTML = step.title
    ? '<strong>' + escapeHtml(step.title) + '</strong><br>' + escapeHtml(step.body)
    : escapeHtml(step.body);

  const toggle = document.createElement('div');
  toggle.className = 'card-toggle';

  const extra = document.createElement('div');
  extra.className = 'card-extra';
  extra.innerHTML = step.extra ? escapeHtml(step.extra) : '';

  card.appendChild(num);
  card.appendChild(body);
  card.appendChild(toggle);
  card.appendChild(extra);

  const flip = () => {
    const expanded = card.classList.toggle('expanded');
    card.classList.toggle('collapsed', !expanded);
    card.setAttribute('aria-expanded', String(expanded));
  };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });

  container.appendChild(card);
}

function renderBuild(container, step, stepIndex, allSteps) {
  // Pieces shown so far = this step's pieces; new ones animate in.
  const pieces = step.pieces || [];
  const prev = previousPieces(allSteps, stepIndex);

  const line = document.createElement('div');
  line.className = 'line-build';
  pieces.forEach((p, i) => {
    if (i > 0) {
      const sp = document.createElement('span');
      sp.className = 'space';
      line.appendChild(sp);
    }
    const piece = document.createElement('span');
    piece.className = 'piece' + (i >= prev.length ? ' new' : '');
    piece.textContent = p;
    line.appendChild(piece);
  });

  const card = document.createElement('div');
  card.className = 'flashcard collapsed';
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-expanded', 'false');
  card.style.marginTop = '16px';

  const num = document.createElement('div');
  num.className = 'step-num';
  num.textContent = 'Step ' + (stepIndex + 1);

  const body = document.createElement('div');
  body.className = 'card-body';
  body.innerHTML = step.explain ? escapeHtml(step.explain) : '';

  const toggle = document.createElement('div');
  toggle.className = 'card-toggle';

  const extra = document.createElement('div');
  extra.className = 'card-extra';
  extra.innerHTML = step.extra ? escapeHtml(step.extra) : '';

  card.appendChild(num);
  card.appendChild(body);
  card.appendChild(toggle);
  card.appendChild(extra);

  const flip = () => {
    const expanded = card.classList.toggle('expanded');
    card.classList.toggle('collapsed', !expanded);
    card.setAttribute('aria-expanded', String(expanded));
  };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });

  container.appendChild(line);
  container.appendChild(card);
}

function previousPieces(allSteps, stepIndex) {
  for (let i = stepIndex - 1; i >= 0; i--) {
    if (allSteps[i].type === 'build') return allSteps[i].pieces || [];
  }
  return [];
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}