# Changelog

All notable changes to the CTMS Media Kit. Versions follow [SemVer](https://semver.org/): MAJOR for a breaking change (renamed or removed files that apps link to), MINOR for new assets, templates or guidance, PATCH for fixes. The live site footer shows the current version.

## 1.1.0 - 2026-12-18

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
