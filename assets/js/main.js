/**
 * PCCOE Department Portal
 * Frontend Logic & Interactivity (reusable across departments)
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initPortalInteractions() {
  if (window.__pccoePortalInteractionsReady || !document.querySelector('.site-navigation')) return;
  window.__pccoePortalInteractionsReady = true;
  initStickyNav();
  initHeroSlider();
  initTestimonialSlider();
  initTestimonialReadMore();
  initCounters();
  initMobileNav();
  initBackToTop();
  initAccessibility();
  initNoticeScroll();
  initWelcomePopup();
  initPageTransitions();
}

document.addEventListener('DOMContentLoaded', initPortalInteractions);
document.addEventListener('pccoe:site-shell-ready', initPortalInteractions);

/* ==========================================================================
   1. STICKY NAV ELEVATION
   ========================================================================== */
function initStickyNav() {
  const nav = document.querySelector('.site-navigation');
  if (!nav) return;

  const update = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ==========================================================================
   2. HERO INTERACTIVE SLIDER
   ========================================================================== */
function initHeroSlider() {
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.indicator-dot');
  const prevBtn = document.querySelector('.slider-arrow-btn.prev, .slider-clean-arrow.prev, .slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow-btn.next, .slider-clean-arrow.next, .slider-arrow.next');
  const sliderContainer = document.querySelector('.hero-slider');
  const captionEl = document.getElementById('slideCaptionText');

  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval = null;
  const slideDuration = 5500;

  function showSlide(index) {
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === index);
      s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    const cap = slides[index].getAttribute('data-caption');
    if (captionEl && cap) captionEl.textContent = cap;
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startAutoplay() {
    stopAutoplay();
    if (!prefersReducedMotion) {
      slideInterval = setInterval(nextSlide, slideDuration);
    }
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => { showSlide(idx); startAutoplay(); });
  });

  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);

    let touchStartX = 0;
    sliderContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    sliderContainer.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) nextSlide();
      else if (touchEndX - touchStartX > 50) prevSlide();
      startAutoplay();
    }, { passive: true });
  }

  showSlide(0);
  startAutoplay();
}

/* ==========================================================================
   3. TESTIMONIAL SLIDER
   ========================================================================== */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const pages = document.querySelectorAll('.testimonial-slide-page');
  const prevBtn = document.querySelector('.testi-nav-btn.prev');
  const nextBtn = document.querySelector('.testi-nav-btn.next');
  const bullets = document.querySelectorAll('.testi-bullet');

  if (!track || !pages.length) return;

  let currentPage = 0;

  function updateTestimonials(pageIndex) {
    track.style.transform = `translateX(-${pageIndex * 100}%)`;
    bullets.forEach((b, i) => b.classList.toggle('active', i === pageIndex));
    currentPage = pageIndex;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => updateTestimonials((currentPage + 1) % pages.length));
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => updateTestimonials((currentPage - 1 + pages.length) % pages.length));
  }

  bullets.forEach((bullet, idx) => {
    bullet.addEventListener('click', () => updateTestimonials(idx));
  });
}

function initTestimonialReadMore() {
  document.querySelectorAll('.testimonial-modern-card .testi-quote').forEach((quote) => {
    if (quote.nextElementSibling?.classList.contains('testi-toggle-btn')) return;
    if ((quote.textContent || '').trim().length <= 360) return;
    quote.classList.add('is-clamped');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'testi-toggle-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Read more';
    btn.addEventListener('click', () => {
      const collapsed = quote.classList.toggle('is-clamped');
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.textContent = collapsed ? 'Read more' : 'Read less';
    });
    quote.insertAdjacentElement('afterend', btn);
  });
}

/* ==========================================================================
   4. ANIMATED KPI COUNTERS (Existing Figures Only)
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.metric-number');
  if (!counters.length) return;

  let animated = false;

  function setFinal(el) {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    el.textContent = `${prefix}${target}${suffix}`;
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach(setFinal);
    return;
  }

  function countUp(el) {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const startVal = parseInt(el.getAttribute('data-start') || '0', 10);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(startVal + ease * (target - startVal));
      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
      else setFinal(el);
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach((counter) => countUp(counter));
      }
    });
  }, { threshold: 0.3 });

  const metricsSection = document.querySelector('.metrics-section');
  if (metricsSection) observer.observe(metricsSection);
}

/* ==========================================================================
   5. MOBILE NAVIGATION & SUBMENUS
   ========================================================================== */
