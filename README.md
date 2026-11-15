# AQ. Portfolio — V4 Complete Professional Edition

**Abdulrahman Mohammed Al-Qasmi / عبدالرحمن محمد القاسمي**

A responsive bilingual personal portfolio, developed in Next.js 15, React 19 and TypeScript. Dark-charcoal / champagne identity, accessible Arabic and English, a curated certificate directory, original photographs and **two downloadable A4 CV PDFs**.

## تشغيل المشروع على MacBook / Run locally

1. Install the **Node.js LTS** version (Node 22 recommended): https://nodejs.org/
2. Open this folder (containing `package.json`) in VS Code.
3. In VS Code choose **Terminal → New Terminal**.
4. Run:

```bash
npm install
npm run verify
npm run dev
```

5. Open **http://localhost:3000**.

Click **عربي / EN** to switch the site language and direction. The selected language is saved in the browser.

### Test a production export

```bash
npm run typecheck
npm run build
```

Next.js creates an `out/` folder for a fully static website. The site does not need server-side rendering, a database or API keys. A Node.js internet connection is needed the first time for installing dependencies; the online Google font has system font fallbacks.

## GitHub Pages — النشر

1. Create a **public** GitHub repository (example: `abdulrahman-portfolio`).
2. Upload **the contents of this folder**, including the hidden `.github/` directory, into the repository root. Do not upload the ZIP as a single file.
3. In GitHub, open **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. Push code to the **main** branch, or open **Actions → Deploy AQ Portfolio to GitHub Pages → Run workflow**.
5. Once the deployment succeeds, the site will be at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The GitHub Actions workflow automatically selects the correct base path for both normal repositories and `USERNAME.github.io` repositories, checks assets, runs TypeScript verification and exports the static site.

> **Important:** The installation and Next.js production build could not be run in the creation environment due to restricted npm registry connectivity. Source syntax, linked assets, PDF integrity and static CSS layouts were checked independently. Run the two build commands above before the public deployment; fix any errors that appear rather than assuming the build is guaranteed.

## File map / تنظيم الملفات

```text
src/app/                  Next.js app, metadata, global CSS, AQ favicon
src/components/Portfolio.tsx  Responsive, interactive site components
src/data/portfolio.ts     Bilingual content + selected credential data
public/images/            Original supplied portraits / brand material
public/certificates/      Curated preview images (not original PDFs)
public/documents/         Abdulrahman_AlQasmi_CV_AR.pdf
                          Abdulrahman_AlQasmi_CV_EN.pdf
scripts/verify-assets.mjs Automatic public asset + privacy checks
.github/workflows/        GitHub Pages continuous deployment
```

## Certificate safety

This repository **intentionally excludes**:
- The medical/insurance cash form from the uploaded archive.
- The HSE passport PDF/preview that contains personal ID, QR code and verification information.
- Original certificate PDFs and the four source CVs.
- Private oilfield data, client records and fictional case studies.

The public website displays **20 vetted certificate/participation preview images** with readable bilingual titles and category filters. Note that many of these items represent activities or recognition rather than professional licences; the text distinguishes them.

## Content and editorial accuracy

- CV data is based on the **four supplied source PDFs**.
- The Nizwa Energy start date is **July 2026**, as directly confirmed by the owner (some source CVs show June 2026).
- Public contact details: `alqasimi68@gmail.com`, `+968 9404 2762`, `linkedin.com/in/abdulrahman-alqasmi/`.
- No GitHub account URL was invented.
- The original upload had empty geology / GIS / design case-study folders. This edition only displays supplied personal identity imagery and photographs. Add additional verified, permission-cleared projects later in `src/data/portfolio.ts` and `public/images/`.

## Accessibility / التوافق

- `dir="rtl"` and language labels switch with Arabic/English.
- Keyboard-accessible menus, filter controls, image previews; Escape to close modal.
- Reduced-motion preferences respected.
- Responsive CSS at 1350px, 1050px, 760px and 480px.
- Native `mailto:`, `tel:` and external LinkedIn links.
- Preview thumbnails rather than loading entire PDF documents.

## Notes

Avoid committing private CV drafts, confidential geological reports, ID cards or sensitive personal files to a public repository. If changes are needed, edit `src/data/portfolio.ts`, `src/components/Portfolio.tsx` and `src/app/globals.css`.
