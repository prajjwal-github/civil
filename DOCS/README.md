# Department of Civil Engineering – PCCOE Pune (Developer Handover)

Static website for the **Department of Civil Engineering, Pimpri Chinchwad College of Engineering (PCCOE), Pune**, built on the unified PCCOE portal design system using **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and Font Awesome** (zero PHP, zero frameworks, zero build step).

## 1. Folder Structure

```text
civil/
├── index.html                          # 2-column portal home (shared spotlight, 12-slide uncropped hero, 4 metric cards, Department Portal, Video Section, announcements, HOD card, Important Links, 11 Major Facilities, 6 Flyers, 10 Kshitij bulletins, 3 Testimonials)
├── *.html                              # 90 inner pages (91 root HTML pages total, lowercase filenames)
├── partials/                           # 17 shared HTML fragments loaded via assets/js/site-components.js
│   ├── site-header.html                # Top utility strip, brand header ("NBA Accredited", "NAAC Accredited with 'A' Grade"), sticky gold-lined 12-item bold navigation bar with nested submenus & mobile drawer
│   ├── spotlight.html                  # Shared Spotlight marquee bar rendered below header on all 91 pages
│   ├── site-footer.html                # 4-column master footer, campus map embed, legal strip, back-to-top button
│   ├── video-card.html                 # Department Video card with links to video pages
│   └── sidebar-*.html                  # 13 custom section sidebars (about, people, academics, mtech, phd, research, students, events, coe-3d, coe-weather, coe-bridgestone, iirs, videos); achievements & alumni sidebars auto-generate from the top navigation
├── data/
│   └── faculty-data.js                 # Structured dataset of 17 faculty profiles (12 completed Ph.D., 5 Ph.D. Pursuing)
├── assets/
│   ├── css/
│   │   └── style.css                   # Unified design system: :root CSS variables, header/footer, accessibility scaling & WCAG AA high-contrast mode, --shadow-sidebar, compact breadcrumbs, bold nav, mobile drawer & nested submenus
│   ├── js/
│   │   ├── site-components.js          # Loads partials/ (including partials/spotlight.html on all 91 pages), resolves sidebars, highlights active links, dispatches pccoe:site-shell-ready
│   │   └── main.js                     # Sticky header, mobile drawer & nested submenu toggles (<1260px), hero slider/swipe, animated counters, font scale & high-contrast controls, reveal observer, back-to-top
│   ├── images/                         # Local department photos, equipment photos, flyers, faculty portraits & logos (472 files, lowercase hyphenated filenames)
│   ├── pdf/                            # Local department PDFs (160 files: syllabi, timetables, calendars, Kshitij bulletins, BoS/DAB, OPA reports)
│   ├── videos/                         # Local CiESA logo video (ciesa-logo-video.mp4, 3.36 MB)
│   └── vendor/bootstrap/               # Local Bootstrap 5.3.3 CSS & JS bundle
├── DOCS/
│   ├── README.md                       # This developer handover guide
│   └── Civil_Department_Website_Handover.pdf
├── _redirects                          # Netlify 301 redirects (447 rules: 96 legacy .php routes + 351 renamed image URLs)
└── netlify.toml                        # Netlify publish configuration (publish = ".")
```

## 2. How to Run Locally

Because `assets/js/site-components.js` fetches `partials/*.html`, **do not open `.html` files directly via `file://` (double-clicking)**. Run a local static web server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## 3. Asset Folder & Naming Rules

### Asset Folder Rules
- **All website media must stay local** inside `assets/images/`, `assets/pdf/`, or `assets/videos/`. Never reference assets from `civil.pccoepune.com`, `www.pccoepune.com`, or third-party CDNs for department media.
- Organize files cleanly by purpose inside lowercase folders:
  - `assets/images/hero/` (home slider photos; keep low-resolution flyers out of the hero)
  - `assets/images/faculty/`, `assets/images/admin-staff/`, `assets/images/toppers/`, `assets/images/university-rank-holders/`
  - `assets/images/laboratories/`, `assets/images/facilities/`, `assets/images/mou-logos/`, `assets/images/placement-logos/`, `assets/images/books-published/`
  - `assets/images/events/`, `assets/images/technical-events/`, `assets/images/competitions/`, `assets/images/industrial-visits/`, `assets/images/nss/`, `assets/images/sthaptya/`, `assets/images/sig/`, `assets/images/highlights/`
  - `assets/images/3dprinting/`, `assets/images/weather-station/`, `assets/images/bridgestone/`, `assets/images/testimonial/`, `assets/images/social-icons/`, `assets/images/mtech-iii/`
  - `assets/pdf/` (syllabi, timetables, academic calendars, bulletins, project reports, OPA) and `assets/videos/` (local MP4 videos `<= 50 MB`)

