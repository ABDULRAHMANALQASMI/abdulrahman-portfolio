# AQ — Abdulrahman Al-Qasmi

A bilingual Arabic/English portfolio focused on operations, data, and digital projects. The scientific background, current mud logging role, 21 certificate previews and original visual archive remain available.

## AQ Motion 2027 (V7)

A complete spatial-glass redesign with cinematic dark appearance, floating navigation, responsive project showcases, lightweight perspective and pointer motion, scroll progress, an accessible independent motion toggle and reduced-motion support. All original files, certificates, projects and CVs are preserved.

## AQ 2027 (V6)

A refined editorial layout puts two original digital tools first, improves the bilingual visual hierarchy and adds Huawei ICT Academy’s Overview of AI completion certificate (6 December 2026, verification code and QR withheld). All previous portfolio images, certificates and CV history remain preserved.

## Preview

| Arabic — desktop                                          | English — desktop                                          |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| ![Arabic desktop](docs/previews/portfolio-ar-desktop.png) | ![English desktop](docs/previews/portfolio-en-desktop.png) |

| Arabic — mobile                                         | English — mobile                                         |
| ------------------------------------------------------- | -------------------------------------------------------- |
| ![Arabic mobile](docs/previews/portfolio-ar-mobile.png) | ![English mobile](docs/previews/portfolio-en-mobile.png) |

## Local development

Node.js 22.18+ is recommended (native TypeScript support is used only by the CV generator).

```sh
npm ci
npm run dev
```

Arabic is the initial language. The switch updates document language, text direction and a shareable `?lang=en` / `?lang=ar` URL. An explicit URL choice takes priority over the saved preference. Fonts are served locally.

## Production build and tests

```sh
npm run verify
npm run typecheck
NEXT_PUBLIC_BASE_PATH=/abdulrahman-portfolio npm run build
npx playwright install chromium
npm test
```

The test server mounts `out/` at `/abdulrahman-portfolio/`, matching GitHub Pages rather than testing only the root URL. Eleven browser tests cover both languages at 320, 390, 768 and 1440 pixels, images, certificate search/filtering, keyboard focus, modal dismissal, CV downloads, mobile menu, reduced motion and automated WCAG A/AA checks. Automated checks do not replace a full assistive-technology audit.

To use an existing Chrome installation on macOS:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' npm test
```

`NEXT_PUBLIC_BASE_PATH` is the single source for framework bundles, image URLs and document links. It defaults to the repository name in GitHub Actions and to the root during local development.

## CVs and source records

- Current: `public/documents/Abdulrahman_AlQasmi_CV_AR.pdf` and `Abdulrahman_AlQasmi_CV_EN.pdf`.
- Printable HTML versions are alongside the PDFs, with embedded fonts.
- Original CVs are preserved byte-for-byte in `public/documents/originals/`.
- [Content provenance and editorial decisions](docs/source-records/README.md).

Regenerate with `npm run cv:build` after installing the Playwright browser. The generator checks for content overflowing into the footer. Review every page after changes. CV previews are in `docs/previews/`.

## GitHub Pages

Expected site address: <https://abdulrahmanalqasmi.github.io/abdulrahman-portfolio/>.

The original build succeeded; the first deployment failed with `404 Not Found` because Pages was not enabled. The second attempt of run [43774747110](https://github.com/ABDULRAHMANALQASMI/abdulrahman-portfolio/actions/runs/43774747110) successfully deployed. The old failure is historical, not an ongoing compilation error.

In **Settings → Pages**, keep **Source: GitHub Actions**. Pull requests run validation only. Merging to `main` runs the same checks, configures Pages, uploads `out/` and deploys through the `github-pages` environment. If Pages is disabled again, enable it in repository settings; the workflow does not attempt to grant itself repository administration permission.

## Accessibility and privacy

Semantic sections, visible keyboard focus, skip navigation, native modal dialog with contained focus and focus restoration, localized labels, sufficient text contrast and reduced-motion support are included. All content is visible without scroll animations. Confidential wellsite information, IDs and sensitive certificate previews remain excluded. Contact links are direct email, telephone and LinkedIn links; no contact form or tracking service is used.
