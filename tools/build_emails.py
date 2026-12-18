#!/usr/bin/env python3
"""Build the CTMS email templates.

Writes, for every template in TEMPLATES:
  templates/email/<name>.html   the HTML email (inline styles, 600 px, table layout)
  templates/email/<name>.txt    the plain-text part
  templates/email/<name>.eml    a multipart/alternative message (text + HTML) to open in a mail client
and templates/email/partials/*.html (copy-paste snippets: button, key-value rows, alert, badge).

One layout and one set of components keep every email the same. Change them here, then run:
  python3 tools/build_emails.py
Standard library only.
"""
import html
import re
from email.message import EmailMessage
from email.utils import formatdate
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "templates" / "email"

# Hosted on GitHub Pages so mail clients can load them (data: URIs are blocked by Gmail and Outlook).
ASSETS = "https://ctmsit.github.io/Media-Kit/brand-assets/logos/2027"
LOGO_LIGHT = f"{ASSETS}/ctms-logo-black.png"
LOGO_DARK = f"{ASSETS}/ctms-logo-white.png"

# Colors from brand-assets/tokens/ctms-tokens.css
C = {
    "red": "#A70200", "red_dark": "#930200", "red_tint": "#FCEBEA",
    "text": "#171717", "body": "#333333", "muted": "#515151", "subtle": "#737373",
    "border": "#E1E1E1", "border_strong": "#C9C9C9", "outer": "#F4F4F4", "card": "#FFFFFF", "panel": "#F7F7F7",
    "success": "#13612E", "info": "#1159AF", "warning": "#F5A524", "warning_text": "#8A5A00", "danger": "#B82105",
    # dark mode
    "d_outer": "#0F0F10", "d_card": "#1F1F1F", "d_panel": "#262626", "d_text": "#F2F2F2", "d_body": "#D6D6D6",
    "d_muted": "#A3A3A3", "d_border": "#333333", "d_red": "#FF6B5E",
}
FONT_HEAD = "Saira, 'Segoe UI', Arial, sans-serif"
FONT_BODY = "'Open Sans', 'Segoe UI', Arial, sans-serif"
ADDRESS = "CTMS · 847 Pier Dr., Akron, OH 44307 · 844-286-7644"
FROM = "CTMS <notifications@ctmsit.com>"   # replace with the sending app's mailbox
TO = "Jordan Doe <jordan@acme.example>"

e = html.escape  # every dynamic value goes through this


# ---------------------------------------------------------------- components
def button(label, href, variant="primary", full=False):
    """Bulletproof button: VML for Outlook on Windows, padded link everywhere else. 44 px tall, 4 px radius."""
    styles = {
        "primary": (C["red"], "#FFFFFF", C["red"]),
        "dark": (C["text"], "#FFFFFF", C["text"]),
        "outline": ("#FFFFFF", C["text"], C["border_strong"]),
    }
    bg, fg, bd = styles[variant]
    width = 536 if full else max(140, 16 + len(label) * 9)
    cls = f"btn btn-{variant}" + (" btn-full" if full else "")
    return (
        f'<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" '
        f'href="{e(href)}" style="height:44px;v-text-anchor:middle;width:{width}px;" arcsize="10%" strokecolor="{bd}" fillcolor="{bg}">'
        f'<w:anchorlock/><center style="color:{fg};font-family:Segoe UI,Arial,sans-serif;font-size:15px;font-weight:bold;">{e(label)}</center>'
        f'</v:roundrect><![endif]-->'
        f'<!--[if !mso]><!--><a class="{cls}" href="{e(href)}" target="_blank" '
        f'style="display:{"block" if full else "inline-block"};background:{bg};color:{fg};border:1px solid {bd};border-radius:4px;'
        f'font-family:{FONT_BODY};font-size:15px;font-weight:600;line-height:20px;padding:11px 24px;text-align:center;'
        f'text-decoration:none;mso-hide:all;">{e(label)}</a><!--<![endif]-->'
    )


