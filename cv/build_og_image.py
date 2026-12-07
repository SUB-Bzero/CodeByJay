#!/usr/bin/env python3
"""Render public/og-image.png — the 1200x630 social preview card.

Social platforms (LinkedIn, WhatsApp, X, Slack, Facebook) do not render SVG
for og:image, so the card must be a raster PNG. This draws it with Pillow,
mirroring the site's dark + neon palette and the original SVG layout.

    python cv/build_og_image.py
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
OUT = os.path.join(HERE, "..", "public", "og-image.png")

W, H = 1200, 630

BG_TOP = (8, 11, 20)
BG_BOTTOM = (5, 7, 13)
WHITE = (255, 255, 255)
MUTED = (148, 163, 184)
DIM = (127, 143, 166)
ACCENT_TEAL = (127, 242, 220)
ACCENT_BLUE = (70, 200, 245)
ACCENT_VIOLET = (196, 181, 253)


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def vertical_gradient(size, top, bottom):
    w, h = size
    base = Image.new("RGB", (1, h))
    px = base.load()
    for y in range(h):
        t = y / max(h - 1, 1)
        px[0, y] = (
            round(top[0] + (bottom[0] - top[0]) * t),
            round(top[1] + (bottom[1] - top[1]) * t),
            round(top[2] + (bottom[2] - top[2]) * t),
        )
    return base.resize((w, h), Image.BILINEAR)


def radial_glow(size, colour, radius, centre, peak_alpha):
    """Soft circular glow, drawn oversized then blurred."""
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    cx, cy = centre
    for i in range(radius, 0, -2):
        t = 1 - (i / radius)
        alpha = int(peak_alpha * (t ** 1.6))
        d.ellipse(
            [cx - i, cy - i, cx + i, cy + i],
            fill=colour + (max(alpha, 0),),
        )
    return layer.filter(ImageFilter.GaussianBlur(60))


def accent_text_mask(draw_fn, size):
    """Draw text as a mask, then fill with a horizontal teal->violet gradient."""
    mask = Image.new("L", size, 0)
    draw_fn(ImageDraw.Draw(mask))
    grad = Image.new("RGB", size)
    gpx = grad.load()
    stops = [(0.0, ACCENT_TEAL), (0.5, ACCENT_BLUE), (1.0, ACCENT_VIOLET)]

    def sample(t):
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]
            t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                k = (t - t0) / (t1 - t0)
                return tuple(round(c0[j] + (c1[j] - c0[j]) * k) for j in range(3))
        return stops[-1][1]

    w, h = size
    for x in range(w):
        gpx[x, 0] = sample(x / max(w - 1, 1))
    for y in range(1, h):
        grad.paste(tuple(gpx[x, 0] for x in range(w)).__class__ and grad.crop((0, 0, w, 1)), (0, y))
    out = Image.new("RGBA", size, (0, 0, 0, 0))
    out.paste(grad, (0, 0), mask)
    return out


def build():
    img = vertical_gradient((W, H), BG_TOP, BG_BOTTOM).convert("RGBA")

    # subtle grid
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for x in range(0, W, 60):
        gd.line([(x, 0), (x, H)], fill=(255, 255, 255, 11), width=1)
    for y in range(0, H, 60):
        gd.line([(0, y), (W, y)], fill=(255, 255, 255, 11), width=1)
    img = Image.alpha_composite(img, grid)

    # neon glows
    img = Image.alpha_composite(
        img, radial_glow((W, H), (78, 227, 200), 420, (240, 120), 70)
    )
    img = Image.alpha_composite(
        img, radial_glow((W, H), (167, 139, 250), 380, (1010, 530), 66)
    )

    d = ImageDraw.Draw(img)

    # ---- logo mark -------------------------------------------------------
    x, y, s = 88, 96, 58
    d.rounded_rectangle(
        [x, y, x + s, y + s], radius=16,
        fill=(11, 15, 26, 255), outline=(255, 255, 255, 46), width=2,
    )
    d.line([(x + 17, y + 43), (x + 17, y + 24), (x + 24, y + 20)],
           fill=ACCENT_TEAL, width=4, joint="curve")
    d.line([(x + 36, y + 16), (x + 36, y + 33), (x + 30, y + 40)],
           fill=ACCENT_BLUE, width=4, joint="curve")
    d.ellipse([x + 37, y + 38, x + 45, y + 46], fill=ACCENT_VIOLET)

    # ---- wordmark --------------------------------------------------------
    d.text((164, 100), "JayStack", font=font("Inter-Bold.ttf", 32), fill=WHITE)
    d.text((164, 143), "C O D E B Y J A Y", font=font("Inter-Regular.ttf", 13), fill=(90, 107, 130))

    # ---- headline --------------------------------------------------------
    head = font("Inter-Bold.ttf", 82)
    d.text((88, 210), "I build products", font=head, fill=WHITE)
    mask = Image.new("L", (W, 160), 0)
    ImageDraw.Draw(mask).text((88, 0), "that go live.", font=head, fill=255)
    grad = Image.new("RGB", (W, 160))
    gp = grad.load()
    stops = [(0.0, ACCENT_TEAL), (0.5, ACCENT_BLUE), (1.0, ACCENT_VIOLET)]
    for px_x in range(W):
        t = px_x / (W - 1)
        col = stops[-1][1]
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]
            t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                k = (t - t0) / (t1 - t0)
                col = tuple(round(c0[j] + (c1[j] - c0[j]) * k) for j in range(3))
                break
        for px_y in range(160):
            gp[px_x, px_y] = col
    accent_layer = Image.new("RGBA", (W, 160), (0, 0, 0, 0))
    accent_layer.paste(grad, (0, 0), mask)
    img.alpha_composite(accent_layer, (0, 302))

    # ---- subtitle --------------------------------------------------------
    d.text(
        (88, 452),
        "Full-stack developer & cloud engineer — React, TypeScript, Firebase, AWS",
        font=font("Inter-Regular.ttf", 24),
        fill=MUTED,
    )

    # ---- footer meta -----------------------------------------------------
    meta = font("Inter-Regular.ttf", 14)
    d.text((88, 532), "PRETORIA, ZA", font=meta, fill=DIM)
    d.ellipse([248, 537, 256, 545], fill=ACCENT_TEAL)
    d.text((272, 532), "OPEN FOR WORK", font=meta, fill=DIM)
    d.ellipse([440, 537, 448, 545], fill=ACCENT_BLUE)
    d.text((464, 532), "GITHUB.COM/SUB-BZERO", font=meta, fill=DIM)

    d.rectangle([88, 576, 1112, 577], fill=(255, 255, 255, 26))

    img.convert("RGB").save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT} ({os.path.getsize(OUT)} bytes)")


if __name__ == "__main__":
    build()
