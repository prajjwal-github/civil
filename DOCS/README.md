# Department of Civil Engineering – PCCOE Pune (Developer Handover)

Website for the **Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune**, built on the unified PCCOE portal design system using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, Font Awesome, and PHP-served static markup** (no frameworks, no database, no build step).

The live deployment runs on **Apache + PHP** (FileZilla server), with `.htaccess` enforcing clean extensionless URLs, legacy `.html`/`.php` migrations, and single-hop `301` media redirects.

## 1. Folder Structure

```text
civil/
├── index.php                           # 2-column portal home (shared spotlight, 12-slide uncropped hero, 4 metric cards, Department Portal, Video Section, announcements, HOD card, Important Links, 11 Major Facilities, 6 Flyers, 10 Kshitij bulletins, 3 Testimonials)
├── *.php                               # 90 inner pages (91 root PHP pages total, lowercase filenames; plain HTML inside)
├── partials/                           # 17 shared fragments loaded via assets/js/site-components.js
│   ├── site-header.php                 # Top utility strip, brand header ("NBA Accredited", "NAAC Accredited with 'A' Grade"), sticky gold-lined 12-item bold navigation bar with nested submenus & mobile drawer
│   ├── spotlight.php                   # Shared Spotlight marquee bar rendered below header on all 91 pages
│   ├── site-footer.php                 # 4-column master footer, campus map embed, legal strip, back-to-top button
│   ├── video-card.php                  # Department Video card with links to video pages
│   └── sidebar-*.php                   # 13 custom section sidebars (about, people, academics, mtech, phd, research, students, events, coe-3d, coe-weather, coe-bridgestone, iirs, videos); achievements & alumni sidebars auto-generate from top nav
├── data/
│   └── faculty-data.js                 # Structured dataset of 17 faculty profiles (12 completed Ph.D., 5 Ph.D. Pursuing)
├── assets/
│   ├── css/
│   │   └── style.css                   # Unified design system: :root CSS variables, header/footer, accessibility scaling & WCAG AA high-contrast mode, --shadow-sidebar, compact breadcrumbs, bold nav, mobile drawer & nested submenus
│   ├── js/
│   │   ├── site-components.js          # Loads partials/*.php (including partials/spotlight.php on all 91 pages), resolves sidebars, normalizes .php/.html/extensionless active routes, dispatches pccoe:site-shell-ready
│   │   └── main.js                     # Sticky header, mobile drawer & nested submenu toggles (<1260px), hero slider/swipe, animated counters, font scale & high-contrast controls, reveal observer, back-to-top
│   ├── images/                         # Year-wise & WebP-optimized media: <YYYY>/<section>/, <YYYY-YY>/<section>/, common/<section>/, undated/<section>/ (472 files total: 460 WebP, 11 SVG, 1 PDF poster) + assets/images/README.md
│   ├── pdf/                            # Local department PDFs (160 files: syllabi, timetables, calendars, Kshitij bulletins, BoS/DAB, OPA reports)
│   ├── videos/
│   │   └── common/                     # Local CiESA logo video (ciesa-logo-video.mp4, 3,518,159 bytes)
│   └── vendor/bootstrap/               # Local Bootstrap 5.3.3 CSS & JS bundle
├── DOCS/
│   ├── README.md                       # This developer handover guide
│   └── Civil_Department_Website_Handover.pdf
├── .htaccess                           # Live Apache RewriteRules (1,013 total: 3 dynamic-base + 1,009 1-hop R=301 redirects via %{ENV:BASE} + 1 extensionless internal rewrite) + headers/MIME config
├── _redirects                          # Reference mirror of all 1,010 rules (note: Netlify static hosting does not execute PHP)
└── netlify.toml                        # Legacy Netlify publish configuration (publish = ".")
```

## 2. How to Run Locally

