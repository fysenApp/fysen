#!/usr/bin/env python3
"""Restore serving vessels lost in first-pass neural segmentation.

The reviewed source photos stay unchanged. The five masks below are revision
candidates, not an automatic visual approval. All other cutouts stay identical.
"""
import hashlib
import json
from pathlib import Path
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageChops
import pillow_avif

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "apps/web/public/dish-images"
OUT = IMAGES / "cuisine-cutouts"
REVIEW = ROOT / "cuisine-cutout-review"
S = 4
N = 512
# Contours traced against the original 512px WebP photos.
# Paella handles are separate strokes, so their hollow interiors remain clear.
CONTOURS = {
    "cuisine-fransk": [
        (16,268),(18,244),(31,211),(49,189),(76,168),(108,153),
        (142,141),(155,138),(165,119),(190,101),(218,92),(244,92),
        (267,98),(294,113),(310,122),(331,117),(351,123),(367,142),
        (387,146),(413,158),(437,172),(459,192),(477,216),(487,239),
        (491,267),(486,300),(471,331),(450,355),(420,378),(385,398),
        (340,414),(294,424),(248,428),(200,426),(157,418),(116,405),
        (80,384),(51,359),(30,330),(19,300),
    ],
    "cuisine-spansk": [
        (9,248),(13,213),(24,181),(45,151),(72,126),(109,107),
        (150,94),(197,88),(245,88),(294,93),(338,103),(379,119),
        (416,137),(449,160),(475,185),(491,215),(500,250),(496,281),
        (484,312),(462,340),(429,366),(389,388),(345,402),(294,413),
        (245,415),(194,410),(149,397),(107,379),(71,356),(42,330),
        (21,301),(10,274),
    ],
    "cuisine-gresk": [
        (9,251),(12,217),(25,183),(44,153),(70,127),(101,104),
        (137,85),(177,72),(218,64),(258,61),(300,64),(341,73),
        (379,90),(414,111),(445,138),(471,169),(488,201),(499,235),
        (500,269),(493,303),(479,334),(456,362),(426,386),(390,408),
        (350,423),(305,436),(258,442),(209,439),(164,429),(123,414),
        (86,393),(57,366),(34,336),(17,301),
    ],
}
HANDLES = [
    [(373,108),(379,93),(390,81),(404,77),(418,78),(439,85),
     (461,96),(479,109),(489,121),(491,131),(483,142),(462,157)],
    [(58,342),(39,347),(25,352),(17,361),(15,372),(23,386),
     (40,401),(62,415),(83,425),(104,427),(114,419),(127,395)],
]
def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def traced_mask(slug):
    mask = Image.new("L",(N*S,N*S),0)
    draw = ImageDraw.Draw(mask)
    draw.polygon([(x*S,y*S) for x,y in CONTOURS[slug]],fill=255)
    if slug == "cuisine-spansk":
        for line in HANDLES:
            draw.line([(x*S,y*S) for x,y in line],fill=255,width=9*S,joint="curve")
    return mask.resize((N,N),Image.Resampling.LANCZOS)

def black_source_mask(rgb, prior):
    # Black studio backgrounds are distinguishable from the original white
    # plate / steel rim. Keep the connected silhouette and enclosed dark pixels.
    data = np.asarray(rgb)
    bright = data.max(axis=2)
    corners = np.concatenate([bright[:8,:8].ravel(),bright[:8,-8:].ravel(),
                              bright[-8:,:8].ravel(),bright[-8:,-8:].ravel()])
    threshold = max(12, int(np.percentile(corners,99))+7)
    solid = np.asarray(prior)>240
    visible = bright>threshold
    labels,count = ndimage.label(visible,structure=np.ones((3,3)))
    overlap = np.bincount(labels[solid].ravel(),minlength=count+1)
    overlap[0]=0
    keep = np.flatnonzero(overlap>=max(15,int(solid.sum()*0.001)))
    foreground = np.isin(labels,keep) | solid
    foreground = ndimage.binary_fill_holes(ndimage.binary_closing(foreground,iterations=2))
    # Preserve all source pixels and use only the mask to change opacity.
    matte = Image.fromarray((foreground*255).astype(np.uint8))
    return matte

def main():
    audit_path = REVIEW/"audit.json"
    audit = json.loads(audit_path.read_text(encoding="utf-8"))
    changes = set(CONTOURS) | {"ramen","butter-chicken"}
    sheet = Image.new("RGB",(4*256,5*280),"#252525")
    draw = ImageDraw.Draw(sheet)
    row=0
    for entry in audit["images"]:
        slug = entry["file"].removesuffix(".webp")
        original = IMAGES/entry["source"]
        dest = OUT/entry["file"]
        if sha(original)!=entry["source_sha256"] or sha(dest)!=entry["sha256"]:
            raise ValueError(f"Unexpected source or candidate revision: {slug}")
        if slug not in changes:
            continue
        with Image.open(original) as im:
            rgb = im.convert("RGB")
        with Image.open(dest) as im:
            prior = im.convert("RGBA")
        old_alpha=prior.getchannel("A")
        restored=traced_mask(slug) if slug in CONTOURS else black_source_mask(rgb,old_alpha)
        alpha=ImageChops.lighter(old_alpha,restored)
        alpha=alpha.point([0 if v<10 else 255 if v>245 else v for v in range(256)])
        rgba=rgb.convert("RGBA")
        rgba.putalpha(alpha)
        hist=alpha.histogram()
        clear=hist[0]/N**2
        solid=sum(hist[240:])/N**2
        if not (0.03 <= clear <= 0.92 and solid >= entry["solid_fraction"]):
            raise ValueError(f"Implausible restored matte: {slug} {clear=} {solid=}")
        if any(alpha.getpixel(p)!=0 for p in [(0,0),(511,0),(0,511),(511,511)]):
            raise ValueError(f"Nontransparent corner: {slug}")
        rgba.save(dest,format="WEBP",lossless=True,method=6,exact=True)
        with Image.open(dest) as im:
            result=im.convert("RGBA")
        assert result.getchannel("A").tobytes()==alpha.tobytes()
        assert sha(original)==entry["source_sha256"]
        entry["initial_sha256"]=entry["sha256"]
        entry["sha256"]=sha(dest)
        entry["clear_fraction"]=round(clear,4)
        entry["solid_fraction"]=round(solid,4)
        entry["refinement"]="source-connected silhouette" if slug not in CONTOURS else "hand-traced vessel contour"
        draw.text((5,row*280+5),entry["category"],fill="white")
        for col,(pic,bg) in enumerate([(rgb,"#000000"),(prior,"#f2f1eb"),
                                        (result,"#f2f1eb"),(result,"#000000")]):
            tile=Image.new("RGBA",(256,256),bg)
            tile.alpha_composite(pic.convert("RGBA").resize((256,256),Image.Resampling.LANCZOS))
            sheet.paste(tile.convert("RGB"),(col*256,row*280+24))
        row+=1
        print(slug,entry["clear_fraction"],entry["solid_fraction"],flush=True)
    assert row==5
    audit["visual_review_completed"]=False
    audit["approved_for_production"]=False
    audit["refinement_review"]="Five serving vessels restored; original, first cutout, revised light, revised black."
    audit_path.write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    sheet.save(REVIEW/"vessel-refinement.jpg",quality=94)

if __name__=="__main__":
    main()
