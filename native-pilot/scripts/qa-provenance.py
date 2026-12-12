import hashlib
import json
import os
import pathlib
import sys

platform, artifact, out = sys.argv[1:]
root = pathlib.Path(artifact)
assert platform in ("android", "ios")
assert root.is_file() and root.stat().st_size > 0
digest = hashlib.sha256()
with root.open("rb") as handle:
    for chunk in iter(lambda: handle.read(1024 * 1024), b""):
        digest.update(chunk)
metadata = {
    "version": 1,
    "platform": platform,
    "sourceCommit": os.environ["FYSEN_SOURCE_SHA"],
    "checkoutCommit": os.environ["GITHUB_SHA"],
    "run": os.environ["GITHUB_RUN_ID"],
    "packageId": "no.fysen.qa.unified",
    "file": root.name,
    "bytes": root.stat().st_size,
    "sha256": digest.hexdigest(),
    "distribution": "internal-qa-only",
    "signing": "debug" if platform == "android" else "unsigned-simulator",
}
pathlib.Path(out).write_text(json.dumps(metadata, indent=2) + "\n")
print(json.dumps(metadata, indent=2))
