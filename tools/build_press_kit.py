#!/usr/bin/env python3
"""Build the CTMS press kit and convention kit in Press-Kit/.

Generates print and social files (SVG master, PDF for the printer, PNG preview), copies logos and product
images, and zips two downloads. Uses only facts from ctmsit.com and the CTMS LinkedIn page (see
Press-Kit/press/fact-sheet.md). No personal data: no staff names, photos or private contacts.

Needs: python3 with Pillow, rsvg-convert, qrencode.   Run: python3 tools/build_press_kit.py
"""
import os
import re
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path

from PIL import ImageFont

ROOT = Path(__file__).resolve().parent.parent
KIT = ROOT / "Press-Kit"
FONTS = ROOT / "brand-assets" / "fonts"
LOGOS = ROOT / "brand-assets" / "logos" / "2027"
SHOTS = ROOT / "templates" / "screenshots"

RED, RED_DARK, INK, INK2, WHITE, MUTED = "#A70200", "#930200", "#171717", "#262626", "#FFFFFF", "#C9C9C9"
URL, PHONE = "ctmsit.com", "844-286-7644"
QR_URL = "https://www.ctmsit.com/"

HEADLINE = "Security-First Managed IT & Cybersecurity"
SUB = "Ohio-based engineers. No outsourcing. Supporting organizations nationwide."
TRUST = ["30+ years in Ohio", "Microsoft Solutions Partner", "Ohio-based engineers, no outsourcing"]
SERVICES = ["Managed IT", "Cybersecurity", "Network Management", "Backup & Continuity", "Help Desk",
            "Cloud & Microsoft 365", "vCIO / IT Consulting", "AI & Automation"]
INDUSTRIES = "Healthcare · Manufacturing · Legal · Professional Services · Automotive Dealerships · Education · Nonprofit · Financial Services"

FACE = {"head": FONTS / "Saira-Bold.ttf", "body": FONTS / "OpenSans-Regular.ttf", "semi": FONTS / "OpenSans-SemiBold.ttf"}
FAMILY = {"head": "Saira", "body": "Open Sans", "semi": "Open Sans"}
WEIGHT = {"head": 700, "body": 400, "semi": 600}


# ---------------------------------------------------------------- svg helpers
def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def measure(text, kind, size):
    return ImageFont.truetype(str(FACE[kind]), 100).getlength(text) * size / 100


def wrap(text, kind, size, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if measure(t, kind, size) <= width or not cur:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur] if cur else lines


def text(x, y, s, kind="body", size=24, fill=WHITE, anchor="start", lh=1.25, width=None, ls=0):
    lines = wrap(s, kind, size, width) if width else [s]
    spans = "".join(f'<tspan x="{x}" dy="{0 if i == 0 else size * lh:.1f}">{esc(line)}</tspan>' for i, line in enumerate(lines))
    out = (f'<text x="{x}" y="{y}" font-family="{FAMILY[kind]}" font-weight="{WEIGHT[kind]}" font-size="{size}" '
           f'fill="{fill}" text-anchor="{anchor}"' + (f' letter-spacing="{ls}"' if ls else '') + f'>{spans}</text>')
    return out, y + size * lh * len(lines)


_ids = [0]


def logo(name, x, y, width):
    """Inline a 2027 logo SVG (ids prefixed so several can share one file)."""
    s = (LOGOS / name).read_text()
    s = re.sub(r"<\?xml[^>]*>", "", s)
    _ids[0] += 1
    p = f"l{_ids[0]}-"
    s = re.sub(r'id="([^"]+)"', lambda m: f'id="{p}{m.group(1)}"', s)
    s = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#{p}{m.group(1)})', s)
    s = re.sub(r'href="#([^"]+)"', lambda m: f'href="#{p}{m.group(1)}"', s)
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', s).group(1).split()]
    h = width * vb[3] / vb[2]
    s = re.sub(r'<svg\b([^>]*)>', lambda m: '<svg' + re.sub(r'\s(width|height|x|y)="[^"]*"', '', m.group(1)) + f' x="{x}" y="{y}" width="{width}" height="{h:.1f}">', s, count=1)
    return s, y + h


