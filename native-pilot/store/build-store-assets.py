"""Build draft Google Play graphics from the existing Fysen brand asset only."""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "native-pilot" / "store" / "generated"
OUT.mkdir(parents=True, exist_ok=True)
source = ROOT / "apps/web/public/fysen-wordmark-icon-512.png"
with Image.open(source) as raw:
    assert raw.size == (512, 512), "Review the source icon dimensions"
    icon = raw.convert("RGBA")
icon.save(OUT / "play-icon-512.png", optimize=True)
assert (OUT / "play-icon-512.png").stat().st_size <= 1024 * 1024
# Deliberately minimal brand-only feature graphic; no invented app screenshot.
# Use the icon corner colour as the matte field; preserve source aspect ratio.
background = Image.new("RGB", (1024, 500), (16, 16, 16))
mark = ImageOps.contain(icon, (420, 420), Image.Resampling.LANCZOS)
background.paste(mark, ((1024-mark.width)//2, (500-mark.height)//2), mark)
background.save(OUT / "play-feature-1024x500.png", optimize=True)
for name, size in (("play-icon-512.png",(512,512)),("play-feature-1024x500.png",(1024,500))):
    with Image.open(OUT/name) as check:
        assert check.size == size and check.format == "PNG"
    assert (OUT/name).stat().st_size <= 15 * 1024 * 1024
listing = json.loads((ROOT/"native-pilot/store/listing-nb-NO.json").read_text())
for field, limit in (("appName",30),("shortDescription",80),("fullDescription",4000)):
    assert 0 < len(listing[field]) <= limit, field
assert listing["status"] == "draft-not-submitted"
print("Draft graphics and listing length checks passed; visual review and real screenshots remain.")
