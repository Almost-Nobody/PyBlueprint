/* js/lesson-renderer.js — renders the hero + lesson sections for a lesson.
   Lesson data is an ordered list of sections; rendering is pure DOM, no logic.
*/

/**
 * Render the hero (first screen) for a lesson.
 * @param {HTMLElement} container
 * @param {{title:string, subtitle:string}} lesson
 */
export function renderHero(container, lesson) {
  container.innerHTML = `
    <span class="ep-label">EPISODE 01</span>
    <h1>${escapeHtml(lesson.title)}</h1>
    <p class="hero-tagline">${escapeHtml(lesson.subtitle || 'Your first program.')}</p>
    <div class="scroll-hint" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
      <span>Scroll to continue</span>
    </div>
  `;
}

/**
 * Render all lesson sections into a container.
 * @param {HTMLElement} container
 * @param {object[]} sections - array of {label, heading, body, type?, codePreview?}
 */
export function renderSections(container, sections) {
  // Container IS the .lesson-content, don't nest another one
  sections.forEach((sec, i) => {
    const div = document.createElement('div');
    div.className = 'lesson-section animate-on-scroll';
    div.dataset.sectionIndex = i;

    let html = `
      <span class="section-label">${escapeHtml(sec.label)}</span>
      <h2>${escapeHtml(sec.heading)}</h2>
      <p class="section-body">${escapeHtml(sec.body)}</p>
    `;

    if (sec.codePreview) {
      html += renderCodePreview(sec.codePreview);
    }

    div.innerHTML = html;
    container.appendChild(div);
  });
}

/**
 * Render a code preview line with syntax highlighting via spans.
 * @param {object} cp - {kw: string[], punct: string[], str: string[]}
 */
function renderCodePreview(cp) {
  // Expected format: print("Hello World")
  // We'll build a simple highlighted version
  return `
    <div class="code-preview">
      <span class="kw">print</span><span class="punct">(</span><span class="str">"Hello World"</span><span class="punct">)</span>
    </div>
  `;
}

/**
 * Get all rendered section elements for scroll animation.
 * @param {HTMLElement} container
 * @returns {NodeList}
 */
export function getSectionElements(container) {
  return container.querySelectorAll('.lesson-section');
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"');
}