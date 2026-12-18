# CTMS Brand Assets Reference

Quick-reference sheet for adding logos, images, colors, and fonts to CTMS projects, web pages, and marketing materials.

---

## Logo Assets

Applications should use the stable files in `Media-Kit/Logo/main/`. See the [logo README](Logo/README.md) for naming, sizing, artwork years, and updates. Replace the file path with your hosted CDN or WordPress media URL when using on the site.

### 2027 Logo — Red and Black
**File:** `Media-Kit/Logo/main/ctms-main-red-black.png`
**Dimensions:** 500 × 500 px
**Background:** Light

<p align="center"><img src="Logo/main/ctms-main-red-black.png" alt="CTMS 2027 logo in red and black" width="300"></p>

```html
<img src="/wp-content/uploads/main/ctms-main-red-black.png" alt="CTMS Logo" width="300" height="300">
```

---

### 2027 Logo with Title — Red and Black
**File:** `Media-Kit/Logo/main/ctms-main-with-title-red-black.png`
**Dimensions:** 500 × 500 px
**Background:** Light

<p align="center"><img src="Logo/main/ctms-main-with-title-red-black.png" alt="CTMS 2027 logo with title in red and black" width="300"></p>

---

### 2027 Logo — Red and White
**File:** `Media-Kit/Logo/main/ctms-main-red-white.png`
**Dimensions:** 500 × 500 px
**Background:** Dark

<p align="center"><img src="Logo/main/ctms-main-red-white.png" alt="CTMS 2027 logo in red and white" width="300"></p>

---

### All-White Logo — 2026
This all-white version remains approved for use on dark backgrounds.

**File:** `Media-Kit/Logo/CTMS-logo-white-03-300x101.png`
**Dimensions:** 300 × 101 px

<p align="center"><img src="Logo/CTMS-logo-white-03-300x101.png#gh-dark-mode-only" alt="CTMS all-white logo" width="300"></p>

```html
<img src="/wp-content/uploads/CTMS-logo-white-03-300x101.png" alt="CTMS Logo" width="300" height="101">
```

---

## Banner

**File:** `img/banenr.png`

<p align="center"><img src="img/banenr.png" alt="CTMS Banner" width="300"></p>

**Use when:**
- Website hero/header sections
- Email campaign headers
- Social media cover photos
- Event signage or digital displays

---

## Executive Officers

Profile photos for press, media, bios, and the website. Use high-quality originals — do not crop, filter, or alter without permission.

---

### Enrique Torres-Baiz — Chief Executive Officer

<p align="center"><img src="img/Enrique-T.-2026-4-Enrique%20Torres-Baiz%20Chief%20Executive%20Officer.jpg" alt="Enrique Torres-Baiz, CEO" width="300"></p>

**File:** `img/Enrique-T.-2026-4-Enrique Torres-Baiz Chief Executive Officer.jpg`
**Use when:** Press releases, speaking engagements, executive bios, About Us page, LinkedIn announcements, board presentations.

---

### Josh Criss — Chief Technology Officer

<p align="center"><img src="img/Josh-C.-2026-4-Josh%20Criss-Chief%20Technology%20Officer.jpg" alt="Josh Criss, CTO" width="300"></p>

**File:** `img/Josh-C.-2026-4-Josh Criss-Chief Technology Officer.jpg`
**Use when:** Technical content, webinars, product or service launches, IT-focused press coverage, About Us page.

---

### Justin Smialek — Chief Experience Officer

<p align="center"><img src="img/Justin-S.-2026-the-oneJustin%20Smialek%20Chief%20Experience%20Officer.png" alt="Justin Smialek, CXO" width="300"></p>

**File:** `img/Justin-S.-2026-the-oneJustin Smialek Chief Experience Officer.png`
**Use when:** Client experience content, customer success stories, service culture pieces, About Us page.

---

### Rick Pawlak — Chief Revenue Officer

<p align="center"><img src="img/Rick%20Pawlak%20Chief%20Revenue%20Officer.jpg" alt="Rick Pawlak, CRO" width="300"></p>

**File:** `img/Rick Pawlak Chief Revenue Officer.jpg`
**Use when:** Sales and partnership announcements, revenue growth content, partner/vendor materials, About Us page.

---

## Brand Colors

The full palette, PNG swatches, contrast rules and light/dark theme tokens are in the [brand kit](brand-assets/README.md). Copy the CSS variables from [`brand-assets/tokens/ctms-tokens.css`](brand-assets/tokens/ctms-tokens.css).

