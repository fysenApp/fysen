#!/usr/bin/env python3
"""Offline fixture checks of the diagnostic-only PDF acquisition path."""
import hashlib
import io
import json
import runpy
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT=Path(__file__).resolve().parents[1]
script=runpy.run_path(str(ROOT/"scripts/collect-fysen-lisa-pdf-evidence.py"))
main=script["main"]
source=script["SOURCE"]

class Response(io.BytesIO):
    headers={}
    def geturl(self): return source

class PDFEvidenceTest(unittest.TestCase):
    def test_raw_pdf_survives_missing_renderer(self):
        raw=b"%PDF-1.4\nfixture only"
        with tempfile.TemporaryDirectory() as tmp:
            target=Path(tmp)/"diagnostic"
            with patch.object(sys,"argv",["collect",str(target)]), patch.dict(main.__globals__,{"build_opener":lambda *_: type("Opener",(),{"open":lambda *a,**k:Response(raw)})()}), patch("shutil.which",return_value=None):
                with self.assertRaisesRegex(RuntimeError,"Missing PDF tool"):
                    main()
            report=json.loads((target/"manifest.json").read_text())
            self.assertEqual((target/"source.pdf").read_bytes(),raw)
            self.assertEqual(report["rawSha256"],hashlib.sha256(raw).hexdigest())
            self.assertEqual(report["status"],"raw-pdf-retained-awaiting-extraction")
            self.assertFalse(report["activationAllowed"])
            self.assertEqual(report["publication"],"none")

    def test_invalid_response_never_becomes_pdf(self):
        with tempfile.TemporaryDirectory() as tmp:
            target=Path(tmp)/"diagnostic"
            with patch.object(sys,"argv",["collect",str(target)]), patch.dict(main.__globals__,{"build_opener":lambda *_: type("Opener",(),{"open":lambda *a,**k:Response(b"<html>Blocked</html>")})()}):
                with self.assertRaisesRegex(ValueError,"Not a bounded PDF response"):
                    main()
            self.assertFalse((target/"source.pdf").exists())
            report=json.loads((target/"manifest.json").read_text())
            self.assertNotIn("rawSha256",report)
            self.assertFalse(report["activationAllowed"])

if __name__=="__main__":
    unittest.main()
