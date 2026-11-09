/* js/scroll-animator.js — IntersectionObserver scroll animations.
   Fades in and slides up lesson sections once as they enter viewport.
   Staggers label/heading/body. Respects prefers-reduced-motion.
   Elements start visible; JS hides them and animates in.
*/

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Initialize scroll animations for lesson sections.
 * @param {NodeList} sections - The .lesson-section elements
 */
export function initScrollAnimations(sections) {
  if (REDUCED) {
    sections.forEach(s => s.classList.add('visible'));
    return;
  }

  // Hide initially; will be revealed by observer
  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(24px)';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      console.log("Animating:", entry.target.className);
      if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
        animateSection(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -20% 0px', threshold: 0.2 });

  sections.forEach(s => observer.observe(s));

  // Safety net: reveal any section that hasn't appeared within 2s of being in view
  setTimeout(() => {
    sections.forEach(s => {
      if (!s.classList.contains('visible')) {
        const rect = s.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.2 && rect.bottom > -window.innerHeight * 0.2) {
          animateSection(s);
        }
      }
    });
  }, 2000);
}

/**
 * Animate a single section with staggered label/heading/body.
 * @param {HTMLElement} section
 */
function animateSection(section) {
  section.classList.add('visible');
  // Clear inline styles that override .visible class
  section.style.opacity = '';
  section.style.transform = '';

  const label = section.querySelector('.section-label');
  const heading = section.querySelector('h2');
  const body = section.querySelector('.section-body');

  const stagger = 120; // ms

  // Reset initial state for stagger
  if (label) { label.style.opacity = '0'; label.style.transform = 'translateY(8px)'; }
  if (heading) { heading.style.opacity = '0'; heading.style.transform = 'translateY(8px)'; }
  if (body) { body.style.opacity = '0'; body.style.transform = 'translateY(8px)'; }

  // Transition for inner elements
  const transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
  [label, heading, body].forEach(el => { if (el) el.style.transition = transition; });

  // Staggered reveal
  if (label) setTimeout(() => { label.style.opacity = '1'; label.style.transform = 'none'; }, 0);
  if (heading) setTimeout(() => { heading.style.opacity = '1'; heading.style.transform = 'none'; }, 120);
  if (body) setTimeout(() => { body.style.opacity = '1'; body.style.transform = 'none'; }, 240);
}

/**
 * Calculate scroll progress through lesson sections (0..1).
 * @param {NodeList} sections
 * @returns {number} progress 0..1
 */
export function getScrollProgress(sections) {
  const viewportHeight = window.innerHeight;
  let totalVisible = 0;
  sections.forEach(s => {
    const rect = s.getBoundingClientRect();
    const visible = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
    totalVisible += Math.min(visible, s.offsetHeight);
  });
  const totalHeight = Array.from(s).reduce((sum, s) => sum + s.offsetHeight, 0);
  return totalHeight > 0 ? Math.min(1, totalVisible / totalHeight) : 0;
}