def qr(x, y, size, fg=INK, bg=WHITE, url=QR_URL):
    svg = subprocess.run(["qrencode", "-t", "SVG", "-m", "2", "-l", "M", "-o", "-", url], capture_output=True, text=True, check=True).stdout
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    body = svg[svg.index(">", svg.index("<svg")) + 1:svg.rindex("</svg>")]
    body = body.replace("#000000", fg).replace("#ffffff", bg).replace("#FFFFFF", bg)
    return f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{vb}" shape-rendering="crispEdges">{body}</svg>'


def doc(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}pt" height="{h}pt" viewBox="0 0 {w} {h}">'
            f'<title>{esc(title)}</title>{body}</svg>\n')


def facets(w, h, seed=0):
    """Brand background: dark ink with red faceted shapes in one corner (from the CTMS triangle)."""
    return (f'<rect width="{w}" height="{h}" fill="{INK}"/>'
            f'<polygon points="{w * .55},{h} {w},{h * .52} {w},{h}" fill="{RED}"/>'
            f'<polygon points="{w * .78},{h} {w},{h * .72} {w},{h}" fill="{RED_DARK}"/>'
            f'<polygon points="{w * .55},{h} {w * .80},{h * .80} {w * .78},{h}" fill="#7A0200" opacity=".55"/>')


# ---------------------------------------------------------------- assets
IN = 72  # points per inch


def banner():
    w, h = 33 * IN, 80 * IN
    m = 2.5 * IN
    b = [facets(w, h)]
    l, y = logo("ctms-logo-tagline-white.svg", m, 5 * IN, w - 2 * m)
    b.append(l)
    t, y = text(m, y + 6 * IN, HEADLINE, "head", 2.6 * IN, WHITE, width=w - 2 * m, lh=1.08)
    b.append(t)
    t, y = text(m, y + 1.2 * IN, SUB, "body", 1.05 * IN, MUTED, width=w - 2 * m, lh=1.4)
    b.append(t)
    y += 2.5 * IN
    for s in SERVICES:
        b.append(f'<rect x="{m}" y="{y - .75 * IN}" width="{.55 * IN}" height="{.55 * IN}" fill="{RED}"/>')
        t, _ = text(m + 1.2 * IN, y, s, "semi", 1.15 * IN, WHITE)
        b.append(t)
        y += 2.05 * IN
    y += 1.5 * IN
    for s in TRUST:
        t, y = text(m, y, "✓  " + s, "body", .85 * IN, WHITE)
        y += .35 * IN
    qy = h - 17 * IN
    b.append(f'<rect x="{m}" y="{qy}" width="{9 * IN}" height="{9 * IN}" rx="{.4 * IN}" fill="{WHITE}"/>' + qr(m + .5 * IN, qy + .5 * IN, 8 * IN))
    t, _ = text(m + 10.5 * IN, qy + 3.6 * IN, URL, "head", 1.9 * IN, WHITE)
    b.append(t)
    t, _ = text(m + 10.5 * IN, qy + 6 * IN, PHONE, "semi", 1.25 * IN, WHITE)
    b.append(t)
    t, _ = text(m + 10.5 * IN, qy + 7.8 * IN, "Scan to visit ctmsit.com", "body", .7 * IN, MUTED)
    b.append(t)
    return doc(w, h, "".join(b), "CTMS retractable banner 33 x 80 in")


def table_throw():
    w, h = 72 * IN, 30 * IN  # front panel of a 6 ft table throw
    b = [f'<rect width="{w}" height="{h}" fill="{INK}"/>', f'<rect y="{h - 1.2 * IN}" width="{w}" height="{1.2 * IN}" fill="{RED}"/>']
    l, ly = logo("ctms-logo-tagline-white.svg", w / 2 - 17 * IN, 6 * IN, 34 * IN)
    b.append(l)
    t, _ = text(w / 2, ly + 4.5 * IN, HEADLINE, "head", 2.1 * IN, WHITE, anchor="middle")
    b.append(t)
    t, _ = text(w / 2, ly + 7.3 * IN, f"{URL}  ·  {PHONE}", "semi", 1.3 * IN, MUTED, anchor="middle")
    b.append(t)
    return doc(w, h, "".join(b), "CTMS 6 ft table throw, front panel")


