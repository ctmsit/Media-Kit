# CTMS brand kit

Colors, type, logos and design tokens for CTMS websites, apps, documents and marketing. For layout and component rules, see the [style guide](../style-guide/README.md). For working HTML examples, see the [templates](../templates/README.md).

| Folder | Contents |
|---|---|
| [`colors/`](colors/) | One PNG swatch per color, palette sheets, theme map and contrast sheet |
| [`logos/`](logos/) | Tightly cropped SVG and PNG logos for UI use, and the logo-on-backgrounds sheet |
| [`typography/`](typography/) | Type specimen PNG |
| [`icons/`](icons/README.md) | 356 outline icons (SVG files, sprite, JSON, contact sheet) in one consistent style |
| [`fonts/`](fonts/) | Plus Jakarta Sans (SemiBold, Bold) and Open Sans (Regular, SemiBold, Bold) TTF files, with their SIL Open Font Licenses |
| [`tokens/`](tokens/) | `ctms-tokens.css` (CSS variables, light and dark) and `ctms-colors.json` (color data) |

---

## Colors

<p align="center"><img src="colors/palette-full.png" alt="CTMS full color palette" width="900"></p>

### Primary

| Swatch | Name | Hex | RGB | Token | Use |
|---|---|---|---|---|---|
| <img src="colors/swatch-ctms-red.png" width="120" alt="CTMS Red swatch"> | **CTMS Red** | `#A70200` | 167, 2, 0 | `--ctms-red` | Logo mark, primary buttons, CTAs, active nav marker |
| <img src="colors/swatch-ctms-dark.png" width="120" alt="CTMS Dark swatch"> | **CTMS Dark** | `#171717` | 23, 23, 23 | `--ctms-neutral-900` | Body text, dark backgrounds, footer, dark mode page |
| <img src="colors/swatch-white.png" width="120" alt="White swatch"> | **White** | `#FFFFFF` | 255, 255, 255 | `--ctms-neutral-0` | Light backgrounds, cards, text on red and dark |
| <img src="colors/swatch-ctms-ink.png" width="120" alt="Ink swatch"> | **Ink** | `#231F20` | 35, 31, 32 | `--ctms-ink` | Logo wordmark black. Logo artwork and print only |

**About the red value:** `#A70200` comes from the 2027 vector logo files. Earlier docs listed `#A60200`. The two are visually identical; use `#A70200` for new work. The website (ctmsit.com) uses `#930200` as its primary color; this kit uses it as the hover color (Red Dark).

### Red tones

| Swatch | Name | Hex | Token | Use |
|---|---|---|---|---|
| <img src="colors/swatch-red-dark.png" width="120" alt="Red Dark swatch"> | Red Dark | `#930200` | `--ctms-red-dark` | Button hover |
| <img src="colors/swatch-red-deep.png" width="120" alt="Red Deep swatch"> | Red Deep | `#7A0100` | `--ctms-red-deep` | Button pressed |
| <img src="colors/swatch-red-bright.png" width="120" alt="Red Bright swatch"> | Red Bright | `#FF6B5E` | `--ctms-red-bright` | Red text, links and icons on dark backgrounds only |
| <img src="colors/swatch-red-tint.png" width="120" alt="Red Tint swatch"> | Red Tint | `#FCEBEA` | `--ctms-red-tint` | Selected nav item, brand badge, icon tiles |

### Neutrals

<p align="center"><img src="colors/palette-neutral.png" alt="CTMS neutral palette" width="800"></p>

| Name | Hex | Token | Use |
|---|---|---|---|
| Gray 50 | `#F7F7F7` | `--ctms-neutral-50` | Light mode page background |
| Gray 100 | `#EFEFEF` | `--ctms-neutral-100` | Hover fill, table header (light) |
| Gray 200 | `#E1E1E1` | `--ctms-neutral-200` | Borders and dividers (light) |
| Gray 300 | `#C9C9C9` | `--ctms-neutral-300` | Input borders (light), muted text (dark) |
| Gray 400 | `#A3A3A3` | `--ctms-neutral-400` | Subtle text (dark). Not for text on white |
| Gray 500 | `#737373` | `--ctms-neutral-500` | Captions (light). Lightest gray allowed for text on white |
| Gray 600 | `#515151` | `--ctms-neutral-600` | Muted body text (light) |
| Gray 700 | `#333333` | `--ctms-neutral-700` | Borders (dark) |
| Gray 750 | `#262626` | `--ctms-neutral-750` | Hover fill, table header (dark) |
| Gray 800 | `#1F1F1F` | `--ctms-neutral-800` | Cards and bars (dark) |
| CTMS Dark | `#171717` | `--ctms-neutral-900` | Text (light), page background (dark) |

