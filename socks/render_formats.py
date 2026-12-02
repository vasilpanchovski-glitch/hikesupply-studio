"""Socks posts in three ad formats (Vasil 2026-12-03): us vs them, iPhone notes, myth vs fact.
Each post has its own real-look photo and its own layout. Output 1080x1350 JPG in socks/posts/fmt_<name>/1.jpg.
Run: python3 socks/render_formats.py
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
RL = os.path.join(ROOT, "session", "reallook")
OUT = os.path.join(ROOT, "posts")
W, H = 1080, 1350
BAR = "/home/claude/hikesupply-studio/video/public/BarlowCondensed-ExtraBold.ttf"
BARB = "/home/claude/hikesupply-studio/video/public/BarlowCondensed-Bold.ttf"
INT = "/usr/share/fonts/opentype/inter/Inter-%s.otf"


def f_bar(s, bold=False):
    return ImageFont.truetype(BARB if bold else BAR, s)


def f_int(s, w="Regular"):
    return ImageFont.truetype(INT % w, s)


def cover(path, fx=0.5, fy=0.5):
    im = Image.open(path).convert("RGB")
    r = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x = round((im.width - W) * fx)
    y = round((im.height - H) * fy)
    return im.crop((x, y, x + W, y + H))


def shadow_text(base, xy, text, font, fill="white", blur=10, alpha=150, anchor="la", spacing=0):
    sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((xy[0], xy[1] + 4), text, font=font, fill=(0, 0, 0, alpha), anchor=anchor, spacing=spacing)
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    base.alpha_composite(sh)
    ImageDraw.Draw(base).text(xy, text, font=font, fill=fill, anchor=anchor, spacing=spacing)


def logo(base, x, y, w=210):
    lg = Image.open(os.path.join(ROOT, "brand", "logo_color.png")).convert("RGBA")
    lg = lg.resize((w, round(lg.height * w / lg.width)), Image.LANCZOS)
    sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
    a = lg.split()[3].point(lambda v: v * 0.55)
    blk = Image.new("RGBA", lg.size, (0, 0, 0, 255)); blk.putalpha(a)
    sh.paste(blk, (x, y + 3), blk); sh = sh.filter(ImageFilter.GaussianBlur(8))
    base.alpha_composite(sh)
    base.alpha_composite(lg, (x, y))
    return lg.height


def tick(d, x, y, s, col):
    d.line([(x, y + s * 0.55), (x + s * 0.38, y + s * 0.9), (x + s, y + s * 0.1)], fill=col, width=max(4, s // 7), joint="curve")


def cross(d, x, y, s, col):
    w = max(4, s // 7)
    d.line([(x, y), (x + s, y + s)], fill=col, width=w)
    d.line([(x + s, y), (x, y + s)], fill=col, width=w)


def save(img, name):
    p = os.path.join(OUT, name); os.makedirs(p, exist_ok=True)
    img.convert("RGB").save(os.path.join(p, "1.jpg"), quality=92)
    print(os.path.join(p, "1.jpg"))


# 1. Us vs them: cotton vs merino card over the top of the cabin photo, socks free below
def us_vs_them():
    b = cover(os.path.join(RL, "socks-winter-home.jpg"), 0.5, 0.5).convert("RGBA")
    cx0, cy0, cx1, cy1 = 48, 48, W - 48, 560
    card = Image.new("RGBA", b.size, (0, 0, 0, 0)); cd = ImageDraw.Draw(card)
    cd.rounded_rectangle((cx0, cy0, cx1, cy1), 34, fill=(16, 18, 20, 205))
    b.alpha_composite(card)
    d = ImageDraw.Draw(b)
    d.text((cx0 + 44, cy0 + 34), "COTTON VS MERINO", font=f_bar(84), fill="white")
    d.text((cx0 + 46, cy0 + 134), "Same cold morning. Very different feet.", font=f_int(30, "Medium"), fill=(255, 255, 255, 200))
    mid = W // 2
    top = cy0 + 205
    d.line([(mid, top), (mid, cy1 - 36)], fill=(255, 255, 255, 70), width=2)
    hf = f_bar(46, bold=True)
    d.text((cx0 + 44, top), "COTTON", font=hf, fill=(255, 255, 255, 160))
    d.text((mid + 40, top), "MERINO", font=hf, fill="white")
    rows = [("Soaks up sweat", "Moves sweat away"),
            ("Cold once it's damp", "Still warm when damp"),
            ("Smells by evening", "Stays fresher for longer")]
    rf = f_int(31, "Medium")
    y = top + 76
    for a_, m in rows:
        cross(d, cx0 + 46, y + 8, 21, (235, 110, 100))
        d.text((cx0 + 86, y), a_, font=rf, fill=(255, 255, 255, 180))
        tick(d, mid + 42, y + 6, 25, (120, 210, 140))
        d.text((mid + 82, y), m, font=rf, fill="white")
        y += 70
    logo(b, W - 56 - 200, H - 56 - 100, 200)
    save(b, "fmt_usvsthem")


# 2. iPhone notes: a winter list in the Notes look, over the snowy commute photo
def notes():
    b = cover(os.path.join(RL, "socks-winter-commute.jpg"), 0.5, 0.5).convert("RGBA")
    logo(b, W - 56 - 210, 52)
    x0, y0, x1, y1 = 44, 760, 640, 1290
    sh = Image.new("RGBA", b.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 10, x1, y1 + 10), 36, fill=(0, 0, 0, 120))
    b.alpha_composite(sh.filter(ImageFilter.GaussianBlur(18)))
    nd = ImageDraw.Draw(b)
    nd.rounded_rectangle((x0, y0, x1, y1), 36, fill=(255, 255, 255, 246))
    # notes header
    ya = f_int(26, "Medium")
    nd.text((x0 + 36, y0 + 30), "‹ Notes", font=ya, fill=(219, 160, 0))
    nd.text((x1 - 36, y0 + 30), "Done", font=f_int(26, "SemiBold"), fill=(219, 160, 0), anchor="ra")
    nd.text((x0 + 36, y0 + 86), "Winter must-haves", font=f_int(40, "Bold"), fill=(20, 20, 20))
    nd.text((x0 + 36, y0 + 142), "December 3", font=f_int(22), fill=(140, 140, 140))
    items = [(True, "Proper winter boots"), (True, "Gloves that actually work"),
             (True, "Merino socks, not cotton"), (False, "Buy 2 pairs, 3rd is free"),
             (False, "(only until Dec 31)")]
    y = y0 + 200
    itf = f_int(30, "Medium")
    for done, t in items:
        if t.startswith("("):
            nd.text((x0 + 92, y - 14), t, font=f_int(26), fill=(120, 120, 120)); y += 50; continue
        cx, cy, r = x0 + 54, y + 18, 17
        if done:
            nd.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(219, 160, 0))
            tick(nd, cx - 9, cy - 8, 18, "white")
            nd.text((x0 + 92, y), t, font=itf, fill=(150, 150, 150))
        else:
            nd.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(190, 190, 190), width=3)
            nd.text((x0 + 92, y), t, font=itf, fill=(20, 20, 20))
        y += 66
    save(b, "fmt_notes")


# 3. Myth vs fact: the soft terry inside, on the cushion close-up
def myth_fact():
    b = cover(os.path.join(RL, "socks-cover-cushion.jpg"), 0.5, 0.5).convert("RGBA")
    # dark fade at the top so the myth line reads on the wood
    g = Image.new("L", (1, H)); 
    for yy in range(H): g.putpixel((0, yy), int(max(0, 190 * (1 - yy / 520))))
    fade = Image.new("RGBA", (W, H), (12, 10, 8, 255)); fade.putalpha(g.resize((W, H)))
    b.alpha_composite(fade)
    d = ImageDraw.Draw(b)
    d.text((W - 60, 62), "MYTH", font=f_bar(44, bold=True), fill=(240, 140, 125), anchor="ra")
    mf = f_bar(108)
    t = "WOOL SOCKS ITCH"
    d.text((W - 60, 112), t, font=mf, fill="white", anchor="ra")
    tw = d.textlength(t, font=mf)
    d.line([(W - 60 - tw - 8, 178), (W - 52, 166)], fill=(240, 140, 125), width=9)
    d.text((W - 60, 262), "FACT", font=f_bar(44, bold=True), fill=(150, 220, 165), anchor="ra")
    lines = ["Merino fibres are far finer than", "regular wool, so they feel soft."]
    y = 312
    for ln in lines:
        shadow_text(b, (W - 60, y), ln, f_int(36, "SemiBold"), anchor="ra", blur=8, alpha=170); y += 48
    shadow_text(b, (60, H - 120), "Ours: 80% merino,\nsoft terry inside.", f_int(34, "SemiBold"), blur=8, alpha=190, spacing=6)
    save(b, "fmt_mythfact")


if __name__ == "__main__":
    us_vs_them(); notes(); myth_fact()
