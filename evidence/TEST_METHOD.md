# Test method and evidence

The final deliverable is a plain HTML/CSS/JS site. The current `index.html` is a single self-contained file: CSS, JavaScript and all five images are embedded as data URIs. The earlier external-file build was tested first and is retained in `final-verification.json` as historical evidence.

## Browser tooling

- Browser: headless Microsoft Edge 158.0.4370.33.
- Driver: Playwright Core installed in a temporary folder outside the project; it is not a project dependency.
- The self-contained `index.html` was opened with a `file://` URL at 320, 375, 390, 768, 1024, 1200 and 1440px. For each width the harness recorded console errors, failed requests, document scroll width, heading counts, computed styles, image load status, data-URI prefixes, external links, `style=` attributes and non-data requests.
- Full-page screenshots were captured at 320, 768 and 1440px into `screenshots/`.
- The same folder was served with `python -m http.server` and loaded over local HTTP for performance measurement.
- Navigation hashes, keyboard menu (`Enter`, `Escape`, focus return), blank/invalid/valid form flows and focus management were checked in the browser.
- Form tests used fictional data only (`Jordan Lee`, `jordan@example.com`). No real registration submissions were used or stored.
- The production URL `https://sen-business-studio.vercel.app` was opened in Edge after publication. Post-publication results are in `live-deployment-check.json`.
- The hero WebP was re-encoded from the supplied PNG with alpha preserved. The rendered hero element was checked at 320, 768 and 1440px and contained zero dark corner pixels; results are in `hero-image-check.json`.

## Performance measurement

- Network throttling was applied with Chrome DevTools Protocol `Network.emulateNetworkConditions`: 150 ms latency, 1.6 Mbps download, 750 Kbps upload, `cellular4g` profile, cache disabled.
- Three fresh navigations were measured with `performance.timing` and `PerformanceObserver` entries (FCP and LCP). Current single-file median values are reported in `single-file-performance.json`; the earlier build is reported in `final-verification.json`.
- Target: under 2 seconds initial load. Current measured median: 466 ms, about 59 KB transferred, in this environment.

## Evidence files

- `single-file-offline-check.json` — current self-contained `index.html` verification at seven widths with zero external requests.
- `single-file-performance.json` — current throttled-load performance results.
- `final-verification.json` — earlier external-file build viewport, interaction, console and performance results.
- `live-deployment-check.json` — production URL verification after the Vercel Git deployment.
- `hero-image-check.json` — alpha-preserving hero image verification.
- `screenshots/sen-business-studio-320.png`, `sen-business-studio-768.png`, `sen-business-studio-1440.png` — final full-page screenshots of the single-file build.
- `screenshots/sen-business-studio-live.png` — full-page screenshot of the published site.
- `../ACCEPTANCE_TEST_LOG.csv` — the 20 supplied scenarios with honest outcomes.

## Limits

Chrome, Firefox and Safari were not run and are recorded as `NOT_TESTED`. Accessibility checks were programmatic/structural; no manual screen-reader session was performed. The PNG design references could not be displayed in this environment, so no pixel-level visual comparison is claimed. Local phone testing was not possible; Android/iPhone instructions are based on standard browser behaviour and the file is fully self-contained.
