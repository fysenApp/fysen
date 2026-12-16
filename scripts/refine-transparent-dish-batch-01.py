#!/usr/bin/env python3
"""Refine two held dish candidates without altering the reviewed 22 or originals."""
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageOps
import pillow_avif
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "apps/web/public/dish-images"
OLD = ROOT / "assets/fysen-image-candidates/transparent-dish-batch-01"
OUT = ROOT / "assets/fysen-image-candidates/transparent-dish-batch-01-refinement"
SIZE = 512

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def smooth_closed(points):
    # Closed Catmull-Rom curve through manually traced plate-rim landmarks.
    result=[]
    n=len(points)
    for i in range(n):
        a,b,c,d=[np.asarray(points[j%n],dtype=float) for j in (i-1,i,i+1,i+2)]
        for t in np.linspace(0,1,12,endpoint=False):
            v=.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
            result.append(tuple(v))
    return result

def polygon(points,smooth=False):
    im=Image.new("L",(SIZE*4,SIZE*4),0)
    if smooth:
        points=smooth_closed(points)
    ImageDraw.Draw(im).polygon([(round(x*4),round(y*4)) for x,y in points],fill=255)
    return im.resize((SIZE,SIZE),Image.Resampling.LANCZOS)

def salmon(rgb,prior):
    # Restrict the opaque plate to its real clipped outer silhouette.
    # Exclude the connected brown table and diffuse background above the rim.
    plate=polygon([(-6,241),(20,222),(52,211),(93,206),(151,199),
        (208,194),(277,197),(329,205),(371,215),(411,230),(446,248),
        (475,269),(517,283),(517,337),(491,354),(457,370),(414,383),
        (367,394),(315,399),(257,400),(200,395),(145,382),(94,365),
        (48,345),(-6,328)])
    food=polygon([(2,302),(6,286),(18,266),(34,246),(51,234),
        (77,222),(96,208),(111,187),(125,171),(140,158),(155,148),
        (168,145),(178,136),(192,133),(213,131),(232,125),(252,124),
        (279,131),(296,140),(305,158),(314,187),(325,212),(340,233),
        (348,247),(359,258),(380,267),(393,269),(405,282),(410,300),
        (388,320),(350,345),(310,353),(269,347),(225,343),(174,346),
        (126,344),(84,337),(44,323)])
    garnish_roi=polygon([(76,238),(82,207),(99,183),(111,163),(130,148),
        (145,139),(160,119),(167,103),(172,86),(190,79),(203,91),
        (211,81),(230,65),(246,62),(260,53),(280,59),(301,68),
        (333,96),(329,115),(324,132),(317,145),(310,163),(313,190),
        (288,226),(254,219),(216,192),(177,171),(148,178),(122,211),
        (107,245)])
    pixels=np.asarray(rgb,dtype=np.int16)
    r,g,b=pixels[:,:,0],pixels[:,:,1],pixels[:,:,2]
    green=(g>=r*0.92)&(g>=b*1.12)&(g>=38)&((g-b)>=12)
    purple=(b>=g+10)&(r>=g+5)&(b>=55)
    yellow=(r>=70)&(g>=60)&(b+24<np.minimum(r,g))&(g>=r*.72)
    leaves=(green|purple|yellow)&(np.asarray(garnish_roi)>0)
    leaves=ndimage.binary_closing(leaves,iterations=1)
    # Remove isolated background speckles, preserve thin stems and petals.
    labs,n=ndimage.label(leaves,structure=np.ones((3,3)))
    counts=np.bincount(labs.ravel(),minlength=n+1)
    counts[0]=0
    leaves=np.isin(labs,np.flatnonzero(counts>=8))
    garnish=Image.fromarray((leaves*255).astype(np.uint8),"L")
    return ImageChops.lighter(ImageChops.lighter(plate,food),garnish)

def white_fish(rgb,prior):
    # The entire dark rim belongs to the plate. Restore the missing right edge
    # and upper arc from the unchanged source pixels.
    plate=polygon([(266,3),(317,10),(359,28),(392,57),(418,96),
        (438,144),(449,193),(453,245),(450,298),(440,350),
        (421,394),(392,434),(355,468),(313,494),(266,507),
        (218,501),(177,484),(141,460),(109,425),(85,384),
        (69,340),(61,295),(60,248),(64,202),(75,158),
        (91,116),(115,78),(145,48),(182,24),(223,8)],smooth=True)
    return plate

def check(im):
    assert im.mode=="RGBA" and im.size==(SIZE,SIZE)
    a=im.getchannel("A")
    hist=a.histogram()
    clear=hist[0]/SIZE**2
    solid=sum(hist[240:])/SIZE**2
    corners=[a.getpixel(p) for p in [(0,0),(511,0),(0,511),(511,511)]]
    assert .03<=clear<=.92 and solid>=.06 and corners==[0,0,0,0],(clear,solid,corners)
    return {"clear_fraction":round(clear,4),"solid_fraction":round(solid,4),"corners":corners}

def main():
    report=json.loads((OLD/"audit.json").read_text())
    entries={e["id"]:e for e in report["images"]}
    OUT.mkdir(parents=True,exist_ok=True)
    sheet=Image.new("RGB",(1024,560),"#232323")
    draw=ImageDraw.Draw(sheet)
    rows=[]
    for idx,(id,mask_fn) in enumerate([("grillet-laks",salmon),("stekt-hvit-fisk",white_fish)]):
        entry=entries[id]
        source=SOURCE/entry["source"]
        old=OLD/entry["file"]
        assert digest(source)==entry["source_sha256"]
        assert digest(old)==entry["sha256"]
        with Image.open(source) as original:
            rgb=original.convert("RGB")
        with Image.open(old) as previous:
            prior=previous.convert("RGBA")
        assert rgb.size==(SIZE,SIZE)
        alpha=mask_fn(rgb,prior).point([0 if i<12 else 255 if i>245 else i for i in range(256)])
        result=rgb.convert("RGBA")
        result.putalpha(alpha)
        metrics=check(result)
        path=OUT/entry["file"]
        result.save(path,format="WEBP",lossless=True,method=6,exact=True)
        with Image.open(path) as im:
            decoded=im.convert("RGBA")
        check(decoded)
        mask=np.asarray(decoded.getchannel("A"))>0
        assert np.array_equal(np.asarray(decoded)[:,:,:3][mask],np.asarray(rgb)[mask])
        assert decoded.getchannel("A").tobytes()==alpha.tobytes()
        assert digest(source)==entry["source_sha256"] and digest(old)==entry["sha256"]
        rows.append({**entry,**metrics,"sha256":digest(path),"previous_sha256":entry["sha256"],
                     "method":"source-specific contour refinement","visual_review_completed":False,
                     "approved_for_production":False})
        draw.text((8,idx*280+4),id+" | source / first cutout on light / refined on black / refined on light",fill="white")
        for col,(pic,bg) in enumerate([(rgb,"black"),(prior,"#f2f1eb"),(decoded,"black"),(decoded,"#f2f1eb")]):
            tile=Image.new("RGBA",(256,256),bg)
            tile.alpha_composite(ImageOps.contain(pic.convert("RGBA"),(256,256)))
            sheet.paste(tile.convert("RGB"),(col*256,idx*280+24))
    sheet.save(OUT/"refinement-review.jpg",quality=94)
    (OUT/"audit.json").write_text(json.dumps({"review_required":True,"visual_review_completed":False,
        "approved_for_production":False,"images":rows},ensure_ascii=False,indent=2)+"\n")
    print("Two isolated refinement candidates created; visual review required.")

if __name__=="__main__":
    main()