### Image Naming Rules
- Use **lowercase letters, digits, and single hyphens only** (`a-z`, `0-9`, `-`). Keep the original file extension lowercase (`.webp`, `.png`, `.jpg`, `.jpeg`).
- **No spaces, no uppercase characters, no underscores, no parentheses or `&` symbols.**
- Name each image descriptively after its subject on the page or data record:
  - **Faculty / staff / toppers**: `faculty-<name>.webp`, `admin-staff-<name>.webp`, `be-topper-<name>.webp`, `rank-holder-<name>.webp`
  - **Hero / sequences / workshops**: `hero-civil-01.webp`, `industrial-visit-01.webp`, `<page-name>-01.webp` (two-digit numbering)
- **Alt text**: Every content `<img>` must have accurate, descriptive `alt` text matching the person or activity shown on the page or in `data/faculty-data.js`. Use `alt=""` with `aria-hidden="true"` only for decorative images.

### How to Add or Replace an Image
1. Save the optimized image using lowercase-hyphen naming (e.g., `assets/images/events/workshop-gis-2026-01.webp`) in the matching `assets/images/` subfolder.
2. Reference it with a clean relative path (`assets/images/events/workshop-gis-2026-01.webp`), exact case matching on disk, and meaningful `alt="..."` text (add `loading="lazy"` below the fold).
3. If renaming or replacing an existing image URL that was already published, append a `301` redirect rule to `_redirects`:
   ```text
   /assets/images/old/Old_Name.webp  /assets/images/new/new-name.webp  301
   ```
4. Verify locally via `python -m http.server 8000` at `360px` and `1440px` (HTTP 200, `naturalWidth > 0`, zero horizontal overflow).

## 4. How to Update Shared Elements & Add a Page

| What to update | File to edit |
|---|---|
| Colours, fonts, shadows (`--shadow-sidebar`), contrast tokens | `:root` & `body.contrast-high` in `assets/css/style.css` |
| Header (`calc()` responsive brand sizing), bold nav & submenus | `partials/site-header.html` |
| Shared Spotlight bar across all 91 pages | `partials/spotlight.html` |
| 12 hero slides, metrics, notices, HOD card, facilities, 6 flyers | `index.html` |
| Footer contacts, links, campus map | `partials/site-footer.html` |
| Section sidebar links | `partials/sidebar-*.html` (or top nav in `partials/site-header.html` for `achievements` / `alumni`) |
| Shared video card links | `partials/video-card.html` |
| Faculty profiles (add/edit/remove) | `data/faculty-data.js` |
| Inner page body content | Between `<!-- ===== PAGE CONTENT START ===== -->` and `<!-- ===== PAGE CONTENT END ===== -->` in the root `.html` file |

To add a new page: copy `about.html` or `hod-desk.html` to a lowercase root `.html` filename, update `<title>`, `<meta name="description">`, `<nav class="breadcrumbs-nav">`, `<h1 class="page-title">`, `data-pccoe-sidebar`, and add its link in `partials/site-header.html` + `partials/sidebar-*.html` (`partials/spotlight.html` is injected automatically by `assets/js/site-components.js`).

## 5. How to Deploy on Netlify

The live site at `https://civilpccoepune.netlify.app/` is linked to GitHub repository `prajjwal-github/civil`:

