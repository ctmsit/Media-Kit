# quick-liquid (vendored)

- Package: [`quick-liquid`](https://www.npmjs.com/package/quick-liquid) 0.2.0
- Source: https://github.com/amarnath3003/quickLiquid
- License: MIT (see `LICENSE`)
- Files: `dist/index.mjs` and its two chunks, unchanged except for removed source-map comments.
- Checked 2026-12-18: no network requests, `eval`, storage or cookie access.

Used only by `templates/liquid-glass.html`. ES modules do not load from `file://`; serve the repository (`python3 -m http.server`) to see the refraction. Without it, the page shows the CSS frost fallback.

To update: `npm pack quick-liquid` in an empty folder, copy `dist/index.mjs` and the chunks it imports, review the diff, and update the version above.