def buttons(*items):
    """A row of buttons. On phones they stack (see .btn-cell in the layout CSS)."""
    cells = "".join(f'<td class="btn-cell" style="padding:0 12px 12px 0;">{b}</td>' for b in items)
    return f'<table role="presentation" class="btn-row" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 12px;"><tr>{cells}</tr></table>'


def h1(text):
    return f'<h1 class="t-text" style="margin:0 0 12px;font-family:{FONT_HEAD};font-size:24px;line-height:30px;font-weight:700;color:{C["text"]};">{e(text)}</h1>'


def h2(text):
    return f'<h2 class="t-text" style="margin:24px 0 8px;font-family:{FONT_HEAD};font-size:18px;line-height:24px;font-weight:700;color:{C["text"]};">{e(text)}</h2>'


def p(text_html, muted=False, small=False):
    color = C["muted"] if muted else C["body"]
    size, lh = ("13px", "20px") if small else ("15px", "24px")
    cls = "t-muted" if muted else "t-body"
    return f'<p class="{cls}" style="margin:0 0 16px;font-family:{FONT_BODY};font-size:{size};line-height:{lh};color:{color};">{text_html}</p>'


def link(label, href):
    return f'<a class="t-link" href="{e(href)}" target="_blank" style="color:{C["red"]};text-decoration:underline;">{e(label)}</a>'


def kv(rows):
    """Label / value rows (ticket details, request details)."""
    trs = "".join(
        f'<tr><td class="t-muted" style="padding:6px 16px 6px 0;font-family:{FONT_BODY};font-size:14px;line-height:20px;color:{C["muted"]};white-space:nowrap;vertical-align:top;">{e(k)}</td>'
        f'<td class="t-text" style="padding:6px 0;font-family:{FONT_BODY};font-size:14px;line-height:20px;color:{C["text"]};font-weight:600;">{v}</td></tr>'
        for k, v in rows
    )
    return f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="kv" style="margin:4px 0 20px;">{trs}</table>'


def badge(text, tone="neutral"):
    tones = {
        "neutral": ("#EFEFEF", C["body"]), "red": (C["red_tint"], C["red"]), "success": ("#E3F1E7", C["success"]),
        "info": ("#E4EEFA", C["info"]), "warning": ("#FDF1DC", C["warning_text"]), "danger": ("#FBE5E1", C["danger"]),
    }
    bg, fg = tones[tone]
    return f'<span class="badge" style="display:inline-block;padding:2px 10px;border-radius:999px;background:{bg};color:{fg};font-family:{FONT_BODY};font-size:12px;line-height:18px;font-weight:600;">{e(text)}</span>'


def alert(title, text_html, tone="info"):
    bar = {"info": C["info"], "success": C["success"], "warning": C["warning"], "danger": C["danger"]}[tone]
    return (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;"><tr>'
        f'<td class="panel" style="border-left:4px solid {bar};background:{C["panel"]};padding:12px 16px;border-radius:0 4px 4px 0;">'
        f'<p class="t-text" style="margin:0 0 2px;font-family:{FONT_BODY};font-size:14px;line-height:20px;font-weight:700;color:{C["text"]};">{e(title)}</p>'
        f'<p class="t-body" style="margin:0;font-family:{FONT_BODY};font-size:14px;line-height:20px;color:{C["body"]};">{text_html}</p></td></tr></table>'
    )


def code_box(code):
    return (
        f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px;"><tr>'
        f'<td class="panel t-text" style="background:{C["panel"]};border:1px solid {C["border"]};border-radius:6px;padding:14px 24px;'
        f'font-family:Consolas,\'Courier New\',monospace;font-size:30px;line-height:36px;letter-spacing:8px;font-weight:700;color:{C["text"]};">{e(code)}</td></tr></table>'
    )


