# mgo-overseas

Static site for MGO Overseas LLC (www.mgo-overseas.com), deployed by Vercel from `main`.

## Layout

- `*.html`: one file per page, plain HTML with no build step.
- `assets/css/site.css`: all styles. Color tokens and the spacing scale are at the top.
- `assets/js/main.js`: mobile menu, footer year and the section fade-in. The site works without it.
- `assets/img`, `assets/fonts`: optimized images (WebP) and Poppins 400/600.
- `vercel.json`: security headers and redirects for removed template pages.
- `images/`: legacy image files kept so outside links to them keep working. New pages do not use them.

## Rules

- Colors: `--brand` #5d7aa4 only for large areas and text 24px or larger. Buttons, links and white body text sit on `--brand-strong` #4a6690 or `--navy` #12324d. `--accent` #ffca56 is never text on white.
- One `h1` per page, sentence-case headings, a unique title and meta description per page.
- Animation: section fade-in once (500 ms), hover and focus 150 ms, nothing that loops or auto-rotates. Everything respects `prefers-reduced-motion`.
- Product data comes from current data sheets and is labeled as typical values. Do not publish a number without its sheet.
- Do not add third-party scripts without updating `privacy.html` and the CSP in `vercel.json`.
- Keep design source files (PSD, AI) out of this repository; Vercel publishes everything here.

## Before publishing a legal page

`privacy.html` carries `noindex` and a draft comment until counsel reviews it.
