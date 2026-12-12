#!/usr/bin/env python3
"""Stage the three remaining explicitly reviewed legacy subsets. No archive writes.

Reuse the existing builders and real web/API reader verification. Each group
has a separate gate; failed or missing groups never advance the candidate.
The result is a temporary archive candidate, not a release authorization.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"
DOCS = ROOT / "docs"

def load(path):
    return json.loads(path.read_text(encoding="utf-8"))

def write(path, obj):
    with path.open("x", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)
        f.write("\n")

def execute(program, *args):
    cmd = [sys.executable if program.endswith(".py") else "node",
           str(SCRIPTS / program), *map(str, args)]
    p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=300)
    if p.returncode:
        raise ValueError(program + ": " + (p.stderr or p.stdout)[-2000:])
    return p.stdout.strip()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("evidence", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    base, evidence, out = (p.resolve() for p in (args.archive,args.evidence,args.output))
    if out == base or base in out.parents or out == evidence or evidence in out.parents:
        raise ValueError("Candidate must not be written into archive or evidence")
    out.mkdir(parents=True, exist_ok=False)
    current = base
    manifest = load(base / "manifest.json")
    if manifest["version"] != 2:
        raise ValueError("Expected archive v2")
    def proof(wave, task):
        p = evidence / f"wave-{wave}-probe-{task}.json"
        data = load(p)
        if data.get("publication") != "none" or data.get("errors"):
            raise ValueError("Missing clean read-only proof: " + p.name)
        return p, data

    groups = [
        ("wave3",104,"build-fysen-nordic-wave3-subset.py","verify-fysen-nordic-wave3-subset.mjs"),
        ("wave4-matarkjallarinn",38,"build-fysen-nordic-wave4-is-se.py","verify-fysen-nordic-wave4-is-se.mjs"),
        ("wave4-tennstopet",27,"build-fysen-nordic-wave4-is-se.py","verify-fysen-nordic-wave4-is-se.mjs"),
        ("wave4-kolme",39,"build-fysen-nordic-wave4-kolme.py","verify-fysen-nordic-wave4-kolme.mjs"),
    ]
    expected=sum(count for _,count,_,_ in groups)
    results = []
    staged = 0
    for group,count,builder,verifier in groups:
        target = out / group
        record = {"group":group,"expectedOffers":count}
        try:
            if group == "wave3":
                reports = out / "wave3-input"
                reports.mkdir()
                for task, name in [(1,"old-iceland"),(2,"animo"),(5,"aamanns"),(6,"prinsen")]:
                    _, data = proof(3, task)
                    write(reports / (name + ".json"), data)
                build_args = [current,reports,target]
                verify_args = [current,target,reports]
            elif group in ("wave4-matarkjallarinn","wave4-tennstopet"):
                task,slug = {"wave4-matarkjallarinn":(1,"matarkjallarinn-adalstraeti-reykjavik"),"wave4-tennstopet":(4,"tennstopet-dalagatan-stockholm")}[group]
                report,_ = proof(4,task)
                build_args = [current,report,target,slug]
                verify_args = [current,target,report,slug]
            elif group == "wave6-html":
                report,_ = proof(6,1)
                review = DOCS / "nordic-wave-6-food-review-2026-12-01.json"
                policy = DOCS / "nordic-wave-6-stage-policy.json"
                build_args = [current,review,policy,report,target]
                verify_args = [current,target,policy,report]
            else:
                wave, task = {"wave4-kolme":(4,2),"wave5-is-fi":(5,1)}[group]
                report,_ = proof(wave,task)
                build_args = [current,report,target]
                verify_args = [current,target,report]
            execute(builder,*build_args)
            verification = execute(verifier,*verify_args)
            prior = load(current / "manifest.json")
            after = load(target / "manifest.json")
            if after["dishes"] - prior["dishes"] != count:
                raise ValueError("Candidate count differs from approved subset")
            record.update(status="staged-reader-verified-not-published",
                          candidate=target.name,verification=verification)
            current = target
            staged += count
        except (ValueError, OSError, KeyError, subprocess.SubprocessError) as exc:
            record.update(status="held",reason=str(exc)[:2500])
            # A failed candidate is never used as the next input, even if files
            # were created before a failed reader verification.
            if target.exists():
                target.rename(out / ("rejected-" + group))
        results.append(record)

    summary = {
        "status":"partial-staging-not-published" if staged < expected else "staging-not-published",
        "publication":"none","activationAllowed":False,
        "expectedOffers":expected,"stagedOffers":staged,"heldOffers":expected-staged,
        "baseArchiveSha256":manifest["sha256"],
        "finalCandidate":current.name if current != base else None,
        "groups":results,
    }
    write(out / "summary.json",summary)
    print(json.dumps(summary,ensure_ascii=False))
    if staged < expected:
        sys.exit(1)

if __name__ == "__main__":
    main()