### Status

<p align="center"><img src="colors/palette-status.png" alt="CTMS status colors" width="800"></p>

Each status color has a light-mode value and a dark-mode value. Status colors show state only. Do not use them for decoration or brand accents.

| State | Light | Dark | Use |
|---|---|---|---|
| Success | `#13612E` | `#5BB974` | Healthy, resolved, positive change |
| Info | `#1159AF` | `#6AA9F0` | In progress, notices |
| Warning | fill `#F5A524`, text `#8A5A00` | `#F5A524` | Pending, needs action |
| Danger | `#B82105` | `#FF7A6E` | Errors, critical, destructive actions |

### Light and dark themes

<p align="center"><img src="colors/theme-light-vs-dark.png" alt="Semantic tokens in light and dark themes" width="900"></p>

### Contrast

<p align="center"><img src="colors/contrast-pairs.png" alt="Approved and rejected text color pairs" width="900"></p>

- Body text needs 4.5:1 or more (WCAG 2.2 AA). Large text (24 px, or 19 px bold) and icons need 3:1.
- Do not put CTMS Red text on dark backgrounds (2.3:1). Use Red Bright `#FF6B5E`.
- Do not use Warning `#F5A524` for text on white (2.0:1). Use Warning Text `#8A5A00`.
- White on CTMS Red passes AAA (7.9:1), so red buttons with white labels are safe at any size.

### Swatch files

Every color has a 1200 x 800 PNG card in [`colors/`](colors/) named `swatch-<name>.png`. Each card shows HEX, RGB, CMYK, the CSS token, contrast against white and dark, and the intended use. Use them in decks, vendor briefs and print requests.

CMYK values are calculated from RGB. For print jobs, ask the printer for a proof or a Pantone match. A Pantone reference for CTMS Red is not yet confirmed.

---

## Typography

<p align="center"><img src="typography/type-specimen.png" alt="Plus Jakarta Sans and Open Sans type specimen" width="900"></p>

CTMS uses two families (decided 2026-12-18):

- **Plus Jakarta Sans** for headings (H1 to H4) and stat numbers. It gives headings a clear difference from body text.
- **Open Sans** for body text, buttons, labels, navigation and forms. This matches the body text on www.ctmsit.com.

Do not use Plus Jakarta Sans for paragraphs or UI labels, and do not use a third family.

| Role | Font | Weight | Size (web) |
|---|---|---|---|
| H1 | Plus Jakarta Sans | Bold 700 | 36 to 48 px, line height 1.2, letter spacing -0.02em |
| H2 | Plus Jakarta Sans | Bold 700 | 32 px, letter spacing -0.01em |
| H3 | Plus Jakarta Sans | Bold 700 | 24 px |
| H4 | Plus Jakarta Sans | Bold 700 | 20 px |
| Stat number | Plus Jakarta Sans | Bold 700 | 32 px |
| Lead | Open Sans | Regular 400 | 18 px, line height 1.6 |
| Body | Open Sans | Regular 400 | 16 px, line height 1.6 |
| UI label, button, nav | Open Sans | SemiBold 600 | 14 px |
| Eyebrow | Open Sans | Bold 700 | 12 px, uppercase, letter spacing 0.12em |

