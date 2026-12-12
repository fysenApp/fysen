import plistlib
import sys
from pathlib import Path
path = Path(sys.argv[1])
with path.open("rb") as source:
    manifest = plistlib.load(source)
assert manifest["NSPrivacyTracking"] is False
assert manifest["NSPrivacyTrackingDomains"] == []
categories = {entry["NSPrivacyAccessedAPIType"]: entry["NSPrivacyAccessedAPITypeReasons"] for entry in manifest["NSPrivacyAccessedAPITypes"]}
assert "CA92.1" in categories["NSPrivacyAccessedAPICategoryUserDefaults"]
print("PASS: packaged iOS privacy manifest declares app-only UserDefaults reason")