def backdrop():
    w, h = 96 * IN, 96 * IN  # 8 x 8 ft fabric backdrop
    m = 6 * IN
    b = [facets(w, h)]
    l, y = logo("ctms-logo-tagline-white.svg", m, 10 * IN, 44 * IN)
    b.append(l)
    t, y = text(m, y + 9 * IN, HEADLINE, "head", 5 * IN, WHITE, width=62 * IN, lh=1.05)
    b.append(t)
    t, y = text(m, y + 2 * IN, SUB, "body", 2 * IN, MUTED, width=60 * IN, lh=1.35)
    b.append(t)
    y += 6 * IN
    col = (w - 2 * m) / 3
    for i, (title, line) in enumerate([("Managed IT", "Proactive support and 24/7 help desk"), ("Cybersecurity", "Security-first protection for every device"), ("Cloud & Microsoft 365", "Managed cloud, email and backup")]):
        x = m + i * col
        b.append(f'<rect x="{x}" y="{y}" width="{2.2 * IN}" height="{.5 * IN}" fill="{RED}"/>')
        t, _ = text(x, y + 4 * IN, title, "head", 2.6 * IN, WHITE)
        b.append(t)
        t, _ = text(x, y + 7 * IN, line, "body", 1.4 * IN, MUTED, width=col - 3 * IN)
        b.append(t)
    t, _ = text(m, h - 8 * IN, f"{URL}  ·  {PHONE}", "head", 3 * IN, WHITE)
    b.append(t)
    return doc(w, h, "".join(b), "CTMS 8 x 8 ft backdrop")


def table_sign():
    w, h = 5 * IN, 7 * IN
    b = [f'<rect width="{w}" height="{h}" fill="{WHITE}"/>', f'<rect width="{w}" height="{.18 * IN}" fill="{RED}"/>']
    l, y = logo("ctms-logo-tagline-black.svg", .5 * IN, .55 * IN, 3.2 * IN)
    b.append(l)
    t, y = text(.5 * IN, y + .75 * IN, "Talk to an Ohio-based engineer", "head", .36 * IN, INK, width=4 * IN, lh=1.1)
    b.append(t)
    t, y = text(.5 * IN, y + .2 * IN, "Managed IT, cybersecurity, Microsoft 365 and backup for organizations nationwide.", "body", .16 * IN, "#515151", width=4 * IN, lh=1.45)
    b.append(t)
    b.append(qr(1.25 * IN, h - 3.35 * IN, 2.5 * IN))
    t, _ = text(w / 2, h - .55 * IN, f"{URL}  ·  {PHONE}", "semi", .17 * IN, INK, anchor="middle")
    b.append(t)
    return doc(w, h, "".join(b), "CTMS table sign 5 x 7 in")