def quote(author, when, text):
    return (
        f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;"><tr>'
        f'<td class="panel" style="background:{C["panel"]};border-radius:6px;padding:14px 16px;">'
        f'<p class="t-muted" style="margin:0 0 6px;font-family:{FONT_BODY};font-size:13px;line-height:18px;color:{C["muted"]};"><strong class="t-text" style="color:{C["text"]};">{e(author)}</strong> · {e(when)}</p>'
        f'<p class="t-body" style="margin:0;font-family:{FONT_BODY};font-size:15px;line-height:24px;color:{C["body"]};">{e(text)}</p></td></tr></table>'
    )


def divider():
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="hr" style="border-top:1px solid {C["border"]};font-size:0;line-height:0;padding:0 0 20px;">&nbsp;</td></tr></table>'


# ---------------------------------------------------------------- layout
CSS = f"""
:root {{ color-scheme: light dark; supported-color-schemes: light dark; }}
body {{ margin:0; padding:0; width:100% !important; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }}
table {{ border-collapse:collapse; mso-table-lspace:0; mso-table-rspace:0; }}
img {{ border:0; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }}
a.btn:hover {{ opacity:.92; }}
a.btn-primary:hover {{ background:{C["red_dark"]} !important; border-color:{C["red_dark"]} !important; }}
.logo-dark {{ display:none; }}
@media screen and (max-width:620px) {{
  .container {{ width:100% !important; }}
  .px {{ padding-left:20px !important; padding-right:20px !important; }}
  .btn-row {{ width:100% !important; }}
  .btn-cell {{ display:block !important; width:100% !important; padding-right:0 !important; }}
  .btn-cell a.btn {{ display:block !important; }}
  h1 {{ font-size:22px !important; line-height:28px !important; }}
}}
@media (prefers-color-scheme: dark) {{
  .bg-outer {{ background:{C["d_outer"]} !important; }}
  .card {{ background:{C["d_card"]} !important; border-color:{C["d_border"]} !important; }}
  .panel {{ background:{C["d_panel"]} !important; border-color:{C["d_border"]} !important; }}
  .footer {{ background:{C["d_panel"]} !important; border-color:{C["d_border"]} !important; }}
  .t-text, .t-text strong {{ color:{C["d_text"]} !important; }}
  .t-body {{ color:{C["d_body"]} !important; }}
  .t-muted {{ color:{C["d_muted"]} !important; }}
  .t-link {{ color:{C["d_red"]} !important; }}
  .hr {{ border-color:{C["d_border"]} !important; }}
  a.btn-outline {{ background:transparent !important; color:{C["d_text"]} !important; border-color:#515151 !important; }}
  a.btn-dark {{ background:#F2F2F2 !important; color:#171717 !important; border-color:#F2F2F2 !important; }}
  .logo-light {{ display:none !important; }}
  .logo-dark {{ display:block !important; }}
}}
[data-ogsc] .card {{ background:{C["d_card"]} !important; }}
[data-ogsc] .t-text {{ color:{C["d_text"]} !important; }}
[data-ogsc] .t-body {{ color:{C["d_body"]} !important; }}
[data-ogsc] .t-muted {{ color:{C["d_muted"]} !important; }}
[data-ogsc] .logo-light {{ display:none !important; }}
[data-ogsc] .logo-dark {{ display:block !important; }}
"""


