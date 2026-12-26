<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="view-transition" content="same-origin">
  <title>Teaching Staff | PCCOE Civil Engineering</title>
  <meta name="description" content="Teaching Staff and Faculty Profiles — Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune.">
  <meta name="theme-color" content="#035a91">
  <link rel="icon" type="image/webp" href="assets/images/common/pccoe-favicon.webp">

  <!-- Fonts and icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer">

  <!-- Bootstrap 5 -->
  <link rel="stylesheet" href="assets/vendor/bootstrap/css/bootstrap.min.css">

  <!-- Shared Design System & Component Styles -->
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

  <!-- Shared Site Header & Navigation -->
  <div data-pccoe-header></div>

  <!-- Page Header Banner -->
  <section class="page-header-banner" aria-label="Page Title and Hierarchy">
    <div class="container">
      <nav class="breadcrumbs-nav" aria-label="Breadcrumbs">
        <a href="index.php"><i class="fa-solid fa-house" aria-hidden="true"></i> Home</a>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        <span>Faculty &amp; Staff</span>
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        <span class="current-page">Teaching Staff</span>
      </nav>
      <h1 class="page-title">Teaching Staff</h1>
      <p class="page-subtitle">
        Faculties at Civil Department — Pimpri Chinchwad College of Engineering (PCCOE), Pune.
      </p>
    </div>
  </section>

  <!-- Main Content with Sidebar -->
  <main class="container py-4" id="main-content">
    <div class="row g-4">

      <aside class="col-lg-3 col-md-4" aria-label="Faculty and Staff Navigation">
        <div>
          <div data-pccoe-sidebar="people" data-pccoe-sidebar-mode="partial"></div>
          <div data-pccoe-video></div>
        </div>
      </aside>

      <!-- ===== PAGE CONTENT START ===== -->
      <div class="col-lg-9 col-md-8">

        <!-- Impact Summary Row (computed from CIVIL_FACULTY_DATA) -->
        <div class="row row-cols-2 row-cols-md-4 g-3 mb-4">
          <div class="col">
            <div class="card shadow-sm border-0 h-100 p-3 text-center d-flex flex-column align-items-center justify-content-center" style="background: linear-gradient(135deg, #f0f8ff 0%, #ffffff 100%); border-left: 4px solid var(--pccoe-navy) !important;">
              <i class="fa-solid fa-chalkboard-user fs-3 text-primary mb-2" aria-hidden="true"></i>
              <h3 class="fw-bold mb-0" style="color: var(--pccoe-navy);" id="statAllCount">17</h3>
              <span class="text-muted small text-uppercase fw-semibold">Total Faculty</span>
            </div>
          </div>
          <div class="col">
            <div class="card shadow-sm border-0 h-100 p-3 text-center d-flex flex-column align-items-center justify-content-center" style="background: linear-gradient(135deg, #fef3c7 0%, #ffffff 100%); border-left: 4px solid var(--pccoe-gold-primary) !important;">
              <i class="fa-solid fa-graduation-cap fs-3 mb-2" style="color: var(--pccoe-gold-dark);" aria-hidden="true"></i>
              <h3 class="fw-bold mb-0" style="color: var(--pccoe-gold-dark);" id="statPhdCount">12</h3>
              <span class="text-muted small text-uppercase fw-semibold">Ph.D. Faculty</span>
            </div>
          </div>
          <div class="col">
            <div class="card shadow-sm border-0 h-100 p-3 text-center d-flex flex-column align-items-center justify-content-center" style="background: linear-gradient(135deg, #e0f2fe 0%, #ffffff 100%); border-left: 4px solid var(--pccoe-navy-royal) !important;">
              <i class="fa-solid fa-user-tie fs-3 text-info mb-2" aria-hidden="true"></i>
              <h3 class="fw-bold mb-0" style="color: var(--pccoe-navy-royal);" id="statProfCount">2</h3>
              <span class="text-muted small text-uppercase fw-semibold">Professors</span>
            </div>
          </div>
          <div class="col">
            <div class="card shadow-sm border-0 h-100 p-3 text-center d-flex flex-column align-items-center justify-content-center" style="background: linear-gradient(135deg, #f1f5f9 0%, #ffffff 100%); border-left: 4px solid #64748b !important;">
              <i class="fa-solid fa-book-open-reader fs-3 text-secondary mb-2" aria-hidden="true"></i>
              <h3 class="fw-bold mb-0 text-secondary" id="statAssistCount">12</h3>
              <span class="text-muted small text-uppercase fw-semibold">Assistant Professors</span>
            </div>
          </div>
        </div>

        <!-- Faculty Profile Main Card -->
        <div class="card shadow-sm border-0 mb-4 overflow-hidden">
          <h2 class="card-header bg-info text-white text-uppercase py-3 px-4 m-0 d-flex flex-wrap align-items-center justify-content-between gap-2 h6">
            <span><b>Faculties at Civil Department, PCCOE</b></span>
            <div class="d-flex flex-wrap align-items-center gap-2">
              <a href="assets/pdf/Faculty_list.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-light btn-sm fw-bold rounded-pill px-3 text-dark">
                <i class="fa-solid fa-file-pdf text-danger me-1" aria-hidden="true"></i> Faculty List (PDF)
              </a>
              <span class="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold">
                Showing <span id="visibleCount">17</span> of <span id="totalCount">17</span>
              </span>
            </div>
          </h2>
          <div class="card-body p-4">

            <!-- Search Input -->
            <div class="input-group mb-3 shadow-sm" role="search">
              <span class="input-group-text bg-white border-end-0 text-muted">
                <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
              </span>
              <input aria-label="Filter by name or specialization" class="form-control border-start-0 ps-0" id="myinput" placeholder="Filter by name or area of interest..." type="search">
              <button aria-label="Clear search" class="btn btn-outline-secondary border-start-0" id="clearFacultySearch" style="display: none;" type="button">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <!-- Category Filter Pills & View Switcher Bar -->
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom">
              <div class="d-flex flex-wrap align-items-center gap-2" id="categoryFilterWrap" role="group" aria-label="Filter faculty by designation">
                <button type="button" class="filter-pill active" data-category="all">
                  All <span class="pill-count" id="pillAllCount">17</span>
                </button>
                <button type="button" class="filter-pill" data-category="professor">
                  Professors <span class="pill-count" id="pillProfCount">2</span>
                </button>
                <button type="button" class="filter-pill" data-category="associate">
                  Associate Professors <span class="pill-count" id="pillAssocCount">3</span>
                </button>
                <button type="button" class="filter-pill" data-category="assistant">
                  Assistant Professors <span class="pill-count" id="pillAssistCount">12</span>
                </button>
              </div>

              <div class="d-flex align-items-center gap-2">
                <div aria-label="View Switcher" class="btn-group btn-group-sm" role="group">
                  <button class="btn btn-outline-primary active" id="btnAccordionView" title="Accordion View" type="button">
                    <i class="fa-solid fa-bars-staggered" aria-hidden="true"></i> Accordion
                  </button>
                  <button class="btn btn-outline-primary" id="btnGridView" title="Grid View" type="button">
                    <i class="fa-solid fa-grip" aria-hidden="true"></i> Grid
                  </button>
                  <button class="btn btn-outline-primary" id="btnTableView" title="Table View" type="button">
                    <i class="fa-solid fa-table-list" aria-hidden="true"></i> Table
                  </button>
                </div>
                <button class="btn btn-link btn-sm text-decoration-none p-0 ms-2 text-primary fw-semibold" id="expandAllBtn" type="button">
                  <i class="fa-solid fa-angles-down" aria-hidden="true"></i> Expand
                </button>
                <button class="btn btn-link btn-sm text-decoration-none p-0 text-primary fw-semibold" id="collapseAllBtn" type="button">
                  <i class="fa-solid fa-angles-up" aria-hidden="true"></i> Collapse
                </button>
                <button class="btn btn-link btn-sm text-decoration-none p-0 text-danger fw-semibold" id="resetFiltersBtn" style="display: none;" type="button">
                  <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Reset
                </button>
              </div>
            </div>

            <!-- Empty State -->
            <p id="facultyEmpty" class="text-danger my-5 text-center fw-bold" style="display: none;">
              <i class="fa-solid fa-circle-exclamation me-2" aria-hidden="true"></i> No matching faculty profiles found.
            </p>

            <!-- 1. ACCORDION VIEW -->
            <div class="faculty-accordion-container" id="accordionExample" style="min-height: 50vh;"></div>

            <!-- 2. GRID VIEW -->
            <div class="faculty-cards-grid" id="facultyCardsGrid" style="display: none;"></div>

            <!-- 3. TABLE VIEW -->
            <div class="table-responsive faculty-table-wrap" id="facultyTableWrap" style="display: none;">
              <table class="table table-hover align-middle mb-0" id="facultyDataTable">
                <thead class="table-light">
                  <tr>
                    <th class="text-center" style="width: 50px;">#</th>
                    <th>Faculty Member</th>
                    <th>Designation</th>
                    <th>Qualifications</th>
                    <th>Experience</th>
                    <th>Area of Interest</th>
                    <th class="text-center">Profiles</th>
                  </tr>
                </thead>
                <tbody id="facultyTableBody"></tbody>
              </table>
            </div>

          </div>
        </div>

      </div>
      <!-- ===== PAGE CONTENT END ===== -->

    </div>
  </main>

  <!-- Shared Master Footer & Back to Top -->
  <div data-pccoe-footer></div>

  <script src="assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/site-components.js"></script>
  <script src="assets/js/main.js"></script>
  <script src="data/faculty-data.js"></script>
  <script>
  document.addEventListener('DOMContentLoaded', () => {
    const data = typeof CIVIL_FACULTY_DATA !== 'undefined' ? CIVIL_FACULTY_DATA : [];
    const accordionContainer = document.getElementById('accordionExample');
    const gridContainer = document.getElementById('facultyCardsGrid');
    const tableBody = document.getElementById('facultyTableBody');
    const tableWrap = document.getElementById('facultyTableWrap');
    const emptyAlert = document.getElementById('facultyEmpty');
    const searchInput = document.getElementById('myinput');
    const clearSearchBtn = document.getElementById('clearFacultySearch');
    const categoryPills = document.querySelectorAll('#categoryFilterWrap .filter-pill');
    const visibleCountEl = document.getElementById('visibleCount');
    const totalCountEl = document.getElementById('totalCount');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');

    const btnAcc = document.getElementById('btnAccordionView');
    const btnGrid = document.getElementById('btnGridView');
    const btnTable = document.getElementById('btnTableView');

    let currentView = 'accordion';
    let activeCategory = 'all';
    let searchText = '';

    function matchesCategoryFilter(item, cat) {
      if (cat === 'all') return true;
      return item.category === cat;
    }

    const counts = {
      all: data.length,
      phd: data.filter(f => /ph\.?\s*d/i.test(f.qualification || '') && !/pur\.?|pursuing/i.test(f.qualification || '')).length,
      professor: data.filter(f => f.category === 'professor').length,
      associate: data.filter(f => f.category === 'associate').length,
      assistant: data.filter(f => f.category === 'assistant').length
    };
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('totalCount', counts.all);
    setTxt('statAllCount', counts.all);
    setTxt('statPhdCount', counts.phd);
    setTxt('statProfCount', counts.professor);
    setTxt('statAssistCount', counts.assistant);
    setTxt('pillAllCount', counts.all);
    setTxt('pillProfCount', counts.professor);
    setTxt('pillAssocCount', counts.associate);
    setTxt('pillAssistCount', counts.assistant);

    function esc(str) {
      return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function renderAccordion(list) {
      accordionContainer.innerHTML = '';
      list.forEach((f, idx) => {
        const item = document.createElement('div');
        item.className = 'faculty-accordion-item' + (idx === 0 ? ' open' : '');
        item.dataset.id = f.id;
        item.dataset.category = f.category;

        const badgeClass = f.category === 'professor' ? 'leadership' : '';
        const personalWebBtn = f.personalWebsite ? `
          <p style="margin: 8px 0 0;">
            <a href="${esc(f.personalWebsite)}" class="btn-personal-web" target="_blank" rel="noopener noreferrer">
              <i class="fa-solid fa-globe" aria-hidden="true"></i> View Profile
            </a>
          </p>` : '';
        const scholarBtn = f.googleScholar ? `
          <a href="${esc(f.googleScholar)}" target="_blank" rel="noopener noreferrer" class="badge-scholar" title="Google Scholar Profile">
            <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Google Scholar
          </a>` : '';
        const emailLink = f.email ? `<a href="mailto:${esc(f.email)}" style="color: var(--pccoe-navy); font-weight: 600;">${esc(f.email)}</a>` : '';

        item.innerHTML = `
          <button class="faculty-accordion-header" type="button" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <div class="faculty-header-left">
              <img src="${esc(f.image)}" alt="${esc(f.name)}" class="faculty-thumb-img" loading="lazy">
              <div class="faculty-header-title">
                <span>${esc(f.name)}</span>
                ${f.designation ? `<span class="faculty-header-badge ${badgeClass}">${esc(f.designation)}</span>` : ''}
              </div>
            </div>
            <i class="fa-solid fa-chevron-down faculty-header-chevron" aria-hidden="true"></i>
          </button>
          <div class="faculty-accordion-body">
            <div class="faculty-profile-split">
              <div class="faculty-profile-left">
                <img src="${esc(f.image)}" alt="${esc(f.name)}" class="faculty-full-photo" loading="lazy">
                <div class="faculty-left-name">${esc(f.name)}</div>
                ${f.designation ? `<div class="faculty-left-desig">${esc(f.designation)}</div>` : ''}
                ${personalWebBtn}
              </div>
              <div class="faculty-profile-right table-responsive">
                <table class="faculty-detail-table">
                  <tbody>
                    <tr><th scope="row">Name</th><td><strong>${esc(f.name)}</strong></td></tr>
                    ${f.designation ? `<tr><th scope="row">Designation</th><td><strong>${esc(f.designation)}</strong></td></tr>` : ''}
                    ${f.qualification ? `<tr><th scope="row">Qualification</th><td>${esc(f.qualification)}</td></tr>` : ''}
                    ${f.experience ? `<tr><th scope="row">Experience</th><td><strong>${esc(f.experience)}</strong></td></tr>` : ''}
                    ${f.aoi ? `<tr><th scope="row">Area of Interest</th><td>${esc(f.aoi)}</td></tr>` : ''}
                    ${emailLink ? `<tr><th scope="row">Email Id</th><td>${emailLink}</td></tr>` : ''}
                    ${f.phone ? `<tr><th scope="row">Contact No.</th><td>${esc(f.phone)}</td></tr>` : ''}
                    ${scholarBtn ? `
                    <tr>
                      <th scope="row">Research Profiles</th>
                      <td><div class="faculty-scholar-badges">${scholarBtn}</div></td>
                    </tr>` : ''}
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
        accordionContainer.appendChild(item);
      });

      accordionContainer.querySelectorAll('.faculty-accordion-header').forEach(btn => {
        btn.addEventListener('click', () => {
          const parent = btn.parentElement;
          const isOpen = parent.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(isOpen));
        });
      });
    }

    function renderGrid(list) {
      gridContainer.innerHTML = '';
      list.forEach(f => {
        const card = document.createElement('article');
        card.className = 'faculty-card h-100 shadow-sm';
        const badgeClass = f.category === 'professor' ? 'leadership' : '';
        const tags = (f.aoi || '').split(',').map(s => s.trim()).filter(Boolean).slice(0, 4)
          .map(t => `<span class="faculty-domain-tag">${esc(t)}</span>`).join('');
        card.innerHTML = `
          ${f.designation ? `<span class="faculty-card-role-badge ${badgeClass}">${esc(f.designation)}</span>` : ''}
          <div class="faculty-avatar-box">
            <img src="${esc(f.image)}" alt="${esc(f.name)}" class="faculty-avatar-img" loading="lazy">
          </div>
          <h3 class="faculty-card-name">${esc(f.name)}</h3>
          ${f.designation ? `<div class="faculty-card-desig">${esc(f.designation)}</div>` : ''}
          ${f.qualification ? `<div class="faculty-card-qual">${esc(f.qualification)}</div>` : ''}
          ${f.experience ? `<div class="faculty-card-exp"><i class="fa-solid fa-clock" aria-hidden="true"></i> ${esc(f.experience)}</div>` : ''}
          ${f.phone ? `<div class="small text-muted mb-2"><i class="fa-solid fa-phone me-1" aria-hidden="true"></i> ${esc(f.phone)}</div>` : ''}
          ${tags ? `<div class="faculty-card-domains">${tags}</div>` : ''}
          <div class="faculty-card-actions">
            ${f.email ? `<a href="mailto:${esc(f.email)}" class="faculty-btn-bio"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email</a>` : ''}
            ${f.personalWebsite ? `<a href="${esc(f.personalWebsite)}" class="faculty-btn-icon" target="_blank" rel="noopener noreferrer" title="Personal Website"><i class="fa-solid fa-globe" aria-hidden="true"></i></a>` : ''}
            ${f.googleScholar ? `<a href="${esc(f.googleScholar)}" class="faculty-btn-icon" target="_blank" rel="noopener noreferrer" title="Google Scholar"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i></a>` : ''}
          </div>`;
        gridContainer.appendChild(card);
      });
    }

    function renderTable(list) {
      tableBody.innerHTML = '';
      list.forEach((f, idx) => {
        const tr = document.createElement('tr');
        const icons = [
          f.personalWebsite ? `<a href="${esc(f.personalWebsite)}" target="_blank" rel="noopener noreferrer" class="faculty-btn-icon" style="width:24px;height:24px;font-size:0.75rem;" title="Personal Website"><i class="fa-solid fa-globe" aria-hidden="true"></i></a>` : '',
          f.googleScholar ? `<a href="${esc(f.googleScholar)}" target="_blank" rel="noopener noreferrer" class="faculty-btn-icon" style="width:24px;height:24px;font-size:0.75rem;" title="Google Scholar"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i></a>` : ''
        ].join(' ');
        tr.innerHTML = `
          <td style="text-align: center; font-weight: 700; color: var(--pccoe-navy);">${idx + 1}</td>
          <td>
            <div class="table-faculty-cell">
              <img src="${esc(f.image)}" alt="${esc(f.name)}" class="table-faculty-avatar" loading="lazy">
              <div>
                <div class="table-faculty-name">${esc(f.name)}</div>
                ${f.email ? `<div class="table-faculty-role"><a href="mailto:${esc(f.email)}" style="color:inherit;">${esc(f.email)}</a></div>` : ''}
                ${f.phone ? `<div class="table-faculty-role"><i class="fa-solid fa-phone me-1" aria-hidden="true"></i>${esc(f.phone)}</div>` : ''}
              </div>
            </div>
          </td>
          <td><strong>${esc(f.designation)}</strong></td>
          <td><span style="font-size: 0.8rem; color: var(--text-secondary);">${esc(f.qualification)}</span></td>
          <td style="font-weight: 600; color: var(--pccoe-gold-dark);">${esc(f.experience)}</td>
          <td style="font-size: 0.8rem; color: var(--text-secondary); max-width: 250px;">${esc(f.aoi)}</td>
          <td style="text-align: center; white-space: nowrap;">
            <div style="display: flex; gap: 4px; justify-content: center;">
              ${f.email ? `<a href="mailto:${esc(f.email)}" class="faculty-btn-icon" style="width:24px;height:24px;font-size:0.75rem;" title="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>` : ''}
              ${icons}
            </div>
          </td>`;
        tableBody.appendChild(tr);
      });
    }

    function applyFilter() {
      const filtered = data.filter(item => {
        const matchesCategory = matchesCategoryFilter(item, activeCategory);
        const hay = `${item.name} ${item.designation} ${item.aoi} ${item.qualification} ${item.email}`.toLowerCase();
        return matchesCategory && (!searchText || hay.includes(searchText));
      });
      if (visibleCountEl) visibleCountEl.textContent = filtered.length;
      if (filtered.length === 0) {
        emptyAlert.style.display = 'block';
        accordionContainer.style.display = 'none';
        gridContainer.style.display = 'none';
        tableWrap.style.display = 'none';
      } else {
        emptyAlert.style.display = 'none';
        accordionContainer.style.display = currentView === 'accordion' ? 'flex' : 'none';
        gridContainer.style.display = currentView === 'grid' ? 'grid' : 'none';
        tableWrap.style.display = currentView === 'table' ? 'block' : 'none';
      }
      resetFiltersBtn.style.display = (activeCategory !== 'all' || searchText !== '') ? 'inline-flex' : 'none';
      renderAccordion(filtered);
      renderGrid(filtered);
      renderTable(filtered);
    }

    function setView(view) {
      currentView = view;
      btnAcc.classList.toggle('active', view === 'accordion');
      btnGrid.classList.toggle('active', view === 'grid');
      btnTable.classList.toggle('active', view === 'table');
      applyFilter();
    }

    btnAcc.addEventListener('click', () => setView('accordion'));
    btnGrid.addEventListener('click', () => setView('grid'));
    btnTable.addEventListener('click', () => setView('table'));

    categoryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeCategory = pill.dataset.category || 'all';
        applyFilter();
      });
    });

    searchInput.addEventListener('input', () => {
      searchText = searchInput.value.toLowerCase().trim();
      clearSearchBtn.style.display = searchText ? 'block' : 'none';
      applyFilter();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchText = '';
      clearSearchBtn.style.display = 'none';
      applyFilter();
    });

    resetFiltersBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchText = '';
      clearSearchBtn.style.display = 'none';
      activeCategory = 'all';
      categoryPills.forEach(p => p.classList.toggle('active', p.dataset.category === 'all'));
      applyFilter();
    });

    expandAllBtn.addEventListener('click', () => {
      accordionContainer.querySelectorAll('.faculty-accordion-item').forEach(i => {
        i.classList.add('open');
        i.querySelector('.faculty-accordion-header')?.setAttribute('aria-expanded', 'true');
      });
    });

    collapseAllBtn.addEventListener('click', () => {
      accordionContainer.querySelectorAll('.faculty-accordion-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faculty-accordion-header')?.setAttribute('aria-expanded', 'false');
      });
    });

    applyFilter();
  });
  </script>
</body>
</html>
