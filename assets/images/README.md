# `assets/images/` — Media Organization & WebP Rules

All images on the **Department of Civil Engineering, PCCOE Pune** website are organized **year-wise** and converted to **WebP (`<= 100 KB`)** to keep pages fast and lightweight on the Apache/PHP server.

## 1. Folder Structure

```text
assets/images/
├── <YYYY>/                 # Calendar year proven by page text/caption, filename, data, heading, or original EXIF (2017–2026)
│   └── <section>/
├── <YYYY-YY>/              # Academic year when only academic year is proven (e.g. 2019-20 .. 2025-26)
│   └── <section>/
├── common/                 # Permanent assets not tied to a single year (logos, icons, faculty/staff/alumni portraits, labs, CoE logos, MoUs, favicons)
│   └── <section>/
└── undated/                # Event-type images reused across multiple years or without verifiable year evidence
    └── <section>/
```

- **Note on PDFs**: `assets/images/carousel_new/Kalpataru Poster Clickable.pdf` remains in place so existing poster links never break.

## 2. Format, Exemptions & Size Limit (`<= 100,000 bytes`)

- **Raster images**: All `.jpg`, `.jpeg`, `.png`, `.gif`, and oversized `.webp` images must be saved as **`.webp`** at **`<= 100,000 bytes` (~97.7 KB)**.
- **Exemptions**:
  - **SVGs** (`assets/images/common/icons/*.svg`): Kept as vector SVG.
  - **Favicon** (`assets/images/common/pccoe-favicon.webp`, `50,924` bytes): Kept byte-for-byte for `<link rel="icon">` compatibility.
  - **Already-compliant WebPs (`<= 100 KB`)**: Kept byte-for-byte without a second lossy pass.
  - **Current exceptions (`> 100 KB` hero banners)**: `4` wide home-page hero slides (`hero-civil-03`, `06`, `07`, `10`, between `107 KB` and `134.8 KB`) hit their `1379px–1440px` rendered-width floor at quality `40` and were preserved above 100 KB to avoid blurring.
- **Filenames**: Lowercase letters, digits, and single hyphens only (`a-z`, `0-9`, `-`). Avoid spaces, uppercase letters, underscores, and special characters.

## 3. How to Convert & Add a New Image

1. **Choose the folder**:
   - Place year-specific events/notices/toppers under `assets/images/<year>/<section>/` (or `assets/images/<YYYY-YY>/<section>/`).
   - Place permanent assets (faculty portraits, lab photos, logos) under `assets/images/common/<section>/`.
   - Use lowercase hyphenated names matching the subject (e.g., `workshop-bim-2026-01.webp`).
2. **Convert to WebP (`<= 100 KB`) using Python + Pillow** (record any year from EXIF `DateTimeOriginal` *before* stripping metadata):
   ```python
   from pathlib import Path
   from PIL import Image, ImageOps

   src = Path("input.jpg")
   dst = Path("assets/images/2026/events/workshop-bim-2026-01.webp")
   dst.parent.mkdir(parents=True, exist_ok=True)

   im = ImageOps.exif_transpose(Image.open(src))
   if im.mode not in ("RGB", "RGBA"):
       im = im.convert("RGBA" if "A" in im.getbands() else "RGB")

   floor_long_side = 640  # Never downscale below rendered 1440px display width or 640px
   scale = 1.0
   saved = False
   while True:
       w, h = int(round(im.width * scale)), int(round(im.height * scale))
       candidate = im if scale == 1.0 else im.resize((w, h), Image.Resampling.LANCZOS)
       for q in range(82, 39, -4):
           candidate.save(dst, "WEBP", quality=q, method=6)  # strips EXIF/GPS automatically
           if dst.stat().st_size <= 100_000:
               saved = True
               break
       if saved or max(int(round(im.width * (scale - 0.1))), int(round(im.height * (scale - 0.1)))) < floor_long_side:
           break
       scale -= 0.1
   ```
   For logos or sharp flat graphics, test `lossless=True` first; if larger than `100 KB`, use lossy encoding with `alpha_quality=95`.
3. **Update references & redirects**:
   - Link the new `.webp` path in the `.php` page (or `data/faculty-data.js`) with accurate `alt` text.
   - If replacing an older filename or extension, add a single-hop `301` `RewriteRule` in `.htaccess` (and mirror it in `_redirects`).
4. **Verify**: Start `php -S localhost:8000` and inspect the page at `360px` and `1440px`.
