#!/usr/bin/env python3
"""Produce reviewable cuisine cutouts from existing public food images."""
import hashlib
import json
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps
import pillow_avif  # registers AVIF
from rembg import new_session, remove

root = Path(__file__).resolve().parents[1]
web = root / "apps/web"
images = web / "public/dish-images"
out = images / "cuisine-cutouts"
review = root / "cuisine-cutout-review"
component = web / "components/cuisine-explorer.tsx"
css = web / "styles/home-discovery-refresh.css"
sources = [
    ("Asiatisk", "ramen"), ("Indisk", "butter-chicken"),
    ("Fast food", "cheeseburger"), ("Italiensk", "pizza-margherita"),
    ("Midtøsten", "hummus"), ("Mexicansk", "tacos-al-pastor"),
    ("Afrikansk", "koshari"), ("Fransk", "cuisine-fransk"),
    ("Spansk", "cuisine-spansk"), ("Gresk", "cuisine-gresk"),
    ("Amerikansk", "grillet-biff"), ("Nordisk", "rekesmorbrod"),
]
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def alpha_check(im, name):
    if im.mode != "RGBA" or im.size != (512, 512):
        raise ValueError(f"{name}: expected 512px RGBA")
    a = im.getchannel("A")
    hist = a.histogram()
    clear = hist[0] / 512**2
    solid = sum(hist[240:]) / 512**2
    if not (0.08 <= clear <= 0.92 and solid >= 0.06):
        raise ValueError(f"{name}: implausible matte {clear=} {solid=}")
    if any(a.getpixel(p) != 0 for p in [(0,0),(511,0),(0,511),(511,511)]):
        raise ValueError(f"{name}: opaque corner")
    return {"clear_fraction": round(clear, 4), "solid_fraction": round(solid, 4)}

def main():
    out.mkdir(parents=True, exist_ok=True)
    review.mkdir(exist_ok=True)
    session = new_session("u2net", providers=["CPUExecutionProvider"])
    code = component.read_text(encoding="utf-8")
    m = re.search(r"const cuisineChoiceImages:.*? = \{(.*?)\n\};", code, re.S)
    if not m:
        raise ValueError("Cuisine map missing")
    block = m.group(1)
    sheet = Image.new("RGB", (3*180*3, 4*205), "#202020")
    draw = ImageDraw.Draw(sheet)
    rows = []
    for i, (name, slug) in enumerate(sources):
        suffix = "webp" if slug.startswith("cuisine-") else "avif"
        original = images / f"{slug}-thumb-512.{suffix}"
        source_hash = sha(original)
        with Image.open(original) as im:
            rgb = im.convert("RGB")
        # Preserve the source colors and food geometry; segmentation changes alpha only.
        if rgb.size != (512,512):
            raise ValueError(f"{slug}: unexpected source size {rgb.size}")
        mask = remove(rgb, session=session, only_mask=True).convert("L")
        if mask.size != rgb.size:
            mask = mask.resize(rgb.size, Image.Resampling.LANCZOS)
        mask = mask.point([0 if v <= 12 else 255 if v >= 245 else v for v in range(256)])
        rgba = rgb.convert("RGBA")
        rgba.putalpha(mask)
        dest = out / f"{slug}.webp"
        rgba.save(dest, format="WEBP", lossless=True, method=6, exact=True)
        with Image.open(dest) as im:
            result = im.copy()
        data = alpha_check(result, slug)
        assert sha(original) == source_hash
        rows.append({"category":name, "source":original.name, "source_sha256":source_hash,
                     "file":dest.name, "sha256":sha(dest), **data})
        x,y = (i%3)*540, (i//3)*205
        draw.text((x+6,y+5),name,fill="white")
        for j,(pic,bg) in enumerate([(rgb,"#131713"),(result,"#131713"),(result,"#f2f1eb")]):
            tile = Image.new("RGBA",(180,180),bg)
            thumb = ImageOps.contain(pic.convert("RGBA"),(180,180))
            tile.alpha_composite(thumb,((180-thumb.width)//2,(180-thumb.height)//2))
            sheet.paste(tile.convert("RGB"),(x+j*180,y+25))
        old = '"/dish-images/'+original.name+'"'
        if block.count(old) != 1:
            raise ValueError(f"Unexpected mapping: {original.name}")
        block = block.replace(old, '"/dish-images/cuisine-cutouts/'+dest.name+'"')
        print(name, data, flush=True)
    sheet.save(review/"before-dark-light.jpg", quality=94)
    (review/"audit.json").write_text(json.dumps({"model":"u2net",
        "visual_review_completed":False,"approved_for_production":False,
        "images":rows},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    component.write_text(code[:m.start(1)]+block+code[m.end(1):],encoding="utf-8")
    style = css.read_text(encoding="utf-8")
    old = "  object-fit: contain;\n  border-radius: 8px;\n}\n.cuisineBrowseChoiceName"
    new = "  object-fit: contain;\n  background: transparent;\n  border-radius: 0;\n}\n.cuisineBrowseChoiceName"
    if style.count(old) != 1:
        raise ValueError("Cuisine image styling changed")
    css.write_text(style.replace(old,new),encoding="utf-8")
    print("12 alpha candidates; manual visual review required.")

if __name__ == "__main__":
    main()
