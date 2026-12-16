# Department of Civil Engineering – PCCOE Pune (Developer Handover)

Static website for the **Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune**, built on the unified PCCOE portal design system using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and Font Awesome** (zero PHP, zero frameworks, zero build step).

## 1. Folder Structure

```text
civil/
├── index.html                          # 2-column portal home (spotlight ticker, 12-slide uncropped hero, 4 metric cards, Department Portal, Video Section, announcements, HOD card, Important Links, 11 Major Facilities, 6 Flyers, 10 Kshitij bulletins, 3 Testimonials)
├── *.html                              # 90 inner pages (91 root HTML pages total, lowercase filenames)
├── partials/                           # 16 shared HTML fragments loaded via assets/js/site-components.js
│   ├── site-header.html                # Top utility strip, brand header ("NBA Accredited", "NAAC Accredited with 'A' Grade"), sticky gold-lined 12-item navigation bar with nested submenus & mobile drawer
│   ├── site-footer.html                # 4-column master footer, campus map embed, legal strip, back-to-top button
│   ├── video-card.html                 # Department Video card with links to video pages
│   └── sidebar-*.html                  # 13 custom section sidebars (about, people, academics, mtech, phd, research, students, events, coe-3d, coe-weather, coe-bridgestone, iirs, videos); achievements & alumni sidebars auto-generate from the top navigation
├── data/
│   └── faculty-data.js                 # Structured dataset of 17 faculty profiles (12 completed Ph.D., 5 Ph.D. Pursuing)
├── assets/
│   ├── css/
│   │   └── style.css                   # Unified design system: :root CSS variables, header/footer, accessibility scaling & WCAG AA high-contrast mode, hero slider, cards, tables, accordions, mobile drawer & nested submenus
│   ├── js/
│   │   ├── site-components.js          # Loads partials/, resolves partial or nav-derived sidebars, highlights active nav & sidebar links, dispatches pccoe:site-shell-ready
│   │   └── main.js                     # Sticky header, mobile drawer & nested submenu toggles (<1260px), hero slider/swipe, animated counters, font scale & high-contrast controls, reveal observer, back-to-top
│   ├── images/                         # Local department photos, equipment photos, flyers, faculty portraits & logos (472 files)
│   ├── pdf/                            # Local department PDFs (160 files: syllabi, timetables, calendars, Kshitij bulletins, BoS/DAB, OPA reports)
│   ├── videos/                         # Local CiESA logo video (ciesa-logo-video.mp4, 3.36 MB)
│   └── vendor/bootstrap/               # Local Bootstrap 5.3.3 CSS & JS bundle
├── DOCS/
│   ├── README.md                       # This developer handover guide
│   └── Civil_Department_Website_Handover.pdf
├── _redirects                          # Netlify 301 redirects (96 rules preserving /index.php and /pages/.../*.php routes)
└── netlify.toml                        # Netlify publish configuration (publish = ".")
```

## 2. How to Run Locally

Because `assets/js/site-components.js` fetches `partials/*.html`, **do not open `.html` files directly via `file://` (double-clicking)**. Run a local static web server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## 3. How to Update Shared Elements & Content

| What to update | File to edit |
|---|---|
| Colours, fonts, spacing, contrast tokens | `:root` & `body.contrast-high` in `assets/css/style.css` |
| Header, top strip, navigation & nested submenus | `partials/site-header.html` |
| Spotlight, 12 hero slides, metrics, notices, HOD card, facilities, 6 flyers | `index.html` |
| Footer contacts, links, campus map | `partials/site-footer.html` |
| Section sidebar links | `partials/sidebar-*.html` (or top nav in `partials/site-header.html` for auto-generated `achievements` / `alumni` sidebars) |
| Shared video card links | `partials/video-card.html` |
| Faculty profiles (add/edit/remove) | `data/faculty-data.js` |
| Inner page body content | Between `<!-- ===== PAGE CONTENT START ===== -->` and `<!-- ===== PAGE CONTENT END ===== -->` in the root `.html` file |

