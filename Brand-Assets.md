# CTMS Brand Assets Reference

Quick-reference sheet for adding logos, images, colors, and fonts to CTMS projects, web pages, and marketing materials.

---

## Logo Assets

All files live in `Media-Kit/Logo/`. Replace the file path with your hosted CDN or WordPress media URL when using on the site.

### Full Horizontal Logo — Dark Version
**File:** `Media-Kit/Logo/CTMS-red-black-300x119.png`
**Dimensions:** 300 × 119 px
**Background:** Light / White only

<p align="center"><img src="Logo/CTMS-red-black-300x119.png" alt="CTMS Full Logo — Dark" width="300"></p>

**Use when:**
- Standard placement on white or light gray backgrounds
- Email signatures
- Letterhead, proposals, printed documents
- Light-background slides or decks
- Website header on white navbar

```html
<img src="/wp-content/uploads/CTMS-red-black-300x119.png" alt="CTMS Logo" width="300" height="119">
```

---

### Full Horizontal Logo — White Version
**File:** `Media-Kit/Logo/CTMS-logo-white-03-300x101.png`
**Dimensions:** 300 × 101 px
**Background:** Dark backgrounds only

<p align="center"><img src="Logo/CTMS-logo-white-03-300x101.png#gh-dark-mode-only" alt="CTMS Full Logo — White" width="300"></p>

> _White logo — only visible on dark backgrounds. Switch GitHub to dark mode to preview._

**Use when:**
- Dark or black page sections/banners
- Footer logo on dark footer background
- Dark-background slide decks
- Overlays on dark photography
- Co-branding on dark partner materials

```html
<img src="/wp-content/uploads/CTMS-logo-white-03-300x101.png" alt="CTMS Logo" width="300" height="101">
```

---

### Icon / Square Logo Mark
**File:** `Media-Kit/Logo/CTMS-red-Logo-112x112.png`
**Dimensions:** 112 × 112 px
**Background:** Any (transparent background)

<p align="center"><img src="Logo/CTMS-red-Logo-112x112.png" alt="CTMS Icon Mark" width="300"></p>

**Use when:**
- Browser favicon
- Social media profile picture (LinkedIn, Facebook, Google Business)
- App icon or shortcut icon
- Inline icon next to text in compact layouts
- Thumbnail or avatar slot where the full horizontal logo won't fit

```html
<img src="/wp-content/uploads/CTMS-red-Logo-112x112.png" alt="CTMS Icon" width="112" height="112">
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

Extracted directly from logo assets. Use these exact values across web, print, and digital projects for consistency.

### Primary Palette

| Role | Name | Hex | RGB | Usage |
|---|---|---|---|---|
| Primary Red | CTMS Red | `#A60200` | `166, 2, 0` | Buttons, CTAs, headings, accents, logo mark |
| Dark / Black | CTMS Dark | `#171717` | `23, 23, 23` | Body text, dark backgrounds, navbar dark mode |
| White | White | `#FFFFFF` | `255, 255, 255` | Backgrounds, reversed text on dark sections |

### Extended / Supporting Tones

These are tonal variants visible in the logo — use sparingly for gradients or hover states.

| Role | Hex | Notes |
|---|---|---|
| Red Dark | `#9A0100` | Hover state for buttons, pressed state |
| Red Light | `#B10300` | Highlights, active states |
| Off-Black | `#161616` | Alternate dark background, footer |

### CSS Variables (Paste into your theme/stylesheet)

```css
:root {
  --ctms-red:        #A60200;
  --ctms-red-dark:   #9A0100;
  --ctms-red-light:  #B10300;
  --ctms-dark:       #171717;
  --ctms-off-black:  #161616;
  --ctms-white:      #FFFFFF;
}
```

### Elementor Global Color Settings

If using Elementor, add these under **Elementor > Site Settings > Global Colors**:

| Label | Hex |
|---|---|
| Brand Red | `#A60200` |
| Brand Dark | `#171717` |
| Brand White | `#FFFFFF` |
| Red Hover | `#9A0100` |

---

## Brand Fonts

> **TODO:** Confirm exact font names from WordPress Admin.
> Go to: **Appearance > Kadence > Typography** or **Elementor > Site Settings > Global Fonts**

### Where to find confirmed values
1. Log in to `ctmsit.com/wp-admin`
2. Navigate to **Appearance > Customize > Typography** (Kadence theme)
3. Or: **Elementor > Site Settings > Typography**
4. Note the Heading font and Body font names and weights

### Placeholder (update once confirmed)

| Role | Font | Weight | Use |
|---|---|---|---|
| Headings | *(confirm from WP Admin)* | Bold / 700 | H1–H3 page titles |
| Body | *(confirm from WP Admin)* | Regular / 400 | Paragraphs, descriptions |
| Accent / UI | *(confirm from WP Admin)* | SemiBold / 600 | Buttons, labels, nav |

### CSS Font Stack Snippet (fill in after confirming)

```css
/* Replace FontName with confirmed font from WP Admin */
:root {
  --font-heading: 'FontName', sans-serif;
  --font-body:    'FontName', sans-serif;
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
<a href="#" style="background:#A60200; color:#fff; font-weight:600; padding:12px 24px; border-radius:4px; text-decoration:none; display:inline-block;">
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
  <img src="/wp-content/uploads/CTMS-red-black-300x119.png" alt="CTMS" width="200">
</header>
```

---

## File Checklist — When Uploading to WordPress

When uploading logo files to WordPress Media Library, use these filenames to keep things organized:

- [ ] `CTMS-red-black-300x119.png` — standard logo (light bg)
- [ ] `CTMS-logo-white-03-300x101.png` — white logo (dark bg)
- [ ] `CTMS-red-Logo-112x112.png` — icon mark / favicon

After upload, replace the `/wp-content/uploads/` paths above with the actual WordPress media URLs.

---

*Last updated: 2026-04-21 | Source: ctmsit.com brand assets*
