/* js/premium-hero.js - Full Vanilla JS port of InkOrbitSculpture */

(function () {
  const WORDS = ['Python', 'Blueprints', 'The Future'];
  let wordIndex = 0;
  const cyclingWord = document.getElementById('cycling-word');

  function cycleWord() {
    if (!cyclingWord) return;
    cyclingWord.classList.remove('ih-blur-in');
    cyclingWord.classList.add('ih-blur-out');
    setTimeout(() => {
      wordIndex = (wordIndex + 1) % WORDS.length;
      cyclingWord.textContent = WORDS[wordIndex];
      cyclingWord.classList.remove('ih-blur-out');
      cyclingWord.classList.add('ih-blur-in');
    }, 400);
  }

  function initHero() {
    if (cyclingWord) {
      setInterval(cycleWord, 3000);
    }
  }

  /* ---------- 3D Sculpture ---------- */

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6D2B79F5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rangeRandom(r, seed) {
    const rnd = mulberry32(seed);
    return () => rnd() * r[1] + r[0];
  }

  function buildCloud(seed) {
    const cores = [];
    const grains = [];
    const spikes = [];
    const numCores = 5;

    for (let i = 0; i < numCores; i++) {
      const cx = (Math.random() - 0.5) * 600;
      const cy = (Math.random() - 0.5) * 600;
      const cz = (Math.random() - 0.5) * 600;
      cores.push({ x: cx, y: cy, z: cz });
    }

    const grainCount = 2000;
    for (let i = 0; i < grainCount; i++) {
      const r = Math.random() * 400 + 100;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      grains.push({ x, y, z });
    }

    const spikeCount = 100;
    for (let i = 0; i < spikeCount; i++) {
      const r = Math.random() * 200 + 500;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      spikes.push({ x, y, z });
    }

    return { cores, grains, spikes };
  }

  function project(x, y, z, yaw, pitch, f) {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    let x1 = x * cosY - z * sinY;
    let z1 = x * sinY + z * cosY;
    let y1 = y * cosP - z1 * sinP;
    let z2 = y * sinP + z1 * cosP;

    const scale = f / (f + z2);
    return {
      x: x1 * scale,
      y: y1 * scale,
      z: z2,
      scale,
    };
  }

  function initSculpture() {
    const canvas = document.getElementById('sculpture-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const seed = Date.now();
    const cloud = buildCloud(seed);

    const allPoints = [];
    cloud.cores.forEach(c => allPoints.push({ ...c, type: 'core' }));
    cloud.grains.forEach(g => allPoints.push({ ...g, type: 'grain' }));
    cloud.spikes.forEach(s => allPoints.push({ ...s, type: 'spike' }));

    let yaw = 0;
    let pitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const f = 600;

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    }
    window.addEventListener('resize', resize);

    function drawLoop() {
      yaw += (targetYaw - yaw) * 0.05;
      pitch += (targetPitch - pitch) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      const projected = allPoints.map(p => {
        const pr = project(p.x, p.y, p.z, yaw, pitch, f);
        return { ...p, ...pr };
      });

      projected.sort((a, b) => b.z - a.z);

      ctx.fillStyle = '#ffffff';
      for (const p of projected) {
        const size = p.type === 'core' ? 4 : p.type === 'spike' ? 2 : 1;
        const alpha = p.scale;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.beginPath();
        ctx.arc(cx + p.x * p.scale, cy + p.y * p.scale, size * p.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Glass sphere refraction effect in center */
      const grad = ctx.createRadialGradient(
        cx, cy, width * 0.05,
        cx, cy, width * 0.4
      );
      grad.addColorStop(0, 'rgba(61, 255, 154, 0.15)');
      grad.addColorStop(0.4, 'rgba(61, 255, 154, 0.05)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      requestAnimationFrame(drawLoop);
    }

    canvas.addEventListener('pointerdown', e => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', e => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetYaw += dx * 0.002;
      targetPitch += dy * 0.002;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
      canvas.style.cursor = 'grab';
    });

    drawLoop();
  }

  window.addEventListener('DOMContentLoaded', () => {
    initHero();
    initSculpture();
  });
})();