def one_pager():
    w, h = 8.5 * IN, 11 * IN
    m = .7 * IN
    b = [f'<rect width="{w}" height="{h}" fill="{WHITE}"/>', f'<rect width="{w}" height="{2.3 * IN}" fill="{INK}"/>',
         f'<polygon points="{w * .62},{2.3 * IN} {w},0 {w},{2.3 * IN}" fill="{RED}"/>']
    l, _ = logo("ctms-logo-tagline-white.svg", m, .55 * IN, 3 * IN)
    b.append(l)
    t, y = text(m, 3.1 * IN, HEADLINE, "head", .38 * IN, INK, width=w - 2 * m, lh=1.1)
    b.append(t)
    t, y = text(m, y + .05 * IN, "For more than 30 years, CTMS has helped organizations across Ohio and the Midwest keep technology secure, stable, and accountable. Our Ohio-based engineers bring the same no-outsourcing approach to organizations across the U.S.", "body", .14 * IN, "#333333", width=w - 2 * m, lh=1.55)
    b.append(t)
    t, y = text(m, y + .35 * IN, "SERVICES", "semi", .12 * IN, RED, ls=1.5)
    b.append(t)
    half = (w - 2 * m) / 2
    sy = y + .1 * IN
    for i, s in enumerate(SERVICES):
        x, yy = m + (i % 2) * half, sy + (i // 2) * .34 * IN
        b.append(f'<rect x="{x}" y="{yy - .1 * IN}" width="{.1 * IN}" height="{.1 * IN}" fill="{RED}"/>')
        t, _ = text(x + .22 * IN, yy, s, "semi", .15 * IN, INK)
        b.append(t)
    y = sy + 4 * .34 * IN + .2 * IN
    t, y = text(m, y, "INDUSTRIES", "semi", .12 * IN, RED, ls=1.5)
    b.append(t)
    t, y = text(m, y + .05 * IN, INDUSTRIES, "body", .14 * IN, "#333333", width=w - 2 * m, lh=1.55)
    b.append(t)
    t, y = text(m, y + .3 * IN, "WHY CTMS", "semi", .12 * IN, RED, ls=1.5)
    b.append(t)
    for s in ["Security-first approach", "Ohio-based engineers, no outsourcing", "Microsoft Solutions Partner", "Clear ownership, proactive protection, and long-term partnership"]:
        t, y = text(m, y + .06 * IN, "✓  " + s, "body", .14 * IN, "#333333")
        b.append(t)
    b.append(f'<rect y="{h - 1.6 * IN}" width="{w}" height="{1.6 * IN}" fill="#F4F4F4"/>')
    b.append(qr(w - m - 1.2 * IN, h - 1.4 * IN, 1.2 * IN, bg="#F4F4F4"))
    t, _ = text(m, h - .95 * IN, URL, "head", .3 * IN, INK)
    b.append(t)
    t, _ = text(m, h - .6 * IN, f"{PHONE}  ·  847 Pier Dr., Akron, OH 44307", "body", .14 * IN, "#515151")
    b.append(t)
    return doc(w, h, "".join(b), "CTMS one-pager, US Letter")


def social(w, h, square=False):
    b = [facets(w, h)]
    m = 70 if not square else 80
    l, y = logo("ctms-logo-white.svg", m, m, 300 if not square else 340)
    b.append(l)
    t, y = text(m, y + (110 if not square else 220), "Visit us at", "semi", 34, MUTED)
    b.append(t)
    t, y = text(m, y + 30, "[Event name]", "head", 78 if not square else 92, WHITE)
    b.append(t)
    t, y = text(m, y + 20, "Booth [number]  ·  [Month day–day], [City]", "semi", 34, WHITE)
    b.append(t)
    t, _ = text(m, h - m, f"{URL}  ·  Security-first managed IT & cybersecurity", "body", 26, MUTED)
    b.append(t)
    return doc(w, h, "".join(b), "CTMS event announcement")


def booth_layout():
    w, h = 600, 520
    s = 50  # 1 ft = 50 units, 10 x 10 ft booth
    ox, oy = 50, 40
    b = [f'<rect width="{w}" height="{h}" fill="#FFFFFF"/>',
         f'<rect x="{ox}" y="{oy}" width="{10 * s}" height="{10 * s}" fill="#F7F7F7" stroke="#C9C9C9" stroke-dasharray="6 4"/>',
         f'<rect x="{ox}" y="{oy}" width="{10 * s}" height="{.4 * s}" fill="{INK}"/>',
         f'<rect x="{ox + .5 * s}" y="{oy + .5 * s}" width="{2.75 * s}" height="{.5 * s}" fill="{RED}"/>',
         f'<rect x="{ox + 2.5 * s}" y="{oy + 6.5 * s}" width="{6 * s}" height="{2.5 * s}" fill="#FFFFFF" stroke="{INK}" stroke-width="2"/>',
         f'<rect x="{ox + 7.6 * s}" y="{oy + 1.2 * s}" width="{1.8 * s}" height="{1.8 * s}" fill="#FFFFFF" stroke="{INK}" stroke-width="2"/>']
    labels = [(ox + 5 * s, oy + .28 * s, "8 ft backdrop (back wall)", WHITE), (ox + 1.9 * s, oy + 1.65 * s, "Banner 33 in", INK),
              (ox + 5.5 * s, oy + 7.55 * s, "6 ft table, table throw", INK), (ox + 5.5 * s, oy + 8.1 * s, "Table signs · one-pagers · demo laptop", "#515151"),
              (ox + 8.5 * s, oy + 2.0 * s, "Demo", INK), (ox + 8.5 * s, oy + 2.45 * s, "screen", INK),
              (ox + 5 * s, oy + 4.3 * s, "Open space: 2 staff, standing", "#515151"), (ox + 5 * s, oy + 10 * s + 30, "Aisle (front)", "#515151")]
    for x, y, t, c in labels:
        b.append(f'<text x="{x}" y="{y}" font-family="Open Sans" font-size="14" font-weight="600" fill="{c}" text-anchor="middle">{esc(t)}</text>')
    b.append(f'<text x="{ox}" y="{oy - 14}" font-family="Saira" font-weight="700" font-size="18" fill="{INK}">10 × 10 ft booth (top view)</text>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><title>CTMS 10 x 10 ft booth layout</title>{"".join(b)}</svg>\n'


# ---------------------------------------------------------------- render
def fontconf():
    d = Path(tempfile.mkdtemp())
    (d / "fonts.conf").write_text(f'<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>{FONTS}</dir><include ignore_missing="yes">/etc/fonts/fonts.conf</include><cachedir>{d}</cachedir></fontconfig>')
    return {**os.environ, "FONTCONFIG_FILE": str(d / "fonts.conf")}


def render(svg_path, pdf=True, png_width=1200):
    env = fontconf()
    if pdf:
        subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(svg_path.with_suffix(".pdf")), str(svg_path)], check=True, env=env)
    subprocess.run(["rsvg-convert", "-w", str(png_width), "-o", str(svg_path.with_suffix(".png")), str(svg_path)], check=True, env=env)


