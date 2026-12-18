# CTMS style guide for sites and templates

Rules for CTMS websites, client portals, internal tools, landing pages and email templates. Values come from the [brand kit](../brand-assets/README.md). Working examples of every pattern are in [`templates/`](../templates/README.md).

**Contents:** [Principles](#principles) · [Layout](#layout-and-spacing) · [Color use](#color-use) · [Type use](#type-use) · [Buttons](#buttons) · [Forms](#forms) · [Navigation](#navigation) · [Sign-in](#sign-in-pages) · [Action items](#action-items-and-status) · [Mobile](#mobile) · [Dark mode](#light-and-dark-mode) · [Icons and images](#icons-and-imagery) · [Copy](#copy-and-voice) · [Accessibility](#accessibility-checklist) · [Email](#email-templates) · [Review checklist](#review-checklist)

---

## Principles

1. **Security first, calm always.** Pages look stable and controlled. Use plenty of white space and few colors. Red is for action, not decoration.
2. **Direct and practical.** One main action per screen. Short labels. No jargon for jargon's sake.
3. **Local and human.** Show real people and real phone numbers. Use photos of the actual team (see `img/`), not stock photos of people.
4. **Same system everywhere.** The marketing site, the portal and internal tools use the same tokens, type and components.

---

## Layout and spacing

| Item | Value |
|---|---|
| Spacing scale (4 px base) | 4, 8, 12, 16, 24, 32, 48, 64, 96 px (`--sp-1` to `--sp-9`) |
| Content width (sites) | 1200 px max (`--container`), 24 px side padding |
| App content width | 1400 px max |
| Top bar height | 64 px |
| Sidebar width | 260 px open, 72 px collapsed |
| Section padding (marketing) | 64 px top and bottom; hero 96 px top |
| Card padding | 24 px |
| Corner radius | 4 px buttons and inputs, 8 px cards, 12 px large panels and CTA band |

- Use only steps from the spacing scale. Do not use values like 10 px or 15 px.
- Put related items closer together than unrelated items: 8 to 12 px inside a group, 24 to 32 px between groups.
- Grids: 3 columns for feature cards, 4 columns for stat tiles. Columns collapse automatically on smaller screens (`.grid-2`, `.grid-3`, `.grid-4`).
- Light mode pages use Gray 50 `#F7F7F7` as the page background and white cards. Do not put white cards on a white page without a border.

---

## Color use

| Do | Do not |
|---|---|
| Use CTMS Red for the primary button, the active nav marker, links and small accents | Fill large areas with red, except the CTA band and the sign-in brand glow |
| Keep about 80% neutral, 10% dark, 10% red or less on a page | Use red for errors. Use Danger `#B82105` (it is a different color on purpose) |
| Use semantic tokens (`--text`, `--surface`, `--accent`) in components | Hard-code hex values in components |
| Use status colors only to show state | Use status green, blue or amber as brand accents |
| Use Red Bright `#FF6B5E` for red text on dark | Use CTMS Red text on dark (fails contrast) |

The dark hero and sign-in panel may use a soft red radial glow on CTMS Dark. Do not use other gradients, and never put gradients on the logo.

---

## Type use

- One family: **Open Sans**. Headings 700, body 400, buttons, labels and nav 600.
- Body text is 16 px minimum on all devices. Line length 60 to 80 characters (about 640 to 720 px).
- One H1 per page. Do not skip heading levels.
- Headings use sentence case. Button labels may use title case to match the ctmsit.com CTAs ("Get a Free Assessment"). Keep one style per product. Use uppercase only for eyebrows and table headers.
- Use the eyebrow (12 px, bold, uppercase, red) above section headings to give context.
- Numbers in stat tiles are 32 px bold. Put the label above the number and the change below it.

---

## Buttons

| Variant | Class | Use |
|---|---|---|
| Primary | `.btn` | The main action. One per view |
| Secondary | `.btn-secondary` | Other actions next to the primary |
| Ghost | `.btn-ghost` | Low-emphasis actions, "Back", "Cancel" in dialogs |
| Dark | `.btn-dark` | Primary action on red backgrounds or photos |
| Danger | `.btn-danger` | Delete, remove, revoke. Always ask for confirmation |

- Height 44 px (default), 32 px (`.btn-sm`, tables and toolbars only), 52 px (`.btn-lg`, hero and sign-in).
- Labels start with a verb and say what happens: "Submit Ticket", "Send reset link", "Schedule a Call". Not "OK", "Submit" alone, or "Click here".
- States: hover darkens (`--accent-hover`), pressed darkens more (`--accent-press`), focus shows a 3 px red ring, disabled is 45% opacity.
- Icons in buttons sit before the label, except a forward arrow, which goes after.

---

## Forms

- Every input has a visible label above it. Placeholder text is an example, never the label.
- Input height 44 px. Border Gray 300; on focus the border turns red with a focus ring.
- Help text goes under the input in 12 px Gray 500.
- Errors: red border, error text under the field that says how to fix it ("Enter a 10-digit phone number"), `aria-invalid="true"`, and a summary alert at the top for forms with more than 3 fields.
- Use the correct `type`, `autocomplete` and `inputmode` (email, tel, one-time-code) so browsers and phones help the user.
- Primary button at the bottom left of the form (or full width on mobile). Cancel to its left as secondary.

---

## Navigation

### Which pattern to use

| Product | Pattern | Template |
|---|---|---|
| Marketing site, landing pages, docs | **Top bar** | [`topbar-nav.html`](../templates/topbar-nav.html) |
| Client portal, dashboards, admin tools (more than 6 sections) | **Sidebar** | [`sidebar-nav.html`](../templates/sidebar-nav.html) |
| Phone-first app screens | **Bottom tab bar** | [`mobile-app.html`](../templates/mobile-app.html) |

### Top bar

- 64 px, sticky, surface color with a 1 px bottom border. A dark variant (`.topbar.is-dark`) is allowed on pages with a dark hero.
- Order: logo (links home), up to 6 primary links, then actions on the right: theme toggle, "Client Portal" (secondary), one primary CTA.
- Active link: text color plus a 3 px red bar on the bottom edge. Use `aria-current="page"`.
- Dropdowns show a title and one line of description per item. Keep to 4 to 8 items.
- Under 860 px: links and CTAs move into a full-screen menu opened by the menu button. The primary CTA is repeated at the bottom of the menu.

### Sidebar

- 260 px, full height, sticky. Logo at the top, user and sign-out at the bottom.
- Group items under small uppercase section labels ("Account"). 5 to 7 items per group.
- Each item has a 20 px icon and a label. Active item: Red Tint background, red text, 3 px red bar on the left edge.
- Counts (unread tickets) use a small red pill on the right.
- Desktop: the collapse button shrinks the sidebar to 72 px (icons and mark only).
- Under 960 px: the sidebar becomes an off-canvas drawer with a dark scrim. Escape and a scrim tap close it.
- The page header holds search, theme toggle, notifications and the page's primary action.

### Breadcrumbs and tabs

- Breadcrumbs above the H1 in apps when the page is more than one level deep.
- Tabs switch views of the same object. Active tab: text color plus a 2 px red underline.

---

## Sign-in pages

Template: [`signin.html`](../templates/signin.html). Open `signin.html#mfa`, `#forgot`, `#sent` or `#error` to see each state.

- **Layout:** split screen on desktop. Left: dark brand panel with the white tagline logo, a one-line promise and up to 3 benefits. Right: the form. Under 900 px only the form shows, with the logo at the top.
- **Order of actions:**
  1. "Sign in with Microsoft" (primary path; CTMS is a Microsoft Solutions Partner and most clients use Entra ID).
  2. Divider "or use email".
  3. Work email, password with show/hide button, "Forgot password?" link next to the password label.
  4. "Keep me signed in on this device" checkbox.
  5. Primary "Sign in" button, full width.
  6. "Request portal access" link for new users.
- **MFA step:** 6 single-digit inputs with auto-advance and paste support, `autocomplete="one-time-code"`, "Trust this device for 30 days", "Use another method" and "Back".
- **Forgot password:** one email field. The confirmation never says whether the account exists ("If an account exists for that address...").
- **Errors:** one alert at the top. Never say which field was wrong ("Email or password is incorrect"). Show attempts left before lockout.
- **Support:** show the support phone number on the sign-in page.
- Follow the Microsoft sign-in button rules: the four-square logo, the text "Sign in with Microsoft", a light or dark neutral button. Do not recolor the Microsoft logo.

---

## Action items and status

- **Action items** (things the user must do) go in a card with a red top border, a count badge and a list. Each row: checkbox, priority dot, title, meta line (category and due date), one action button. Completed items show strikethrough and a "Done" badge.
- **Priority dots:** P1 Danger, P2 Warning, P3 Info.
- **Badges** show status in words plus color: "In progress" (info), "Waiting on you" (warning), "Escalated" (danger), "Resolved" (success). Never rely on color alone.
- **Alerts** go at the top of the content they affect. Use warning for planned maintenance, danger for incidents, info for notices, success for confirmations.

---

## Mobile

- Design mobile first. Test at 360, 390 and 430 px wide.
- Breakpoints: 600 px (small phones), 860 px (top bar collapses), 900 px (sign-in brand panel hides), 960 px (sidebar becomes a drawer).
- Tap targets 44 x 44 px minimum. Keep 8 px between targets.
- Single column with 16 px side padding. Wide tables scroll sideways inside their card, or change to a card list.
- Keep the primary action visible: full-width buttons, a floating action button in apps, or the CTA in the mobile menu.
- Bottom tab bar: 3 to 5 items, icon and label, active item red with a top bar. Pad for the home indicator with `env(safe-area-inset-bottom)`.
- See all samples in phone frames in [`mobile.html`](../templates/mobile.html).

---

## Light and dark mode

- Every new site and app supports both. Default to the OS setting and let the user switch with the sun/moon button in the top bar. Save the choice (`localStorage` key `ctms-theme`).
- Dark mode is not inverted light mode. Page `#171717`, cards `#1F1F1F`, borders `#333333`, text `#F2F2F2`.
- The primary button stays CTMS Red in both themes. Red text and links change to Red Bright in dark mode.
- Logos: black wordmark in light mode, white wordmark in dark mode. The red mark does not change.
- Status colors use their "on dark" values in dark mode.
- Check both themes before release. See [`light-dark.html`](../templates/light-dark.html).

---

## Icons and imagery

- **Icons:** use only the [CTMS icon set](../brand-assets/icons/README.md) (356 icons, browse in [`icons.html`](../templates/icons.html)). 24 px grid, 2 px stroke, rounded ends, no fill. 20 px in navigation, 18 px in buttons. Icons inherit text color. Use one icon per meaning across products. Icon-only buttons need an `aria-label`. Do not mix in filled, duotone or emoji icons.
- **Feature icons** sit in a 44 px tile with Red Tint background and red icon.
- **Photos:** real CTMS team and offices first (`img/`). Natural light, people at work, no heavy filters. Do not crop executive photos without permission.
- **Illustration:** do not mix illustration styles. The CTMS mark may appear as a large, low-opacity watermark on dark panels (5% white).
- **Sub-brands** (CTMS Nexus, DriveCore) keep their own logo colors. Use them only on pages for that product, with the CTMS palette for the rest of the UI.

---

## Copy and voice

- Security-first, stability-focused, direct, local. Write like a trusted engineer talking to a business owner.
- Short sentences. Active voice. Say "we" for CTMS and "you" for the client.
- Lead with the outcome, then the detail: "Your backups were verified last night. All 12 servers restored."
- Avoid fear-based language and buzzwords ("synergy", "next-gen", "cutting-edge").
- Always give the next step and a way to reach a person (phone, ticket, portal).
- Standard names: "CTMS" (not "C.T.M.S."), "Client Portal", "Microsoft 365", "Help Desk".
- Phone format: 844-286-7644.

---

## Accessibility checklist

Target WCAG 2.2 AA.

- [ ] Text contrast 4.5:1 or more; large text and icons 3:1 (see the [contrast sheet](../brand-assets/colors/contrast-pairs.png)).
- [ ] Every interactive element works with the keyboard and shows the focus ring.
- [ ] A "Skip to content" link is the first focusable element.
- [ ] Landmarks: `header`, `nav` (with `aria-label` when there is more than one), `main`, `footer`.
- [ ] Images have `alt` text; decorative images have `alt=""`.
- [ ] Form fields have labels; errors use `aria-invalid` and `aria-describedby`.
- [ ] Status is never shown by color alone.
- [ ] Tap targets are at least 24 x 24 px (44 x 44 px recommended).
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] The page works at 200% zoom and at 320 px wide.

---

## Email templates

- 600 px wide, single column, table layout, inline CSS.
- White background, CTMS Dark text, one red button (white text, 4 px radius, 44 px tall).
- Header: horizontal black logo PNG at 160 px wide on white, or the white logo on a `#171717` band.
- Font: Open Sans with fallback Segoe UI, Arial. Most mail clients use the fallback.
- Footer: address (847 Pier Dr., Akron, OH 44307), phone, unsubscribe link.
- Do not rely on dark-mode CSS in email. Use logos with enough padding to read on both.

---

## Review checklist

Before a site, page or template goes live:

- [ ] Uses `ctms-tokens.css` (or the same values) and Open Sans.
- [ ] Logo from `Logo/main/` or `brand-assets/logos/`, not stretched, correct version for the background.
- [ ] One primary button per view; labels are verbs.
- [ ] Works and looks right in light and dark mode.
- [ ] Works at 360 px wide and on a real phone.
- [ ] Passes the accessibility checklist above.
- [ ] Copy follows the voice rules and shows a way to reach a person.
