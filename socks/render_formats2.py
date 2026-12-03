"""Five more socks ad formats (Vasil 2026-12-03, creative test): old vs new, Google search,
text message, warning, don't buy this. Each its own photo (3 stripes or stripes hidden) and own layout.
Run: python3 socks/render_formats2.py
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render_formats import W, H, RL, f_bar, f_int, cover, shadow_text, logo, tick, cross, save
from PIL import Image, ImageDraw, ImageFilter


def soft_shadow(b, box, r, blur=18, alpha=110, dy=10):
    sh = Image.new("RGBA", b.size, (0, 0, 0, 0))
    x0, y0, x1, y1 = box
    ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + dy, x1, y1 + dy), r, fill=(0, 0, 0, alpha))
    b.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)))


def pill(d, xy, text, font, fg, bg, pad=(22, 10), anchor_center=True):
    tw = d.textlength(text, font=font)
    asc, desc = font.getmetrics()
    x, y = xy
    if anchor_center:
        x -= (tw + 2 * pad[0]) / 2
    d.rounded_rectangle((x, y, x + tw + 2 * pad[0], y + asc + desc + 2 * pad[1]), (asc + desc) // 2 + pad[1], fill=bg)
    d.text((x + pad[0], y + pad[1]), text, font=font, fill=fg)


# 4. Old vs new: one foot in a cotton sock, one in merino (hf_ba1, 3 stripes)
def old_vs_new():
    b = cover(os.path.join(RL, "hf_ba1.jpg"), 0.5, 0.55).convert("RGBA")
    d = ImageDraw.Draw(b)
    d.multiline_text((W - 60, 70), "OLD SOCK.\nNEW SOCK.", font=f_bar(112), fill=(28, 30, 34), anchor="ra", align="right", spacing=-4)
    d.multiline_text((W - 60, 330), "Your feet can\ntell the difference.", font=f_int(36, "Medium"), fill=(55, 58, 64), anchor="ra", align="right", spacing=6)
    pf = f_bar(44, bold=True)
    pill(d, (300, 1010), "OLD: COTTON", pf, (40, 40, 40), (255, 255, 255, 235))
    pill(d, (790, 1010), "NEW: 80% MERINO", pf, "white", (25, 38, 64, 235))
    sf = f_int(28, "Medium")
    d.text((300, 1092), "Cold once it's damp", font=sf, fill=(45, 45, 48), anchor="ma")
    d.text((790, 1092), "Warm even when damp", font=sf, fill=(45, 45, 48), anchor="ma")
    logo(b, W // 2 - 95, H - 140, 190)
    save(b, "fmt_oldnew")


# 5. Google search: the question people type, answered (hf_dry, 3 stripes)
def google_search():
    b = cover(os.path.join(RL, "hf_dry.jpg"), 0.5, 0.6).convert("RGBA")
    # search bar near the top
    x0, y0, x1, y1 = 60, 90, W - 60, 190
    soft_shadow(b, (x0, y0, x1, y1), 50)
    d = ImageDraw.Draw(b)
    d.rounded_rectangle((x0, y0, x1, y1), 50, fill="white")
    # magnifier
    cx, cy = x0 + 58, (y0 + y1) // 2
    d.ellipse((cx - 17, cy - 19, cx + 13, cy + 11), outline=(110, 110, 110), width=5)
    d.line([(cx + 10, cy + 8), (cx + 24, cy + 22)], fill=(110, 110, 110), width=6)
    d.text((x0 + 100, cy), "do merino socks smell after a day", font=f_int(36, "Regular"), fill=(32, 33, 36), anchor="lm")
    d.line([(x1 - 70, cy - 22), (x1 - 70, cy + 22)], fill=(26, 115, 232), width=3)
    # answer card below the bar
    ax0, ay0, ax1, ay1 = 60, 225, W - 60, 535
    soft_shadow(b, (ax0, ay0, ax1, ay1), 28)
    d.rounded_rectangle((ax0, ay0, ax1, ay1), 28, fill=(255, 255, 255, 245))
    d.text((ax0 + 44, ay0 + 36), "Short answer: far less than cotton.", font=f_int(40, "Bold"), fill=(32, 33, 36))
    body = ["Merino wool naturally resists odour, so socks",
            "stay fresher for longer, even after a full day",
            "in boots. Ours are 80% merino."]
    y = ay0 + 108
    for ln in body:
        d.text((ax0 + 44, y), ln, font=f_int(33), fill=(77, 81, 86)); y += 48
    d.text((ax0 + 44, y + 12), "hikesupplyco.com", font=f_int(27, "Medium"), fill=(26, 13, 171))
    save(b, "fmt_google")


# 6. Text message: a chat about cold feet on the commute (socks-winter-train, stripes hidden)
def text_message():
    b = cover(os.path.join(RL, "socks-winter-train.jpg"), 0.5, 0.5).convert("RGBA")
    d = ImageDraw.Draw(b)
    msgs = [("in", "standing on this platform and\nI can't feel my toes"),
            ("out", "cotton socks again?"),
            ("in", "...yes"),
            ("out", "get merino ones. buy 2 and\nthe 3rd pair is free this month")]
    mf = f_int(34, "Regular")
    y = 90
    for side, t in msgs:
        bb = d.multiline_textbbox((0, 0), t, font=mf, spacing=8)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        bw, bh = tw + 56, th + 44
        if side == "in":
            x0 = 56; fill = (233, 233, 235, 248); fg = (20, 20, 20)
        else:
            x0 = W - 56 - bw; fill = (10, 132, 255, 250); fg = "white"
        soft_shadow(b, (x0, y, x0 + bw, y + bh), 34, blur=12, alpha=70, dy=6)
        d = ImageDraw.Draw(b)
        d.rounded_rectangle((x0, y, x0 + bw, y + bh), 34, fill=fill)
        d.multiline_text((x0 + 28, y + 18), t, font=mf, fill=fg, spacing=8)
        y += bh + 22
    shadow_text(b, (W - 60, y - 6), "Delivered", f_int(24, "Medium"), anchor="ra", blur=6, alpha=200)
    logo(b, 60, H - 150, 190)
    save(b, "fmt_text")


# 7. Warning: snow and cotton socks (socks-why-damp, stripes hidden by the boot)
def warning():
    b = cover(os.path.join(RL, "socks-why-damp.jpg"), 0.5, 0.5).convert("RGBA")
    g = Image.new("L", (1, H))
    for yy in range(H):
        g.putpixel((0, yy), int(max(0, 200 * (yy - 760) / 590)) if yy > 760 else 0)
    fade = Image.new("RGBA", (W, H), (10, 14, 20, 255)); fade.putalpha(g.resize((W, H)))
    b.alpha_composite(fade)
    d = ImageDraw.Draw(b)
    # warning label bottom left, sign-style yellow block (small, photo stays visible)
    x0, y0 = 60, 880
    pill(d, (x0, y0), "WARNING", f_bar(52, bold=True), (20, 20, 20), (255, 204, 0), pad=(26, 8), anchor_center=False)
    shadow_text(b, (x0, y0 + 100), "Cotton socks + snow\n= cold, wet feet all day.", f_bar(76), spacing=2)
    shadow_text(b, (x0 + 2, y0 + 290), "Merino stays warm even when damp.", f_int(34, "SemiBold"), blur=8, alpha=190)
    logo(b, W - 60 - 190, 60, 190)
    save(b, "fmt_warning")


# 8. Don't buy this (hero_navy_boots, stripes hidden)
def dont_buy():
    b = cover(os.path.join(RL, "hero_navy_boots.jpg"), 0.5, 0.5).convert("RGBA")
    # darken the top for the big line
    g = Image.new("L", (1, H))
    for yy in range(H):
        g.putpixel((0, yy), int(max(0, 170 * (1 - yy / 600))))
    fade = Image.new("RGBA", (W, H), (8, 8, 8, 255)); fade.putalpha(g.resize((W, H)))
    b.alpha_composite(fade)
    shadow_text(b, (60, 70), "DON'T BUY\nTHESE SOCKS", f_bar(138), spacing=-10)
    shadow_text(b, (64, 380), "...if you like cold feet.", f_int(42, "SemiBold"))
    d = ImageDraw.Draw(b)
    shadow_text(b, (W - 60, H - 170), "Buy 2 pairs, the 3rd is free.", f_int(36, "Bold"), anchor="ra", blur=8, alpha=200)
    shadow_text(b, (W - 60, H - 115), "December only. hikesupplyco.com", f_int(28, "Medium"), anchor="ra", blur=8, alpha=200)
    save(b, "fmt_dontbuy")


if __name__ == "__main__":
    old_vs_new(); google_search(); text_message(); warning(); dont_buy()
