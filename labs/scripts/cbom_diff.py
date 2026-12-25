#!/usr/bin/env python3
"""Compare two CycloneDX cryptographic bills of materials and report what changed.

Usage:  python3 cbom_diff.py old.json new.json [--md report.md]

Use it to (1) prove a migration step changed what you said it changed, (2) detect drift
between inventory refreshes, and (3) measure agility: the time between the two files is
the time it took to change an algorithm. Standard library only.
"""
import argparse, json, sys

def load(path):
    with open(path, encoding="utf-8") as fh:
        bom = json.load(fh)
    if bom.get("bomFormat") != "CycloneDX":
        sys.exit(f"{path} is not a CycloneDX document")
    items = {}
    for c in bom.get("components", []):
        cp = c.get("cryptoProperties", {})
        kind = cp.get("assetType", c.get("type", "component"))
        detail = ""
        if kind == "certificate":
            p = cp.get("certificateProperties", {})
            detail = f"key {p.get('subjectPublicKeyRef','?').split('/')[-1]}, signed {p.get('signatureAlgorithmRef','?').split('/')[-1]}, expires {p.get('notValidAfter','?')[:10]}"
        elif kind == "protocol":
            p = cp.get("protocolProperties", {})
            detail = f"{p.get('type','')} {p.get('version','')}".strip()
        elif kind == "algorithm":
            p = cp.get("algorithmProperties", {})
            detail = f"{p.get('primitive','')}, quantum level {p.get('nistQuantumSecurityLevel','?')}"
        status = next((x["value"] for x in c.get("properties", []) if x.get("name") == "crm:status"), "")
        items[(kind, c.get("name", ""))] = (detail, status)
    return bom, items

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("old"); ap.add_argument("new"); ap.add_argument("--md")
    a = ap.parse_args()
    ob, old = load(a.old); nb, new = load(a.new)
    added = sorted(k for k in new if k not in old)
    removed = sorted(k for k in old if k not in new)
    changed = sorted(k for k in new if k in old and new[k] != old[k])
    def q(items):
        return sum(1 for (kind, _), (d, _) in items.items() if kind == "algorithm" and "quantum level 0" in d)
    lines = ["# CBOM comparison", "", f"Old: {a.old} ({ob.get('metadata',{}).get('timestamp','no timestamp')})",
             f"New: {a.new} ({nb.get('metadata',{}).get('timestamp','no timestamp')})", "",
             f"Quantum-vulnerable or classical-only algorithms (level 0): {q(old)} -> {q(new)}", ""]
    for title, keys, src in (("Added", added, new), ("Removed", removed, old)):
        lines += [f"## {title} ({len(keys)})", ""] + [f"- {k[0]}: {k[1]} ({src[k][0]})" for k in keys] + [""]
    lines += [f"## Changed ({len(changed)})", ""] + [f"- {k[0]}: {k[1]}: {old[k][0]} -> {new[k][0]}" for k in changed] + [""]
    out = "\n".join(lines)
    print(out)
    if a.md:
        with open(a.md, "w", encoding="utf-8") as fh:
            fh.write(out)

if __name__ == "__main__":
    main()
