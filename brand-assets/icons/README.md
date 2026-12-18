# CTMS icon set

356 outline icons for CTMS websites, portals, documents and decks. All icons share one style, so any mix of them looks consistent:

| Property | Value |
|---|---|
| Grid | 24 x 24 px |
| Stroke | 2 px, no fill |
| Ends and corners | Rounded (`stroke-linecap="round"`, `stroke-linejoin="round"`) |
| Color | `currentColor` (takes the text color) |
| Source | [Lucide](https://lucide.dev) 1.94.0, ISC license ([`LICENSE-lucide.txt`](LICENSE-lucide.txt)) |

The UI icons inside the templates (`templates/assets/ctms.js`) follow the same style. Browse, search and copy icons in [`templates/icons.html`](../../templates/icons.html).

<p align="center"><img src="icon-sheet.png" alt="Every icon in the CTMS set, grouped by category" width="900"></p>

## Files

| File | Use |
|---|---|
| [`svg/<name>.svg`](svg/) | One file per icon. Use for design tools, Office, and copying into code |
| [`ctms-icons.svg`](ctms-icons.svg) | Sprite with every icon as a `<symbol id="<name>">`. Host it once and reference icons with `<use>` |
| [`icons.json`](icons.json) | Categories, names and search tags, for tools and pickers |
| [`icon-sheet.png`](icon-sheet.png) | Contact sheet of every icon, for briefs and reviews |

## Categories

| Category | Count | Examples |
|---|---|---|
| Security | 34 | `shield-check`, `lock`, `key-round`, `fingerprint-pattern`, `bug`, `siren`, `radar` |
| Network and infrastructure | 44 | `network`, `router`, `server`, `database-backup`, `wifi`, `globe-lock`, `cpu` |
| Cloud and backup | 20 | `cloud-upload`, `cloud-backup`, `cloud-sync`, `archive-arrow-up`, `rotate-ccw-clock` |
| Devices | 26 | `laptop`, `monitor-check`, `smartphone`, `printer`, `headset`, `webcam` |
| Support and help desk | 48 | `ticket`, `life-buoy`, `wrench`, `phone-call`, `mail`, `calendar-check`, `bell-ring`, `bot` |
| Users and accounts | 29 | `users`, `user-plus`, `user-cog`, `building`, `briefcase`, `hospital`, `factory`, `car-front` |
| Business and reporting | 46 | `chart-line`, `trending-up`, `target`, `receipt`, `clipboard-check`, `kanban`, `brain-circuit` |
| Files and data | 41 | `file-text`, `folder-lock`, `download`, `terminal`, `table`, `funnel`, `search` |
| Navigation and interface | 48 | `house`, `layout-dashboard`, `menu`, `chevron-right`, `log-in`, `pencil`, `trash`, `sun`, `moon` |
| Status and alerts | 20 | `info`, `circle-check`, `triangle-exclamation-point`, `circle-x`, `loader-circle`, `ban` |

The full list is in [`tools/icon-list.txt`](../../tools/icon-list.txt) and [`icons.json`](icons.json).

## Use

**Inline SVG.** Copy the file contents, or click an icon in `icons.html`. Set the size with `width` and `height`; keep `viewBox="0 0 24 24"`.

```html
<button class="icon-btn" aria-label="Open tickets">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- paths from svg/ticket.svg -->
  </svg>
</button>
```

**Sprite.** Host `ctms-icons.svg` with the site's assets. Browsers load the sprite only from the same origin, and not from `file://`.

```html
<svg width="20" height="20" aria-hidden="true"><use href="/assets/ctms-icons.svg#shield-check"/></svg>
```

**Office and design tools.** Insert the SVG from `svg/`. In PowerPoint and Word, use Graphics Format > Graphics Outline to set the color. In Figma, paste the SVG and set the stroke color.

## Rules

- **Sizes:** 16 px (dense tables), 18 px (buttons), 20 px (navigation, inputs), 24 px (default), 32 to 48 px (feature tiles, empty states). Use multiples of 4.
- **Stroke:** keep the 2 px stroke at 24 px. Do not mix stroke widths on one screen. Do not fill outline icons.
- **Color:** icons use the text color. Use CTMS Red for active navigation and feature tiles only, and status colors only to show status. Never use more than one accent color in a group of icons.
- **Meaning:** one icon per meaning across all CTMS products. For example, a ticket is always `ticket`, a device is always `laptop`, security posture is always `shield-check`.
- **Labels:** use icons with a text label. Icon-only buttons need an `aria-label` and a tooltip. Decorative icons need `aria-hidden="true"`.
- **Feature tiles:** 44 px rounded square with Red Tint background (`--accent-surface`) and a 22 px red icon (see `components.html`).
- **Do not** mix in icons from another set (filled, duotone, emoji, or different stroke width). If an icon is missing, add a Lucide icon with the steps below. If Lucide has no match, draw one on the same 24 px grid with a 2 px round stroke.
- **Sub-brand and partner logos** (Microsoft, Nexus, DriveCore) are logos, not icons. Do not redraw them in this style.

## Add or remove icons

1. Find the icon at [lucide.dev/icons](https://lucide.dev/icons). Use its exact name.
2. Add the name under the correct `## Category` in `tools/icon-list.txt`.
3. Download and unpack the Lucide package in an empty folder outside the repository, then run the build:
   ```bash
   mkdir -p /tmp/lucide && cd /tmp/lucide && npm pack lucide-static && tar xzf lucide-static-*.tgz
   cd -   # back to the repository root
   python3 tools/build_icons.py /tmp/lucide/package
   tools/screenshots.sh icons
   ```
4. The build stops if a name is listed twice or is not a current Lucide name (Lucide sometimes renames icons). Fix the list and run it again.
5. Commit the list, `brand-assets/icons/` and `templates/assets/ctms-icons.js` together.

Removing an icon can break pages that use it. Search the CTMS apps for the name before you remove it.
