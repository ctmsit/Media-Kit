# CTMS style guide for sites and templates

Rules for CTMS websites, client portals, internal tools, landing pages and email templates. Values come from the [brand kit](../brand-assets/README.md). Working examples of every pattern are in [`templates/`](../templates/README.md).

**Contents:** [Principles](#principles) · [Versions](#versions-standard-and-liquid-glass) · [Layout](#layout-and-spacing) · [Color use](#color-use) · [Type use](#type-use) · [Buttons](#buttons) · [Forms](#forms) · [Navigation](#navigation) · [Sign-in](#sign-in-pages) · [Action items](#action-items-and-status) · [Mobile](#mobile) · [Dark mode](#light-and-dark-mode) · [Icons and images](#icons-and-imagery) · [Copy](#copy-and-voice) · [Motion](#motion) · [Liquid glass](#liquid-glass) · [Avoid](#avoid) · [Accessibility](#accessibility-checklist) · [Email](#email-templates) · [White label](#white-label) · [Review checklist](#review-checklist)

---

## Principles

1. **Security first, calm always.** Pages look stable and controlled. Use plenty of white space and few colors. Red is for action, not decoration.
2. **Direct and practical.** One main action per screen. Short labels. No jargon for jargon's sake.
3. **Local and human.** Show real people and real phone numbers. Use photos of the actual team (see `img/`), not stock photos of people.
4. **Same system everywhere.** The marketing site, the portal and internal tools use the same tokens, type and components.
5. **Specific, not generic.** Every section is shaped by its content, not by a formula. See [Avoid](#avoid).

---

## Versions: Standard and Liquid Glass

The design system has two versions. They share tokens, type, components, layouts and copy rules. Only the surfaces of navigation and overlays change.

<p align="center"><img src="../templates/screenshots/sidebar-nav-light.png" alt="Client portal, Standard version" width="45%"> <img src="../templates/screenshots/sidebar-nav-glass-light.png" alt="Client portal, Liquid Glass version" width="45%"></p>
<p align="center"><img src="../templates/screenshots/topbar-nav-dark.png" alt="Website, Standard version, dark" width="45%"> <img src="../templates/screenshots/topbar-nav-glass-dark.png" alt="Website, Liquid Glass version, dark" width="45%"></p>
<p align="center"><em>Left: Standard. Right: Liquid Glass.</em></p>

| | Standard | Liquid Glass |
|---|---|---|
| **Feel** | Solid, calm, plain. The default | Premium and modern, with depth |
| **Use for** | Internal tools, admin screens, data-heavy apps, email, print, documents, anything that must work on old browsers or low-power devices | Marketing site, client portal, sign-in heroes, demos and sales material, executive dashboards |
| **Page background** | `--bg`, flat | `--bg` with two soft ambient glows (accent and blue), fixed |
| **Top bar** | Full width, solid `--surface`, bottom border | Floating rounded panel, 12 px from the edges, frosted glass |
| **Sidebar** | Full height, solid, right border | Floating rounded panel, frosted glass |
| **Dropdowns, popovers, search results** | Solid surface, shadow | Strong glass (84% light, 82% dark tint), shadow |
| **Dialogs, command palette** | Solid surface | Strong glass; backdrop blurs 4 px |
| **Toasts, mobile menu, mobile tab bar** | Solid | Glass |
| **Cards, tables, forms, body text** | Solid | **Solid** (larger radius, softer border). Content is never on glass |
| **Buttons** | Solid | Solid. Primary actions are never glass |
| **Refraction (quickLiquid)** | None | Only on elements marked `data-liquid` (small floating controls) |
| **Motion** | [Motion](#motion) rules | Same rules. Glass adds no extra animation |

### Choose a version

- Pick one version per product and keep it on every page. Do not mix versions within one app.
- When in doubt, use **Standard**. Use **Liquid Glass** when the product is seen by clients or prospects and has visual content (brand gradients, imagery) for the glass to sit on.
- White-label products may use either version. The glass picks up the client's accent color automatically.

### Turn it on

Liquid Glass is a layer on top of Standard, in [`templates/assets/ctms-glass.css`](../templates/assets/ctms-glass.css) (imported by `ctms.css`):

```html
<html lang="en" data-look="glass">        <!-- Liquid Glass; leave it out for Standard -->
```

- The sample pages set it with `?look=glass` or `?look=standard`, a saved choice (`ctms-look`), or the view toggle at the bottom of each page (**CTMS | Liquid Glass | White Label** and **Light | Dark**). White-label pages always use Standard surfaces.
- Add `data-liquid` to a small floating control (a nav pill, a status chip) to get real refraction from quickLiquid. `ctms.js` loads it only in the Liquid Glass version and only over http(s).
- Screenshots of both versions: `tools/screenshots.sh` and `LOOK=glass tools/screenshots.sh` (saved as `<page>-glass-<theme>.png`).

### Rules for the Liquid Glass version

- Glass is for navigation and overlays only. Content stays on solid surfaces.
- Text on glass needs 4.5:1 against the brightest point of the backdrop that can pass behind it. The glass tints (62% for bars, 84% for menus and dialogs in light mode) are set to meet this. Do not lower them.
- With "reduce transparency" on, or in browsers without `backdrop-filter`, every glass surface turns solid. The page must still look finished.
- Do not add more ambient glows, gradients or decoration to "make the glass show". The two glows in the page background are enough.
- Test both themes. Dark glass needs the same contrast checks as light glass.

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

- Two families: **Saira** for H1 to H4 and stat numbers (700). **Open Sans** for everything else: body 400; buttons, labels and nav 600; eyebrows 700. Use the tokens `--font-heading` and `--font-sans`.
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

## Motion

Live examples: [`templates/motion.html`](../templates/motion.html). Classes: [`templates/assets/ctms-motion.css`](../templates/assets/ctms-motion.css).

Motion has three jobs only: **confirm** an action (pressed, saved), **connect** a change to its cause (menu opens from its button, panel follows its tab), and **show progress** (loading, AI working). If an animation does none of these, remove it.

### Tokens

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 80 ms | Press feedback, color on press |
| `--dur-fast` | 120 ms | Hover, focus, toggles, leaving elements |
| `--dur-base` | 180 ms | Menus, dropdowns, tabs, dialogs, tooltips |
| `--dur-slow` | 260 ms | Drawers, accordions, toasts, success check |
| `--dur-slower` | 400 ms | Large surfaces, image zoom. Nothing longer, except loops |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Things that enter |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Things that leave (and leave faster than they entered) |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Things that move or change on screen |

`--motion-scale` multiplies every duration. Set it to `0` to switch motion off in an app setting; `motion.html` uses `5` for slow-motion review.

### Rules

1. Animate only `transform` and `opacity` (plus color and box-shadow for hover and focus). Never animate width, height, top or left on large elements; use `grid-template-rows` for accordions.
2. Move 2 to 8 px. Scale between 0.96 and 1.03. Nothing travels across the screen.
3. No bounce, overshoot, spring, ripple, shake, parallax or scroll-triggered reveals.
4. Loops only for loaders and the AI working state. They stop as soon as the work ends.
5. At most one ambient background animation per page, behind the hero only, 20 s or longer per cycle.
6. Nothing flashes more than 3 times per second (WCAG 2.3.1).
7. **Reduced motion:** with `prefers-reduced-motion: reduce`, movement stops and transitions become instant. Spinners keep a slow spin; dots and the AI star only pulse in opacity; shimmer and drifting backgrounds stop. Test with the "Simulate reduced motion" switch on `motion.html`.
8. Motion never carries information alone. A saved state also shows text ("Saved") or an icon that stays.

### Patterns

| Element | Motion |
|---|---|
| Button | Press: scale 0.98 in 80 ms. Hover: color in 120 ms. Loading: spinner inside the button after 300 ms, width unchanged. Success: check draws in 260 ms, back after 1.5 s |
| Tabs | Indicator slides in 180 ms. New panel fades and rises 4 px. Old panel hides at once |
| Input fields | Border and focus ring in 120 ms. Error text fades up under the field in 180 ms. No shaking, no red flash. Validate on blur or submit, not while typing |
| Radio, checkbox, switch | Radio dot and check mark scale in over 180 ms. Switch thumb slides 180 ms |
| Search | Results fade up 180 ms after a 150 to 250 ms typing pause. Spinner in place of the clear button while loading. At most 8 results, match highlighted |
| Dialog and command palette | Scale 0.96 to 1 and fade in 180 ms; leave in 120 ms. Backdrop fades. Only open on user action |
| Popover, dropdown | Fade and drop 4 px in 180 ms; close in 120 ms |
| Tooltip | Appears after a 300 ms hover delay, fades in 120 ms |
| Toast | Slides in 8 px and fades in 260 ms. Stays 4 s. Can be dismissed |
| Accordion | Height 260 ms, chevron turns 180 ms |
| Hover | Clickable cards lift 2 px with a soft shadow. Rows and nav items change background only |
| Images | Clickable image zooms 1.03 inside a fixed frame in 400 ms. Images fade in on load in 260 ms; reserve the space with width and height |
| Theme and page change | Theme icon turns in 260 ms. Pages cross-fade with View Transitions where supported |

### Loading

| Wait | Show |
|---|---|
| Under 300 ms | Nothing |
| 300 ms to 1 s | Spinner in the button or field |
| 1 to 4 s | Skeleton in the shape of the content |
| 4 to 10 s | Progress bar with words ("Exporting 3 of 12 reports") |
| Over 10 s | Progress, an estimate and a Cancel button. Let the user leave and notify them when done |

Give every loader `role="status"` or `role="progressbar"` and a text label. A determinate bar never moves backward.

### AI star

The sparkle icon (`sparkles` in the icon set) marks an action or a result made by AI.

- **Idle:** static. **Working:** the star breathes and turns 12°, sparks twinkle, and a text label says what is happening ("Summarizing ticket"). **Done:** static again.
- Mark AI output with a static star or an "AI summary" label, and give the user a way to edit or undo it.
- Do not loop the star at rest, use rainbow or gradient text, or put sparkles on features that are not AI.

## Liquid glass

This section covers quickLiquid refraction on single controls. For the whole-page glass style, see [Versions](#versions-standard-and-liquid-glass).

Live example: [`templates/liquid-glass.html`](../templates/liquid-glass.html). It uses [quickLiquid](https://github.com/amarnath3003/quickLiquid) (MIT), vendored in [`templates/vendor/quick-liquid/`](../templates/vendor/quick-liquid/), which bends the backdrop at the glass rim. Browsers without live refraction (Safari, Firefox) get a CSS frost from the same markup.

| Use it for | Do not use it for |
|---|---|
| 1 to 3 floating controls per screen: nav pill, media or map controls, status chip | Body text, tables, forms, long content |
| Heroes and marketing areas over a photo, video or brand gradient | Every card on a page, or glass on a plain background |
| Premium client portals and sign-in heroes | Glass stacked on glass, glass in scrolling lists, email, print |

- Text on glass needs 4.5:1 against the brightest point of the backdrop that can pass behind it. Keep a tint of at least 45% under text.
- Primary actions stay solid accent. Glass is for secondary controls.
- Every glass control has a visible focus outline (2 px white, 2 px offset).
- With "reduce transparency" on, surfaces become solid. quickLiquid follows reduced motion and reduced transparency by default (`respectPreferences: true`).
- Keep the rim soft and the curve shallow. CTMS defaults: `edgeHighlight: 0.35`, `specularStrength: 0.08`, `chromaticAberration: 0.05`, `bezelWidth: 16`, `thickness: 10`, `refractionStrength: 10`. Stronger values glare at the edge.
- Use `quality: "medium"` for repeated controls and `"high"` for one focal surface. Call `destroy()` when a view unmounts.
- The page must look finished with the script blocked: the CSS frost (`.lg`) is the baseline.

## Avoid

Patterns that make a page look generic, cluttered or untrustworthy. Check every new page against this list before review. Each item says what to do instead.

### Color

| Avoid | Do instead |
|---|---|
| Multi-color gradient backgrounds (purple to blue, teal to pink) | A solid base color. The only gradient allowed is a soft glow of the accent color on a dark hero or sign-in panel |
| Gradient buttons, gradient text, glowing or neon edges | Flat buttons with a short hover color change |
| Box shadows on every card and section | A 1 px border. Keep shadows for things that float: dropdowns, drawers, dialogs, toasts |
| Heavy, dark or default drop shadows | Soft, low-opacity shadows (`--shadow`, `--shadow-lg`) and only for elevation |
| Section backgrounds that alternate gray, white, gray, white by habit | Change the background only when the content changes type (for example, a stats band or the CTA band) |
| Five or more colors fighting for attention | Neutrals, one accent (CTMS Red or the client's brand), and status colors only where they mean status |
| Gray text on a colored background | Text in white or a tint of the background color, checked for contrast |
| Pure black `#000` pages with pure white text in dark mode | CTMS Dark `#171717` with `#F2F2F2` text |
| Frosted, see-through cards everywhere, or glass behind body text | Solid surfaces for content. Glass only on a few floating controls over imagery, as in [Liquid glass](#liquid-glass) |

### Typography

| Avoid | Do instead |
|---|---|
| One weight and default letter spacing for everything | Headings 700 with tighter tracking (-0.01 to -0.025em), body 400, labels and buttons 600 |
| Even, small steps between sizes (16, 24, 32 all the way up) | A clear jump for the page title: hero H1 is 2 to 3 times the H2 size on marketing pages |
| `line-height: 1.5` on everything | Headings 1.1 to 1.25. Body 1.6 to 1.7 |
| Hierarchy made only with font size | Combine size with weight and color: muted color for secondary text, bold for what matters |
| Centered paragraphs and centered everything | Left-align by default. Center only short hero text and single-line headings |
| Long lines of text across the full width | 60 to 80 characters per line (about 640 to 720 px) |
| Body text under 16 px, or light gray body text | 16 px body, Gray 600 or darker on white |
| ALL CAPS for headings or buttons | Uppercase only for eyebrows and table headers |
| A small uppercase label above every section heading | At most one eyebrow per page, usually in the hero |

### Layout

| Avoid | Do instead |
|---|---|
| A 3-column grid of identical cards in section after section | Mix layouts: a two-column split, a list with icons, a single wide feature, a stats band. Use a card grid once per page at most |
| Every section built the same way: heading, sentence, three cards | Shape each section around its content. Some sections need a table, some a list, some only a paragraph |
| Full-screen hero with a big slogan and two buttons by default | Size the hero to the content. Put something useful in it: phone number, quick links, sign-in, or the next step |
| The same padding on every section | Wider spacing around important sections, tighter spacing between related ones |
| Decorative blobs, floating shapes and abstract background patterns | Empty space. Let type and real content carry the page |
| Auto-playing carousels and sliders | Show the most important item. Put the rest in a list or a grid |
| Pop-ups on page load, scroll-triggered sign-up boxes, chat widgets that cover content | A clear contact section and a visible phone number. Chat, if needed, as a small button that does not cover content |
| A hamburger menu on desktop | Visible top bar links on desktop; the menu button only under 860 px |

### Copy and microcopy

| Avoid | Do instead |
|---|---|
| Buzzwords: "unlock your potential", "empower", "seamless", "next-gen", "cutting-edge", "synergy", "elevate", "revolutionize" | Concrete verbs and facts: "We patch every laptop each week", "Answer in 11 minutes on average" |
| "Learn more", "Read more", "Click here" links and buttons | Link text that names the destination: "How managed IT works", "See all 10 services" |
| Vague section and navigation labels: "Solutions", "Features", "Benefits", "Explore", "Discover" | Specific labels: "What we look after", "Services", "Industries", "Pricing", "Contact" |
| Subtitles of two or three sentences | One sentence. More than that is body text |
| Fear-based security copy ("Hackers are coming for you") | Calm facts and outcomes: what is protected and how fast we respond |
| Made-up numbers, fake testimonials, placeholder logos in "Trusted by" walls | Real, current numbers with a source; real quotes with permission; or leave the section out |
| Lorem ipsum or "Service one" text in a published page | Real copy before launch. Placeholder text is for templates only |
| Exclamation marks and emoji in headings and buttons | Plain statements |

### Images and icons

| Avoid | Do instead |
|---|---|
| Emoji as icons (rocket, light bulb, sparkles, lock) | Icons from the [CTMS icon set](../brand-assets/icons/README.md) |
| Security clichés: hooded hackers, green binary code, glowing padlocks, globe networks | Real photos of the team, the office, the client's site, or no image |
| Stock photos of handshakes, people pointing at screens, headsets and fake smiles | Photos that show the actual service or people, or a layout without a photo |
| Generated illustrations and photos (wrong hands, melted text, impossible objects) | Real photography or a clean layout without an image |
| An icon in a colored circle above every card heading | Icons where they help scanning: lists, navigation, feature rows. Not as decoration on every block |
| The same image on several pages | One image per meaning. If there is no right image, design the section without one |
| Gray or gradient boxes as image placeholders on live pages | Remove the image slot |
| Mixed icon styles (filled, outline, duotone, different stroke widths) | One style: 24 px grid, 2 px round stroke |

### Interaction and UX

| Avoid | Do instead |
|---|---|
| Fade-in or slide-in animation on every block as it scrolls into view | No scroll animation. Use motion only to show a change of state (menu opens, item saved). See [Motion](#motion) |
| Bouncy, springy or long animations; sparkles and glows for decoration | Short ease-out movements from the [motion tokens](#motion). The AI star moves only while AI is working |
| Animated number counters | Static numbers |
| 50 or more items on one screen with no grouping | Show 6 to 9 items first with a "Show all" control, or group them with headings, tabs or filters |
| Three or more buttons in one section | At most one primary and one secondary button per section |
| Every component styled the same, so nothing stands out | Make the important thing different: the primary action, the alert, the item that needs the user |
| Tap targets smaller than 44 x 44 px on phones | 44 px buttons and rows; 8 px between targets |
| Placeholder text used as the field label | A visible label above every field |
| Disabled buttons with no reason given | Keep the button active and explain what is missing when it is pressed, or show the reason next to it |
| Hover-only information (tooltips that hold required content) | Show required information on the page; tooltips only for extras |
| Infinite scroll on pages with a footer or a task to finish | Pagination or a "Show more" button |

### Quick test

Before review, do these three checks:

1. **Full-width screenshot:** put it next to five other IT company or SaaS sites. If it could be any of them, change the layout, the hero or the images.
2. **Text removed:** blur the screenshot. If the page is only rows of identical boxes, vary the sections.
3. **Fresh eyes:** show it to someone outside the project and ask, "Does this look like a template?" If they say yes, find out which part and fix it.

### References

These sources informed this list and are worth reading in full:

- Adam Wathan and Steve Schoger, *Refactoring UI* (hierarchy with weight and color, restrained borders, shadows for elevation only). Summary: [7 practical tips for cheating at design](https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886)
- Nielsen Norman Group, ["Learn More" links](https://www.nngroup.com/articles/learn-more-links/), [Better link labels](https://www.nngroup.com/articles/better-link-labels/) and [3 IA mistakes](https://www.nngroup.com/articles/3-ia-mistakes/) (vague labels such as "Explore" and "Discover")
- Plain Language guidelines, [Write effective links](https://www.plainlanguage.gov/guidelines/web/write-effective-links/)
- UX Planet, [I reviewed 250+ SaaS landing pages](https://uxplanet.org/i-reviewed-250-saas-landing-pages-avoid-these-10-common-design-mistakes-a1a8499e6ee8)
- W3C, [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (contrast, target size, use of color)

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

## Help widgets: Accessibility, Help and Ask AI

Every CTMS site has the same three buttons in the same place (WCAG 3.2.6 Consistent Help). `ctms.js` loads them from `templates/assets/ctms-assist.js` and `ctms-assist.css`. Turn them off on a page with `<html data-assist="off">`.

| Button | Place | Shortcut | Does |
|---|---|---|---|
| Accessibility (blue) | Bottom left | Alt + A | Profiles (low vision, dyslexia, color blind, motor, seizure safe, focus), text size to 200%, line height, text spacing, easy-to-read and dyslexia-friendly fonts, contrast (high, soft, invert), color-blind safe palette, highlight links and headings, big cursor, reading ruler and mask, read aloud with word highlight, bigger buttons, strong focus, stop motion, captions, page structure. Saved per device |
| Help (round) | Bottom right | / | Searches help articles, words on this page and tickets. Show me highlights the place, on another page if needed (`?help=<id>`). Guided tours (`?tour=<id>`) |
| Ask AI (red) | Bottom right | Alt + C | AI Assistant and Ticket lookup, Teams-style composer with formatting, hand over to a person |

- Live pages: [Accessibility](../templates/accessibility.html), [Help](../templates/help.html), [Chat](../templates/chat.html), [Walkthrough](../templates/walkthrough.html).
- The toolbar is extra help. A site is compliant only if its own code meets WCAG 2.2 AA (the CTMS target; ADA Title II requires WCAG 2.1 AA from April 26, 2027 for large governments). Never claim compliance because of a toolbar.
- Help content lives in a wiki JSON file (`templates/help/help-wiki.json`) or the app's backend in the same shape.
- Every app ships a walkthrough page and a guided tour for its main screen.

## Error pages and error states

Live sample: [`templates/error.html`](../templates/error.html) (switch with `?code=404|403|500|503|offline|expired`).

| Case | Title | Way forward |
|---|---|---|
| 404 | We can't find that page | Search, Go to dashboard, Go back |
| 403 | You don't have access to this page | Request access, Go to dashboard |
| 500 | Something went wrong on our side | Try again, Report this problem (reference ID filled in) |
| 503 | We're doing scheduled maintenance | Back time, Call support 844-286-7644 |
| Offline | You're offline | Try again; reload when the connection returns |
| Session expired | Your session has ended | Sign in again, then return to the same page |

- Use a full error page only when the whole page fails. When one part fails, keep the page and show the error in that part with Try again.
- Plain words: say what happened and what to do. No "Oops", no stack traces, no blame.
- Keep the header and navigation. One red primary button.
- Server errors show a reference ID and time that the user can copy.
- Forms: error summary at the top with links to fields, a message under each field, keep what the user typed.
- Return the real HTTP status and mark error pages `noindex`.

## Email templates

Live gallery: [`templates/email.html`](../templates/email.html). Files: [`templates/email/`](../templates/email/README.md) (HTML, plain text and `.eml` for each template, plus copy-paste partials). Builder: `tools/build_emails.py`.

These rules come from the emails Teams Hub sends today, with their differences settled:

| Topic | Rule |
|---|---|
| Layout | 600 px card on `#F4F4F4`, single column, table layout, inline styles, 8 px radius, 1 px `#E1E1E1` border |
| Header | Black logo (140 px) from the hosted URL, never a `data:` URI. 3 px red rule under the header. The white logo swaps in for dark mode |
| Type | Saira 24 px headings, Open Sans 15 px body (line height 24 px), 13 px fine print. Fallback Segoe UI, Arial |
| Colors | Tokens only: red `#A70200`, text `#171717`, body `#333333`, muted `#515151`, borders `#E1E1E1`. (Teams Hub's `#A60200` is replaced by `#A70200`.) |
| Buttons | Bulletproof (VML for Outlook). 44 px, 4 px radius. One primary (red) per email; second choice outline; dark for staff emails. Stack full width on phones |
| Interactions | Links only, no forms or scripts. Approve or deny opens a confirmation page; the change happens on POST, so link scanners cannot trigger it. Tokens expire and work once; say when |
| Parts | Preheader on every email. HTML and plain text (Graph sends HTML only; keep the text for SMTP and tests) |
| Dark mode | `color-scheme` meta plus `prefers-color-scheme` and `[data-ogsc]` rules: Apple Mail, iOS, Outlook.com, Outlook for Mac |
| Footer | Why they got it, links (Client portal, Manage notifications, Get help), address and phone: 847 Pier Dr., Akron, OH 44307 · 844-286-7644 |
| Safety | Escape every inserted value. Never ask for passwords or codes by email |

---

## White label

Client-branded sites and portals use the [white-label templates](../templates/whitelabel/README.md). Every rule in this guide still applies. The differences:

- The client's main color replaces CTMS Red in the brand roles only: primary button, active navigation, links, focus ring, one CTA band. Neutrals, status colors, spacing and layout stay CTMS.
- Each client has a `brand.css` with six color values. All six must pass the contrast targets in its comments. Use the palette builder to find them.
- Light brand colors get dark button text and a darker link shade. Very dark brand colors get a lighter shade in dark mode.
- Use the client's logos (one for light, one for dark) and their web font if they hold a license. Do not invert a logo with CSS.
- A small "Supported by CTMS" credit may appear in the footer or on the sign-in page. Do not put the CTMS logo in the client's header.

---

## Review checklist

Before a site, page or template goes live:

- [ ] Uses `ctms-tokens.css` (or the same values), Saira for headings and Open Sans for the rest.
- [ ] Logo from `Logo/main/` or `brand-assets/logos/`, not stretched, correct version for the background.
- [ ] One primary button per view; labels are verbs.
- [ ] Works and looks right in light and dark mode, in the chosen version (Standard or Liquid Glass) only.
- [ ] Works at 360 px wide and on a real phone.
- [ ] Passes the accessibility checklist above.
- [ ] Copy follows the voice rules and shows a way to reach a person.
- [ ] Motion uses the tokens, stops with reduced motion, and nothing loops except loaders and AI status.
- [ ] Nothing from the [Avoid](#avoid) list, and the page passes the quick test.
