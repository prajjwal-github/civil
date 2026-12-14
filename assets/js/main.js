/* ==========================================================================
   PCCOE – DEPARTMENT OF CIVIL ENGINEERING
   Interactive Behaviour & Motion System
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let shellInitialized = false;

function initShellBehaviour() {
  if (shellInitialized) return;
  shellInitialized = true;
  initStickyNav();
  initMobileNav();
  initBackToTop();
  initAccessibility();
}

function initPageBehaviour() {
  initScrollProgress();
  initFullHero();
  initReveal();
  initCounters();
  initNoticeScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPageBehaviour);
} else {
  initPageBehaviour();
}

if (window.__civilShellReady) {
  initShellBehaviour();
} else {
  document.addEventListener('civil:shell-ready', initShellBehaviour);
}

/* 1. STICKY MENU SHADOW */
function initStickyNav() {
  const nav = document.querySelector('.site-navigation');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 2. MOBILE MENU DRAWER & NESTED SUBMENU ACCORDION */
function initMobileNav() {
  const siteNav = document.querySelector('.site-navigation');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const drawer = document.querySelector('.nav-links-wrapper');
  if (!toggleBtn || !drawer) return;

  let backdrop = document.querySelector('.mobile-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'mobile-backdrop';
    document.body.appendChild(backdrop);
  }

  const isMobile = () => window.innerWidth <= 1080;

  function openDrawer() {
    drawer.classList.add('open');
    if (siteNav) siteNav.classList.add('drawer-open');
    backdrop.classList.add('show');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    if (siteNav) siteNav.classList.remove('drawer-open');
    backdrop.classList.remove('show');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (drawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeDrawer();
    });
  }

  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  window.addEventListener('resize', () => {
    if (!isMobile() && drawer.classList.contains('open')) closeDrawer();
  });

  document.querySelectorAll('.nav-item').forEach((item) => {
    const dropdown = item.querySelector('.nav-dropdown');
    const trigger = item.querySelector('.nav-link-btn');
    if (!trigger) return;
    if (dropdown) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        if (isMobile()) {
          const isOpen = item.classList.toggle('open');
          trigger.setAttribute('aria-expanded', String(isOpen));
        }
      });
    } else {
      trigger.addEventListener('click', () => {
        if (isMobile()) closeDrawer();
      });
    }
  });

  document.querySelectorAll('.nav-sub-item').forEach((sub) => {
    const subTrigger = sub.querySelector(':scope > .dropdown-item-link');
    if (!subTrigger) return;
    subTrigger.addEventListener('click', (e) => {
      if (subTrigger.getAttribute('href') === '#') {
        e.preventDefault();
      }
      if (isMobile()) {
        const isOpen = sub.classList.toggle('open');
        subTrigger.setAttribute('aria-expanded', String(isOpen));
      }
    });
  });

  drawer.querySelectorAll('.dropdown-item-link').forEach((link) => {
    if (link.getAttribute('href') === '#') return;
    link.addEventListener('click', () => {
      if (isMobile()) closeDrawer();
    });
  });
}

/* 3. FULL-WIDTH HERO SLIDER (Crossfade + Slow Zoom + Swipe) */
function initFullHero() {
  const hero = document.getElementById('civilFullHero');
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll('.civil-hero-slide'));
  const dots = Array.from(hero.querySelectorAll('.civil-hero-dot'));
  const prevBtn = hero.querySelector('.civil-hero-arrow.prev');
  const nextBtn = hero.querySelector('.civil-hero-arrow.next');
  const titleEl = document.getElementById('civilHeroTitle');
  const counterEl = document.getElementById('civilHeroCounter');

  if (!slides.length) return;

  let index = 0;
  let timer = null;
  const delay = 5500;

  function go(nextIdx) {
    index = (nextIdx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
      s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    const caption = slides[index].getAttribute('data-caption') || '';
    if (titleEl && caption) titleEl.textContent = caption;
    if (counterEl) {
      const cur = String(index + 1).padStart(2, '0');
      const tot = String(slides.length).padStart(2, '0');
      counterEl.textContent = `${cur} / ${tot}`;
    }
  }

  function startAuto() {
    stopAuto();
    if (!prefersReducedMotion) {
      timer = setInterval(() => go(index + 1), delay);
    }
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { go(index - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { go(index + 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { go(i); startAuto(); });
  });

  hero.addEventListener('mouseenter', stopAuto);
  hero.addEventListener('mouseleave', startAuto);
  hero.addEventListener('focusin', stopAuto);
  hero.addEventListener('focusout', startAuto);

  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { go(index - 1); startAuto(); }
    if (e.key === 'ArrowRight') { go(index + 1); startAuto(); }
  });

  let startX = 0;
  hero.addEventListener('touchstart', (e) => {
    startX = e.changedTouches[0].screenX;
    stopAuto();
  }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].screenX;
    if (startX - endX > 45) go(index + 1);
    else if (endX - startX > 45) go(index - 1);
    startAuto();
  }, { passive: true });

  go(0);
  startAuto();
}