def layout(subject, preheader, body_html, reason, footer_links):
    links = " · ".join(link(lbl, href) for lbl, href in footer_links)
    return f"""<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>{e(subject)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<!--[if !mso]><!--><link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&amp;family=Saira:wght@700&amp;display=swap" rel="stylesheet"><!--<![endif]-->
<style>{CSS}</style>
</head>
<body class="bg-outer" style="margin:0;padding:0;background:{C["outer"]};">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:{C["outer"]};">{e(preheader)}{"&#847;&zwnj;&nbsp;" * 40}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-outer" style="background:{C["outer"]};">
<tr><td align="center" style="padding:32px 12px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="container card" style="width:600px;max-width:600px;background:{C["card"]};border:1px solid {C["border"]};border-radius:8px;">
<tr><td class="px" style="padding:24px 32px 20px;border-bottom:3px solid {C["red"]};">
<a href="https://www.ctmsit.com" target="_blank" style="text-decoration:none;">
<img class="logo-light" src="{LOGO_LIGHT}" width="140" alt="CTMS" style="display:block;width:140px;height:auto;font-family:{FONT_HEAD};font-size:22px;font-weight:700;color:{C["text"]};">
<!--[if !mso]><!--><img class="logo-dark" src="{LOGO_DARK}" width="140" alt="CTMS" style="display:none;width:140px;height:auto;mso-hide:all;"><!--<![endif]-->
</a>
</td></tr>
<tr><td class="px" style="padding:32px 32px 16px;">
{body_html}
</td></tr>
<tr><td class="px footer" style="padding:20px 32px 24px;background:{C["panel"]};border-top:1px solid {C["border"]};border-radius:0 0 8px 8px;">
{p(e(reason), muted=True, small=True)}
<p class="t-muted" style="margin:0 0 8px;font-family:{FONT_BODY};font-size:12px;line-height:18px;color:{C["muted"]};">{links}</p>
<p class="t-muted" style="margin:0;font-family:{FONT_BODY};font-size:12px;line-height:18px;color:{C["muted"]};">{e(ADDRESS)}</p>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>
"""


TEXT_FOOTER = f"\n--\n{{reason}}\n{ADDRESS}\n"


# ---------------------------------------------------------------- templates
PORTAL = "https://portal.ctmsit.com"
SUPPORT = [("Client portal", PORTAL), ("Manage notifications", f"{PORTAL}/settings/notifications"), ("Get help", "https://www.ctmsit.com/contact")]

TEMPLATES = []


def template(name, title, subject, preheader, reason, footer_links=SUPPORT):
    def deco(fn):
        TEMPLATES.append(dict(name=name, title=title, subject=subject, preheader=preheader, reason=reason, links=footer_links, build=fn))
        return fn
    return deco


@template("approval-request", "Approval request", "Approve: 6 Microsoft 365 Business Premium licenses for Acme",
          "Acme needs 6 licenses. Approve or deny; nothing changes until you confirm.",
          "You get this email because you are the License Officer for Acme Manufacturing.")
def _approval():
    approve = f"{PORTAL}/approvals/confirm?token=EXAMPLE&decision=approve"
    deny = f"{PORTAL}/approvals/confirm?token=EXAMPLE&decision=deny"
    html_ = (
        h1("Approve 6 Microsoft 365 licenses?") +
        p("Jordan Doe asked for new licenses for Acme Manufacturing. Please approve or deny the request.") +
        kv([("Product", "Microsoft 365 Business Premium"), ("Quantity", "6"), ("Monthly cost", "$132.00"),
            ("Requested by", "Jordan Doe"), ("Reason", "New hires starting January 6")]) +
        buttons(button("Approve", approve), button("Deny", deny, "outline")) +
        p("Each button opens a confirmation page. Nothing changes until you confirm there. The link expires in 7 days.", muted=True, small=True)
    )
    text = ("Approve 6 Microsoft 365 licenses?\n\nJordan Doe asked for new licenses for Acme Manufacturing.\n\n"
            "Product: Microsoft 365 Business Premium\nQuantity: 6\nMonthly cost: $132.00\nRequested by: Jordan Doe\nReason: New hires starting January 6\n\n"
            f"Approve: {approve}\nDeny: {deny}\n\nEach link opens a confirmation page. Nothing changes until you confirm there. The link expires in 7 days.\n")
    return html_, text


@template("report-ready", "Report ready", "Root cause analysis ready: Firewall outage on Dec 12",
          "The RCA for the Dec 12 firewall outage is ready. The PDF is attached.",
          "You get this email because you are a contact on incident INC-2041.")
