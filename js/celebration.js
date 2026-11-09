/* js/celebration.js — celebration screen shown after a lesson is solved.
   "You just wrote your first program. You can officially call yourself a programmer."
   A "Continue to Lesson 2" button advances the flow. Marks the lesson done.
*/

import * as progress from './progress.js';

/**
 * Render the celebration screen inside a container.
 * @param {HTMLElement} container
 * @param {{title:string, message:string, continueLabel:string}} opts
 * @param {(lessonIndex:number)=>void} onContinue
 * @param {number} lessonIndex
 */
export function renderCelebration(container, opts, onContinue, lessonIndex) {
  container.innerHTML = '';
  container.className = 'celebration';

  const card = document.createElement('div');
  card.className = 'celebration-card';

  const emoji = document.createElement('div');
  emoji.className = 'celebration-emoji';
  emoji.textContent = opts.emoji || '🎉';

  const title = document.createElement('h2');
  title.className = 'celebration-title';
  title.textContent = opts.title || 'You did it!';

  const msg = document.createElement('p');
  msg.className = 'celebration-message';
  msg.textContent = opts.message || '';

  const btn = document.createElement('button');
  btn.className = 'btn btn-primary celebration-btn';
  btn.textContent = opts.continueLabel || 'Continue to Lesson 2';
  btn.addEventListener('click', () => onContinue(lessonIndex));

  card.appendChild(emoji);
  card.appendChild(title);
  card.appendChild(msg);
  card.appendChild(btn);
  container.appendChild(card);
}