1. Log in to [Netlify](https://app.netlify.com/) -> **Add new site -> Import an existing project -> Deploy with GitHub** -> select **`prajjwal-github/civil`**.
2. Settings from `netlify.toml`: Branch **`main`**, Build command *(empty)*, Publish directory **`.`**.
3. Netlify serves extensionless URLs and enforces all **447** HTTP `301` redirect rules in `_redirects` (**96** legacy `.php` routes + **351** renamed image paths).

## 6. Verification & Rollback Checkpoints

- **UI & Contrast Alignment**: Department pill `+1px` / college name `-1px` (`calc(...)`), shared Spotlight (`partials/spotlight.html`) injected once on all 91 pages, bold `.nav-link-btn` (`700`) fitting on one row at `1280px`/`1366px`/`1536px`/`1440px`, compact breadcrumbs (`0.75rem`, `6px` gap, `8px` bottom margin), `--shadow-sidebar` (`0 1px 4px rgba(4, 40, 71, 0.12)`) on every sidebar card, and WCAG AA contrast (`>= 4.80:1` normal mode; `>= 4.80:1`–`17.51:1` high-contrast mode).
- **Local & Live Verification**:
  - **Local (`91` pages × `360px`, `768px`, `1440px` = `273` checks)**: `0` horizontal overflow failures, `0` broken visible images, `0` Spotlight/breadcrumb/sidebar-shadow failures, `430` referenced images / `131` PDFs / `1` video HTTP `200`, `351/351` image redirect targets HTTP `200`, `349` images renamed (including `78` people photos mapped from records), `379` `alt` attributes fixed. Zero unexpected text/link diffs vs `main`.
  - **Live (`https://civilpccoepune.netlify.app/`)**: Verified at `1440px` and `360px` on Home (header sizing, 12-item weight-`700` single-row desktop nav & mobile drawer), 5 inner pages (`about`, `hod-desk`, `mtech`, `contact`, `iirs-about`), `faculty` (`17/17/17`, `12` Ph.D.), `rank-holders` (`46` images, `0` broken), Centre of Excellence (`3d-printing-home`), **12** old image URL `301` redirects, and **3** legacy `.php` `301` redirects (`0` overflow, `0` broken images, `0` local HTTP/console/page errors). Remaining 82 live routes and 339 image redirects were verified locally prior to merge.
- **Rollback Tags**: `before-asset-update` (`7c5811f`), `before-mayur-design` (`d9fd063`), `before-final-push` (`18a66ec`).

## 7. Remaining Items for the Department

### 7.1 Fourteen Local PDFs >= 10 MB (Compress or Re-Host)
*(No video exceeds 50 MB; only `assets/videos/ciesa-logo-video.mp4` at 3.36 MB is stored locally.)*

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
- `industry-mou.html`: **7** `MOULogos/*.webp` partner logos (`iirs.webp`, `igs.webp`, `icilm.webp`, `bai.webp`, `shirke.webp`, `eca.webp`, `pcerf.webp`) are missing on `civil.pccoepune.com` and omitted (17 partner `.png` logos remain active on `mou.html`).
- `ongoing-research.html`, `research-development.html`, `research-team.html`: **`Group3.pdf`**, **`Group4.pdf`**, **`Group7.pdf`**, **`Group10.pdf`** (`Modal3`, `Modal4`, `Modal7`, `Modal10`) display *"Document unavailable on official site."*
- `spardha-event-calendar.html`: **`mes-sem2-event-calendar-2025-26.pdf`** and **`mes-sem1-event-calendar-2024-25.pdf`** display *"(PDF unavailable on official site)"*.
- `downloads.html`: **`Academic-Calendar-SY-B-Tech-2024-25-sem-I.pdf`** displays *"(PDF unavailable on official site)"*.
- `timetables.html`: **`Syllabus booklet of SY B Tech (Civil)_22Oct 2021 Final(R1)-min.pdf`** displays *"(PDF unavailable on official site)"*.

### 7.3 Ten Google Drive Video Iframes Needing Re-Share or YouTube Re-Upload
All 10 embedded Google Drive preview videos return HTTP errors on `drive.google.com` and were not present in the local export:

| Page | Google Drive File ID | HTTP Status |
|---|---|---|
| `dept-video.html` | `1mkH533TlUMIRbm5HWeOddts-yLXTjrXs` | `404` |
| `lab-videos.html` | `1Wv_mENS0DnIIr2xYEhS8FSQK5rUD9Oig` | `404` |
| `lab-videos.html` | `1WZMHSxHk3WmE6G3bMiYQlUCmUzSprKEc` | `404` |
| `lab-videos.html` | `1wJFQWkAeuDF8ne6eSrP4CxRRO9_zGnLw` | `404` |
| `student-review.html` | `1PcxHZqgbTVyv7ilGTT2APw2UrAIQSbj4` | `401` |
| `student-review.html` | `15sJNE_PeORzI2La4T7NJFa1x8blDyVCh` | `404` |
| `student-review.html` | `1if7-bCr2FUzPC4EwT4axX49jFzK-Vsqo` | `404` |
| `student-review.html` | `1SkqZIPsiAZs7GR8YM9r5Pqzwhoqc_C5B` | `404` |
| `student-testimonial.html` | `167hfG77OZep1Cp3b3zSo6Sc-e94yxIrg` | `404` |
| `student-testimonial.html` | `122gzvorn1erg0XwcdplNfgbZhfsrY-Fr` | `404` |

### 7.4 External Third-Party Paper Link
- `research-development.html` (line 1195, Serial No. 11 — Purohit, Chaudhari & Saraswat, 2023): Keeps external link `https://wjaets.com/sites/default/files/WJAETS-2023-0122.pdf` pending third-party publication/licence confirmation before mirroring locally.
