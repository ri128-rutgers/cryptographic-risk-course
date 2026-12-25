#!/usr/bin/env python3
"""Report certificate lifetimes against the CA/Browser Forum schedule (Ballot SC-081v3).

Usage:  python3 cert_lifetime_report.py <folder> [--today YYYY-MM-DD] [--csv report.csv]

For each certificate: total validity in days, days remaining, and whether its validity
would be allowed for a public TLS certificate issued on 2026-03-15 (200 days),
2027-03-15 (100 days) or 2029-03-15 (47 days). Also estimates renewals per year under
each limit, which is the workload that forces automation.
The schedule binds publicly trusted TLS server certificates. Internal certificates are
not bound by it; the report is still the fastest way to see how far from automation you are.
Requires 'cryptography'.
"""
import argparse, csv, sys
from datetime import datetime, timezone
from pathlib import Path
from cryptography import x509

LIMITS = [("2026-03-15", 200), ("2027-03-15", 100), ("2029-03-15", 47)]

def load(path):
    data = path.read_bytes()
    return x509.load_pem_x509_certificates(data) if b"BEGIN CERTIFICATE" in data else [x509.load_der_x509_certificate(data)]

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folder"); ap.add_argument("--today"); ap.add_argument("--csv")
    a = ap.parse_args()
    today = datetime.strptime(a.today, "%Y-%m-%d").replace(tzinfo=timezone.utc) if a.today else datetime.now(timezone.utc)
    rows = []
    for path in sorted(p for p in Path(a.folder).rglob("*") if p.suffix.lower() in (".pem", ".crt", ".cer", ".der")):
        try:
            certs = load(path)
        except Exception as exc:
            print(f"skip {path}: {exc}", file=sys.stderr); continue
        for c in certs:
            total = (c.not_valid_after_utc - c.not_valid_before_utc).days
            left = (c.not_valid_after_utc - today).days
            cn = next((x.value for x in c.subject if x.oid == x509.NameOID.COMMON_NAME), c.subject.rfc4514_string())
            ca = False
            try:
                ca = c.extensions.get_extension_for_class(x509.BasicConstraints).value.ca
            except x509.ExtensionNotFound:
                pass
            rows.append([cn, path.name, total, left, "CA" if ca else "end-entity"] + ["ok" if total <= lim else "too long" for _, lim in LIMITS])
    head = ["Subject", "File", "Validity (days)", "Days left", "Type"] + [f"Allowed if issued from {d} (max {n})" for d, n in LIMITS]
    print(f"{'Subject':<32}{'validity':>9}{'left':>7}  {'200d':<9}{'100d':<9}{'47d':<9}")
    for r in rows:
        print(f"{r[0][:31]:<32}{r[2]:>9}{r[3]:>7}  {r[5]:<9}{r[6]:<9}{r[7]:<9}")
    n = len(rows)
    print(f"\n{n} certificates. Renewals per year if all were public TLS certificates renewed at two-thirds of life:")
    for _, lim in [("", 398)] + LIMITS:
        print(f"  max {lim:>3} days: about {round(n * 365 / (lim * 2 / 3))} renewals a year")
    if a.csv:
        with open(a.csv, "w", newline="") as fh:
            w = csv.writer(fh); w.writerow(head); w.writerows(rows)

if __name__ == "__main__":
    main()
