#!/usr/bin/env python3
"""Read-only PDF evidence; never creates staging rows or publication authority."""
import hashlib
import json
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler

SOURCE = "https://www.lisaelmqvist.se/files/restaurang/matochvinmeny.pdf"
MAX_BYTES = 15 * 1024 * 1024
PAGES = range(2, 7)

class SameOriginRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if urlsplit(newurl).scheme != "https" or urlsplit(newurl).hostname not in ("www.lisaelmqvist.se", "lisaelmqvist.se"):
            raise ValueError("Unexpected PDF redirect origin")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True, timeout=60).stdout

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    target = Path(sys.argv[1])
    target.mkdir(parents=True, exist_ok=False)
    report = {"status":"diagnostic-only-not-publication","publication":"none","activationAllowed":False,"sourceUrl":SOURCE}
    try:
        req = Request(SOURCE, headers={"User-Agent":"FysenMenuBot/0.1","Accept":"application/pdf","Cache-Control":"no-cache"})
        with build_opener(SameOriginRedirect()).open(req, timeout=30) as response:
            data = response.read(MAX_BYTES + 1)
            report["finalUrl"] = response.geturl()
            report["observedAt"] = datetime.now(timezone.utc).isoformat()
            report["etag"] = response.headers.get("ETag")
            report["lastModified"] = response.headers.get("Last-Modified")
        if not data.startswith(b"%PDF-") or len(data) > MAX_BYTES:
            raise ValueError("Not a bounded PDF response")
        pdf = target / "source.pdf"
        pdf.write_bytes(data)
        report["rawSha256"] = digest(pdf)
        report["bytes"] = len(data)
        report["status"] = "raw-pdf-retained-awaiting-extraction"
        for tool in ("pdfinfo", "pdftotext", "pdftoppm"):
            if not shutil.which(tool):
                raise RuntimeError("Missing PDF tool: " + tool)
        info = run("pdfinfo", str(pdf))
        match = re.search(r"^Pages:\s+(\d+)\s*$", info, re.M)
        if not match or not 6 <= int(match[1]) <= 50:
            raise ValueError("Unexpected PDF page count")
        report["pageCount"] = int(match[1])
        report["pages"] = []
        for page in PAGES:
            prefix = target / f"page-{page:02d}"
            txt = prefix.with_suffix(".txt")
            png = prefix.with_suffix(".png")
            run("pdftotext","-f",str(page),"-l",str(page),"-layout",str(pdf),str(txt))
            run("pdftoppm","-f",str(page),"-l",str(page),"-r","160","-png","-singlefile",str(pdf),str(prefix))
            report["pages"].append({"page":page,"textFile":txt.name,"textSha256":digest(txt),"imageFile":png.name,"imageSha256":digest(png)})
        if digest(pdf) != report["rawSha256"]:
            raise ValueError("PDF bytes changed during extraction")
        report["status"] = "same-bytes-evidence-awaiting-visual-review"
    except Exception as e:
        report["error"] = str(e)
        raise
    finally:
        (target / "manifest.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(json.dumps(report,ensure_ascii=False))
if __name__ == "__main__":
    main()
