# CTMS Brand Assets Reference

Quick-reference sheet for adding logos, images, colors, and fonts to CTMS projects, web pages, and marketing materials.

---

## Logo Assets

All files live in `Media-Kit/Logo/`. Replace the file path with your hosted CDN or WordPress media URL when using on the site.

### 2027 Logo — Red and Black
**File:** `Media-Kit/Logo/CTMS-Full-Mark+Logo-red-black-2027.png`
**Dimensions:** 500 × 500 px
**Background:** Light

<p align="center"><img src="Logo/CTMS-Full-Mark+Logo-red-black-2027.png" alt="CTMS 2027 logo in red and black" width="300"></p>

```html
<img src="/wp-content/uploads/CTMS-Full-Mark+Logo-red-black-2027.png" alt="CTMS Logo" width="300" height="300">
```

---

### 2027 Logo with Title — Red and Black
**File:** `Media-Kit/Logo/CTMS-Full-Mark+Logo+Title-red-black-2027.png`
**Dimensions:** 500 × 500 px
**Background:** Light

<p align="center"><img src="Logo/CTMS-Full-Mark+Logo+Title-red-black-2027.png" alt="CTMS 2027 logo with title in red and black" width="300"></p>

---

### 2027 Logo — Red and White
**File:** `Media-Kit/Logo/CTMS-Full-Mark+Logo-red-wjote-2027.png`
**Dimensions:** 500 × 500 px
**Background:** Dark

<p align="center"><img src="Logo/CTMS-Full-Mark+Logo-red-wjote-2027.png" alt="CTMS 2027 logo in red and white" width="300"></p>

---

### All-White Logo — 2026
This all-white version remains approved for use on dark backgrounds.

**File:** `Media-Kit/Logo/CTMS-logo-white-03-300x101-2026.png`
**Dimensions:** 300 × 101 px

<p align="center"><img src="Logo/CTMS-logo-white-03-300x101-2026.png#gh-dark-mode-only" alt="CTMS all-white logo" width="300"></p>

```html
<img src="/wp-content/uploads/CTMS-logo-white-03-300x101-2026.png" alt="CTMS Logo" width="300" height="101">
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

Existing brand palette; confirm these values against the 2027 brand guidelines before use.

### Primary Palette

| Role | Name | Hex | RGB | Usage |
|---|---|---|---|---|
| Primary Red | CTMS Red | `#A60200` | `166, 2, 0` | Buttons, CTAs, headings, accents, logo mark |
| Dark / Black | CTMS Dark | `#171717` | `23, 23, 23` | Body text, dark backgrounds, navbar dark mode |
| White | White | `#FFFFFF` | `255, 255, 255` | Backgrounds, reversed text on dark sections |

### Extended / Supporting Tones

Existing supporting tones — use sparingly for gradients or hover states.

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
  <img src="/wp-content/uploads/CTMS-logo-white-03-300x101-2026.png" alt="CTMS" width="240">
</section>
```

### Light Header with Full Logo
```html
<header style="background:#ffffff; padding:16px 32px;">
  <img src="/wp-content/uploads/CTMS-Full-Mark+Logo-red-black-2027.png" alt="CTMS" width="200">
</header>
```

---

## File Checklist — When Uploading to WordPress

When uploading logo files to WordPress Media Library, use these filenames to keep things organized:

- [ ] `CTMS-Full-Mark+Logo-red-black-2027.png` — 2027 red and black logo
- [ ] `CTMS-Full-Mark+Logo+Title-red-black-2027.png` — 2027 red and black logo with title
- [ ] `CTMS-Full-Mark+Logo-red-wjote-2027.png` — 2027 red and white logo
- [ ] `CTMS-logo-white-03-300x101-2026.png` — all-white logo for dark backgrounds

After upload, replace the `/wp-content/uploads/` paths above with the actual WordPress media URLs.

---

*Logo references updated for the 2027 assets.*
