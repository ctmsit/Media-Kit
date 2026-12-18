# White-label templates

Client-branded versions of the CTMS templates. Use them when CTMS builds or hosts a site, portal or tool that carries a client's brand instead of ours. The layouts, components, spacing, neutrals, status colors and accessibility rules are the same as the [main templates](../README.md). Only the brand role changes.

Open [`index.html`](index.html) for the guide, the live light and dark preview and the palette builder. Switch sample brands in the bar at the top of any page.

| Page | What it shows | Light | Dark |
|---|---|---|---|
| [`index.html`](index.html) | Guide: light/dark panels, live highlight-role checks, highlight rules, palette builder | <img src="../screenshots/whitelabel-index-light.png" width="200" alt=""> | <img src="../screenshots/whitelabel-index-dark.png" width="200" alt=""> |
| [`site.html`](site.html) | Client website: top bar, hero with quick links, services list, CTA band, footer credit | <img src="../screenshots/whitelabel-site-light.png" width="200" alt=""> | <img src="../screenshots/whitelabel-site-dark.png" width="200" alt=""> |
| [`portal.html`](portal.html) | Client portal: same shell as the CTMS portal with client logo and a small "Supported by CTMS" credit | <img src="../screenshots/whitelabel-portal-light.png" width="200" alt=""> | <img src="../screenshots/whitelabel-portal-dark.png" width="200" alt=""> |
| [`signin.html`](signin.html) | Client sign-in: SSO, email, MFA, reset and error states | <img src="../screenshots/whitelabel-signin-light.png" width="200" alt=""> | <img src="../screenshots/whitelabel-signin-dark.png" width="200" alt=""> |

All pages are responsive; see them at phone width in a narrow browser window or the device toolbar.

## How it works

```text
../assets/ctms.css          components and layout (same as the CTMS templates)
assets/whitelabel.css       maps --brand-* values onto the semantic tokens
brands/<client>/brand.css   the client's six colors, fonts and corner radius
brands/<client>/logo-light.svg, logo-dark.svg, mark.svg
```

Load the three stylesheets in that order. `assets/whitelabel.js` only powers the sample brand switcher; a client project links its `brand.css` and logo files directly.

## Sample brands

The sample brands are invented. Each one shows a case you will meet with real clients.

| Brand | Primary | Shows |
|---|---|---|
| `_template` | `#334155` | The file to copy. Very dark color: dark mode uses a lighter shade |
| `lakeshore` | `#1F5FBF` | A typical mid-tone brand color that works almost everywhere |
| `ironbridge` | `#C2410C` | Warm color close to danger; a distinct heading font (Sora); square corners |
| `willow` | `#2F6B4F` | Serif headings (Source Serif 4) with a sans body |
| `brightline` | `#F2C200` | Light color: dark text on buttons and a darker shade for links on white; pill buttons |

## Highlight roles

| Variable | Where it shows | Must pass |
|---|---|---|
| `--brand-primary` | Primary button, active nav marker, CTA band, focus ring (light mode) | `--brand-on-primary` on it at 4.5:1 |
| `--brand-on-primary` | Text and icons on the primary button | 4.5:1 on `--brand-primary` |
| `--brand-text-light` | Links, brand text and the selected nav item on light backgrounds | 4.5:1 on `#FFFFFF` |
| `--brand-text-dark` | Links and brand text on dark backgrounds | 4.5:1 on `#171717` |
| `--brand-primary-dark` | Primary button in dark mode and in always-dark areas (dark hero, sign-in panel, footer) | 3:1 on `#171717` |
| `--brand-on-primary-dark` | Text on the dark-mode primary button | 4.5:1 on `--brand-primary-dark` |

Hover, pressed, tint and focus-ring colors are mixed from these values in `whitelabel.css`, so a brand file never needs them.

## Highlight rules

- **Brand color goes on:** the one primary button per view, the active navigation item, text links, small icon tiles, the focus ring, and at most one CTA band per page.
- **Brand color never goes on:** page and card backgrounds, body text, borders, success/info/warning/danger states, error text or destructive buttons.
- **Light brand colors** (yellow, lime, sky blue): dark text on buttons, a darker shade for links on white. The builder does this for you.
- **Very dark brand colors** (navy, charcoal, black): a lighter shade for buttons and links in dark mode.
- **Red or orange brands:** errors still use the danger color, always with an icon and words, so they never depend on color alone.
- **Two brand colors:** pick one for the primary role. Use the second only in the logo and imagery. Do not add a second accent to the UI.
- **Dark mode:** never just reuse the light-mode values. Check `--brand-text-dark` and `--brand-primary-dark` against `#171717`.
- **Logos:** get a light-background and a dark-background version from the client. Do not recolor or invert a logo with CSS.
- **Type:** use the client's web font if they hold a web license. Otherwise use Open Sans for headings and body. Plus Jakarta Sans is the CTMS heading font: do not use it for client brands. Heading and body fonts may differ; keep the CTMS type scale.
- **Credit:** "Supported by CTMS" or "Website and IT support by CTMS", small, in the footer or on the sign-in page only.
- Everything in the style guide's [Avoid](../../style-guide/README.md#avoid) list applies to client work too.

## Start a client

1. Copy `brands/_template/` to `brands/<client-id>/` (lowercase, hyphens).
2. Enter the client's main color in the palette builder (`index.html#builder`) and paste its output into `brand.css`.
3. Set `--brand-font-heading`, `--brand-font-body` (with an `@import` for web fonts) and `--brand-radius`.
4. Replace `logo-light.svg`, `logo-dark.svg` and `mark.svg` with the client's files. Keep the names.
5. To preview the brand in these samples, add its id and label to `BRANDS` in `assets/whitelabel.js`.
6. Check every page in light and dark mode at desktop and phone width. The guide's role table must show all passes.
7. To refresh the screenshots: `BRAND=<client-id> tools/screenshots.sh whitelabel/site` (from the repository root).