def _report():
    url = f"{PORTAL}/#rca-report?token=EXAMPLE"
    html_ = (
        h1("Your root cause analysis is ready") +
        p("We finished the root cause analysis (RCA) for the firewall outage on December 12. It explains what happened, what we fixed and what we changed so it does not happen again.") +
        kv([("Incident", "INC-2041"), ("Impact", "Internet down at the Akron office for 47 minutes"), ("Status", badge("Resolved", "success"))]) +
        buttons(button("View the report", url)) +
        p(f"The PDF is attached to this email. The online report link is valid for 30 days. Questions? Reply to this email or call {link('844-286-7644', 'tel:+18442867644')}.", muted=True, small=True)
    )
    text = ("Your root cause analysis is ready\n\nWe finished the root cause analysis (RCA) for the firewall outage on December 12.\n\n"
            "Incident: INC-2041\nImpact: Internet down at the Akron office for 47 minutes\nStatus: Resolved\n\n"
            f"View the report: {url}\n\nThe PDF is attached. The link is valid for 30 days. Questions? Reply to this email or call 844-286-7644.\n")
    return html_, text


@template("reminder", "Reminder", "Reminder: RCA due Friday for INC-2041",
          "The root cause analysis for INC-2041 is due Friday, December 20.",
          "You get this email because you are assigned to incident INC-2041.")
def _reminder():
    url = "https://teamshub.myctms.it/emergency-response/INC-2041"
    html_ = (
        alert("Due Friday, December 20", "The client asked for a root cause analysis after the firewall outage.", "warning") +
        h1("Write the RCA for INC-2041") +
        kv([("Client", "Acme Manufacturing"), ("Incident", "Firewall outage, Dec 12"), ("Assigned to", "M. Alvarez")]) +
        buttons(button("Open the incident", url, "dark")) +
        p("You will get one more reminder the day before it is due.", muted=True, small=True)
    )
    text = ("Due Friday, December 20\n\nWrite the RCA for INC-2041\n\nClient: Acme Manufacturing\nIncident: Firewall outage, Dec 12\nAssigned to: M. Alvarez\n\n"
            f"Open the incident: {url}\n\nYou will get one more reminder the day before it is due.\n")
    return html_, text


@template("ticket-update", "Ticket update", "[#48213] Outlook not syncing on shared mailbox: waiting on you",
          "M. Alvarez replied to ticket #48213 and needs your answer.",
          "You get this email because you opened ticket #48213. Reply to this email to add a note to the ticket.")
def _ticket():
    url = f"{PORTAL}/tickets/48213"
    html_ = (
        p(f"Ticket #48213 &nbsp;{badge('Waiting on you', 'warning')}", muted=True) +
        h1("Outlook not syncing on shared mailbox") +
        quote("M. Alvarez, CTMS engineer", "Today, 2:14 PM",
              "I re-added your permissions on the shared mailbox. Can you restart Outlook and tell me if the folders appear within 10 minutes?") +
        buttons(button("Reply in the portal", url), button("View ticket", url, "outline")) +
        p("Or reply to this email. Your reply is added to the ticket.", muted=True, small=True)
    )
    text = ("Ticket #48213: waiting on you\n\nOutlook not syncing on shared mailbox\n\nM. Alvarez, CTMS engineer (Today, 2:14 PM):\n"
            "I re-added your permissions on the shared mailbox. Can you restart Outlook and tell me if the folders appear within 10 minutes?\n\n"
            f"Reply in the portal: {url}\n\nOr reply to this email. Your reply is added to the ticket.\n")
    return html_, text


@template("sign-in-code", "Sign-in code", "Your CTMS sign-in code: 482 913",
          "Use 482 913 to sign in. It expires in 10 minutes.",
          "You get this email because someone tried to sign in to the CTMS Client Portal with this address.",
          footer_links=[("Client portal", PORTAL), ("Get help", "https://www.ctmsit.com/contact")])
def _code():
    html_ = (
        h1("Your sign-in code") +
        p("Enter this code on the sign-in page. It expires in 10 minutes.") +
        code_box("482913") +
        alert("Did not try to sign in?", "Ignore this email. Your account is safe. If you get these often, call us at 844-286-7644.", "info") +
        p("CTMS never asks for this code by phone or email.", muted=True, small=True)
    )
    text = ("Your sign-in code: 482913\n\nEnter this code on the sign-in page. It expires in 10 minutes.\n\n"
            "Did not try to sign in? Ignore this email. Your account is safe. If you get these often, call us at 844-286-7644.\n\nCTMS never asks for this code by phone or email.\n")
    return html_, text