```css
--font-heading: 'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif;
--font-sans:    'Open Sans', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif;
```

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet">
```

For Word, PowerPoint and email, install the TTF files from [`fonts/`](fonts/). Where the fonts are not available (for example, in Outlook email), the fallback is Segoe UI, then Arial. Both fonts are free under the SIL Open Font License: [Open Sans](fonts/OFL.txt), [Plus Jakarta Sans](fonts/OFL-PlusJakartaSans.txt).

---

## Logos for UI

The official logo files stay in [`../Logo/`](../Logo/README.md). Those files sit on large square canvases with padding. The files in [`logos/`](logos/) are the same artwork with the canvas cropped to the artwork, so they size correctly in navigation bars and buttons. The artwork is not changed.

They follow the same year folders and file names as [`Logo/main/<YYYY>/`](../Logo/README.md#year-folders-use-these-for-new-work): `logos/2027/ctms-logo-black.svg` is the cropped copy of `Logo/main/2027/ctms-logo-black.svg`. When a new logo year is added, add a cropped `logos/<YYYY>/` folder with the same names and change the year in the template paths.

| File | Use |
|---|---|
| `2027/ctms-logo-black.svg` / `.png` | Top bars and headers on light backgrounds |
| `2027/ctms-logo-white.svg` / `.png` | Top bars, footers and heroes on dark backgrounds |
| `2027/ctms-logo-tagline-black.svg` / `.png` | Footers, sign-in brand panel, print (light) |
| `2027/ctms-logo-tagline-white.svg` / `.png` | Footers, sign-in brand panel (dark) |
| `2027/ctms-mark-red.svg` / `.png` | Favicon, app icon, collapsed sidebar, mobile app bar |
| `2027/ctms-mark-white.svg` / `.png` | Mark on red or photo backgrounds |

<p align="center"><img src="logos/logo-on-backgrounds.png" alt="CTMS logo on approved backgrounds" width="900"></p>

- Use SVG on the web. Use the PNGs (1200 px wide) where SVG is not supported, such as email and Office.
- In a 64 px top bar, set the horizontal logo to 28 to 32 px high.
- Keep clear space equal to the height of the "C" in CTMS on all sides.
- Minimum size: 80 px wide on screen, 1 inch in print. Below that, use the mark alone.
- The full usage rules are in the main [README](../README.md#logo-usage-guidelines).

---

## Icons

<p align="center"><img src="icons/icon-sheet.png" alt="CTMS icon set contact sheet" width="700"></p>

356 outline icons on a 24 px grid with a 2 px round stroke, grouped into security, network, cloud and backup, devices, support, users, business, files, interface and status. Source: Lucide (ISC license). See the [icon README](icons/README.md) for files, sizes and rules, and [`templates/icons.html`](../templates/icons.html) to search and copy.

---

## Design tokens

[`tokens/ctms-tokens.css`](tokens/ctms-tokens.css) is the source for every color, type size, spacing step, radius and shadow used in the templates.

- **Brand tokens** (`--ctms-*`) are fixed values: the palette above.
- **Semantic tokens** (`--bg`, `--surface`, `--text`, `--accent`, `--border` and others) change with the theme. Components must use semantic tokens so they work in light and dark mode.
- Set `data-theme="light"` or `data-theme="dark"` on `<html>` or on any container. With no attribute, the theme follows the OS setting.

```html
<link rel="stylesheet" href="ctms-tokens.css">
<style>
  .card { background: var(--surface); color: var(--text); border: 1px solid var(--border); }
  .btn  { background: var(--accent); color: var(--on-accent); }
  .btn:hover { background: var(--accent-hover); }
</style>
```

### WordPress (Kadence) and Elementor

| Kadence global palette | Elementor global color | Value |
|---|---|---|
| Palette 1 (accent) | Brand Red | `#A70200` |
| Palette 2 (accent alt) | Red Hover | `#930200` |
| Palette 3 (strongest text) | Brand Dark | `#171717` |
| Palette 4 (strong text) | Text Muted | `#515151` |
| Palette 5 (medium text) | Text Subtle | `#737373` |
| Palette 6 (subtle) | Border Strong | `#C9C9C9` |
| Palette 7 (border) | Border | `#E1E1E1` |
| Palette 8 (light background) | Background | `#F7F7F7` |
| Palette 9 (white) | Brand White | `#FFFFFF` |

The live site currently uses `#930200` for Palette 1. A change to `#A70200` is a website decision; this table is the recommendation.

---

## Regenerate the PNGs

The PNGs in `colors/`, `typography/` and `logos/logo-on-backgrounds.png` are generated. Do not edit them by hand.

1. Change the color in `tokens/ctms-colors.json` **and** in `tokens/ctms-tokens.css`.
2. Run `python3 tools/build_brand_pngs.py` from the repository root (needs Pillow).
3. Run `tools/screenshots.sh` to refresh the template screenshots (needs Chromium).
4. Commit the changed PNGs with the token change.