### Primary Palette

| Role | Name | Hex | RGB | Usage |
|---|---|---|---|---|
| Primary Red | CTMS Red | `#A70200` | `167, 2, 0` | Buttons, CTAs, headings, accents, logo mark |
| Dark / Black | CTMS Dark | `#171717` | `23, 23, 23` | Body text, dark backgrounds, navbar dark mode |
| White | White | `#FFFFFF` | `255, 255, 255` | Backgrounds, reversed text on dark sections |

`#A70200` is the red in the 2027 vector logo files. Earlier versions of this sheet listed `#A60200`; the two are visually identical.

### Supporting Tones

| Role | Hex | Notes |
|---|---|---|
| Red Dark | `#930200` | Button hover. Same as the ctmsit.com primary color |
| Red Deep | `#7A0100` | Button pressed state |
| Red Bright | `#FF6B5E` | Red text and links on dark backgrounds |
| Gray 50 | `#F7F7F7` | Light page background |
| Gray 600 | `#515151` | Muted text |

Legacy values `#9A0100`, `#B10300` and `#161616` from earlier versions of this sheet are replaced by the tones above.

### CSS Variables (short set)

```css
:root {
  --ctms-red:        #A70200;
  --ctms-red-dark:   #930200;
  --ctms-red-deep:   #7A0100;
  --ctms-red-bright: #FF6B5E;
  --ctms-dark:       #171717;
  --ctms-white:      #FFFFFF;
}
```

### Elementor Global Color Settings

If using Elementor, add these under **Elementor > Site Settings > Global Colors**:

| Label | Hex |
|---|---|
| Brand Red | `#A70200` |
| Brand Dark | `#171717` |
| Brand White | `#FFFFFF` |
| Red Hover | `#930200` |

For the Kadence global palette mapping, see the [brand kit](brand-assets/README.md#wordpress-kadence-and-elementor).

---

## Brand Fonts

**Open Sans** for headings, body and UI. Confirmed from the live site on 2026-12-18 (Kadence loads Open Sans 400 and 700 from Google Fonts; headings inherit the body font).

| Role | Font | Weight | Use |
|---|---|---|---|
| Headings | Open Sans | Bold / 700 | H1 to H4 |
| Body | Open Sans | Regular / 400 | Paragraphs, descriptions |
| Accent / UI | Open Sans | SemiBold / 600 | Buttons, labels, nav |

Font files for Office and print: [`brand-assets/fonts/`](brand-assets/fonts/). Type scale: [type specimen](brand-assets/typography/type-specimen.png).

```css
:root {
  --font-heading: 'Open Sans', 'Segoe UI', Arial, sans-serif;
  --font-body:    'Open Sans', 'Segoe UI', Arial, sans-serif;
}

h1, h2, h3, h4 {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--ctms-dark);
}

body, p {
  font-family: var(--font-body);
  font-weight: 400;
  color: var(--ctms-dark);
}

.btn, a.cta {
  font-family: var(--font-body);
  font-weight: 600;
  background-color: var(--ctms-red);
  color: var(--ctms-white);
}

.btn:hover {
  background-color: var(--ctms-red-dark);
}
```

---

## Quick Copy — Common Snippets

### Red CTA Button
```html
<a href="#" style="background:#A70200; color:#fff; font-weight:600; padding:12px 24px; border-radius:4px; text-decoration:none; display:inline-block;">
  Get Started
</a>
```

### Dark Section Banner with White Logo
```html
<section style="background:#171717; padding:40px; text-align:center;">
  <img src="/wp-content/uploads/CTMS-logo-white-03-300x101.png" alt="CTMS" width="240">
</section>
```

### Light Header with Full Logo
```html
<header style="background:#ffffff; padding:16px 32px;">
  <img src="/wp-content/uploads/main/ctms-main-red-black.png" alt="CTMS" width="200">
</header>
```

---

## File Checklist — When Uploading to WordPress

When uploading logo files to WordPress Media Library, use these filenames to keep things organized:

- [ ] `main/ctms-main-red-black.png` — 2027 red and black logo
- [ ] `main/ctms-main-with-title-red-black.png` — 2027 red and black logo with title
- [ ] `main/ctms-main-red-white.png` — 2027 red and white logo
- [ ] `CTMS-logo-white-03-300x101.png` — all-white logo for dark backgrounds

After upload, replace the `/wp-content/uploads/` paths above with the actual WordPress media URLs.

---

*Logo references updated for the 2027 assets.*
