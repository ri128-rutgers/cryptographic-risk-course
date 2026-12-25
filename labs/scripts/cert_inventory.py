#!/usr/bin/env python3
"""Inventory X.509 certificates in a folder and write CSV and a CycloneDX 1.6 CBOM.

Usage:
    python3 cert_inventory.py <folder> [--csv inventory.csv] [--cbom cbom.json]

Requires: Python 3.9+ and the 'cryptography' package (pip install cryptography).
Reads .pem, .crt, .cer and .der files. Nothing leaves your machine.
Classification follows NIST IR 8547 and SP 800-131A.
"""
import argparse, csv, json, sys, uuid
from datetime import datetime, timezone
from pathlib import Path
from cryptography import x509
from cryptography.hazmat.primitives.asymmetric import rsa, ec, ed25519, ed448, dsa

QV = "Plan to replace"      # quantum-vulnerable public-key algorithm
WEAK = "Fix now"            # weak today regardless of quantum risk
PQ = "Post-quantum"
REVIEW = "Review"

def load_certs(path: Path):
    data = path.read_bytes()
    if b"-----BEGIN CERTIFICATE-----" in data:
        return x509.load_pem_x509_certificates(data)
    return [x509.load_der_x509_certificate(data)]

def describe_key(pub):
    if isinstance(pub, rsa.RSAPublicKey):
        return f"RSA-{pub.key_size}", (WEAK if pub.key_size < 2048 else QV)
    if isinstance(pub, ec.EllipticCurvePublicKey):
        return f"ECDSA {pub.curve.name}", QV
    if isinstance(pub, ed25519.Ed25519PublicKey):
        return "Ed25519", QV
    if isinstance(pub, ed448.Ed448PublicKey):
        return "Ed448", QV
    if isinstance(pub, dsa.DSAPublicKey):
        return f"DSA-{pub.key_size}", WEAK
    name = type(pub).__name__.upper()
    for tag, label in (("MLDSA44", "ML-DSA-44"), ("MLDSA65", "ML-DSA-65"), ("MLDSA87", "ML-DSA-87"), ("MLKEM768", "ML-KEM-768"), ("MLKEM1024", "ML-KEM-1024")):
        if tag in name:
            return label, PQ
    return type(pub).__name__, REVIEW

PQ_OIDS = {"2.16.840.1.101.3.4.3.17": "ML-DSA-44", "2.16.840.1.101.3.4.3.18": "ML-DSA-65", "2.16.840.1.101.3.4.3.19": "ML-DSA-87",
           "2.16.840.1.101.3.4.4.1": "ML-KEM-512", "2.16.840.1.101.3.4.4.2": "ML-KEM-768", "2.16.840.1.101.3.4.4.3": "ML-KEM-1024"}
PQ_OIDS.update({f"2.16.840.1.101.3.4.3.{n}": "SLH-DSA" for n in range(20, 32)})

def key_of(cert):
    """Describe the public key, falling back to the algorithm OID when the library cannot load the key type."""
    try:
        return describe_key(cert.public_key())
    except Exception:
        oid = cert.public_key_algorithm_oid.dotted_string
        return (PQ_OIDS[oid], PQ) if oid in PQ_OIDS else (oid, REVIEW)

def describe_sig(cert):
    try:
        h = cert.signature_hash_algorithm.name if cert.signature_hash_algorithm else ""
    except Exception:
        h = ""
    dotted = cert.signature_algorithm_oid.dotted_string
    oid_name = PQ_OIDS.get(dotted) or getattr(cert.signature_algorithm_oid, "_name", "") or dotted
    if oid_name in ("Unknown OID", ""):
        oid_name = dotted
    status = WEAK if h.lower() in ("md5", "sha1") else None
    return oid_name, h, status

