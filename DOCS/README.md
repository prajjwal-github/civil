# Department of Civil Engineering – PCCOE Pune (Developer Handover)

Static website for the **Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune**, built using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and Font Awesome** (zero PHP, zero frameworks, zero build step).

## 1. Folder Structure

```text
civil/
├── index.html                          # Home page (full-width hero, spotlight ticker, KPIs, announcements, facilities, 6 flyers, Kshitij bulletin, testimonials, walkthrough video)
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
| Spotlight ticker, hero slides, KPIs, notices, 6 flyers | `index.html` |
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
2. Click **Deploy with GitHub**, authorize access, and select **`prajjwal-github/civil`**.
3. Confirm the build settings (auto-detected from `netlify.toml`):
   - **Branch to deploy**: `main`
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.`
4. Click **Deploy site**. Netlify automatically serves clean URLs and applies all 96 HTTP 301 rules in `_redirects`.

## 6. Phase 1 Build & Verification Results

- **Page & asset coverage**: **91** lowercase HTML pages built (`index.html` + 90 inner pages), **18** partials, **640** local files in `assets/` (after removing **45** unused images: 44 under `assets/images/carousel_new/` and `assets/images/imacPoster.webp`), **146** referenced PDFs, **1** video (`assets/videos/ciesa-logo-video.mp4`, **3.36 MB**), and **96** legacy PHP 301 redirects (`_redirects`).
- **Official source alignment**:
  - All **17** active faculty entries in `data/faculty-data.js` verified verbatim against `civil.pccoepune.com/pages/faculty_staff/faculty.php` (`Dr. A.K. Gaikwad`, `Dr. K. D. Dhapekar`, `Dr. Tanmay S. Khambekar`, and all other 14 faculty).
  - Header contact (`+91 - 8087174347`, `pccoeadmin@gmail.com`) and footer contact (`+91 - 9960984347`, `pccoeadmin@gmail.com`) verified verbatim against `civil.pccoepune.com`.
  - Zero unauthorized IT/Computer template references remain (`"IT Department"`: 0, `"itpccoepune"`: 0).
  - Kept 6 flyers in `index.html` (`#highlights-flyers`); all 14 low-resolution flyers remain excluded from the hero slider and rendered unstretched across `index.html`, `student-achievements.html`, `faculty-achievements.html`, and `mtech-achievements.html`.
- **Responsive & link QA (post-cleanup)**:
  - **793** internal links checked across all pages: **0 broken**.
  - **91 / 91** pages tested in headless Edge across **`360px`**, **`768px`**, and **`1440px`**: `0` viewport render failures, `0` JS page errors, `0` broken images/media, `0` PDF errors, `videoOk: true`, and `overflow: false` with Font Awesome Free + Brands verified at `360×780`.
- **Rollback checkpoint**: Git tag `before-final-push` is pinned at commit `18a66ec`.

## 7. Files to Compress or Re-Host (Priority Order)

The following oversized PDFs exceed **10 MB** (with the 82.84 MB *Kshitij* bulletin exceeding GitHub's 50 MB recommendation) and should be compressed or externally hosted:

| Priority | File Path | Current Size | Note |
|---|---|---|---|
| 1 | `assets/pdf/bulletin/Kshitij 2025-26 SEM 1.pdf` | **82.84 MB** | Exceeds GitHub 50 MB warning; compress (< 15 MB) or host on Google Drive first |
| 2 | `assets/pdf/syllabus/BTech Final Year/BTech Final Year 2023-24.pdf` | **26.33 MB** | Heavy scanned/embedded images |
| 3 | `assets/pdf/Student-List-2025-26.pdf` | **22.48 MB** | Compresses cleanly with PDF optimization |
| 4 | `assets/pdf/syllabus/TY BTech Civil/TY BTech 2023-24.pdf` | **22.30 MB** | Syllabus booklet |
| 5 | `assets/pdf/syllabus/MTech CM/MTech-CM-2024-25.pdf` | **20.22 MB** | PG syllabus booklet |
| 6 | `assets/pdf/bulletin/Kshitij 2022-23 SEM1.pdf` | **18.49 MB** | Past department bulletin |
| 7 | `assets/pdf/bulletin/Kshitij 2022-23 SEM2.pdf` | **16.17 MB** | Past department bulletin |
| 8 | `assets/pdf/bulletin/Kshitij 2024-25 SEM2.pdf` | **13.97 MB** | Past department bulletin |
| 9 | `assets/pdf/syllabus/TY BTech Civil/TY BTech 2022-23.pdf` | **13.77 MB** | Syllabus booklet |
| 10 | `assets/pdf/OPA/AY-2023-24-SEM-I.pdf` | **11.52 MB** | Progress in Action report |
| 11 | `assets/pdf/bulletin/Kshitij 2023-24 SEM1.pdf` | **11.31 MB** | Past department bulletin |
| 12 | `assets/pdf/World-Water-Day-Celebration.pdf` | **10.94 MB** | Event report |
| 13 | `assets/pdf/syllabus/MTech CM/M.Tech CM 2023-24.pdf` | **10.43 MB** | PG syllabus booklet |
| 14 | `assets/pdf/syllabus/MTech CM/M.Tech CM 2021-22.pdf` | **10.04 MB** | PG syllabus booklet |

*(An additional 16 PDFs fall between 5.4 MB and 9.9 MB, e.g., `Kshitij 2024-25 SEM1.pdf` at 9.90 MB and `Kshitij 2023-24 SEM2.pdf` at 9.33 MB. Only one video exists—`assets/videos/ciesa-logo-video.mp4` at 3.36 MB—so no video exceeds 50 MB.)*

## 8. Official Source Gaps (HTTP 404 on `civil.pccoepune.com`)

19 files returned HTTP 404 on `civil.pccoepune.com` and cannot be recovered automatically:
- `industry-mou.html`: 7 missing `MOULogos/*.webp` images removed so no broken image icons appear.
- `research-team.html`, `research-development.html`, `ongoing-research.html`: `Group3.pdf`, `Group4.pdf`, `Group7.pdf`, `Group10.pdf` unavailable on official site.
- `spardha-event-calendar.html`: `mes-sem1-event-calendar-2024-25.pdf` and `mes-sem2-event-calendar-2025-26.pdf` unavailable on official site.
- `downloads.html`: `Academic-Calendar-SY-B-Tech-2024-25-sem-I.pdf` unavailable on official site.
- `timetables.html`: `Syllabus booklet of SY B Tech (Civil)_22Oct 2021 Final(R1)-min.pdf` unavailable on official site.
