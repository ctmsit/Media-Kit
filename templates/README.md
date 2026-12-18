# CTMS HTML templates

Reference pages for CTMS websites, portals and internal tools. Plain HTML, CSS and one small script; no framework and no build step. Every page supports light and dark mode and works on phones.

Rules for each pattern are in the [style guide](../style-guide/README.md). Colors, fonts and logos are in the [brand kit](../brand-assets/README.md).

## View the samples

Open `templates/index.html` in a browser, or serve the repository so the mobile page's frames and the fonts load the same way they will in production:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/templates/
```

Add `?theme=dark` or `?theme=light` to any page URL to force a theme.

## Pages

| Page | What it shows | Light | Dark |
|---|---|---|---|
| [`index.html`](index.html) | Gallery of all samples | <img src="screenshots/index-light.png" width="200" alt=""> | <img src="screenshots/index-dark.png" width="200" alt=""> |
| [`topbar-nav.html`](topbar-nav.html) | Marketing site: sticky top bar with dropdown and mobile menu, dark hero, feature cards, CTA band, footer | <img src="screenshots/topbar-nav-light.png" width="200" alt=""> | <img src="screenshots/topbar-nav-dark.png" width="200" alt=""> |
| [`sidebar-nav.html`](sidebar-nav.html) | Client portal: collapsible sidebar (drawer on mobile), search header, stat tiles, action items, security posture, ticket table | <img src="screenshots/sidebar-nav-light.png" width="200" alt=""> | <img src="screenshots/sidebar-nav-dark.png" width="200" alt=""> |
| [`signin.html`](signin.html) | Sign-in: Microsoft SSO, email and password, MFA code, forgot password, sent and error states (`#mfa`, `#forgot`, `#sent`, `#error`) | <img src="screenshots/signin-light.png" width="200" alt=""> | <img src="screenshots/signin-dark.png" width="200" alt=""> |
| [`mobile.html`](mobile.html) | All samples in 390 px phone frames, plus mobile rules | <img src="screenshots/mobile-light.png" width="200" alt=""> | <img src="screenshots/mobile-dark.png" width="200" alt=""> |
| [`mobile-app.html`](mobile-app.html) | Phone-first app screen: app bar, filter chips, ticket cards, floating action button, bottom tab bar | <img src="screenshots/mobile-app-light.png" width="120" alt=""> | <img src="screenshots/mobile-app-dark.png" width="120" alt=""> |
| [`light-dark.html`](light-dark.html) | Same markup in both themes side by side, and the semantic token map | <img src="screenshots/light-dark-light.png" width="200" alt=""> | <img src="screenshots/light-dark-dark.png" width="200" alt=""> |
| [`components.html`](components.html) | Color, type scale, buttons, forms, alerts, badges, cards, action items, breadcrumbs, tabs, tables | <img src="screenshots/components-light.png" width="200" alt=""> | <img src="screenshots/components-dark.png" width="200" alt=""> |

## Files

| File | Purpose |
|---|---|
| `assets/ctms.css` | Components and layouts. Imports Open Sans and `../../brand-assets/tokens/ctms-tokens.css` |
| `assets/ctms.js` | Theme (URL, saved choice, OS), sidebar collapse and drawer, mobile menu, password reveal, sign-in steps, one-time-code inputs, icon sprite |
| `screenshots/` | Generated PNGs of every page in both themes |

Load `ctms.js` in `<head>` without `defer`, so the theme is set before the page paints and there is no light flash in dark mode.

## Use a template in a project

1. Copy `brand-assets/tokens/ctms-tokens.css`, `templates/assets/ctms.css` and `templates/assets/ctms.js` into the project.
2. Copy the logos you need from `brand-assets/logos/`.
3. Change the `@import` path at the top of `ctms.css` and the logo paths in the HTML.
4. Copy the page markup you need. Keep the class names so later kit updates apply cleanly.
5. Replace the sample text and data. The names, tickets and numbers in the samples are made up.

For WordPress (Kadence or Elementor), use the color and type values from the brand kit in the theme settings instead of loading these files.

## Update the screenshots

After a change to a template or the tokens, run from the repository root:

```bash
tools/screenshots.sh            # all pages, both themes
tools/screenshots.sh signin     # one page
```

The script needs Chromium (set `CHROME=/path/to/chrome` for another browser binary) and Python 3. Headless Chromium has a minimum window width of 500 px, so the `mobile-app` screenshots are 500 px wide; `mobile.html` shows the true 366 px phone view.
