# CTMS Press Kit

For journalists, event organizers, partners and anyone writing about CTMS. Web page: https://ctmsit.github.io/Media-Kit/templates/press.html

| Folder | What's in it |
|---|---|
| [`press/`](press/) | [Boilerplate](press/boilerplate.md) (25 to 200 words), [fact sheet](press/fact-sheet.md), [recent highlights](press/highlights.md) |
| [`logos/`](logos/) | 2027 logos: full color, white, with tagline, mark only (SVG and PNG) |
| [`images/`](images/) | Product images: client portal (light, dark, Liquid Glass), mobile, sign-in, email templates |
| [`convention/`](convention/README.md) | Booth and trade-show kit: exhibitor sign-up text, banner, backdrop, table throw, table sign, one-pager, social cards, booth layout, checklists |
| [`downloads/`](downloads/) | `ctms-press-kit.zip`, `ctms-convention-kit.zip`, `ctms-logos.zip` |

## Using CTMS assets

- Use the logos as supplied. Don't stretch, recolor, outline, add effects or rebuild the wordmark. Keep clear space equal to the height of the "C".
- Black logo on light backgrounds, white logo on dark or photo backgrounds. The red mark can stand alone when the name appears nearby.
- Write the name as **CTMS** (all capitals). The ™ is part of the 2027 logo files.
- Product images show sample screens with made-up names and data. No client information appears in them.
- Full rules: [Brand style guide](../style-guide/README.md).

## Contact

- Phone: 844-286-7644
- Web: https://www.ctmsit.com/company/contact/
- Address: 847 Pier Dr., Akron, OH 44307
- LinkedIn: https://www.linkedin.com/company/ctmsit/

## Maintainers

Rebuild the generated files after changing text or logos: `python3 tools/build_press_kit.py`. Facts must come from ctmsit.com or the CTMS LinkedIn page; see [`press/fact-sheet.md`](press/fact-sheet.md) for sources and open questions. No personal data in this kit: no staff names, photos, personal phone numbers or emails.
