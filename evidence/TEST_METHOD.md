# Test method and evidence

The final deliverable is a plain HTML/CSS/JS site. All checks were performed against the root `index.html`, both directly from the file system and over a local HTTP server.

## Browser tooling

- Browser: headless Microsoft Edge 158.0.4370.33.
- Driver: Playwright Core installed in a temporary folder outside the project; it is not a project dependency.
- The root `index.html` was opened with a `file://` URL at 320, 375, 390, 768, 1024, 1200 and 1440px. For each width the harness recorded console errors, failed requests, document scroll width, heading counts, computed styles, image load status and control counts.
- Full-page screenshots were captured at 320, 768 and 1440px into `screenshots/`.
- The same folder was served with `python -m http.server 4174` and loaded over `http://127.0.0.1:4174/index.html` to confirm the online-style path works too.
- Navigation hashes, keyboard menu (`Enter`, `Escape`, focus return), blank/invalid/valid form flows and focus management were checked in the browser.
- Form tests used fictional data only (`Jordan Lee`, `jordan@example.com`). No real registration submissions were used or stored.
- After publishing, the production URL `https://sen-business-studio.vercel.app` was opened in Edge at 1440px and 390px. Images, stylesheet, navigation, keyboard menu and form flows were rechecked; results are in `live-deployment-check.json`.
- The hero WebP was re-encoded from the supplied PNG with alpha preserved. The rendered hero element was checked at 320, 768 and 1440px and contained zero dark corner pixels; results are in `hero-image-check.json`.

## Performance measurement

- Network throttling was applied with Chrome DevTools Protocol `Network.emulateNetworkConditions`: 150 ms latency, 1.6 Mbps download, 750 Kbps upload, `cellular4g` profile, cache disabled.
- Three fresh navigations were measured with `performance.timing` and `PerformanceObserver` entries (FCP and LCP). Median values are reported in `final-verification.json`.
- Target: under 2 seconds initial load. Measured median: 607 ms in this environment.

## Evidence files

- `final-verification.json` — complete viewport, interaction, console and performance results.
- `live-deployment-check.json` — production URL verification after the Vercel Git deployment.
- `hero-image-check.json` — alpha-preserving hero image verification.
- `screenshots/sen-business-studio-320.png`, `sen-business-studio-768.png`, `sen-business-studio-1440.png` — final local full-page screenshots.
- `screenshots/sen-business-studio-live.png` — full-page screenshot of the published site.
- `../ACCEPTANCE_TEST_LOG.csv` — the 20 supplied scenarios with honest outcomes.

## Limits

Chrome, Firefox and Safari were not run and are recorded as `NOT_TESTED`. Accessibility checks were programmatic/structural; no manual screen-reader session was performed. The PNG design references could not be displayed in this environment, so no pixel-level visual comparison is claimed.
