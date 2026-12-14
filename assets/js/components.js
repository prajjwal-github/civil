/* ==========================================================================
   PCCOE – DEPARTMENT OF CIVIL ENGINEERING
   Shared Partial Loader (header, footer, video card, section sidebars)
   ========================================================================== */
(function () {
  var file = location.pathname.split('/').pop().replace(/\.html$/, '').toLowerCase();
  var current = (file === '' ? 'index' : file) + '.html';

  async function loadSlot(selector, url) {
    var slots = document.querySelectorAll(selector);
    if (!slots.length) return;
    var res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load ' + url + ' (' + res.status + ')');
    var html = await res.text();
    slots.forEach(function (el) { el.innerHTML = html; });
  }

  function resolveSidebarFile() {
    var sideSlot = document.getElementById('side-menu');
    if (!sideSlot) return null;
    var explicit = sideSlot.getAttribute('data-sidebar');
    if (explicit) return 'partials/sidebar-' + explicit.toLowerCase() + '.html';

    var map = {
      'about.html': 'about', 'hod-desk.html': 'about', 'bos-civil.html': 'about',
      'infrastructure.html': 'about', 'laboratories.html': 'about', 'software-available.html': 'about',
      'opportunities.html': 'about', 'specializations.html': 'about', 'contact.html': 'about',

      'faculty.html': 'people', 'admin-staff.html': 'people',

      'ug-overview.html': 'academics', 'curriculum-syllabus.html': 'academics',
      'academic-timetables.html': 'academics', 'timetables.html': 'academics',
      'academic-calendar.html': 'academics', 'event-calendar.html': 'academics',
      'rank-holders.html': 'academics', 'results.html': 'academics',
      'downloads.html': 'academics', 'application-form.html': 'academics',
      'cgpa-to-percentage.html': 'academics',

      'mtech.html': 'mtech', 'mtech-coordinator-desk.html': 'mtech', 'mtech-academics.html': 'mtech',
      'mtech-faculty.html': 'mtech', 'mtech-rnd.html': 'mtech', 'mtech-industry-interaction.html': 'mtech',
      'mtech-achievements.html': 'mtech', 'mtech-downloads.html': 'mtech', 'mtech-alumni.html': 'mtech',
      'mtech-contacts.html': 'mtech',

      'phd-coordinator-desk.html': 'phd', 'phd-coursework.html': 'phd',
      'phd-guides-vacancy.html': 'phd', 'phd-infrastructure.html': 'phd',

      'research-team.html': 'research', 'sig.html': 'research', 'research-development.html': 'research',
      'books-published.html': 'research', 'testing-consultancy.html': 'research',
      'ongoing-research.html': 'research', 'funding-proposal.html': 'research',
      'faculty-interaction.html': 'research',

      'nss.html': 'students', 'stud-satisfaction-index.html': 'students',
      'spardha-event-calendar.html': 'students', 'spardha-activity-reports.html': 'students',
      'internship.html': 'students', 'industry-industrial-visit.html': 'students',
      'industry-mou.html': 'students',

      'ciesa.html': 'events', 'faculty-outreach.html': 'events', 'guest-lectures.html': 'events',
      'workshops.html': 'events', 'competitions.html': 'events', 'industrial-visit.html': 'events',
      'mou.html': 'events', 'chapters.html': 'events', 'sthaptya.html': 'events',
      'technical-events.html': 'events', 'non-technical-events.html': 'events',

      'faculty-achievements.html': 'achievements', 'student-achievements.html': 'achievements',
      'staff-achievements.html': 'achievements', 'media-coverage.html': 'achievements',

      'placements.html': 'alumni', 'higher-studies.html': 'alumni', 'entrepreneurship.html': 'alumni',

      '3d-printing-home.html': 'coe-3d', '3d-printing-facilities.html': 'coe-3d',
      '3d-printing-our-team.html': 'coe-3d', '3d-printing-collaborating-partners.html': 'coe-3d',
      '3d-printing-scope-opportunities.html': 'coe-3d',

      'weather-station-home.html': 'coe-weather', 'weather-station-news.html': 'coe-weather',
      'weather-station-collaborating-partners.html': 'coe-weather',
      'weather-station-scope-opportunities.html': 'coe-weather',

      'bridgestone-road-safety-home.html': 'coe-bridgestone', 'bridgestone-road-safety-news.html': 'coe-bridgestone',
      'bridgestone-road-safety-collaborating-partners.html': 'coe-bridgestone',
      'bridgestone-road-safety-scope-opportunities.html': 'coe-bridgestone',

      'iirs-about.html': 'iirs', 'iirs-coordinator.html': 'iirs',
      'iirs-guidelines.html': 'iirs', 'iirs-participants-guidelines.html': 'iirs',

      'dept-video.html': 'videos', 'lab-videos.html': 'videos',
      'student-review.html': 'videos', 'student-testimonial.html': 'videos'
    };
    return 'partials/sidebar-' + (map[current] || 'about') + '.html';
  }

  function markActiveStates() {
    var aliases = {
      'mtech-coordinator-desk.html': 'mtech.html',
      'mtech-academics.html': 'mtech.html',
      'mtech-faculty.html': 'mtech.html',
      'mtech-rnd.html': 'mtech.html',
      'mtech-industry-interaction.html': 'mtech.html',
      'mtech-achievements.html': 'mtech.html',
      'mtech-downloads.html': 'mtech.html',
      'mtech-alumni.html': 'mtech.html',
      'mtech-contacts.html': 'mtech.html',
      'phd-coursework.html': 'phd-coordinator-desk.html',
      'phd-guides-vacancy.html': 'phd-coordinator-desk.html',
      'phd-infrastructure.html': 'phd-coordinator-desk.html',
      'ongoing-research.html': 'research-development.html',
      'funding-proposal.html': 'research-development.html',
      'faculty-interaction.html': 'research-development.html',
      'timetables.html': 'academic-timetables.html',
      'event-calendar.html': 'academic-calendar.html',
      'application-form.html': 'downloads.html',
      'cgpa-to-percentage.html': 'downloads.html',
      'sthaptya.html': 'ciesa.html',
      'technical-events.html': 'ciesa.html',
      'non-technical-events.html': 'ciesa.html',
      '3d-printing-facilities.html': '3d-printing-home.html',
      '3d-printing-our-team.html': '3d-printing-home.html',
      '3d-printing-collaborating-partners.html': '3d-printing-home.html',
      '3d-printing-scope-opportunities.html': '3d-printing-home.html',
      'weather-station-news.html': 'weather-station-home.html',
      'weather-station-collaborating-partners.html': 'weather-station-home.html',
      'weather-station-scope-opportunities.html': 'weather-station-home.html',
      'bridgestone-road-safety-news.html': 'bridgestone-road-safety-home.html',
      'bridgestone-road-safety-collaborating-partners.html': 'bridgestone-road-safety-home.html',
      'bridgestone-road-safety-scope-opportunities.html': 'bridgestone-road-safety-home.html',
      'iirs-coordinator.html': 'iirs-about.html',
      'iirs-guidelines.html': 'iirs-about.html',
      'iirs-participants-guidelines.html': 'iirs-about.html'
    };
    var navMatch = aliases[current] || current;

    document.querySelectorAll('.site-navigation .nav-item').forEach(function (item) {
      var links = item.querySelectorAll('a.nav-link-btn, a.dropdown-item-link');
      links.forEach(function (a) {
        var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
        if (href && href === navMatch) {
          a.classList.add('active');
          a.setAttribute('aria-current', 'page');
          item.classList.add('active');
        }
      });
    });

    document.querySelectorAll('#side-menu a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
      if (href && href === current) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  var sideFile = resolveSidebarFile();
  var tasks = [
    loadSlot('#site-header', 'partials/site-header.html'),
    loadSlot('#site-footer', 'partials/site-footer.html'),
    loadSlot('#video-card', 'partials/video-card.html')
  ];
  if (sideFile) {
    tasks.push(loadSlot('#side-menu', sideFile));
  }

  Promise.all(tasks)
    .then(function () {
      markActiveStates();
      window.__civilShellReady = true;
      document.dispatchEvent(new CustomEvent('civil:shell-ready'));
    })
    .catch(function (err) {
      console.error('Failed to load shared Civil partials:', err);
    });
})();