def worst(*statuses):
    order = [WEAK, QV, REVIEW, PQ]
    for s in order:
        if s in statuses:
            return s
    return REVIEW

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folder")
    ap.add_argument("--csv", default="inventory.csv")
    ap.add_argument("--cbom", default="cbom.json")
    args = ap.parse_args()
    root = Path(args.folder)
    if not root.is_dir():
        sys.exit(f"Not a folder: {root}")
    rows, components, alg_refs = [], [], {}
    now = datetime.now(timezone.utc)

    def alg_ref(name, primitive, level):
        ref = "crypto/algorithm/" + "".join(c.lower() if c.isalnum() else "-" for c in name).strip("-")
        if ref not in alg_refs:
            alg_refs[ref] = True
            components.append({"type": "cryptographic-asset", "bom-ref": ref, "name": name,
                               "cryptoProperties": {"assetType": "algorithm",
                                                    "algorithmProperties": {"primitive": primitive, "nistQuantumSecurityLevel": level}}})
        return ref

    files = sorted(p for p in root.rglob("*") if p.suffix.lower() in (".pem", ".crt", ".cer", ".der"))
    for path in files:
        try:
            certs = load_certs(path)
        except Exception as exc:
            rows.append([str(path), "", "", "", "", "", REVIEW, f"Could not parse: {exc}"])
            continue
        for i, cert in enumerate(certs):
            key_name, key_status = key_of(cert)
            sig_name, sig_hash, sig_status = describe_sig(cert)
            not_after = cert.not_valid_after_utc
            expired = not_after < now
            status = worst(key_status, sig_status or key_status)
            note = "Expired. " if expired else ""
            note += {WEAK: "Weak today; replace now (NIST SP 800-131A).",
                     QV: "Quantum-vulnerable; deprecated after 2030, disallowed after 2035 (NIST IR 8547).",
                     PQ: "NIST post-quantum standard.", REVIEW: "Check manually."}[status]
            subject = cert.subject.rfc4514_string()
            issuer = cert.issuer.rfc4514_string()
            rows.append([str(path), subject, issuer, key_name, sig_name, not_after.strftime("%Y-%m-%d"), status, note])
            key_ref = alg_ref(key_name, "signature" if not key_name.startswith("RSA") else "pke", 0 if status != PQ else 3)
            sig_ref = alg_ref(sig_name, "signature", 0 if status != PQ else 3)
            components.append({"type": "cryptographic-asset", "bom-ref": f"crypto/certificate/{path.stem}-{i}", "name": subject,
                               "properties": [{"name": "crm:status", "value": status}, {"name": "crm:file", "value": str(path)}],
                               "cryptoProperties": {"assetType": "certificate", "certificateProperties": {
                                   "subjectName": subject, "issuerName": issuer,
                                   "notValidBefore": cert.not_valid_before_utc.strftime("%Y-%m-%dT%H:%M:%SZ"),
                                   "notValidAfter": not_after.strftime("%Y-%m-%dT%H:%M:%SZ"),
                                   "signatureAlgorithmRef": sig_ref, "subjectPublicKeyRef": key_ref, "certificateFormat": "X.509"}}})
    with open(args.csv, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["File", "Subject", "Issuer", "Public key", "Signature algorithm", "Expires", "Status", "Note"])
        w.writerows(rows)
    bom = {"bomFormat": "CycloneDX", "specVersion": "1.6", "serialNumber": f"urn:uuid:{uuid.uuid4()}", "version": 1,
           "metadata": {"timestamp": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
                        "component": {"type": "application", "name": f"Certificate inventory of {root}", "bom-ref": "scope"}},
           "components": components}
    Path(args.cbom).write_text(json.dumps(bom, indent=2), encoding="utf-8")
    counts = {}
    for r in rows:
        counts[r[6]] = counts.get(r[6], 0) + 1
    print(f"{len(rows)} certificates from {len(files)} files -> {args.csv}, {args.cbom}")
    for k, v in sorted(counts.items()):
        print(f"  {k}: {v}")

if __name__ == "__main__":
    main()
