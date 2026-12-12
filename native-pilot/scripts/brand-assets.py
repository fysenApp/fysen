from pathlib import Path
import sys
from PIL import Image
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
source = root.parent / "apps/mobile/assets"
icon = Image.open(source / "icon.png").convert("RGBA")
foreground = Image.open(source / "adaptive-icon.png").convert("RGBA")
assert icon.size == foreground.size == (1024, 1024)
background = "#090b09"
platform = sys.argv[1]
def resize_asset(target, source_image, splash=False, opaque=False):
    with Image.open(target) as old:
        w, h = old.size
    if splash:
        canvas = Image.new("RGBA", (w,h), background)
        side = max(1, int(min(w,h)*0.42))
        mark = source_image.resize((side,side), Image.Resampling.LANCZOS)
        canvas.alpha_composite(mark, ((w-side)//2,(h-side)//2))
    else:
        canvas = source_image.resize((w,h), Image.Resampling.LANCZOS)
    if opaque:
        solid=Image.new("RGBA",canvas.size,background)
        solid.alpha_composite(canvas)
        canvas=solid.convert("RGB")
    canvas.save(target)
    print(target.relative_to(root), w,h)
if platform == "android":
    res=root/"android/app/src/main/res"
    icons=[p for p in res.rglob("*.png") if p.stem in ("ic_launcher","ic_launcher_round","ic_launcher_foreground")]
    splashes=list(res.rglob("splash.png"))
    assert icons and splashes, "Missing generated Android icon/splash templates"
    for p in icons:
        resize_asset(p, foreground if p.stem=="ic_launcher_foreground" else icon)
    for p in splashes:
        resize_asset(p,icon,splash=True,opaque=True)
    for p in res.rglob("*.xml"):
        if p.name=="ic_launcher_background.xml":
            tree=ET.parse(p)
            for elem in tree.getroot().iter("color"):
                if elem.get("name")=="ic_launcher_background":elem.text="#070807"
            tree.write(p,encoding="utf-8",xml_declaration=True)
elif platform=="ios":
    assets=root/"ios/App/App/Assets.xcassets"
    icons=list((assets/"AppIcon.appiconset").glob("*.png"))
    splashes=list((assets/"Splash.imageset").glob("*.png"))
    assert icons and splashes, "Missing generated iOS icon/splash templates"
    for p in icons:resize_asset(p,icon,opaque=True)
    for p in splashes:resize_asset(p,icon,splash=True,opaque=True)
else: raise ValueError("android or ios required")
