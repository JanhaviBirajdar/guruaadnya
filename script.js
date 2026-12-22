/* ============================================================
   GURU AADNYA — Door Open for Goodwork
   Interactive Experience Script
   ============================================================ */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky Header & Scroll Progress ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScrollUI = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 48);
    }
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileDrawer.classList.toggle('open', open);
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  /* ---------- Live Launch Countdown (23 Dec 2026, IST) ---------- */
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
    const now = Date.now();
    const diff = launchTarget - now;

    if (diff <= 0) {
      countdownEl.innerHTML =
        '<div class="countdown-launched">The Door Is Now Open — Welcome to Guru Aadnya.</div>';
      if (countdownTimer) clearInterval(countdownTimer);
      return;
    }

    const days = diff / (1000 * 60 * 60 * 24);
    const hours = (diff / (1000 * 60 * 60)) % 24;
    const minutes = (diff / (1000 * 60)) % 60;
    const seconds = (diff / 1000) % 60;

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  };

  tickCountdown();
  countdownTimer = setInterval(tickCountdown, 1000);

  /* ---------- Reveal on Scroll (Text & Images) ---------- */
  const revealTargets = document.querySelectorAll('.reveal-text, .reveal-image');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  /* ---------- Subtle Golden Edge Glow Follow on Mission Cards ---------- */
  if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
    document.querySelectorAll('[data-glow]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--gx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--gy', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ---------- Subtle Floating Golden Particles ---------- */
  const initGoldenParticles = (canvas) => {
    const ctx = canvas.getContext('2d');
    if (!ctx || prefersReducedMotion) return;

    const baseDensity = Number(canvas.dataset.density) || 32;
    let width = 0;
    let height = 0;
    let particles = [];
    let isVisible = true;
    let rafId = null;

    const createParticle = (initial = false) => {
      const radius = 0.8 + Math.random() * 2.2;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + radius + Math.random() * 40,
        radius,
        speedY: 0.16 + Math.random() * 0.36,
        swayAmp: 0.18 + Math.random() * 0.45,
        swaySpeed: 0.008 + Math.random() * 0.015,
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
      if (!isVisible) {
        rafId = null;
        return;
      }
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += Math.sin(tick * p.swaySpeed + p.phase) * p.swayAmp;

        const twinkleAlpha = p.alpha * (0.65 + 0.35 * Math.sin(tick * p.twinkle + p.phase));

        // Soft glowing aura
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.2);
        gradient.addColorStop(0, `rgba(245, 222, 162, ${twinkleAlpha})`);
        gradient.addColorStop(0.45, `rgba(214, 173, 92, ${twinkleAlpha * 0.42})`);
        gradient.addColorStop(1, 'rgba(214, 173, 92, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core speck
        ctx.fillStyle = `rgba(255, 240, 200, ${Math.min(1, twinkleAlpha * 1.25)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();

        if (p.y < -20 || p.x < -20 || p.x > width + 20) {
          Object.assign(p, createParticle(false));
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !rafId) {
              rafId = requestAnimationFrame(draw);
            }
          });
        },
        { threshold: 0.01 }
      );
      visObserver.observe(canvas.parentElement);
    }

    rafId = requestAnimationFrame(draw);
  };

  document.querySelectorAll('.golden-particles').forEach(initGoldenParticles);

  /* ---------- Gallery Lightbox ---------- */
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-trigger'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeIndex = 0;

  const renderLightboxSlide = (index) => {
    const trigger = galleryTriggers[index];
    if (!trigger) return;
    activeIndex = (index + galleryTriggers.length) % galleryTriggers.length;
    const item = galleryTriggers[activeIndex];
    const thumb = item.querySelector('img');
    lightboxImg.src = item.dataset.src || (thumb ? thumb.src : '');
    lightboxImg.alt = thumb ? thumb.alt : '';
    lightboxTag.textContent = item.dataset.tag || '';
    lightboxCaption.textContent = item.dataset.caption || '';
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    const opener = galleryTriggers[activeIndex];
    if (opener) opener.focus();
  };

  galleryTriggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openLightbox(idx));
  });

  if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => renderLightboxSlide(activeIndex - 1));
    lightboxNext.addEventListener('click', () => renderLightboxSlide(activeIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightboxSlide(activeIndex - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(activeIndex + 1);
    });
  }

  /* ---------- Toast Utility ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  };

  /* ---------- Share Button ---------- */
  const shareBtn = document.getElementById('shareBtn');
  const shareLabel = document.getElementById('shareLabel');

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Guru Aadnya — Door Open for Goodwork',
        text: 'Every Paw Deserves a Loving Home. Guru Aadnya, a dog rescue and welfare NGO, launches 23 December 2026.',
        url: window.location.href,
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          if (shareLabel) shareLabel.textContent = 'Link Copied';
          showToast('Page link copied — thank you for sharing the hope.');
          setTimeout(() => {
            if (shareLabel) shareLabel.textContent = 'Share This Cause';
          }, 2600);
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }

      showToast('Copy this page address from your browser to share Guru Aadnya.');
    });
  }

  /* ---------- Notify Me Form (Local Preview Persistence) ---------- */
  const notifyForm = document.getElementById('notifyForm');
  const notifySuccess = document.getElementById('notifySuccess');
  const emailInput = document.getElementById('supporterEmail');
  const nameInput = document.getElementById('supporterName');
  const emailError = document.getElementById('emailError');
  const successMessage = document.getElementById('successMessage');
  const resetNotifyBtn = document.getElementById('resetNotifyBtn');
  const STORAGE_KEY = 'guru_aadnya_launch_reminder';

  const showSavedState = (record) => {
    if (!notifyForm || !notifySuccess || !record) return;
    const greeting = record.name ? `Thank you, ${record.name}. ` : '';
    const interests =
      record.interests && record.interests.length
        ? ` We noted your interest in: ${record.interests.join(', ')}.`
        : '';
    successMessage.textContent = `${greeting}Your reminder for ${record.email} is saved privately in this browser preview.${interests} Our full website opens on 23 December 2026.`;
    notifyForm.hidden = true;
    notifySuccess.hidden = false;
  };

  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) {
      showSavedState(JSON.parse(existing));
    }
  } catch {
    // Storage unavailable; continue cleanly.
  }

  if (notifyForm) {
    notifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const name = nameInput.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!validEmail) {
        emailError.textContent = 'Please enter a valid email address so we can reach you at launch.';
        emailInput.focus();
        return;
      }

      emailError.textContent = '';
      const interests = Array.from(notifyForm.querySelectorAll('input[name="interest"]:checked')).map(
        (input) => input.value
      );

      const record = { name, email, interests, savedAt: new Date().toISOString() };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Storage unavailable; still show confirmation state.
      }

      showSavedState(record);
      showToast('Reminder saved for launch day — 23 December 2026.');
    });
  }

  if (resetNotifyBtn) {
    resetNotifyBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      notifySuccess.hidden = true;
      notifyForm.hidden = false;
      emailInput.focus();
    });
  }
})();
