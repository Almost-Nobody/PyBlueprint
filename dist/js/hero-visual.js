/* js/hero-visual.js - Cycling blur text + 3D tilt on glass card */
(function() {
  const words = ['Python', 'Blueprints', 'The Future'];
  const cyclingWord = document.querySelector('.cycling-word');
  let index = 0;

  if (!cyclingWord) return;

  function cycle() {
    cyclingWord.classList.add('blur-out');
    cyclingWord.classList.remove('blur-in');

    setTimeout(() => {
      index = (index + 1) % words.length;
      cyclingWord.textContent = words[index];
      cyclingWord.classList.remove('blur-out');
      cyclingWord.classList.add('blur-in');
    }, 400);
  }

  setInterval(cycle, 3000);

  const glassCard = document.querySelector('.glass-card');
  if (!glassCard) return;

  glassCard.addEventListener('mousemove', e => {
    const rect = glassCard.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = (e.clientX - centerX) / (rect.width / 2);
    const dy = (e.clientY - centerY) / (rect.height / 2);
    const rotateY = dx * 6;
    const rotateX = -dy * 6;
    glassCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  glassCard.addEventListener('mouseleave', () => {
    glassCard.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  });
})();