function initMobileNav() {
  const siteNav = document.querySelector('.site-navigation');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const navDrawer = document.querySelector('.nav-links-wrapper');
  const navItems = document.querySelectorAll('.nav-item');

  if (!toggleBtn || !navDrawer) return;

  let backdrop = document.querySelector('.mobile-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'mobile-backdrop';
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(4,24,44,0.55);z-index:1040;display:none;';
    document.body.appendChild(backdrop);
  }

  function openDrawer() {
    navDrawer.classList.add('open');
    if (siteNav) siteNav.classList.add('drawer-open');
    backdrop.style.display = 'block';
    document.body.style.overflow = 'hidden';
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    navDrawer.classList.remove('open');
    if (siteNav) siteNav.classList.remove('drawer-open');
    backdrop.style.display = 'none';
    document.body.style.overflow = '';
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navDrawer.classList.contains('open')) closeDrawer();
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
    if (e.key === 'Escape' && navDrawer.classList.contains('open')) closeDrawer();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180 && navDrawer.classList.contains('open')) closeDrawer();
  });

  navItems.forEach((item) => {
    const dropdown = item.querySelector('.nav-dropdown');
    const trigger = item.querySelector('.nav-link-btn');

    if (dropdown && trigger) {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 1180) {
          e.preventDefault();
          const isOpen = item.classList.toggle('open');
          trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      });
    } else if (trigger) {
      trigger.addEventListener('click', () => {
        if (window.innerWidth <= 1180) closeDrawer();
      });
    }
  });

  navDrawer.querySelectorAll('.nav-sub-item > .dropdown-item-link').forEach((subTrigger) => {
    subTrigger.addEventListener('click', (e) => {
      if (window.innerWidth <= 1180) {
        e.preventDefault();
        e.stopPropagation();
        const subItem = subTrigger.closest('.nav-sub-item');
        if (subItem) {
          const isOpen = subItem.classList.toggle('open');
          subTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      }
    });
  });

  navDrawer.querySelectorAll('.dropdown-item-link').forEach((link) => {
    if (link.parentElement && link.parentElement.classList.contains('nav-sub-item')) return;
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1180) closeDrawer();
    });
  });
}

/* ==========================================================================
   6. BACK TO TOP BUTTON
   ========================================================================== */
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

/* ==========================================================================
   7. ACCESSIBILITY FONT SCALE & CONTRAST CONTROLS
   ========================================================================== */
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

/* ==========================================================================
   8. NOTICE BOARD AUTO-SCROLL & WELCOME POPUP
   ========================================================================== */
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

function initWelcomePopup() {
  const popup = document.getElementById('welcomePopup');
  if (!popup || !window.bootstrap) return;
  try {
    if (sessionStorage.getItem('welcomePopupSeen')) return;
    sessionStorage.setItem('welcomePopupSeen', '1');
  } catch (e) { /* storage blocked */ }
  setTimeout(() => bootstrap.Modal.getOrCreateInstance(popup).show(), 800);
}

/* ==========================================================================
   9. SMOOTH PAGE TRANSITIONS
   ========================================================================== */
function initPageTransitions() {
  if (prefersReducedMotion) return;
  const content = document.querySelector('.main-layout-grid, .page-article, main.container');

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') ||
      href.startsWith('javascript:') || link.target === '_blank' || link.hasAttribute('download')) {
      return;
    }
    try {
      const targetUrl = new URL(link.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
    } catch (_) { return; }

    if (document.startViewTransition) return;

    e.preventDefault();
    if (content) content.classList.add('page-transitioning');
    setTimeout(() => { window.location.href = href; }, 180);
  });
}

/* ==========================================================================
   10. REUSABLE DIRECTORY ACCORDION & SEARCH HELPERS (window.PCCOE_UI)
   ========================================================================== */
window.PCCOE_UI = {
  bindAccordion(containerSelector, expandBtnSelector, collapseBtnSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.faculty-accordion-header');
      if (!btn || btn.dataset.accordionBound) return;
      const item = btn.closest('.faculty-accordion-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    const expandBtn = expandBtnSelector ? document.querySelector(expandBtnSelector) : null;
    const collapseBtn = collapseBtnSelector ? document.querySelector(collapseBtnSelector) : null;

    if (expandBtn) {
      expandBtn.addEventListener('click', () => {
        container.querySelectorAll('.faculty-accordion-item').forEach((item) => {
          item.classList.add('open');
          const btn = item.querySelector('.faculty-accordion-header');
          if (btn) btn.setAttribute('aria-expanded', 'true');
        });
      });
    }

    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        container.querySelectorAll('.faculty-accordion-item').forEach((item) => {
          item.classList.remove('open');
          const btn = item.querySelector('.faculty-accordion-header');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  },

  bindSearchFilter({ inputSelector, itemSelector, emptySelector, countSelector, totalLabel = 'Items' }) {
    const input = document.querySelector(inputSelector);
    if (!input) return;
    const items = Array.from(document.querySelectorAll(itemSelector));
    const emptyEl = emptySelector ? document.querySelector(emptySelector) : null;
    const countEl = countSelector ? document.querySelector(countSelector) : null;

    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      let visible = 0;
      items.forEach((el) => {
        const match = !q || el.textContent.toLowerCase().includes(q);
        el.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      if (emptyEl) emptyEl.style.display = visible === 0 ? 'block' : 'none';
      if (countEl) countEl.innerHTML = `Showing <span class="text-primary fw-bold">${visible}</span> of ${items.length} ${totalLabel}`;
    });
  }
};
