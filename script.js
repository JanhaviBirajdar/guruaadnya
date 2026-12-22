/* ============================================================
   GURU AADNYA — Door Open for Goodwork
   Single-Page Coming Soon Script
   ============================================================ */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Live Countdown (23 Dec 2026, IST) ---------- */
  const launchTarget = new Date('2026-12-23T00:00:00+05:30').getTime();
  const countdownEl = document.getElementById('countdown');
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
  let countdownTimer = null;

  const tickCountdown = () => {
    if (!countdownEl) return;
    const diff = launchTarget - Date.now();
    if (diff <= 0) {
      countdownEl.innerHTML =
        '<div class="countdown-launched">The Door Is Now Open — Welcome to Guru Aadnya.</div>';
      if (countdownTimer) clearInterval(countdownTimer);
      return;
    }
    if (cdDays) cdDays.textContent = pad(diff / 86400000);
    if (cdHours) cdHours.textContent = pad((diff / 3600000) % 24);
    if (cdMinutes) cdMinutes.textContent = pad((diff / 60000) % 60);
    if (cdSeconds) cdSeconds.textContent = pad((diff / 1000) % 60);
  };

  tickCountdown();
  countdownTimer = setInterval(tickCountdown, 1000);

  /* ---------- Subtle Floating Golden Particles ---------- */
  const initGoldenParticles = (canvas) => {
    const ctx = canvas.getContext('2d');
    if (!ctx || prefersReducedMotion) return;

    const baseDensity = Number(canvas.dataset.density) || 38;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticle = (initial = false) => {
      const radius = 0.8 + Math.random() * 2.2;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + radius + Math.random() * 35,
        radius,
        speedY: 0.16 + Math.random() * 0.34,
        swayAmp: 0.18 + Math.random() * 0.42,
        swaySpeed: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.55,
        twinkle: 0.006 + Math.random() * 0.012,
      };
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 640 ? Math.round(baseDensity * 0.55) : baseDensity;
      particles = Array.from({ length: count }, () => createParticle(true));
    };

    let tick = 0;
    const draw = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += Math.sin(tick * p.swaySpeed + p.phase) * p.swayAmp;
        const a = p.alpha * (0.65 + 0.35 * Math.sin(tick * p.twinkle + p.phase));

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.2);
        g.addColorStop(0, `rgba(245, 222, 162, ${a})`);
        g.addColorStop(0.45, `rgba(214, 173, 92, ${a * 0.42})`);
        g.addColorStop(1, 'rgba(214, 173, 92, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 240, 200, ${Math.min(1, a * 1.25)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -20 || p.x < -20 || p.x > width + 20) {
          Object.assign(p, createParticle(false));
        }
      }

      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(draw);
  };

  document.querySelectorAll('.golden-particles').forEach(initGoldenParticles);

  /* ---------- Share Button & Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 3000);
  };

  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'Guru Aadnya — Door Open for Goodwork',
            text: 'Every Paw Deserves a Loving Home. Launching 23 December 2026.',
            url: window.location.href,
          });
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          showToast('Page link copied — thank you for sharing.');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      showToast('Copy this page address from your browser to share.');
    });
  }
})();
