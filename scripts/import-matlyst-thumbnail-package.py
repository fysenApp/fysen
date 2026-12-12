"""Import a reviewed thumbnail-only Matlyst ZIP, without changing existing images."""
import argparse
import hashlib
import io
import json
import re
import zipfile
from pathlib import Path
from PIL import Image

ROOT = Path(".").resolve()
PUBLIC = "apps/web/public/dish-images"
ARCHIVE = "assets/fysen-dish-derivatives"
ORIGINALS = "assets/fysen-dish-originals"
MANIFEST = ROOT / PUBLIC / "manifest.json"
CATALOG = ROOT / "apps/web/content/food-knowledge/discovery-catalog.ts"
MAX_PACKAGE = 25 * 1024 * 1024
MAX_UNPACKED = 60 * 1024 * 1024

def require(condition, message):
    if not condition:
        raise ValueError(message)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def blob(data):
    return hashlib.sha1(("blob %d\0" % len(data)).encode() + data).hexdigest()

def json_bytes(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()

def prepare(package, approval):
    require(package.stat().st_size <= MAX_PACKAGE, "Package exceeds limit")
    require(digest(package.read_bytes()) == approval["zipSha256"], "Unapproved package hash")
    ids = approval["ids"]
    require(0 < len(ids) <= 20 and len(ids) == len(set(ids)), "Invalid approved IDs")
    require(all(re.fullmatch(r"[a-z0-9-]+", x) for x in ids), "Invalid ID")
    manifest = json.loads(MANIFEST.read_text())
    old = manifest["images"]
    require(len(old) >= 44 and all(x["index"] == i for i, x in enumerate(old)), "Invalid base manifest")
    require(len({x["id"] for x in old}) == len(old), "Duplicate base ID")
    occupied = {x[k] for x in old for k in ("id", "catalogId") if x.get(k)}
    catalog = {}
    for line in CATALOG.read_text().splitlines():
        if line.strip().startswith('{"id":'):
            entry = json.loads(line.strip().rstrip(","))
            require(entry["id"] not in catalog, "Duplicate catalog ID")
            catalog[entry["id"]] = entry
    planned = {}
    audit = []
    expected_paths = {"transfer-report.json", "manifest-additions.json"}
    for dish in ids:
        expected_paths.update({
            f"{ORIGINALS}/{dish}.png",
            f"{PUBLIC}/{dish}-master-1254.avif",
            f"{PUBLIC}/{dish}-thumb-512.avif",
        })
    with zipfile.ZipFile(package) as z:
        names = z.namelist()
        require(len(names) == len(set(names)) and set(names) == expected_paths, "Unexpected ZIP entries")
        require(sum(x.file_size for x in z.infolist()) <= MAX_UNPACKED, "ZIP expansion exceeds limit")
        require(z.testzip() is None, "Corrupt ZIP")
        report = json.loads(z.read("transfer-report.json"))
        additions = json.loads(z.read("manifest-additions.json"))
        require([r["id"] for r in report["records"]] == ids and [x["id"] for x in additions] == ids, "Unexpected ID order")
        for record, supplied in zip(report["records"], additions):
            dish = record["id"]
            require(dish not in occupied and dish in catalog, "Duplicate or unknown dish: " + dish)
            entry = catalog[dish]
            source_paths = [
                f"{ORIGINALS}/{dish}.png",
                f"{PUBLIC}/{dish}-master-1254.avif",
                f"{PUBLIC}/{dish}-thumb-512.avif",
            ]
            require(len(record["files"]) == 3 and {f["path"] for f in record["files"]} == set(source_paths), "Unexpected file records")
            evidence = []
            thumbnail_hash = None
            for f in record["files"]:
                src = f["path"]
                data = z.read(src)
                require(len(data) == f["bytes"] and digest(data) == f["sha256"] and blob(data) == f["gitBlobSha1"], "File integrity mismatch: " + src)
                is_png = src.endswith(".png")
                is_thumb = src.endswith("-thumb-512.avif")
                size = 512 if is_thumb else 1254
                with Image.open(io.BytesIO(data)) as im:
                    require(im.format == ("PNG" if is_png else "AVIF"), "Wrong image format")
                    require(im.size == (size, size) and f["size"] == [size, size], "Wrong native dimensions")
                    im.load()
                    require("A" in im.getbands(), "Missing alpha")
                    alpha = im.getchannel("A")
                    require(alpha.getextrema() == (0, 255), "Missing transparency")
                    if not is_png:
                        require(all(alpha.crop(box).getextrema() == (0, 0) for box in [(0,0,size,1),(0,size-1,size,size),(0,0,1,size),(size-1,0,size,size)]), "Nontransparent edge: " + src)
                if is_png:
                    destinations = [f"{ORIGINALS}/{dish}-original.png"]
                else:
                    destinations = [f"{ARCHIVE}/{Path(src).name}"]
                    if is_thumb:
                        destinations.append(src)
                        thumbnail_hash = digest(data)
                for dest in destinations:
                    target = ROOT / dest
                    require(not target.exists() or target.read_bytes() == data, "Refuse to overwrite existing file: " + dest)
                    planned[dest] = data
                evidence.append({"source": src, "paths": destinations, "sha256": digest(data), "gitBlobSha1": blob(data), "bytes": len(data), "nativeDimensions": [size, size]})
            require(supplied["thumbnailSha256"] == thumbnail_hash and supplied["catalogId"] == dish and supplied["label"] == entry["name"] and supplied["query"] == entry["query"], "Manifest identity mismatch")
            require(supplied.get("largeViewEnabled") is False and not supplied.get("largeSource"), "1254px is thumbnail-only")
            new = {"id": dish, "label": entry["name"], "query": entry["query"], "index": len(old),
                   "atlas": f"{dish}-thumb-512.avif", "surface": "Matlyst", "kind": "KI-illustrasjon",
                   "catalogId": dish, "variantCaution": "Representativ KI-illustrasjon av retten. Transparent bakgrunn. Kun miniatyrvisning; ikke restaurantfoto.",
                   "largeViewEnabled": False, "thumbnailSha256": thumbnail_hash}
            old.append(new)
            occupied.add(dish)
            audit.append({"id": dish, "largeViewEnabled": False, "files": evidence})
    planned[str(MANIFEST.relative_to(ROOT))] = json_bytes(manifest)
    audit_path = "docs/fysen-image-reviews/import-" + approval["zipSha256"][:16] + ".json"
    planned[audit_path] = json_bytes({"zipSha256": approval["zipSha256"], "status": "imported on candidate branch; production not verified", "records": audit})
    return planned, len(old)

def main():
    p = argparse.ArgumentParser()
    p.add_argument("package", type=Path)
    p.add_argument("approval", type=Path)
    p.add_argument("--apply", action="store_true")
    args = p.parse_args()
    approval = json.loads(args.approval.read_text())
    planned, total = prepare(args.package, approval)
    if args.apply:
        for relative, data in planned.items():
            target = ROOT / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
    print(json.dumps({"validatedFiles": len(planned), "candidateImages": total, "applied": args.apply}, ensure_ascii=False))

if __name__ == "__main__":
    main()