/* 4. BACK-TO-TOP BUTTON */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top-btn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 350);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* 5. ACCESSIBILITY CONTROLS */
function initAccessibility() {
  const fontInc = document.getElementById('fontIncrease');
  const fontDec = document.getElementById('fontDecrease');
  const fontReset = document.getElementById('fontReset');
  const contrastToggle = document.getElementById('contrastToggle');

  const MIN_SCALE = 86;
  const MAX_SCALE = 121;
  const STEP = 7;

  let currentScale = parseInt(localStorage.getItem('pccoeFontScale') || '100', 10);
  if (Number.isNaN(currentScale) || currentScale < MIN_SCALE || currentScale > MAX_SCALE) {
    currentScale = 100;
  }

  function applyScale(scale) {
    currentScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
    document.documentElement.style.fontSize = currentScale === 100 ? '' : `${currentScale}%`;
    localStorage.setItem('pccoeFontScale', String(currentScale));
  }

  function applyContrast(enabled) {
    document.body.classList.toggle('contrast-high', enabled);
    if (contrastToggle) {
      contrastToggle.classList.toggle('active', enabled);
      contrastToggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
    localStorage.setItem('pccoeContrastHigh', enabled ? '1' : '0');
  }

  applyScale(currentScale);
  applyContrast(localStorage.getItem('pccoeContrastHigh') === '1');

  if (fontInc) fontInc.addEventListener('click', () => applyScale(currentScale + STEP));
  if (fontDec) fontDec.addEventListener('click', () => applyScale(currentScale - STEP));
  if (fontReset) fontReset.addEventListener('click', () => { applyScale(100); applyContrast(false); });
  if (contrastToggle) contrastToggle.addEventListener('click', () => applyContrast(!document.body.classList.contains('contrast-high')));
}

/* 6. SCROLL PROGRESS BAR */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* 7. SAFE SCROLL REVEAL (Never hides content if JS fails) */
function initReveal() {
  const items = Array.from(document.querySelectorAll('.reveal, .civil-content > .card'));
  if (!items.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  items.forEach((el) => {
    el.classList.add('reveal');
    if (!el.dataset.delay && el.closest('.row')) {
      const siblings = Array.from(el.parentElement.children);
      const pos = siblings.indexOf(el);
      if (pos > 0 && pos < 6) el.dataset.delay = String(pos * 80);
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add('is-visible');
    }
  });

  document.documentElement.classList.add('civil-motion-ready');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = (el.dataset.delay || 0) + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  items.forEach((el) => {
    if (!el.classList.contains('is-visible')) observer.observe(el);
  });
}

/* 8. ANIMATED COUNTERS (Existing figures only) */
function initCounters() {
  const counters = Array.from(document.querySelectorAll('[data-counter]'));
  if (!counters.length) return;

  function finish(el) {
    const target = parseFloat(el.getAttribute('data-counter')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    el.textContent = prefix + (decimals ? target.toFixed(decimals) : String(Math.round(target))) + suffix;
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach(finish);
    return;
  }

  function animate(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.getAttribute('data-counter')) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const startVal = parseFloat(el.getAttribute('data-start') || '0');
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = startVal + (target - startVal) * ease;
      el.textContent = prefix + (decimals ? val.toFixed(decimals) : String(Math.round(val))) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else finish(el);
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* 9. ANNOUNCEMENTS AUTO-SCROLL */
function initNoticeScroll() {
  const box = document.querySelector('.notice-scroll');
  if (!box || prefersReducedMotion) return;
  let paused = false;
  const pause = () => { paused = true; };
  const resume = () => { paused = false; };
  box.addEventListener('mouseenter', pause);
  box.addEventListener('mouseleave', resume);
  box.addEventListener('focusin', pause);
  box.addEventListener('focusout', resume);
  box.addEventListener('touchstart', pause, { passive: true });

  let position = 0;
  setInterval(() => {
    if (paused || box.scrollHeight <= box.clientHeight) return;
    position = Math.abs(box.scrollTop - position) > 2 ? box.scrollTop : position;
    position += 1;
    if (position >= box.scrollHeight - box.clientHeight) position = 0;
    box.scrollTop = position;
  }, 50);
}
