import hashlib, json, os, pathlib, re, sys, zipfile
import xml.etree.ElementTree as ET
bundle, manifest, output = map(pathlib.Path, sys.argv[1:])
ns="{http://schemas.android.com/apk/res/android}"
root=ET.parse(manifest).getroot()
assert root.get("package")=="no.fysen.app"
assert root.get(ns+"versionCode")==os.environ["FYSEN_VERSION_CODE"]
assert root.get(ns+"versionName")==os.environ["FYSEN_VERSION_NAME"]
assert int(root.find("uses-sdk").get(ns+"targetSdkVersion"))>=36
assert root.find("application").get(ns+"debuggable")!="true"
assert root.find("application").get(ns+"allowBackup")=="false"
permissions={p.get(ns+"name") for p in root.findall("uses-permission")}
assert "android.permission.ACCESS_BACKGROUND_LOCATION" not in permissions
assert "android.permission.INTERNET" in permissions
assert "android.permission.ACCESS_COARSE_LOCATION" in permissions
for forbidden in ("READ_CONTACTS","READ_SMS","READ_CALL_LOG","RECORD_AUDIO","MANAGE_EXTERNAL_STORAGE"):
    assert "android.permission."+forbidden not in permissions
with zipfile.ZipFile(bundle) as archive:
    names=archive.namelist()
    assert "base/assets/public/index.html" in names
    assert "base/manifest/AndroidManifest.xml" in names
    assert any(n.startswith("base/dex/") for n in names)
    assert not any(re.match(r"META-INF/.*\.(RSA|DSA|EC|SF)$",n,re.I) for n in names), "Candidate must be unsigned"
    # The app is WebView + JVM plugins. Fail closed if native libraries are introduced;
    # a separate 16 KB page-alignment validation is then needed.
    assert not any(n.endswith(".so") for n in names), "Native libraries need explicit 16 KB compatibility proof"
    html=archive.read("base/assets/public/index.html").decode()
    assert "Fysen QA" not in html
    assert "Hva har du lyst på?" in html
digest=hashlib.file_digest(bundle.open("rb"),"sha256").hexdigest()
report={"package":"no.fysen.app","versionCode":int(os.environ["FYSEN_VERSION_CODE"]),"versionName":os.environ["FYSEN_VERSION_NAME"],"sourceCommit":os.environ["FYSEN_SOURCE_SHA"],"checkoutCommit":os.environ["GITHUB_SHA"],"targetSdk":int(root.find("uses-sdk").get(ns+"targetSdkVersion")),"permissions":sorted(permissions),"sha256":digest,"distribution":"unsigned-release-candidate-not-uploadable"}
output.write_text(json.dumps(report,indent=2)+"\n")
print(json.dumps(report,indent=2))
