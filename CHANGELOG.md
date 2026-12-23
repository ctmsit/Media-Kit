# Changelog

All notable changes to the CTMS Media Kit. Versions follow [SemVer](https://semver.org/): MAJOR for a breaking change (renamed or removed files that apps link to), MINOR for new assets, templates or guidance, PATCH for fixes. The live site footer shows the current version.

## 1.3.3 - 2026-12-23

- README: a note at the top says where to make changes

## 1.3.2 - 2026-12-23

- Tooling change in the internal repository

## 1.3.1 - 2026-12-21

- Tooling fix in the internal repository

## 1.3.0 - 2026-12-21

- The internal GitLab repository (`ctms/labs/media-kit`) is now the full source. The public GitHub copy is exported from it with `tools/export_public.py` and leaves out the email templates
- New public page: how to tell a real CTMS email (the Email page in the public copy)
- Help search: "Check that an email is really from CTMS"
- Press kit: the email templates image is removed

## 1.2.0 - 2026-12-21

- New `Press-Kit/` folder and Press page: boilerplate (25 to 200 words), fact sheet, recent LinkedIn highlights, logos, product images and three zip downloads
- Convention kit: exhibitor sign-up answers, retractable banner, 8 ft backdrop, table throw, table sign and one-pager (SVG, PDF, PNG), event social cards, 10 x 10 ft booth layout and checklists
- No personal data in the kit: no staff names, photos or personal contacts
- `tools/build_press_kit.py` rebuilds the generated files

## 1.1.0 - 2026-12-21

- Help widgets on every page, in the same place: Accessibility toolbar (bottom left, Alt + A), Help search (bottom right, /) and Ask AI chat with ticket lookup (bottom right, Alt + C); full screen on phones
- Accessibility toolbar: profiles, text size, spacing, fonts, contrast, color-blind palette, reading guide, read aloud with word highlight, bigger targets, strong focus, stop motion, captions, page structure
- Help highlight: wiki articles with screenshots, GIFs and captioned video; Show me highlights the place on the page, across pages; on-page find; guided tours
- Chat: Teams-style composer (formatting toolbar, emoji, attach, mention), safe formatting, message types, hand over to a person
- New pages: Walkthrough, Accessibility (ADA and WCAG 2.2 AA checklist), Help, Chat
- Accessibility fixes found with axe-core (0 WCAG 2.2 A/AA violations on all pages now): darker subtle text, version button name, keyboard access to scrolling tables, sign-in panel, white-label contrast
- Re-applies the 1.0.0 work (email templates, kit header and footer) that was reverted on main
- Error page template (`templates/error.html`): 404, 403, 500, 503, offline and session expired, with a reference ID that carries into Report Issue, plus patterns for errors inside a page (failed panel, form errors, connection lost, failed action)
- The live site shows the CTMS 404 page for missing addresses (`404.html`)
- Fix: the media kit bar and footer no longer show inside embedded previews (mobile frames, email gallery)
- Fix: stylesheet and script links carry the version (`?v=`), so browsers load the new files after a release instead of a stale copy

## 1.0.0 - 2026-12-18

First versioned release.

- Email templates: shared layout, buttons, components, five templates as HTML and `.eml`, and an email gallery on the site
- View toggle in a header bar on every sample page: CTMS | Liquid Glass | White Label, Light | Dark
- Footer on every sample page: Report Issue (opens a prefilled GitHub issue) and the version (opens this changelog)
- Published the templates with GitHub Pages: https://ctmsit.github.io/Media-Kit/ (#4)
- Standard and Liquid Glass versions of the design system; Saira for headings (#3)
- Year-folder logo schema, TM on 2027 logos, 356-icon set, white-label templates, Avoid list, motion rules and examples, liquid glass page (#2)
- Brand kit, style guide and HTML templates (#1)