@template("components", "Components", "CTMS email components",
          "Every building block of the CTMS email templates.",
          "Reference email from the CTMS Media Kit.")
def _components():
    html_ = (
        h1("Email components") +
        p("Every CTMS email is built from these parts. Copy the snippets from templates/email/partials/.") +
        h2("Buttons") +
        buttons(button("Primary action", "#"), button("Secondary", "#", "outline")) +
        buttons(button("Dark action", "#", "dark")) +
        button("Full-width button", "#", full=True) +
        p(f"<br>Text link: {link('View all tickets', '#')}") +
        h2("Badges") +
        p(" ".join([badge("Neutral"), badge("Waiting on you", "warning"), badge("Resolved", "success"), badge("In progress", "info"), badge("Escalated", "danger"), badge("Action needed", "red")])) +
        h2("Alerts") +
        alert("Information", "Scheduled maintenance Saturday 10:00 PM to 11:00 PM.", "info") +
        alert("Success", "Your backup test passed.", "success") +
        alert("Warning", "Your license renewal is due in 7 days.", "warning") +
        alert("Problem", "We could not reach ACME-SRV-01.", "danger") +
        h2("Details") +
        kv([("Ticket", "#48213"), ("Priority", "Medium"), ("Engineer", "M. Alvarez"), ("Status", badge("In progress", "info"))]) +
        h2("Reply quote") +
        quote("M. Alvarez, CTMS engineer", "Today, 2:14 PM", "Permissions re-added. Restart Outlook and the folders should appear.") +
        h2("Code") +
        code_box("482913") +
        divider() +
        p("Fine print: 13 px, muted. Use it for expiry times and safety notes.", muted=True, small=True)
    )
    text = "Email components: see the HTML version.\n"
    return html_, text


# ---------------------------------------------------------------- partials
PARTIALS = {
    "button-primary": button("Approve", "{{url}}"),
    "button-outline": button("Deny", "{{url}}", "outline"),
    "button-dark": button("Open the incident", "{{url}}", "dark"),
    "button-row": buttons(button("Approve", "{{approve_url}}"), button("Deny", "{{deny_url}}", "outline")),
    "key-value": kv([("Label", "{{value}}"), ("Label", "{{value}}")]),
    "alert-warning": alert("Title", "{{message}}", "warning"),
    "badge-success": badge("Resolved", "success"),
}


def write():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "partials").mkdir(exist_ok=True)
    for t in TEMPLATES:
        body, text = t["build"]()
        doc = layout(t["subject"], t["preheader"], body, t["reason"], t["links"])
        doc = re.sub(r"\n{3,}", "\n\n", doc)
        plain = text + TEXT_FOOTER.format(reason=t["reason"])
        (OUT / f"{t['name']}.html").write_text(doc, encoding="utf-8")
        (OUT / f"{t['name']}.txt").write_text(plain, encoding="utf-8")
        msg = EmailMessage()
        msg["From"], msg["To"], msg["Subject"] = FROM, TO, t["subject"]
        msg["Date"] = formatdate(1797616800, localtime=False)  # fixed date so rebuilds do not change the files
        msg["X-Unsent"] = "1"  # Outlook opens the file as a draft you can send to yourself
        msg.set_content(plain)
        msg.add_alternative(doc, subtype="html")
        msg.set_boundary("ctms-email-alt")  # fixed so rebuilds do not change the files
        (OUT / f"{t['name']}.eml").write_bytes(bytes(msg))
        print("wrote", t["name"])
    for name, snippet in PARTIALS.items():
        (OUT / "partials" / f"{name}.html").write_text(snippet + "\n", encoding="utf-8")
    import json
    (OUT / "templates.json").write_text(json.dumps([{k: t[k] for k in ("name", "title", "subject", "preheader")} for t in TEMPLATES], indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    write()
