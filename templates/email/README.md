# CTMS email templates

Gallery with previews: [`../email.html`](../email.html) (live: https://ctmsit.github.io/Media-Kit/templates/email.html). Rules: [style guide, Email templates](../../style-guide/README.md#email-templates).

| Template | Use | Files |
|---|---|---|
| Approval request | Someone must approve or deny (licenses, changes). Buttons open a confirmation page | `approval-request.html` `.txt` `.eml` |
| Report ready | A report or RCA is ready; link plus attached PDF | `report-ready.*` |
| Reminder | Something is due (staff) | `reminder.*` |
| Ticket update | An engineer replied; reply in the portal or by email | `ticket-update.*` |
| Sign-in code | One-time code with expiry and a safety note | `sign-in-code.*` |
| Components | Every button, badge, alert and block | `components.*` |

`partials/` holds copy-paste snippets: bulletproof buttons, a button row, key-value rows, an alert and a badge. Replace the `{{...}}` placeholders and escape every value.

## Change or add a template

Edit `tools/build_emails.py` (one layout and one set of components), then run `python3 tools/build_emails.py`. Do not edit the generated files by hand.

## Test

- Open an `.eml` file in Outlook (it opens as a draft because of `X-Unsent: 1`) or Apple Mail, and send it to yourself.
- Check Outlook for Windows (buttons), Gmail on the web and on a phone, Apple Mail in dark mode.
- The logos load from GitHub Pages (`https://ctmsit.github.io/Media-Kit/brand-assets/logos/2027/`), so test with images on.
