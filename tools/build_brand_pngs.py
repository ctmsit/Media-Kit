#!/usr/bin/env python3
"""Build the CTMS brand-kit PNGs from brand-assets/tokens/ctms-colors.json.

Outputs:
  brand-assets/colors/swatch-<slug>.png      one card per color (1200x800)
  brand-assets/colors/palette-<group>.png    one sheet per group
  brand-assets/colors/palette-full.png       every color on one sheet
  brand-assets/colors/theme-light-vs-dark.png semantic tokens in both themes
  brand-assets/colors/contrast-pairs.png     approved and rejected text/background pairs
  brand-assets/typography/type-specimen.png  Plus Jakarta Sans (headings) and Open Sans (body) with the type scale
  brand-assets/logos/logo-on-backgrounds.png approved logo and background pairs

Usage: python3 tools/build_brand_pngs.py
Needs: Pillow. Fonts come from brand-assets/fonts/, logos from brand-assets/logos/*.png.
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BA = ROOT / "brand-assets"
FONTS = BA / "fonts"
DATA = json.loads((BA / "tokens" / "ctms-colors.json").read_text())

DARK = "#171717"
WHITE = "#FFFFFF"
MUTED = "#515151"
SUBTLE = "#737373"
BORDER = "#E1E1E1"
RED = "#A70200"


def font(weight, size):
    name = {"regular": "OpenSans-Regular.ttf", "semibold": "OpenSans-SemiBold.ttf", "bold": "OpenSans-Bold.ttf",
            "h-semibold": "PlusJakartaSans-SemiBold.ttf", "h-bold": "PlusJakartaSans-Bold.ttf"}[weight]
    return ImageFont.truetype(str(FONTS / name), size)


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def lum(h):
    out = []
    for c in rgb(h):
        c /= 255
        out.append(c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * out[0] + 0.7152 * out[1] + 0.0722 * out[2]


def contrast(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def grade(r):
    if r >= 7:
        return "AAA"
    if r >= 4.5:
        return "AA"
    if r >= 3:
        return "AA Large"
    return "Fail"


def cmyk(h):
    r, g, b = (c / 255 for c in rgb(h))
    k = 1 - max(r, g, b)
    if k >= 1:
        return (0, 0, 0, 100)
    c, m, y = ((1 - x - k) / (1 - k) for x in (r, g, b))
    return tuple(round(v * 100) for v in (c, m, y, k))


def on(h):
    """Readable text color for a background."""
    return WHITE if contrast(WHITE, h) >= contrast(DARK, h) else DARK


def wrap(draw, text, fnt, width):
    words, lines, line = text.split(), [], ""
    for w in words:
        t = (line + " " + w).strip()
        if draw.textlength(t, font=fnt) <= width:
            line = t
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def mark(size):
    p = BA / "logos" / "2027" / "ctms-mark-red.png"
    im = Image.open(p).convert("RGBA")
    im.thumbnail((size, size), Image.LANCZOS)
    return im


def logo(name, height):
    im = Image.open(BA / "logos" / "2027" / name).convert("RGBA")
    w = round(im.width * height / im.height)
    return im.resize((w, height), Image.LANCZOS)


def header(img, draw, title, subtitle, pad=64):
    lg = logo("ctms-logo-black.png", 44)
    img.alpha_composite(lg, (pad, pad))
    draw.text((pad, pad + 80), title, font=font("h-bold", 48), fill=DARK)
    draw.text((pad, pad + 145), subtitle, font=font("regular", 24), fill=MUTED)
    draw.rectangle((pad, pad + 200, pad + 80, pad + 205), fill=RED)
    return pad + 250


def footer(draw, w, h, pad=64):
    draw.text((pad, h - pad), "CTMS Brand Kit  ·  brand-assets/tokens/ctms-tokens.css", font=font("regular", 18), fill=SUBTLE, anchor="ls")


def swatch(c, out):
    W, H = 1200, 800
    img = Image.new("RGBA", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    top = 500
    d.rectangle((0, 0, W, top), fill=c["hex"])
    if c["hex"].upper() in ("#FFFFFF", "#F7F7F7", "#FCEBEA", "#EFEFEF"):
        d.line((0, top, W, top), fill=BORDER, width=2)
    fg = on(c["hex"])
    d.text((64, 64), c["name"], font=font("h-bold", 64), fill=fg)
    d.text((64, 150), c["hex"].upper(), font=font("semibold", 36), fill=fg)
    d.text((64, top - 64), c["token"], font=font("regular", 26), fill=fg, anchor="ls")
    m = mark(56)
    if fg == WHITE:
        # white mark silhouette on dark colors
        m = Image.composite(Image.new("RGBA", m.size, (255, 255, 255, 230)), Image.new("RGBA", m.size, (0, 0, 0, 0)), m.split()[3])
    img.alpha_composite(m, (W - 64 - m.width, 64))

    r, g, b = rgb(c["hex"])
    cc, mm, yy, kk = cmyk(c["hex"])
    cols = [("HEX", c["hex"].upper()), ("RGB", f"{r}, {g}, {b}"), ("CMYK", f"{cc} {mm} {yy} {kk}")]
    x = 64
    for label, val in cols:
        d.text((x, top + 40), label, font=font("bold", 18), fill=SUBTLE)
        d.text((x, top + 66), val, font=font("semibold", 28), fill=DARK)
        x += 300
    cw, cd = contrast(WHITE, c["hex"]), contrast(DARK, c["hex"])
    d.text((x, top + 40), "CONTRAST", font=font("bold", 18), fill=SUBTLE)
    d.text((x, top + 66), f"White {cw:.1f}:1 {grade(cw)}", font=font("semibold", 22), fill=DARK)
    d.text((x, top + 96), f"Dark {cd:.1f}:1 {grade(cd)}", font=font("semibold", 22), fill=DARK)
    yy0 = top + 150
    for line in wrap(d, c["usage"], font("regular", 26), W - 128)[:3]:
        d.text((64, yy0), line, font=font("regular", 26), fill=MUTED)
        yy0 += 38
    img.convert("RGB").save(out, optimize=True)


def chip_grid(img, d, colors, x0, y0, cols, cw, ch):
    for i, c in enumerate(colors):
        x = x0 + (i % cols) * (cw + 24)
        y = y0 + (i // cols) * (ch + 24)
        d.rounded_rectangle((x, y, x + cw, y + ch), radius=14, fill=WHITE, outline=BORDER, width=2)
        light = lum(c["hex"]) > 0.8
        d.rounded_rectangle((x, y, x + cw, y + ch - 120), radius=14, fill=c["hex"], outline=BORDER if light else None, width=2)
        d.rectangle((x, y + ch - 134, x + cw, y + ch - 120), fill=c["hex"])
        if light:
            d.line((x, y + ch - 120, x + cw, y + ch - 120), fill=BORDER, width=2)
        d.text((x + 20, y + ch - 104), c["name"], font=font("bold", 24), fill=DARK)
        r, g, b = rgb(c["hex"])
        d.text((x + 20, y + ch - 70), f"{c['hex'].upper()}   RGB {r} {g} {b}", font=font("regular", 18), fill=MUTED)
        d.text((x + 20, y + ch - 42), c["token"], font=font("regular", 16), fill=SUBTLE)
    rows = (len(colors) + cols - 1) // cols
    return y0 + rows * (ch + 24)


def palette(group, out):
    cols = 4
    cw, ch = 360, 300
    rows = (len(group["colors"]) + cols - 1) // cols
    W = 64 * 2 + cols * cw + (cols - 1) * 24
    H = 314 + rows * (ch + 24) + 100
    img = Image.new("RGBA", (W, H), "#F7F7F7")
    d = ImageDraw.Draw(img)
    y = header(img, d, f"{group['title']} colors", "CTMS brand palette")
    chip_grid(img, d, group["colors"], 64, y, cols, cw, ch)
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


def palette_full(out):
    cols, cw, ch = 5, 320, 260
    W = 64 * 2 + cols * cw + (cols - 1) * 24
    H = 314
    for g in DATA["groups"]:
        H += 60 + ((len(g["colors"]) + cols - 1) // cols) * (ch + 24) + 20
    H += 100
    img = Image.new("RGBA", (W, H), "#F7F7F7")
    d = ImageDraw.Draw(img)
    y = header(img, d, "CTMS color palette", "Primary, red tones, neutrals and status colors. Hex values match ctms-tokens.css.")
    for g in DATA["groups"]:
        d.text((64, y), g["title"].upper(), font=font("bold", 20), fill=RED)
        y = chip_grid(img, d, g["colors"], 64, y + 40, cols, cw, ch) + 20
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


THEME = [
    ("--bg", "Page background", "#F7F7F7", "#171717"),
    ("--surface", "Cards, bars, inputs", "#FFFFFF", "#1F1F1F"),
    ("--surface-2", "Hover, table head", "#EFEFEF", "#262626"),
    ("--border", "Dividers", "#E1E1E1", "#333333"),
    ("--text", "Body and headings", "#171717", "#F2F2F2"),
    ("--text-muted", "Secondary text", "#515151", "#C9C9C9"),
    ("--accent", "Primary button", "#A70200", "#A70200"),
    ("--accent-hover", "Button hover", "#930200", "#BC0300"),
    ("--accent-text", "Red links and text", "#A70200", "#FF6B5E"),
    ("--success", "Healthy, resolved", "#13612E", "#5BB974"),
    ("--info", "In progress", "#1159AF", "#6AA9F0"),
    ("--warning-text", "Pending (text)", "#8A5A00", "#F5A524"),
    ("--danger", "Errors, critical", "#B82105", "#FF7A6E"),
]


def theme_sheet(out):
    W, rowh = 1600, 64
    H = 314 + 80 + len(THEME) * rowh + 100
    img = Image.new("RGBA", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    y = header(img, d, "Light and dark themes", "Semantic tokens. Components use these names; the theme swaps the value.")
    half = (W - 128 - 520) // 2
    xl, xd = 64 + 520, 64 + 520 + half
    d.rectangle((xl, y, xl + half, y + 64 + len(THEME) * rowh), fill="#F7F7F7")
    d.rectangle((xd, y, xd + half, y + 64 + len(THEME) * rowh), fill="#171717")
    d.text((64, y + 20), "TOKEN / USE", font=font("bold", 18), fill=SUBTLE)
    d.text((xl + 24, y + 20), "LIGHT", font=font("bold", 18), fill=SUBTLE)
    d.text((xd + 24, y + 20), "DARK", font=font("bold", 18), fill="#A3A3A3")
    y += 64
    for tok, use, lh, dh in THEME:
        d.line((64, y, W - 64, y), fill=BORDER, width=1)
        d.text((64, y + 10), tok, font=font("bold", 22), fill=DARK)
        d.text((64, y + 38), use, font=font("regular", 16), fill=MUTED)
        for x, h, txt in ((xl, lh, DARK), (xd, dh, "#F2F2F2")):
            d.rounded_rectangle((x + 24, y + 12, x + 64, y + 52), radius=8, fill=h, outline="#808080", width=1)
            d.text((x + 84, y + 20), h.upper(), font=font("semibold", 22), fill=txt)
        y += rowh
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


def contrast_sheet(out):
    pairs = DATA["contrast_pairs"]
    cols, cw, ch = 5, 300, 260
    rows = (len(pairs) + cols - 1) // cols
    W = 64 * 2 + cols * cw + (cols - 1) * 24
    H = 314 + rows * (ch + 24) + 120
    img = Image.new("RGBA", (W, H), "#F7F7F7")
    d = ImageDraw.Draw(img)
    y = header(img, d, "Text contrast", "WCAG 2.2: 4.5:1 for body text (AA), 3:1 for large text and icons.")
    for i, p in enumerate(pairs):
        x = 64 + (i % cols) * (cw + 24)
        yy = y + (i // cols) * (ch + 24)
        d.rounded_rectangle((x, yy, x + cw, yy + ch), radius=14, fill=p["bg"], outline=BORDER, width=2)
        d.text((x + 24, yy + 20), "Aa", font=font("bold", 64), fill=p["fg"])
        d.text((x + 24, yy + 110), "Security first.", font=font("regular", 22), fill=p["fg"])
        r = contrast(p["fg"], p["bg"])
        tag = "AVOID" if p.get("avoid") else grade(r)
        tag_bg = "#B82105" if p.get("avoid") or r < 4.5 else "#13612E"
        tw = d.textlength(tag, font=font("bold", 16)) + 24
        d.rounded_rectangle((x + cw - 24 - tw, yy + 24, x + cw - 24, yy + 54), radius=15, fill=tag_bg)
        d.text((x + cw - 24 - tw / 2, yy + 39), tag, font=font("bold", 16), fill=WHITE, anchor="mm")
        info = on(p["bg"])
        d.text((x + 24, yy + 160), f"{r:.2f}:1", font=font("bold", 26), fill=info)
        d.text((x + 24, yy + 196), p["label"], font=font("semibold", 17), fill=info)
        d.text((x + 24, yy + 222), p["use"], font=font("regular", 16), fill=info)
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


def type_sheet(out):
    W, H = 1600, 1500
    img = Image.new("RGBA", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    y = header(img, d, "Typography: Plus Jakarta Sans and Open Sans", "Plus Jakarta Sans for headings and big numbers. Open Sans for body text and UI. Both free under the SIL Open Font License.")
    weights = [("Plus Jakarta Sans", "Bold 700 · headings H1 to H4", "h-bold"),
               ("Plus Jakarta Sans", "SemiBold 600 · stat numbers", "h-semibold"),
               ("Open Sans", "Regular 400 · body text", "regular"),
               ("Open Sans", "SemiBold 600 · buttons, labels, nav", "semibold")]
    x = 64
    for family, use, wgt in weights:
        d.rounded_rectangle((x, y, x + 350, y + 230), radius=14, outline=BORDER, width=2)
        d.text((x + 28, y + 16), "Aa", font=font(wgt, 96), fill=DARK)
        d.text((x + 28, y + 142), family, font=font("bold", 22), fill=DARK)
        d.text((x + 28, y + 180), use, font=font("regular", 17), fill=MUTED)
        x += 350 + 24
    y += 280
    scale = [("H1", "48 / 700 / 1.2", "h-bold", 48, "Security & uptime matter most"),
             ("H2", "32 / 700 / 1.2", "h-bold", 32, "Real local engineers, no outsourcing"),
             ("H3", "24 / 700 / 1.2", "h-bold", 24, "Managed IT services"),
             ("H4", "20 / 700 / 1.2", "h-bold", 20, "Business continuity and disaster recovery"),
             ("Lead", "18 / 400 / 1.6", "regular", 18, "Direct and practical, with no jargon for jargon's sake."),
             ("Body", "16 / 400 / 1.6", "regular", 16, "CTMS partners with businesses that treat security and uptime as non-negotiable."),
             ("Label", "14 / 600", "semibold", 14, "Work email  ·  Get a Free Assessment  ·  Dashboard"),
             ("Eyebrow", "12 / 700 / +12%", "bold", 12, "OHIO-BASED IT & CYBERSECURITY PARTNER")]
    for name, spec, wgt, size, sample in scale:
        d.line((64, y, W - 64, y), fill=BORDER, width=1)
        d.text((64, y + 22), name, font=font("bold", 20), fill=RED)
        d.text((64, y + 50), spec, font=font("regular", 16), fill=SUBTLE)
        fill = RED if name == "Eyebrow" else DARK
        d.text((330, y + 44), sample, font=font(wgt, size * 1.6 if size < 30 else size * 1.25), fill=fill, anchor="lm")
        y += 92
    d.text((64, y + 30), "Web: --font-heading: 'Plus Jakarta Sans'  ·  --font-sans: 'Open Sans'  (fallback Segoe UI, Arial).   Office: install both from brand-assets/fonts/.", font=font("regular", 18), fill=MUTED)
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


def logo_sheet(out):
    W, H = 1600, 1120
    img = Image.new("RGBA", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    y = header(img, d, "Logo on backgrounds", "Black wordmark on light. White wordmark on dark. The red mark stays red on both.")
    tiles = [("#FFFFFF", "ctms-logo-black.png", "White  ·  black logo"),
             ("#F7F7F7", "ctms-logo-black.png", "Gray 50  ·  black logo"),
             ("#171717", "ctms-logo-white.png", "CTMS Dark  ·  white logo"),
             ("#1F1F1F", "ctms-logo-tagline-white.png", "Gray 800  ·  white logo with tagline")]
    tw, th = (W - 128 - 24) // 2, 260
    for i, (bg, f, label) in enumerate(tiles):
        x = 64 + (i % 2) * (tw + 24)
        yy = y + (i // 2) * (th + 70)
        d.rounded_rectangle((x, yy, x + tw, yy + th), radius=14, fill=bg, outline=BORDER, width=2)
        lg = logo(f, 110 if "tagline" in f else 96)
        img.alpha_composite(lg, (x + (tw - lg.width) // 2, yy + (th - lg.height) // 2))
        d.text((x, yy + th + 16), label, font=font("semibold", 20), fill=MUTED)
    footer(d, W, H)
    img.convert("RGB").save(out, optimize=True)


def main():
    colors_dir = BA / "colors"
    colors_dir.mkdir(exist_ok=True)
    (BA / "typography").mkdir(exist_ok=True)
    written = []
    for g in DATA["groups"]:
        for c in g["colors"]:
            p = colors_dir / f"swatch-{c['slug']}.png"
            swatch(c, p)
            written.append(p)
        p = colors_dir / f"palette-{g['id']}.png"
        palette(g, p)
        written.append(p)
    for fn, p in ((palette_full, colors_dir / "palette-full.png"),
                  (theme_sheet, colors_dir / "theme-light-vs-dark.png"),
                  (contrast_sheet, colors_dir / "contrast-pairs.png"),
                  (type_sheet, BA / "typography" / "type-specimen.png"),
                  (logo_sheet, BA / "logos" / "logo-on-backgrounds.png")):
        fn(p)
        written.append(p)
    for p in written:
        print(p.relative_to(ROOT))


if __name__ == "__main__":
    main()
