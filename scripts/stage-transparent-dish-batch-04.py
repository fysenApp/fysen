#!/usr/bin/env python3
"""Generate review-only transparent derivatives from exact existing food thumbnails.

The public assets, originals, image registry and licensing metadata are never
modified. Failed alpha checks produce a hold, not an automatically accepted image.
"""
import hashlib
import json
from pathlib import Path

import numpy as np
from scipy import ndimage
from PIL import Image, ImageChops, ImageDraw, ImageOps
import pillow_avif
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "apps/web/public/dish-images"
OUT = ROOT / "assets/fysen-image-candidates/transparent-dish-batch-04"
PLAN = ROOT / "scripts/transparent-dish-batch-04.json"
N = 512

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def foreground_mask(rgb, neural):
    # The old studio photography often has a genuinely black backdrop.
    # Keep connected serving vessels where the neural food-only mask misses them.
    # Never apply brightness-based extension to a photographic/nonblack backdrop.
    a = np.asarray(rgb).max(axis=2)
    edge = np.concatenate((a[:8,:].ravel(),a[-8:,:].ravel(),
                           a[:,:8].ravel(),a[:,-8:].ravel()))
    if float((edge <= 18).mean()) < 0.90:
        return neural, "neural-review"
    t = max(12, int(np.percentile(edge,90)) + 6)
    seed = np.asarray(neural) >= 240
    labels,count = ndimage.label(a > t, structure=np.ones((3,3)))
    overlap = np.bincount(labels[seed], minlength=count+1)
    overlap[0]=0
    keep = np.flatnonzero(overlap >= max(12, int(seed.sum()*0.001)))
    silhouette = np.isin(labels,keep) | seed
    silhouette = ndimage.binary_fill_holes(ndimage.binary_closing(silhouette,iterations=2))
    extended = Image.fromarray((silhouette*255).astype(np.uint8))
    return ImageChops.lighter(neural,extended), "neural-plus-black-source-silhouette"

def verify(im):
    assert im.mode == "RGBA" and im.size == (N,N)
    a = im.getchannel("A")
    h = a.histogram()
    clear = h[0]/N**2
    solid = sum(h[240:])/N**2
    corners = [a.getpixel(p) for p in [(0,0),(N-1,0),(0,N-1),(N-1,N-1)]]
    if not (0.03 <= clear <= 0.92 and solid >= 0.06 and corners == [0,0,0,0]):
        raise ValueError(f"Alpha gate: clear={clear:.3f}, visible={solid:.3f}, corners={corners}")
    return {"clear_fraction":round(clear,4),"solid_fraction":round(solid,4),"corners":corners}

def review_tile(sheet, draw, row, label, original, result, status):
    y=row*202
    draw.text((8,y+5),label[:85]+" | "+status,fill="white")
    for col,(picture,bg) in enumerate([(original,"#000000"),(result,"#000000"),(result,"#f2f1eb")]):
        if picture is None:
            continue
        tile=Image.new("RGBA",(180,180),bg)
        thumb=ImageOps.contain(picture.convert("RGBA"),(180,180),Image.Resampling.LANCZOS)
        tile.alpha_composite(thumb,((180-thumb.width)//2,(180-thumb.height)//2))
        sheet.paste(tile.convert("RGB"),(col*180,y+22))

def main():
    plan=json.loads(PLAN.read_text(encoding="utf-8"))
    manifest=json.loads((SOURCE/"manifest.json").read_text(encoding="utf-8"))
    entries={entry["id"]:entry for entry in manifest["images"]}
    assert len(plan["images"])==162
    assert len({entry["id"] for entry in plan["images"]})==162
    OUT.mkdir(parents=True,exist_ok=True)
    session=new_session("u2net", providers=["CPUExecutionProvider"])
    report=[]
    for group in range(27):
        sheet=Image.new("RGB",(540,6*202),"#232323")
        draw=ImageDraw.Draw(sheet)
        for row,entry in enumerate(plan["images"][group*6:group*6+6]):
            source=SOURCE/entry["source"]
            assert source.parent==SOURCE and source.suffix==".avif"
            assert entries[entry["id"]]["atlas"]==entry["source"]
            record={**entry,"source_sha256":sha(source),"visual_review_completed":False,
                    "approved_for_production":False}
            with Image.open(source) as im:
                original=im.convert("RGBA")
            rgb=original.convert("RGB")
            dest=OUT/(entry["id"]+".webp")
            candidate=None
            try:
                if rgb.size!=(N,N):
                    raise ValueError(f"Unexpected dimensions: {rgb.size}")
                old=original.getchannel("A")
                if old.getextrema()==(0,255):
                    mask,method=old,"existing-alpha"
                else:
                    neural=remove(rgb,session=session,only_mask=True).convert("L")
                    if neural.size!=rgb.size:
                        neural=neural.resize(rgb.size,Image.Resampling.LANCZOS)
                    mask,method=foreground_mask(rgb,neural)
                    mask=mask.point([0 if i<=12 else 255 if i>=245 else i for i in range(256)])
                candidate=rgb.convert("RGBA")
                candidate.putalpha(mask)
                verify(candidate)
                candidate.save(dest,format="WEBP",lossless=True,method=6,exact=True)
                with Image.open(dest) as im:
                    result=im.convert("RGBA")
                data=verify(result)
                assert result.getchannel("A").tobytes()==mask.tobytes()
                # Lossless output preserves all visible original RGB pixels.
                visible=np.asarray(mask)>0
                assert np.array_equal(np.asarray(result)[:,:,:3][visible],np.asarray(rgb)[visible])
                record.update(data,file=dest.name,sha256=sha(dest),method=method,status="candidate")
                candidate=result
            except (ValueError,AssertionError) as error:
                if dest.exists():
                    dest.unlink()
                record.update(status="hold",reason=str(error))
            assert sha(source)==record["source_sha256"],"Original changed"
            report.append(record)
            review_tile(sheet,draw,row,entry["id"],original,candidate,record["status"])
            print(entry["id"],record["status"],record.get("reason",""),flush=True)
        sheet.save(OUT/f"review-{group+1:02d}-original-black-light.jpg",quality=92)
    (OUT/"audit.json").write_text(json.dumps({"source_commit":plan["sourceCommit"],
       "attempted":len(report),"candidates":sum(r["status"]=="candidate" for r in report),
       "holds":sum(r["status"]=="hold" for r in report),"visual_review_completed":False,
       "approved_for_production":False,"images":report},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    assert len(report)==162
    print("Review evidence ready; no public files changed.",flush=True)

if __name__=="__main__":
    main()