Because the site uses `.php` pages and `assets/js/site-components.js` fetches `partials/*.php`, **do not open files via `file://` and do not use `python -m http.server` alone** (Python's static server serves `.php` as downloads). Run PHP's built-in development server from the repository root:

```bash
php -S localhost:8000
```

Then open `http://localhost:8000/` in your browser.

## 3. Server Requirements (Apache + PHP)

To host the site identically on the FileZilla / Apache production server:
- **PHP**: **PHP 8.x** (tested locally with **PHP 8.3.38 CLI**). Root `*.php` and `partials/*.php` contain plain HTML (`<?` escaped/absent, zero UTF-8 BOM), so no PHP extensions or database are required.
- **Apache HTTP Server 2.4+** with:
  - **`mod_rewrite`** enabled (required for `.htaccess` 1-hop redirects and extensionless URLs like `/about` -> `/about.php`).
  - **`mod_headers`** enabled (for security headers `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and media cache control).
  - **`AllowOverride All`** (or `FileInfo Indexes Options`) on the document root so `.htaccess` is honoured.
- **MIME & Directory defaults** (included in `.htaccess`):
  - `DirectoryIndex index.php index.html`
  - `AddDefaultCharset UTF-8`
  - `AddType image/webp .webp`
- *(Verification note: Apache `httpd` was not installed in the local Windows build environment, so `.htaccess` rules were hand-reviewed and regex-simulated against all rule classes rather than executed inside a live Apache process. Verify `/index.html`, `/aboutus`, `/aboutus.php`, and old image redirects on the live server after upload.)*

## 4. Year-Wise Media & WebP Conversion Rules (`<= 100 KB`)

See [`assets/images/README.md`](../assets/images/README.md) for the complete script and rules:
- **Year-wise layout**:
  - `assets/images/<YYYY>/<section>/` (proven calendar year: `2017`–`2026`)
  - `assets/images/<YYYY-YY>/<section>/` (academic year only: `2019-20` .. `2025-26`)
  - `assets/images/common/<section>/` (permanent assets: logos, icons, faculty/staff/alumni portraits, labs, CoE logos, MoUs, favicons) and `assets/videos/common/` (`ciesa-logo-video.mp4`)
  - `assets/images/undated/<section>/` (events reused across multiple years or without verifiable year evidence)
- **WebP `<= 100 KB` rule**: Every raster image is encoded as `.webp` (`<= 100,000 bytes`, Pillow Lanczos/WebP `q=82..40`, never downscaled below `max(640px, 1440px rendered width)`). Original EXIF/GPS metadata is stripped after extracting any needed date.
- **Exemptions**: `11` vector `.svg` icons, `1` favicon (`assets/images/common/pccoe-favicon.webp`), `1` PDF poster (`assets/images/carousel_new/Kalpataru Poster Clickable.pdf`), and `215` already-compliant `.webp` files (`<= 100 KB`) copied byte-for-byte.
- **How to add an image**: Convert to lowercase hyphenated `.webp` (`<= 100 KB`), place in the matching year/common/undated `<section>/` folder, reference it in `.php`/`.js` with accurate `alt` text, and add a single-hop `301` rule in `.htaccess` (and `_redirects`) if replacing an old path.

## 5. How to Update Shared Elements & Add a Page

| What to update | File to edit |
|---|---|
| Colours, fonts, shadows (`--shadow-sidebar`), contrast tokens | `:root` & `body.contrast-high` in `assets/css/style.css` |
| Header (`calc()` responsive brand sizing), bold nav & submenus | `partials/site-header.php` |
| Shared Spotlight bar across all 91 pages | `partials/spotlight.php` |
| 12 hero slides, metrics, notices, HOD card, facilities, 6 flyers | `index.php` |
| Footer contacts, links, campus map | `partials/site-footer.php` |
| Section sidebar links | `partials/sidebar-*.php` (or top nav in `partials/site-header.php` for `achievements` / `alumni`) |
| Shared video card links | `partials/video-card.php` |
| Faculty profiles (add/edit/remove) | `data/faculty-data.js` |
| Apache URL rewrites, `.html` -> `.php`, 1-hop image redirects | `.htaccess` (and mirror `_redirects`) |

To add a new page: copy `about.php` or `hod-desk.php` to a lowercase root `.php` filename (plain HTML inside, no `<?` tags, no BOM), update `<title>`, `<meta name="description">`, `<nav class="breadcrumbs-nav">`, `<h1 class="page-title">`, `data-pccoe-sidebar`, and add its link in `partials/site-header.php` + `partials/sidebar-*.php`.

## 6. Verification & Rollback Checkpoints

- **Total Media Size Reduction**: Local images shrunk from **`98,960,606` bytes (~94.38 MB)** across `472` files (`86` JPG, `87` PNG, `13` JPEG, `274` WebP, `11` SVG, `1` PDF) to **`23,295,974` bytes (~22.22 MB)** across `472` files (`460` WebP, `11` SVG, `1` PDF) — a **76.5% reduction**, with all `161` PDFs and `1` video (`3,518,159` bytes) verified byte-identical by SHA-256.
- **4 Hero WebP Exceptions Over 100 KB**:
  All 4 exceptions are full-width `1440px` home hero banners that could not fit `<= 100,000` bytes at `quality >= 40` without downscaling below their `1440px` rendered-width floor (`1379px` native width for slide 10):

  | Path | Size | Reason |
  |---|---|---|
  | `assets/images/2025-26/hero/hero-civil-03-higher-studies-2025-26.webp` | `133,892` B (`130.8 KB`) | `1536x1024 -> 1440x960`; reached `q=40` at `1440px` rendered-width floor (`SSIM 0.9501`) |
  | `assets/images/undated/hero/hero-civil-06-fdp-pedagogical-innovations.webp` | `122,488` B (`119.6 KB`) | `1600x927 -> 1440x834`; reached `q=40` at `1440px` rendered-width floor (`SSIM 0.9142`) |
  | `assets/images/undated/hero/hero-civil-07-majhi-vasundhara-competition.webp` | `107,010` B (`104.5 KB`) | `4032x2268 -> 1440x810`; reached `q=40` at `1440px` rendered-width floor (`SSIM 0.9139`) |
  | `assets/images/undated/hero/hero-civil-10-art-of-surveying-practical.webp` | `134,760` B (`131.6 KB`) | `1379x622` native width (`< 1440px`); reached `q=40` without shrinking below floor (`SSIM 0.9459`) |

- **Redirects**: `.htaccess` carries **1,013** `RewriteRule`s (**3** dynamic `%{ENV:BASE}` rules, **95** legacy `/pages/.../*.php`, **91** `/X.html -> /X.php`, **822** direct 1-hop media redirects, **1** guarded extensionless rewrite `^([^/.]+)$ $1.php` using `%{REQUEST_FILENAME}.php -f`, **1** trailing-slash `301` using `%{ENV:BASE}$1`), working identically at domain root `/` or any subfolder (`/civil-new/`), mirrored in `_redirects` (**1,010** rules), with **0 chains** and **0 missing targets**.
- **Rollback Tags**: `before-php-year-webp` (`b943865`, pre-PHP/year-wise/WebP static site), `before-asset-update` (`7c5811f`), `before-mayur-design` (`d9fd063`), `before-final-push` (`18a66ec`).

## 7. Remaining Items for the Department

### 7.1 Fourteen Local PDFs >= 10 MB (Compress or Re-Host)
*(No video exceeds 50 MB; only `assets/videos/common/ciesa-logo-video.mp4` at 3.36 MB is stored locally.)*

| Priority | File Path | Size | Note |
|---|---|---|---|
| 1 | `assets/pdf/bulletin/Kshitij 2025-26 SEM 1.pdf` | **82.84 MB** | Largest file; compress (`< 15 MB`) or re-host externally first |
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

### 7.2 Unavailable Official Documents (`civil.pccoepune.com` HTTP 404; Absent from Source Export)
- `industry-mou.php`: **7** `MOULogos/*.webp` partner logos (`iirs.webp`, `igs.webp`, `icilm.webp`, `bai.webp`, `shirke.webp`, `eca.webp`, `pcerf.webp`) are missing on `civil.pccoepune.com` and omitted (17 partner logos remain active on `mou.php`).
- `ongoing-research.php`, `research-development.php`, `research-team.php`: **`Group3.pdf`**, **`Group4.pdf`**, **`Group7.pdf`**, **`Group10.pdf`** (`Modal3`, `Modal4`, `Modal7`, `Modal10`) display *"Document unavailable on official site."*
- `spardha-event-calendar.php`: **`mes-sem2-event-calendar-2025-26.pdf`** and **`mes-sem1-event-calendar-2024-25.pdf`** display *"(PDF unavailable on official site)"*.
- `downloads.php`: **`Academic-Calendar-SY-B-Tech-2024-25-sem-I.pdf`** displays *"(PDF unavailable on official site)"*.
- `timetables.php`: **`Syllabus booklet of SY B Tech (Civil)_22Oct 2021 Final(R1)-min.pdf`** displays *"(PDF unavailable on official site)"*.

### 7.3 Ten Google Drive Video Iframes Needing Re-Share or YouTube Re-Upload
All 10 embedded Google Drive preview videos return HTTP errors on `drive.google.com` and were not present in the local export:

| Page | Google Drive File ID | HTTP Status |
|---|---|---|
| `dept-video.php` | `1mkH533TlUMIRbm5HWeOddts-yLXTjrXs` | `404` |
| `lab-videos.php` | `1Wv_mENS0DnIIr2xYEhS8FSQK5rUD9Oig` | `404` |
| `lab-videos.php` | `1WZMHSxHk3WmE6G3bMiYQlUCmUzSprKEc` | `404` |
| `lab-videos.php` | `1wJFQWkAeuDF8ne6eSrP4CxRRO9_zGnLw` | `404` |
| `student-review.php` | `1PcxHZqgbTVyv7ilGTT2APw2UrAIQSbj4` | `401` |
| `student-review.php` | `15sJNE_PeORzI2La4T7NJFa1x8blDyVCh` | `404` |
| `student-review.php` | `1if7-bCr2FUzPC4EwT4axX49jFzK-Vsqo` | `404` |
| `student-review.php` | `1SkqZIPsiAZs7GR8YM9r5Pqzwhoqc_C5B` | `404` |
| `student-testimonial.php` | `167hfG77OZep1Cp3b3zSo6Sc-e94yxIrg` | `404` |
| `student-testimonial.php` | `122gzvorn1erg0XwcdplNfgbZhfsrY-Fr` | `404` |

### 7.4 External Third-Party Paper Link
- `research-development.php` (Serial No. 11 — Purohit, Chaudhari & Saraswat, 2023): Keeps external link `https://wjaets.com/sites/default/files/WJAETS-2023-0122.pdf` pending third-party publication/licence confirmation before mirroring locally.
