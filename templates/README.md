# CTMS HTML templates

Reference pages for CTMS websites, portals and internal tools. Plain HTML, CSS and one small script; no framework and no build step. Every page supports light and dark mode and works on phones.

Every page also comes in two versions: **Standard** (solid) and **Liquid Glass** (floating glass navigation and overlays, solid content). Switch with the view toggle at the bottom of each page: **CTMS | Liquid Glass | White Label** and **Light | Dark**. White Label opens the matching white-label page (website, portal, sign-in); CTMS and Liquid Glass bring you back. You can also add `?look=glass` / `?look=standard` and `?theme=dark` / `?theme=light` to the URL. See [Versions](../style-guide/README.md#versions-standard-and-liquid-glass).

| Standard | Liquid Glass |
|---|---|
| <img src="screenshots/sidebar-nav-light.png" width="400" alt="Portal, Standard"> | <img src="screenshots/sidebar-nav-glass-light.png" width="400" alt="Portal, Liquid Glass"> |
| <img src="screenshots/topbar-nav-dark.png" width="400" alt="Website, Standard, dark"> | <img src="screenshots/topbar-nav-glass-dark.png" width="400" alt="Website, Liquid Glass, dark"> |

Rules for each pattern are in the [style guide](../style-guide/README.md). Colors, fonts and logos are in the [brand kit](../brand-assets/README.md).

## View the samples

Live: https://ctmsit.github.io/Media-Kit/templates/ (GitHub Pages, published from `main`).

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
| [`icons.html`](icons.html) | Searchable gallery of the 356-icon CTMS set: category filter, size and color preview, click to copy SVG, sprite `<use>` or name | <img src="screenshots/icons-light.png" width="200" alt=""> | <img src="screenshots/icons-dark.png" width="200" alt=""> |
| [`motion.html`](motion.html) | Motion tokens and replayable examples: button press, loading and success, tabs, input validation, radios, switches, search with results, command palette (Ctrl+K), dialogs, popover, tooltip, toast, accordion, AI star, spinners, progress, skeleton, hover, images, background. Reduced-motion and 5x slow-motion switches | <img src="screenshots/motion-light.png" width="200" alt=""> | <img src="screenshots/motion-dark.png" width="200" alt=""> |
| [`liquid-glass.html`](liquid-glass.html) | Premium glass controls over imagery with [quickLiquid](https://github.com/amarnath3003/quickLiquid) (MIT), a frost vs refraction comparison, and usage rules. Open over http (`python3 -m http.server`); from `file://` it shows the CSS fallback | <img src="screenshots/liquid-glass-light.png" width="200" alt=""> | <img src="screenshots/liquid-glass-dark.png" width="200" alt=""> |
| [`email.html`](email.html) | Email templates gallery: approval request, report ready, reminder, ticket update, sign-in code and components, with desktop/phone and light/dark previews, plain text, and `.eml` downloads. Buttons and interaction rules. Files in [`email/`](email/README.md) | <img src="screenshots/email-light.png" width="200" alt=""> | <img src="screenshots/email-dark.png" width="200" alt=""> |
| [`email-confirm.html`](email-confirm.html) | Confirmation page that an email's Approve or Deny link opens (scanner-safe approvals) | <img src="screenshots/email-confirm-light.png" width="200" alt=""> | <img src="screenshots/email-confirm-dark.png" width="200" alt=""> |
| [`walkthrough.html`](walkthrough.html) | Tutorial for people using a CTMS site, with Show me buttons and guided tours (`?tour=portal`) | <img src="screenshots/walkthrough-light.png" width="200" alt=""> | <img src="screenshots/walkthrough-dark.png" width="200" alt=""> |
| [`accessibility.html`](accessibility.html) | Accessibility standard (ADA, WCAG 2.2 AA), features by need, live toolbar, color-blind simulator, WCAG checklist, testing, statement template | <img src="screenshots/accessibility-light.png" width="200" alt=""> | <img src="screenshots/accessibility-dark.png" width="200" alt=""> |
| [`help.html`](help.html) | Help highlight: search, articles with media, on-page find, ticket search, deep links (`?help=<id>`), wiki format | <img src="screenshots/help-light.png" width="200" alt=""> | <img src="screenshots/help-dark.png" width="200" alt=""> |
| [`chat.html`](chat.html) | Chat widget: Ask AI and ticket lookup, composer, formatting, message types, placement and rules | <img src="screenshots/chat-light.png" width="200" alt=""> | <img src="screenshots/chat-dark.png" width="200" alt=""> |
| [`press.html`](press.html) | Press kit: boilerplate, fact sheet, LinkedIn highlights, logos, product images, convention kit and booth setup (files in [`Press-Kit/`](../Press-Kit/)) | <img src="screenshots/press-light.png" width="200" alt=""> | <img src="screenshots/press-dark.png" width="200" alt=""> |
| [`error.html`](error.html) | Error pages: 404, 403, 500, 503, offline, session expired (`?code=`), and errors inside a page. The live site uses it as its 404 page (`/404.html`) | <img src="screenshots/error-light.png" width="200" alt=""> | <img src="screenshots/error-dark.png" width="200" alt=""> |
| [`whitelabel/`](whitelabel/README.md) | Client-branded website, portal and sign-in with a brand switcher, highlight-role checks and a palette builder. See its [README](whitelabel/README.md) | <img src="screenshots/whitelabel-site-light.png" width="200" alt=""> | <img src="screenshots/whitelabel-portal-dark.png" width="200" alt=""> |
| [`components.html`](components.html) | Color, type scale, buttons, forms, alerts, badges, cards, action items, breadcrumbs, tabs, tables | <img src="screenshots/components-light.png" width="200" alt=""> | <img src="screenshots/components-dark.png" width="200" alt=""> |

## Files

| File | Purpose |
|---|---|
| `assets/ctms.css` | Components and layouts. Imports Saira (headings), Open Sans (body) and `../../brand-assets/tokens/ctms-tokens.css` |
| `assets/ctms-glass.css` | Liquid Glass version (`<html data-look="glass">`), imported by `ctms.css` |
| `assets/ctms-motion.css` | Motion classes and keyframes (imported by `ctms.css`), reduced-motion handling |
| `vendor/quick-liquid/` | Vendored quickLiquid 0.2.0 (MIT) for `liquid-glass.html` |
| `assets/ctms-icons.js` | Icon data for `icons.html`, generated by `tools/build_icons.py` |
| `assets/ctms.js` | Theme (URL, saved choice, OS), sidebar collapse and drawer, mobile menu, password reveal, sign-in steps, one-time-code inputs, icon sprite, tabs indicator, dialogs (`data-action="dialog-open"`), popovers, toasts (`CTMS.toast()`), Ctrl+K palette |
| `screenshots/` | Generated PNGs of every page in both themes (`tools/screenshots.sh`); Liquid Glass versions are `<page>-glass-<theme>.png` (`LOOK=glass tools/screenshots.sh`) |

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
