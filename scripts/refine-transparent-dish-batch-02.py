#!/usr/bin/env python3
"""Refine the two held cutouts using the unchanged source photos."""
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageChops, ImageOps
import pillow_avif

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/"apps/web/public/dish-images"
OLD=ROOT/"assets/fysen-image-candidates/transparent-dish-batch-02"
OUT=ROOT/"assets/fysen-image-candidates/transparent-dish-batch-02-refinement"
N=512

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def contour(points):
    im=Image.new("L",(N*4,N*4),0)
    ImageDraw.Draw(im).polygon([(round(x*4),round(y*4)) for x,y in points],fill=255)
    return im.resize((N,N),Image.Resampling.LANCZOS)

def handle(rgb,old):
    # The negative space is an actual hole, not dark food or ceramic.
    hole=contour([(332,80),(337,73),(348,68),(361,64),(377,63),
        (390,66),(400,73),(410,83),(419,96),(426,110),(430,121),
        (427,128),(420,133),(410,136),(396,135),(382,131),
        (369,125),(357,117),(347,107),(338,96),(332,88)])
    result=rgb.convert("RGBA")
    result.putalpha(ImageChops.multiply(old.getchannel("A"),ImageChops.invert(hole)))
    return result

def steam(rgb,old):
    # A separate matte for the steam above the pot, outside both side bowls
    # and the main bowl rim. Recover translucent neutral steam from its
    # black-backed source instead of retaining an opaque dark silhouette.
    region=contour([(174,0),(315,0),(311,22),(307,43),(306,63),
        (308,74),(289,72),(265,70),(244,71),(222,73),
        (200,76),(191,69),(182,54),(174,46)])
    src=np.asarray(rgb,dtype=np.float32)
    prior=np.asarray(old,dtype=np.float32)
    brightness=src.max(axis=2)
    chroma=brightness-src.min(axis=2)
    weight=np.asarray(region,dtype=np.float32)/255
    weight*=((brightness<=115)&(chroma<=24))
    a0=prior[:,:,3]/255
    a1=np.where(brightness<=3,0,brightness/255)
    # De-premultiply only in the steam region. Solid pixels outside it are
    # preserved bit for bit; composition on black remains the source color.
    a=a0*(1-weight)+a1*weight
    premult=src*a0[:,:,None]*(1-weight[:,:,None])+src*weight[:,:,None]*(a1>0)[:,:,None]
    colors=np.divide(premult,a[:,:,None],out=np.zeros_like(src),where=a[:,:,None]>0)
    rgba=np.concatenate([np.rint(np.clip(colors,0,255)),np.rint(a[:,:,None]*255)],axis=2).astype(np.uint8)
    outside=weight==0
    # Do not reconstruct even hidden RGB bytes outside the steam matte.
    # Preserve the entire original RGBA tuple, including alpha-zero pixels.
    rgba[outside]=np.asarray(old)[outside]
    assert np.array_equal(rgba[outside],np.asarray(old)[outside])
    visible=np.asarray(region)>200
    # Quantized compositing on the intended black backdrop is preserved
    # in the steam region, with only negligible dark-pixel suppression.
    changed=visible&(weight>=.99)
    recon=rgba[:,:,:3].astype(float)*rgba[:,:,3:4].astype(float)/255
    assert np.max(np.abs(recon[changed]-src[changed]))<=4
    return Image.fromarray(rgba,"RGBA")

def check(im):
    assert im.mode=="RGBA" and im.size==(N,N)
    a=im.getchannel("A")
    h=a.histogram()
    corners=[a.getpixel(p) for p in [(0,0),(511,0),(0,511),(511,511)]]
    clear=h[0]/N**2
    solid=sum(h[240:])/N**2
    assert .03<=clear<=.92 and solid>=.06 and corners==[0,0,0,0]
    return {"clear_fraction":round(clear,4),"solid_fraction":round(solid,4),"corners":corners}

def main():
    audit=json.loads((OLD/"audit.json").read_text())
    entries={e["id"]:e for e in audit["images"]}
    OUT.mkdir(parents=True,exist_ok=True)
    sheet=Image.new("RGB",(1024,560),"#232323")
    draw=ImageDraw.Draw(sheet)
    rows=[]
    for i,(id,refine) in enumerate([("dal-makhani",handle),("kimchi-jjigae",steam)]):
        e=entries[id]
        source=SOURCE/e["source"]
        prev=OLD/e["file"]
        assert sha(source)==e["source_sha256"] and sha(prev)==e["sha256"]
        with Image.open(source) as im:
            rgb=im.convert("RGB")
        with Image.open(prev) as im:
            old=im.convert("RGBA")
        result=refine(rgb,old)
        metrics=check(result)
        dest=OUT/e["file"]
        result.save(dest,format="WEBP",lossless=True,method=6,exact=True)
        with Image.open(dest) as im:
            decoded=im.convert("RGBA")
        check(decoded)
        assert decoded.tobytes()==result.tobytes()
        assert sha(source)==e["source_sha256"] and sha(prev)==e["sha256"]
        if id=="dal-makhani":
            assert decoded.getchannel("A").getpixel((380,101))==0
            visible=np.asarray(decoded.getchannel("A"))>0
            assert np.array_equal(np.asarray(decoded)[:,:,:3][visible],np.asarray(rgb)[visible])
        rows.append({**e,**metrics,"sha256":sha(dest),"previous_sha256":e["sha256"],
           "method":"handle-hole contour" if id=="dal-makhani" else "localized translucent steam matte",
           "visual_review_completed":False,"approved_for_production":False})
        draw.text((8,i*280+4),id+" | original / first cutout on light / refined on black / refined on light",fill="white")
        for col,(pic,bg) in enumerate([(rgb,"black"),(old,"#f2f1eb"),(decoded,"black"),(decoded,"#f2f1eb")]):
            tile=Image.new("RGBA",(256,256),bg)
            tile.alpha_composite(ImageOps.contain(pic.convert("RGBA"),(256,256)))
            sheet.paste(tile.convert("RGB"),(col*256,i*280+24))
    sheet.save(OUT/"refinement-review.jpg",quality=94)
    (OUT/"audit.json").write_text(json.dumps({"review_required":True,"visual_review_completed":False,
       "approved_for_production":False,"images":rows},ensure_ascii=False,indent=2)+"\n")

if __name__=="__main__":
    main()
