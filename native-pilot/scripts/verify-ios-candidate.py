import hashlib
import json
import plistlib
import sys
from pathlib import Path

def verify(info, version, build):
    assert info["CFBundleIdentifier"] == "no.fysen.app"
    assert info["CFBundleShortVersionString"] == version
    assert info["CFBundleVersion"] == build
    assert info.get("CFBundleDisplayName", info.get("CFBundleName")) == "Fysen"
    assert set(info["UIDeviceFamily"]) == {1, 2}
    assert info["DTPlatformName"] == "iphoneos"
    assert "iPhoneOS" in info["CFBundleSupportedPlatforms"]
    assert info.get("NSLocationWhenInUseUsageDescription")
    assert "location" not in info.get("UIBackgroundModes", [])
    assert not info.get("NSAppTransportSecurity", {}).get("NSAllowsArbitraryLoads", False)

if __name__ == "__main__":
    app, local_html, output = map(Path, sys.argv[1:4])
    version, build = sys.argv[4:6]
    info = plistlib.loads((app / "Info.plist").read_bytes())
    verify(info, version, build)
    html = (app / "public/index.html").read_bytes()
    assert html == local_html.read_bytes()
    assert (app / "PrivacyInfo.xcprivacy").is_file()
    assert (app / info["CFBundleExecutable"]).is_file()
    assert not (app / "embedded.mobileprovision").exists(), "Unexpected provisioning profile"
    output.write_text(json.dumps({
        "bundleIdentifier": info["CFBundleIdentifier"],
        "version": version, "build": build, "deviceFamilies": sorted(info["UIDeviceFamily"]),
        "platform": info["DTPlatformName"], "htmlSha256": hashlib.sha256(html).hexdigest(),
        "distributionStatus": "unsigned device build; not an IPA or TestFlight build"
    }, indent=2) + "\n")