## 4. How to Add a New Page

1. Copy an existing inner page matching the layout (for example, `about.html` or `hod-desk.html`) and save it at the repository root with a **lowercase** filename (e.g., `new-page.html`).
2. Update `<title>`, `<meta name="description">`, `<nav class="breadcrumbs-nav">`, and `<h1 class="page-title">`.
3. Set `data-pccoe-sidebar="<section>"` (and `data-pccoe-sidebar-mode="partial"` if backed by a `partials/sidebar-*.html` file) plus `[data-pccoe-active]` if needed.
4. Place the page markup inside `<!-- ===== PAGE CONTENT START ===== -->` and `<!-- ===== PAGE CONTENT END ===== -->`.
5. Add the link to `partials/site-header.html` and the corresponding `partials/sidebar-*.html` so navigation and active states stay in sync.

## 5. How to Deploy on Netlify

The live site at `https://civilpccoepune.netlify.app/` is linked to GitHub repository `prajjwal-github/civil`:

1. Log in to [Netlify](https://app.netlify.com/) and open **Add new site -> Import an existing project -> Deploy with GitHub**.
2. Select **`prajjwal-github/civil`**.
3. Confirm settings from `netlify.toml`:
   - **Branch to deploy**: `main`
   - **Build command**: *(empty)*
   - **Publish directory**: `.`
4. Click **Deploy site**. Netlify serves clean extensionless URLs and applies all **96** HTTP 301 redirect rules in `_redirects`.

## 6. Verification & Design Alignment Summary

- **Site & Asset Inventory**: **91** lowercase root HTML pages (`index.html` + `90` inner pages), **16** partials in `partials/`, **638** local files under `assets/` (**472** images, **160** PDFs, **1** MP4 video at **3.36 MB**), **17** faculty profiles in `data/faculty-data.js` (**12** completed Ph.D., **5** Ph.D. pursuing), and **96** `_redirects` rules.
- **Official Content Preservation**:
  - `89` converted inner pages preserved `0` text differences, `0` link differences, and `0` image differences inside `PAGE CONTENT START..END` vs pre-redesign `main`.
  - `index.html` and `faculty.html` retain all official `civil.pccoepune.com` figures (`2012`, `13 laboratories`, `14+ MoU`, UG `60` / PG `18`), verbatim `FROM HOD'S DESK` message by Dr. Ajay K. Gaikwad, 6 flyers (`#highlights-flyers`), 11 facilities, 10 *Kshitij* bulletins, 3 testimonials, and 17 faculty entries across Accordion, Grid, and Table views with `Faculty List (PDF)`.
  - Deleted 8 unused legacy files (`assets/css/home.css`, `assets/css/pages.css`, `assets/js/components.js`, `partials/sidebar-achievements.html`, `partials/sidebar-alumni.html`, and 3 old `DOCS/screenshots/*.png` files).
- **Local & Live QA Verification**:
  - **Local (all 91 pages × 360px, 768px, 1440px = 273 checks)**: `0` horizontal overflow failures, `0` broken visible images, `0` console/page/HTTP errors; `429` referenced images, `130` referenced PDFs, and `1` video returned HTTP `200`; WCAG AA contrast **15/15** passing in normal mode (`4.76`–`18.92`) and **15/15** passing in high-contrast mode (`6.24`–`17.51`); `4/4` keyboard navigation checks passed; single-row 12-item desktop navigation verified at `1280px`, `1366px`, and `1536px` (`0` crowding/wrapping, drawer cleanly triggered below `1260px`).
  - **Live (`https://civilpccoepune.netlify.app/`)**: Verified at `1440px` and `360px` on Home (12-item desktop nav, 12-slide hero, 4-column footer, mobile drawer + `About Us -> Our Progress in Action` nested submenu, `0.72rem` `11.52px` metric labels, `0` console/page/HTTP/overflow errors), `/faculty` (17 profiles, 12 Ph.D., Accordion/Grid/Table + filters + search), 5 sampled inner pages (`about`, `hod-desk`, `mtech`, `3d-printing-home`, `contact`) with sidebars loaded, and 3 legacy `.php` 301 redirects (`/pages/about_us/overview.php`, `/pages/faculty_staff/faculty.php`, `/pages/academics/mtech.php`).
- **Rollback Tags**:
  - `before-mayur-design` (`d9fd063`): state immediately prior to the unified design replacement.
  - `before-final-push` (`18a66ec`): earlier Phase 1 safety checkpoint.

## 7. Files Over 10 MB to Compress or Re-Host (Priority Order)

The following **14** local PDFs are **>= 10 MB** (with *Kshitij 2025-26 SEM 1.pdf* exceeding GitHub's 50 MB advisory threshold) and should be compressed or externally hosted:

| Priority | File Path | Current Size | Note |
|---|---|---|---|
| 1 | `assets/pdf/bulletin/Kshitij 2025-26 SEM 1.pdf` | **82.84 MB** | Largest file; compress (< 15 MB) or re-host on Google Drive first |
| 2 | `assets/pdf/syllabus/BTech Final Year/BTech Final Year 2023-24.pdf` | **26.33 MB** | Syllabus booklet with embedded scans |
| 3 | `assets/pdf/Student-List-2025-26.pdf` | **22.48 MB** | Student roster PDF |
| 4 | `assets/pdf/syllabus/TY BTech Civil/TY BTech 2023-24.pdf` | **22.30 MB** | Syllabus booklet |
| 5 | `assets/pdf/syllabus/MTech CM/MTech-CM-2024-25.pdf` | **20.22 MB** | PG syllabus booklet |
| 6 | `assets/pdf/bulletin/Kshitij 2022-23 SEM1.pdf` | **18.49 MB** | Past department bulletin |
| 7 | `assets/pdf/bulletin/Kshitij 2022-23 SEM2.pdf` | **16.17 MB** | Past department bulletin |
| 8 | `assets/pdf/bulletin/Kshitij 2024-25 SEM2.pdf` | **13.97 MB** | Past department bulletin |
| 9 | `assets/pdf/syllabus/TY BTech Civil/TY BTech 2022-23.pdf` | **13.77 MB** | Syllabus booklet |
| 10 | `assets/pdf/OPA/AY-2023-24-SEM-I.pdf` | **11.52 MB** | Our Progress in Action report |
| 11 | `assets/pdf/bulletin/Kshitij 2023-24 SEM1.pdf` | **11.31 MB** | Past department bulletin |
| 12 | `assets/pdf/World-Water-Day-Celebration.pdf` | **10.94 MB** | Event report |
| 13 | `assets/pdf/syllabus/MTech CM/M.Tech CM 2023-24.pdf` | **10.43 MB** | PG syllabus booklet |
| 14 | `assets/pdf/syllabus/MTech CM/M.Tech CM 2021-22.pdf` | **10.04 MB** | PG syllabus booklet |

*(Only one video exists—`assets/videos/ciesa-logo-video.mp4` at 3.36 MB—so no video exceeds 50 MB.)*

## 8. Official Source Gaps (`civil.pccoepune.com` HTTP 404)

19 assets already broken on `civil.pccoepune.com` cannot be recovered without fresh copies from the department:
- `industry-mou.html`: 7 missing `MOULogos/*.webp` images omitted so no broken icons appear.
- `research-team.html`, `research-development.html`, `ongoing-research.html`: `Group3.pdf`, `Group4.pdf`, `Group7.pdf`, `Group10.pdf` unavailable on the official site.
- `spardha-event-calendar.html`: `mes-sem1-event-calendar-2024-25.pdf` and `mes-sem2-event-calendar-2025-26.pdf` unavailable on the official site.
- `downloads.html`: `Academic-Calendar-SY-B-Tech-2024-25-sem-I.pdf` unavailable on the official site.
- `timetables.html`: `Syllabus booklet of SY B Tech (Civil)_22Oct 2021 Final(R1)-min.pdf` unavailable on the official site.
