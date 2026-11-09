/* js/step-nav.js — step navigation for the lesson flow.
   Provides Next/Back buttons, step dots, and arrow-key support.
   Respects prefers-reduced-motion (arrows still work, just no animation).
*/

/**
 * Build step navigation controls inside a container.
 * @param {number} totalSteps
 * @param {(idx:number)=>void} onGo   called when user wants to go to step idx
 * @returns {{renderNav:(container:HTMLElement, current:number, total:number)=>void,
 *            bindKeys:(current:number, total:number, onGo:(i:number)=>void)=>void}}
 */
export function createStepNav(totalSteps) {
  const navEl = document.createElement('div');
  navEl.className = 'step-nav';

  const backBtn = document.createElement('button');
  backBtn.className = 'btn';
  backBtn.textContent = '← Back';
  backBtn.disabled = true;

  const dots = document.createElement('div');
  dots.className = 'step-dots';

  const counter = document.createElement('span');
  counter.className = 'step-counter';

  const nextBtn = document.createElement('button');
  nextBtn.className = btnPrimary();
  nextBtn.textContent = 'Next →';

  navEl.appendChild(backBtn);
  navEl.appendChild(dots);
  navEl.appendChild(counter);
  navEl.appendChild(nextBtn);

  function renderNav(container, current, total, onGo) {
    container.innerHTML = '';
    container.appendChild(navEl);

    backBtn.disabled = current <= 0;
    nextBtn.textContent = current >= total - 1 ? 'Finish →' : 'Next →';

    dots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('span');
      d.className = 'step-dot' + (i === current ? ' active' : (i < current ? ' done' : ''));
      d.addEventListener('click', () => onGo(i));
      dots.appendChild(d);
    }
    counter.textContent = (current + 1) + ' / ' + total;

    backBtn.onclick = () => onGo(current - 1);
    nextBtn.onclick = () => onGo(current + 1);
  }

  function bindKeys(current, total, onGo) {
    const handler = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); onGo(Math.min(total - 1, current + 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); onGo(Math.max(0, current - 1)); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }

  return { renderNav, bindKeys };
}

function btnPrimary() { return 'btn btn-primary'; }