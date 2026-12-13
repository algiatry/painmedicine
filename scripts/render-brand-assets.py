"""
Rasterize the Pain Medicine open-book mark into favicon, PWA, Apple,
and social sizes. Canonical path matches src/lib/brand.ts — keep in sync.

Usage (from repo root):
    python scripts/render-brand-assets.py
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]

TEAL = (16, 61, 60, 255)
MINT = "#acfae5"
SUN = "#ffcb88"
PAPER = (244, 248, 247, 255)
INK = (15, 23, 42, 255)
MUTED = (71, 85, 105, 255)

# 32×32 tile space — identical to src/lib/brand.ts
STROKE_32 = 4.4
RX_32 = 9
PAGES = "M5 13Q16 14 16 26Q16 14 27 13"


def draw_mark(draw: ImageDraw.ImageDraw, size: int, scale: float) -> None:
    unit = size / 32 * scale
    pad = (size - 32 * unit) / 2
    draw.ellipse((pad + 12.2 * unit, pad + 4.2 * unit,
                  pad + 19.8 * unit, pad + 11.8 * unit), fill=SUN)
    # Sample the two mirrored quadratic curves with round caps and joins.
    radius = STROKE_32 * unit / 2
    for i in range(257):
        t = i / 256
        x = pad + (5 + 22 * t - 11 * t * t) * unit
        y = pad + (13 + 2 * t + 11 * t * t) * unit
        for cx in (x, size - x):
            draw.ellipse((cx - radius, y - radius, cx + radius, y + radius), fill=MINT)


def tile(size: int, rounded: bool = True, scale: float = 1.0) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        rx = max(1, round(RX_32 / 32 * size))
        d.rounded_rectangle((0, 0, size - 1, size - 1), radius=rx, fill=TEAL)
    else:
        d.rectangle((0, 0, size - 1, size - 1), fill=TEAL)
    draw_mark(d, size, scale=scale)
    return img


def square_fill(size: int, scale: float) -> Image.Image:
    """Full-bleed teal square (Apple / maskable)."""
    img = Image.new("RGBA", (size, size), TEAL)
    d = ImageDraw.Draw(img)
    draw_mark(d, size, scale=scale)
    return img


def down(img: Image.Image, size: int) -> Image.Image:
    return img.resize((size, size), Image.Resampling.LANCZOS)


def write_svg(
    path: Path,
    rounded: bool = True,
    bg: str | None = "#103d3c",
    stroke: str | None = None,
) -> None:
    rx = f' rx="{int(RX_32)}"' if rounded and bg else ""
    bg_el = f'<rect width="32" height="32"{rx} fill="{bg}"/>' if bg else ""
    light = bg in (None, "#f4f8f7") and stroke is None
    stroke = stroke or ("#115e59" if light else MINT)
    sun = "#ac601a" if light else SUN
    path.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
{bg_el}
  <circle cx="16" cy="8" r="3.8" fill="{sun}"/>
  <path d="{PAGES}" fill="none" stroke="{stroke}" stroke-width="{STROKE_32}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
""",
        encoding="utf-8",
    )


def write_lockup_svg(path: Path) -> None:
    # Wordmark is system-sans; production lockup is the React header.
    path.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 40">
  <rect width="32" height="32" x="0" y="4" rx="9" fill="#103d3c"/>
  <circle cx="16" cy="12" r="3.8" fill="{SUN}"/>
  <path d="{PAGES}" transform="translate(0,4)" fill="none" stroke="{MINT}"
        stroke-width="{STROKE_32}" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="44" y="28" font-family="ui-sans-serif, system-ui, sans-serif"
        font-size="22" font-weight="600" fill="#0f172a">PainMedicine.com</text>
</svg>
""",
        encoding="utf-8",
    )


def save_ico(path: Path, master: Image.Image) -> None:
    master.save(path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])


def render_og_preview(path: Path) -> None:
    """Static stand-in of the share card for the brand board (not production)."""
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), PAPER[:3])
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, W, 10), fill=TEAL[:3])
    small = tile(52)
    img.paste(small, (72, 72), small)
    large = tile(320)
    img.paste(large, (1200 - 72 - 320, (H - 320) // 2), large)
    from PIL import ImageFont

    fonts = ROOT / "src/assets/og"
    font_name = ImageFont.truetype(fonts / "SourceSans3-SemiBold.ttf", 30)
    font_hero = ImageFont.truetype(fonts / "SourceSans3-Bold.ttf", 52)
    font_dom = ImageFont.truetype(fonts / "SourceSans3-Regular.ttf", 22)
    d.text((140, 80), "PainMedicine.com", font=font_name, fill=INK[:3])
    d.text((72, 390), "Understand pain.", font=font_hero, fill=INK[:3])
    d.text((72, 454), "Understand your options.", font=font_hero, fill=INK[:3])
    d.text((72, 540), "painmedicine.com", font=font_dom, fill=MUTED[:3])
    img.save(path, "PNG", optimize=True)


def main() -> None:
    brand = ROOT / "brand"
    public = ROOT / "public"
    public_brand = public / "brand"
    app = ROOT / "src" / "app"
    brand.mkdir(exist_ok=True)
    public_brand.mkdir(parents=True, exist_ok=True)

    # Master rounded tile at 1024, then downscale — keeps 16px favicon honest
    master = tile(1024, rounded=True)
    # iOS squircles the corners; keep a little extra inset vs. the rounded tile.
    square_master = square_fill(1024, scale=0.90)
    # Keep the complete mark inside the maskable icon’s central safe circle.
    maskable = square_fill(1024, scale=0.86)

    write_svg(app / "icon.svg", rounded=True)
    write_svg(brand / "mark.svg", rounded=True)
    write_svg(public_brand / "mark.svg", rounded=True)
    write_svg(brand / "mark-on-light.svg", rounded=False, bg="#f4f8f7")
    write_svg(brand / "mark-on-dark.svg", rounded=False, bg="#0f172a")
    write_svg(brand / "signal-only.svg", rounded=False, bg=None)
    write_svg(
        brand / "signal-on-teal.svg", rounded=False, bg=None, stroke=MINT
    )
    write_lockup_svg(brand / "lockup.svg")

    down(master, 192).save(public / "icon-192.png", "PNG", optimize=True)
    down(master, 512).save(public / "icon-512.png", "PNG", optimize=True)
    down(maskable, 512).save(public / "icon-512-maskable.png", "PNG", optimize=True)
    down(square_master, 180).convert("RGB").save(
        app / "apple-icon.png", "PNG", optimize=True
    )
    down(maskable, 400).save(public_brand / "social.png", "PNG", optimize=True)
    down(master, 1024).save(brand / "mark-1024.png", "PNG", optimize=True)
    save_ico(app / "favicon.ico", master)
    render_og_preview(brand / "og-preview.png")

    print("rendered:")
    for p in [
        app / "icon.svg",
        app / "favicon.ico",
        app / "apple-icon.png",
        public / "icon-192.png",
        public / "icon-512.png",
        public / "icon-512-maskable.png",
        public_brand / "mark.svg",
        public_brand / "social.png",
        brand / "mark.svg",
        brand / "og-preview.png",
    ]:
        print(f"  {p.relative_to(ROOT)}  {p.stat().st_size} bytes")


if __name__ == "__main__":
    main()
