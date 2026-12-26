/**
 * Shared PCCOE department portal shell loader.
 * Header, navigation, footer, video card, and sidebars load via data-pccoe-* attributes.
 */
(function () {
  var baseAttrEl = document.querySelector('[data-pccoe-base]');
  var basePath = baseAttrEl ? baseAttrEl.getAttribute('data-pccoe-base') : '';
  var siteRoot = new URL(basePath || './', window.location.href);

  async function loadPartial(selector, file) {
    var slots = Array.from(document.querySelectorAll(selector));
    if (!slots.length) return;

    var response = await fetch(new URL(file, siteRoot), { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load ' + file + ': ' + response.status);
    var html = await response.text();
    slots.forEach(function (slot) { slot.innerHTML = html; });
  }

  function currentPageName() {
    var pathname = window.location.pathname;
    if (!pathname || pathname.endsWith('/')) return 'index.php';
    var raw = decodeURIComponent(pathname.split('/').filter(Boolean).pop() || 'index.php').toLowerCase();
    if (raw.endsWith('.html')) raw = raw.slice(0, -5) + '.php';
    return raw.endsWith('.php') ? raw : raw + '.php';
  }

  function resolveActivePage(currentPage) {
    var overrideEl = document.querySelector('[data-pccoe-active]');
    var override = overrideEl ? (overrideEl.getAttribute('data-pccoe-active') || '').toLowerCase().trim() : '';
    if (override) {
      if (override.endsWith('.html')) override = override.slice(0, -5) + '.php';
      else if (!override.endsWith('.php')) override += '.php';
    }
    return override || currentPage;
  }

  function setActiveNavigation() {
    var currentPage = currentPageName();
    var activePage = resolveActivePage(currentPage);
    var links = Array.from(document.querySelectorAll('.site-navigation a.nav-link-btn, .site-navigation a.dropdown-item-link'));

    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href === '#') return;

      var linkUrl;
      try { linkUrl = new URL(href, window.location.href); } catch (_) { return; }
      if (linkUrl.origin !== window.location.origin) return;

      var linkPage = decodeURIComponent(linkUrl.pathname.split('/').filter(Boolean).pop() || 'index.php').toLowerCase();
      if (linkPage.endsWith('.html')) linkPage = linkPage.slice(0, -5) + '.php';
      if (!linkPage.endsWith('.php')) linkPage += '.php';
      var matches = linkPage === activePage || linkPage === currentPage ||
        (currentPage === 'index.php' && (href === './' || href === '/' || href === 'index.php'));
      if (!matches) return;

      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
      var navItem = link.closest('.nav-item');
      if (navItem) navItem.classList.add('active');
    });
  }

  function markActiveSidebarLinks(container, currentPage, activePage) {
    container.querySelectorAll('a.list-group-item').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('?')[0].split('/').pop().toLowerCase();
      if (!href) href = 'index.php';
      if (href.endsWith('.html')) href = href.slice(0, -5) + '.php';
      else if (!href.endsWith('.php')) href += '.php';
      if (href === currentPage || href === activePage) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  async function loadSidebars() {
    var slots = Array.from(document.querySelectorAll('[data-pccoe-sidebar]'));
    if (!slots.length) return;

    var currentPage = currentPageName();
    var activePage = resolveActivePage(currentPage);
    var navItems = Array.from(document.querySelectorAll('.site-navigation .nav-item'));

    await Promise.all(slots.map(async function (slot) {
      var rawKey = (slot.getAttribute('data-pccoe-sidebar') || '').toLowerCase().trim();
      var preferPartial = slot.getAttribute('data-pccoe-sidebar-mode') === 'partial';
      var partialPath = 'partials/sidebar-' + rawKey + '.php';

      var matchedItem = !preferPartial ? navItems.find(function (item) {
        var btn = item.querySelector('.nav-link-btn');
        var dropdown = item.querySelector('.nav-dropdown');
        if (!btn || !dropdown) return false;
        var label = btn.textContent.trim().toLowerCase();
        return label === rawKey || label.indexOf(rawKey + ' ') === 0;
      }) : null;

      if (matchedItem) {
        var titleText = matchedItem.querySelector('.nav-link-btn').textContent.trim();
        var links = Array.from(matchedItem.querySelectorAll('.dropdown-item-link')).filter(function (link) {
          var href = (link.getAttribute('href') || '').trim();
          return href && href !== '#';
        });
        var linksHtml = links.map(function (link) {
          var href = link.getAttribute('href') || '#';
          var targetAttr = link.getAttribute('target') ? ' target="' + link.getAttribute('target') + '" rel="noopener noreferrer"' : '';
          var label = link.textContent.trim();
          return '<a href="' + href + '" class="list-group-item list-group-item-action"' + targetAttr + '>' +
            '<i class="fa-solid fa-angle-right me-2" aria-hidden="true"></i> ' + label +
            '</a>';
        }).join('');

        slot.innerHTML =
          '<div class="card shadow-sm border-0 mb-4 overflow-hidden">' +
            '<h6 class="card-header bg-info text-white text-uppercase py-3 px-3 m-0 d-flex align-items-center gap-2">' +
              '<i class="fa-solid fa-compass" aria-hidden="true"></i> <b>' + titleText + '</b>' +
            '</h6>' +
            '<div class="list-group list-group-flush">' + linksHtml + '</div>' +
          '</div>';
        markActiveSidebarLinks(slot, currentPage, activePage);
        return;
      }

      try {
        var resp = await fetch(new URL(partialPath, siteRoot), { cache: 'no-store' });
        if (!resp.ok) return;
        slot.innerHTML = await resp.text();
        markActiveSidebarLinks(slot, currentPage, activePage);
      } catch (_) {}
    }));
  }

  function ensureSpotlightSlot() {
    if (document.querySelector('[data-pccoe-spotlight]')) return;
    if (document.querySelector('.spotlight-container')) return;
    var headerSlot = document.querySelector('[data-pccoe-header]');
    if (!headerSlot || !headerSlot.parentNode) return;
    var slot = document.createElement('div');
    slot.setAttribute('data-pccoe-spotlight', '');
    headerSlot.insertAdjacentElement('afterend', slot);
  }

  ensureSpotlightSlot();

  Promise.all([
    loadPartial('[data-pccoe-header]', 'partials/site-header.php'),
    loadPartial('[data-pccoe-spotlight]', 'partials/spotlight.php'),
    loadPartial('[data-pccoe-video]', 'partials/video-card.php'),
    loadPartial('[data-pccoe-footer]', 'partials/site-footer.php')
  ]).then(function () {
    setActiveNavigation();
    return loadSidebars();
  }).then(function () {
    window.__pccoeShellReady = true;
    document.dispatchEvent(new CustomEvent('pccoe:site-shell-ready'));
  }).catch(function (error) {
    console.error('PCCOE shared components failed to load.', error);
  });
})();
