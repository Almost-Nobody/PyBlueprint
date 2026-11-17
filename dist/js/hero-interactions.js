/*
 * js/hero-interactions.js - Hero token interaction logic
 * Lines kept under 80
 */

(function() {
  const tokens = document.querySelectorAll('.hero-token');
  const annotations = new Map();

  function showAnnotation(token, e) {
    const annotation = document.createElement('div');
    annotation.className = 'hero-annotation';
    annotations.set(token, annotation);
    token.appendChild(annotation);
  }

  function hideAnnotation(token) {
    const annotation = annotations.get(token);
    if (annotation) {
      annotation.remove();
      annotations.delete(token);
    }
  }

  tokens.forEach(token => {
    const text = token.textContent;
    let annotationText = '';

    if (text === 'print') annotationText = 'The built-in function that outputs text';
    else if (text === '(') annotationText = 'Opening parenthesis';
    else if (text === ')') annotationText = 'Closing parenthesis';
    else if (text === '"Hello World"') annotationText = 'String literal';

    if (annotationText) {
      token.addEventListener('mouseenter', e => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        showAnnotation(token, e);
      });

      token.addEventListener('mouseleave', () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        hideAnnotation(token);
      });

      token.addEventListener('touchstart', e => {
        e.preventDefault();
        showAnnotation(token, e);
      }, { passive: true });

      token.addEventListener('touchend', () => {
        hideAnnotation(token);
      });
    }
  });
})();