def build():
    conv = KIT / "convention"
    (conv / "print").mkdir(parents=True, exist_ok=True)
    (conv / "social").mkdir(parents=True, exist_ok=True)
    for name, fn, png_w in [("banner-33x80in", banner, 600), ("table-throw-6ft-front", table_throw, 1400), ("backdrop-8x8ft", backdrop, 1200),
                            ("table-sign-5x7in", table_sign, 750), ("one-pager-letter", one_pager, 1275)]:
        p = conv / "print" / f"{name}.svg"
        p.write_text(fn())
        render(p, png_width=png_w)
        print("print", name)
    for name, (w, h, sq) in {"event-linkedin-1200x627": (1200, 627, False), "event-square-1080x1080": (1080, 1080, True)}.items():
        p = conv / "social" / f"{name}.svg"
        p.write_text(social(w, h, sq))
        render(p, pdf=False, png_width=w)
        print("social", name)
    (conv / "booth-layout-10x10.svg").write_text(booth_layout())
    render(conv / "booth-layout-10x10.svg", pdf=False, png_width=1200)

    # logos and product images (copies: the originals stay where apps reference them)
    (KIT / "logos").mkdir(exist_ok=True)
    for f in sorted(LOGOS.iterdir()):
        if f.suffix in (".svg", ".png"):
            shutil.copy2(f, KIT / "logos" / f.name)
    (KIT / "images").mkdir(exist_ok=True)
    for src, dst in [("sidebar-nav-light", "product-client-portal-light"), ("sidebar-nav-dark", "product-client-portal-dark"),
                     ("sidebar-nav-glass-dark", "product-client-portal-liquid-glass"), ("mobile-light", "product-mobile"),
                     ("signin-light", "product-sign-in"), ("email-light", "product-email-templates")]:
        shutil.copy2(SHOTS / f"{src}.png", KIT / "images" / f"{dst}.png")

    # downloads
    dl = KIT / "downloads"
    dl.mkdir(exist_ok=True)

    def zipdir(out, parts):
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
            for part in parts:
                base = KIT / part
                files = [base] if base.is_file() else sorted(p for p in base.rglob("*") if p.is_file())
                for f in files:
                    zi = zipfile.ZipInfo(str(Path("CTMS-Press-Kit") / f.relative_to(KIT)), date_time=(2026, 12, 21, 0, 0, 0))
                    zi.compress_type = zipfile.ZIP_DEFLATED
                    z.writestr(zi, f.read_bytes())
    zipdir(dl / "ctms-press-kit.zip", ["README.md", "press", "logos", "images"])
    zipdir(dl / "ctms-convention-kit.zip", ["convention", "logos", "press/boilerplate.md"])
    zipdir(dl / "ctms-logos.zip", ["logos"])
    for z in sorted(dl.iterdir()):
        print("zip", z.name, f"{z.stat().st_size // 1024} KB")


if __name__ == "__main__":
    build()
