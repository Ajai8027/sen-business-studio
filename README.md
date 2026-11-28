# Sen Business Studio — responsive landing page

A clean, dependency-free static website for Sen Business Studio. The project is written as semantic HTML5, one organised external stylesheet and one small vanilla JavaScript file. Open `index.html` directly from the file system or upload the folder to any static host — both work without a build step, a server-side language or an internet connection.

## Quick start

1. Open `index.html` in a modern browser.
2. That is all. There is no `npm install`, no build command and no API configuration.

For local HTTP preview, run any static file server from this folder, for example:

```bash
python -m http.server 4174
```

Then visit `http://localhost:4174/index.html`.

## Project structure

```text
.
├── index.html                  self-contained offline build; CSS, JS and images embedded
├── styles.css                  external stylesheet, organised mobile-first
├── app.js                      small vanilla script for menu and form behaviour
├── favicon.svg                 local brand favicon
├── assets/                     supplied WebP hero, SVG logo and service icons
├── offline/                    mirrored CSS/JS/assets copy; intentionally has no index.html
├── evidence/                   screenshots and machine-readable verification results
│   ├── screenshots/
│   └── final-verification.json
├── 01 - OPEN LIVE WEBSITE.txt   Drive shortcut text with the live Vercel URL
├── 01 - OPEN LIVE WEBSITE QR.png QR shortcut for phone viewing
├── README.md
├── ACCEPTANCE_TEST_LOG.csv
├── COMPLETION_NOTE.txt
└── .gitignore
```

`index.html` is the single entry point for the whole project. It is self-contained: CSS, JavaScript and all five images are embedded, so one file renders the complete site from `file://`, a web server or a phone browser. `styles.css`, `app.js` and `assets/` remain as readable source files; after editing them, regenerate the single-file `index.html`.

## How the code is organised

### `index.html`

- Self-contained offline build: one `<style>` block, one `<script>` block and six base64 data URIs; no external file requests and no `style=` attributes.
- Semantic landmarks: `header`, `nav`, `main`, `section` and `footer`.
- One `h1`, four `h2` section headings and `h3` headings inside sections.
- Approved brand copy used verbatim.
- Descriptive alt text on the logo and hero image; `alt=""` on decorative service icons.
- Intrinsic image dimensions to reduce layout shift.
- Labels, `aria-invalid`, `aria-describedby`, `role="alert"` and `role="status"` on form elements.
- Native `<details>`/`<summary>` elements for the FAQ, so no extra JavaScript is needed there.
- The mobile navigation is a real `<nav>` controlled by a `<button>` with `aria-expanded` and `aria-controls`.

### `styles.css` (readable source)

Organised in clearly labelled sections: design tokens, reset/base, shared helpers, header, hero, services, process, form, FAQ/footer, then larger-screen breakpoints. It uses the supplied palette and Arial/Helvetica/sans-serif stack, a 1260px content width, 20px mobile padding, 30–80px section spacing, visible focus outlines and a reduced-motion media query. There are no inline `style=` attributes.

Breakpoints: 640px (two service columns), 768px (hero and process grids), 769px (desktop navigation), 900px (two-column form and FAQ), 1024px (three service columns and larger spacing), with a small-screen adjustment below 380px.

### `app.js` (readable source)

A readable, commented vanilla script in two parts:

- **Mobile menu:** toggles the menu, sets `aria-expanded` and the button label, moves focus to the first link on open, closes on Escape or link activation, returns focus to the button on Escape, and closes automatically at desktop widths.
- **Registration form:** validates full name (2–80 characters), work email format, business-focus selection and consent; shows visible field errors; sets `aria-invalid`; focuses the first invalid field; prevents page reload; shows the approved success message after a valid submission; and clears all fields.

The form makes no `fetch`, `XMLHttpRequest` or third-party requests, and it never logs personal data to the console. Testing used only fictional details.

## Verification

Actual results are in `ACCEPTANCE_TEST_LOG.csv`, `evidence/final-verification.json`, `evidence/single-file-offline-check.json` and `evidence/single-file-performance.json`; full-page screenshots are in `evidence/screenshots/`.

- The self-contained `index.html` was opened from `file://` in Microsoft Edge 158 at 320, 375, 390, 768, 1024, 1200 and 1440px: embedded CSS/JS/images applied, all five images loaded, zero external requests, no horizontal overflow, no console errors, no failed requests and no `style=` attributes (`evidence/single-file-offline-check.json`).
- The earlier external-file build was also checked over local HTTP at the same widths (`evidence/final-verification.json`).
- Navigation anchors, keyboard mobile menu, blank/invalid/valid form flows, focus handling and field clearing all passed on the single-file build.
- The hero WebP was re-encoded from the supplied PNG with its alpha channel preserved, removing the black corner wedges created by the earlier conversion. The rendered hero element contained zero dark pixels at 320, 768 and 1440px (`evidence/hero-image-check.json`).
- **Measured performance:** Windows 11 desktop, headless Edge 158, Slow 4G emulation (1.6 Mbps down, 750 Kbps up, 150 ms RTT), cache disabled. Three runs: 514, 465 and 466 ms; **median load 466 ms**, about 59 KB transferred. This is below the 2-second target in that environment.
- **Not tested:** Chrome, Firefox and Safari were not run; they are marked `NOT_TESTED` in the log. No manual screen-reader session was performed; accessibility checks were programmatic/structural.

The supplied PNG design references could not be displayed in the development environment. Layout, colours, spacing and copy follow `CONTENT_AND_DESIGN.md`, the written brief and the supplied SVG/WebP assets; a pixel-level visual comparison is not claimed.

## Deployment and submission handoff

The site is published:

- GitHub: `https://github.com/Ajai8027/sen-business-studio` (public repository, `main` branch)
- Live site: `https://sen-business-studio.vercel.app`
- Vercel project: `sen-business-studio`, connected to the GitHub repository so future pushes to `main` deploy automatically.

No build command or environment variables are needed; Vercel serves the root `index.html` as a static site. The Vercel-specific local files `.vercel/` and `.env.local` are gitignored.

Google Drive previews `index.html` as source code, so do not use Drive preview to judge the output. Use the live Vercel URL, or open the downloaded single-file `index.html` in a browser. `01 - OPEN LIVE WEBSITE.txt` and `01 - OPEN LIVE WEBSITE QR.png` are ready to upload to Drive as shortcuts.

### Opening the offline file on a phone

- **Android:** download `index.html` from Drive, open it from Files/Downloads, and choose Chrome or Edge if Drive shows code.
- **iPhone:** save `index.html` to Files, then open it with a browser that supports local HTML, such as Chrome or a file-manager browser like Documents by Readdle. Safari/Files Quick Look may show source rather than rendering the page.

The file is self-contained, so no other project files are needed on the phone. Do not upload `.git`, `.vercel/` or `.env.local` to the submission folder.

Remaining reviewer/account actions:

1. Put the repository URL, live URL, README, completed test log, screenshots, completion note and the two `01 - OPEN LIVE WEBSITE` shortcut files in one Google Drive folder.
2. Share the folder with the authorized reviewer as **Viewer** and submit the folder link through SkillNexa.

## Originality

The HTML, CSS, JavaScript and documentation were written for this deliverable. Approved brand copy and the supplied logo, icons and WebP illustration were reused as provided. No third-party template, framework or generated code is included. The earlier React/Vite scaffold was intentionally removed at the client’s request in favour of this plain HTML/CSS/JS deliverable.
