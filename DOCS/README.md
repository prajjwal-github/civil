# Department of Civil Engineering – PCCOE Pune (Developer Handover)

Static website for the **Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune**, built using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and Font Awesome** (zero PHP, zero frameworks, zero build step).

## 1. Folder Structure

```text
civil/
├── index.html                          # Home page (full-width hero, spotlight ticker, KPIs, announcements, facilities, flyers, Kshitij bulletin, testimonials, walkthrough video)
├── *.html                              # 90 inner pages (91 HTML pages total at root, lowercase filenames)
├── partials/                           # Shared UI components loaded via fetch()
│   ├── site-header.html                # Top utility strip, pill-badged brand header, sticky gold-lined navigation bar
│   ├── site-footer.html                # 4-column master footer, campus map, legal strip, back-to-top button
│   ├── video-card.html                 # Civil Department Walkthrough video card
│   └── sidebar-*.html                  # 15 section sidebars (about, people, academics, mtech, phd, research, students, events, achievements, alumni, coe-3d, coe-weather, coe-bridgestone, iirs, videos)
├── data/
│   └── faculty-data.js                 # Structured dataset of 17 active faculty profiles
├── assets/
│   ├── css/
│   │   ├── style.css                   # :root design tokens, shared header/footer, accessibility & motion system
│   │   ├── home.css                    # Full-width hero, KPI strip, announcements, facilities, flyers, bulletin & testimonials
│   │   └── pages.css                   # Inner page banner, sidebar, cards, tables, accordions, tabs, galleries & faculty directory
│   ├── js/
│   │   ├── components.js               # Loads partials/, resolves section sidebars, marks active nav & sidebar links
│   │   └── main.js                     # Sticky nav, mobile drawer, hero slider/swipe, scroll progress, reveal/counter observers, font scale & contrast controls
│   ├── images/                         # Local department images, equipment photos, flyers & logos
│   ├── pdf/                            # Local department PDFs (syllabi, timetables, calendars, Kshitij bulletins, BoS/DAB, OPA reports)
│   ├── videos/                         # Local CiESA logo video (ciesa-logo-video.mp4, 3.36 MB)
│   └── vendor/bootstrap/               # Local Bootstrap 5.3.3 CSS & JS bundle
├── DOCS/
│   ├── README.md                       # This developer handover guide
│   └── Civil_Department_Website_Handover.pdf
├── _redirects                          # Netlify 301 redirects (96 rules for /index.php and /pages/.../*.php -> clean lowercase routes)
└── netlify.toml                        # Netlify publish configuration (publish = ".")
```

## 2. How to Run Locally

Because `assets/js/components.js` loads `partials/*.html` via `fetch()`, **do not open `.html` files directly via `file://` (double-clicking)**. Run a local static web server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## 3. How to Update Shared Elements & Content

| What to update | File to edit |
|---|---|
| Colours, fonts, spacing, shadows | `:root` variables at the top of `assets/css/style.css` |
| Header, top strip, navigation menu | `partials/site-header.html` |
| Spotlight ticker, hero slides, KPIs, notices | `index.html` |
| Footer contacts, links, campus map | `partials/site-footer.html` |
| Section sidebar links | Corresponding `partials/sidebar-*.html` |
| Walkthrough video card | `partials/video-card.html` |
| Faculty profiles (add/edit/remove) | `data/faculty-data.js` |
| Page text, tables, or downloads | The corresponding root `.html` file inside `<!-- ===== PAGE CONTENT START ===== -->` |

## 4. How to Add a New Page

1. Copy any existing inner page (for example, `about.html`) and save it at the repo root with a **lowercase** filename (e.g., `new-page.html`).
2. Update `<title>`, `<meta name="description">`, `<h1 class="civil-page-hero-title">`, and the breadcrumb trail.
3. Set `data-sidebar="<section>"` on `<nav id="side-menu" ...>` matching one of the 15 `partials/sidebar-*.html` files.
4. Replace the markup between `<!-- ===== PAGE CONTENT START ===== -->` and `<!-- ===== PAGE CONTENT END ===== -->`.
5. Add the page to `partials/site-header.html` (if it belongs in the main menu), the matching `partials/sidebar-*.html`, and `map` in `assets/js/components.js` so active states highlight automatically.

## 5. How to Deploy on Netlify

1. Log in to [Netlify](https://app.netlify.com/) and click **Add new site -> Import an existing project**.
2. Choose **GitHub**, authorize access, and select `prajjwal-github/civil`.
3. Confirm settings (auto-detected from `netlify.toml`):
   - **Branch to deploy**: `main`
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.`
4. Click **Deploy site**. Netlify automatically serves extensionless URLs and enforces the 301 rules in `_redirects`.

## 6. Static Hosting Notes & Official Source Gaps

- **Large PDF notice**: `assets/pdf/bulletin/Kshitij 2025-26 SEM 1.pdf` is **82.84 MB** (kept locally; consider compressing or hosting externally if repository size needs to be reduced).
- **Large video check**: Only one local video (`assets/videos/ciesa-logo-video.mp4`, **3.36 MB**) exists; no video exceeds 50 MB.
- **URL preservation**: All 96 legacy `/index.php` and `/pages/.../*.php` paths (including 5 broken `/pages/student/*.php` event URLs on the official site) redirect via `_redirects` to clean lowercase root pages.
- **Rollback checkpoint**: Git tag `before-final-push` marks the completed 91-page build prior to final deployment configuration.
- **Official broken assets (19 files returning HTTP 404 on `civil.pccoepune.com`)**:
  - `industry-mou.html`: 7 missing `MOULogos/*.webp` images removed so no broken image icons appear.
  - `research-team.html`, `research-development.html`, `ongoing-research.html`: `Group3.pdf`, `Group4.pdf`, `Group7.pdf`, `Group10.pdf` unavailable on official site.
  - `spardha-event-calendar.html`: `mes-sem1-event-calendar-2024-25.pdf` and `mes-sem2-event-calendar-2025-26.pdf` unavailable on official site.
  - `downloads.html`: `Academic-Calendar-SY-B-Tech-2024-25-sem-I.pdf` unavailable on official site.
  - `timetables.html`: `Syllabus booklet of SY B Tech (Civil)_22Oct 2021 Final(R1)-min.pdf` unavailable on official site.
