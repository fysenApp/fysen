#!/usr/bin/env python3
"""Stage the three remaining explicitly reviewed legacy subsets. No archive writes.

Reuse the existing builders and real web/API reader verification. Each group
has a separate gate; failed or missing groups never advance the candidate.
The result is a temporary archive candidate, not a release authorization.
"""
import argparse
import runpy
from datetime import datetime,timezone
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
        if group == "wave3":
            reports = out / "wave3-input"
            reports.mkdir()
            parts = []
            verified = 0
            for task,name,offers in [(1,"old-iceland",16),(2,"animo",18),(5,"aamanns",43),(6,"prinsen",27)]:
                part_target=out/("wave3-"+name)
                part={"parser":name,"expectedOffers":offers}
                try:
                    partial=False
                    if name=="old-iceland" and not (evidence / "wave-3-probe-1.json").exists():
                        helper=runpy.run_path(str(SCRIPTS / builder))
                        reviewed=load(DOCS / "nordic-wave-3-food-rows-2026-12-01.json")
                        review=next(r for r in reviewed["restaurants"] if r["parser"]==name)
                        data=helper["old_iceland_partial_report"](load(evidence / "diagnostic-wave-3-probe-1.json"),review,datetime.now(timezone.utc))
                        partial=True
                    else:
                        _,data=proof(3,task)
                    write(reports/(name+".json"),data)
                    mode=["--old-iceland-partial"] if partial else []
                    actual_offers=13 if partial else offers
                    execute(builder,current,reports,part_target,"--parser",name,*mode)
                    verification=execute(verifier,current,part_target,reports,name,*mode)
                    prior=load(current/"manifest.json")
                    after=load(part_target/"manifest.json")
                    if after["dishes"]-prior["dishes"]!=actual_offers:
                        raise ValueError("Independent candidate count differs from reviewed scope")
                    part.update(status="partial-reader-verified-not-published" if partial else "staged-reader-verified-not-published",candidate=part_target.name,verification=verification)
                    if partial: part.update(partialOffers=13,heldOffers=3,activationAllowed=False)
                    current=part_target
                    verified+=actual_offers
                except (ValueError,OSError,KeyError,subprocess.SubprocessError) as exc:
                    part.update(status="held",reason=str(exc)[:2500])
                    if part_target.exists():
                        part_target.rename(out/("rejected-wave3-"+name))
                parts.append(part)
            if verified==count:
                record.update(status="staged-reader-verified-not-published",candidate=current.name)
            elif verified:
                record.update(status="partial-reader-verified-not-published",candidate=current.name,partialOffers=verified)
            else:
                record.update(status="held",reason="No independently verified wave-three restaurant")
            record["restaurants"]=parts
            staged+=verified
            results.append(record)
            continue
        try:
            if group in ("wave4-matarkjallarinn","wave4-tennstopet"):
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
