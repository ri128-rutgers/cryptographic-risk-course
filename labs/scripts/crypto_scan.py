#!/usr/bin/env python3
"""Scan a folder of configuration files and source code for cryptographic choices.

Usage:  python3 crypto_scan.py <folder> [--csv findings.csv] [--max-mb 2]

Finds algorithm names, protocol versions and cryptographic API calls in files such as
sshd_config, nginx and Apache configs, java.security, openssl.cnf, and source code in
Python, Java, Go, JavaScript, C and C#. Classifies each against NIST IR 8547 and
SP 800-131A. Pattern matching finds candidates; it does not prove the code path is used.
Confirm each finding with the system owner. Standard library only; nothing leaves your machine.
"""
import argparse, csv, os, re, sys

WEAK, QV, REVIEW, HYBRID, PQ = "Fix now", "Plan to replace", "Review", "Hybrid", "Post-quantum"
RULES = [  # (pattern, name, status, note)
    (r"x25519mlkem768|secp256r1mlkem768|secp384r1mlkem1024|mlkem768x25519|mlkem1024nistp384", "ML-KEM hybrid group", HYBRID, "Hybrid key exchange configured"),
    (r"sntrup761x25519", "sntrup761x25519", REVIEW, "Post-quantum hybrid that is not a NIST standard; plan a move to an ML-KEM hybrid"),
    (r"\bml[-_]?kem[-_]?(512|768|1024)?\b|\bMLKEM(512|768|1024)", "ML-KEM", PQ, "FIPS 203"),
    (r"\bml[-_]?dsa[-_]?(44|65|87)?\b|\bMLDSA(44|65|87)", "ML-DSA", PQ, "FIPS 204"),
    (r"\bslh[-_]?dsa", "SLH-DSA", PQ, "FIPS 205"),
    (r"SSLv2|SSLv3|TLSv1(\.0)?(?![.\d])|TLSv1\.1|PROTOCOL_TLSv1\b|PROTOCOL_SSLv|SslProtocols\.(Ssl3|Tls|Tls11)\b|MinVersion:\s*tls\.VersionTLS1[01]\b", "Outdated SSL/TLS version", WEAK, "Disable protocol versions before TLS 1.2"),
    (r"\bMD5\b|hashlib\.md5|MessageDigest\.getInstance\(\s*\"MD5\"|md5\.New\(|createHash\(\s*['\"]md5", "MD5", WEAK, "Broken hash"),
    (r"\bSHA-?1\b|hashlib\.sha1|getInstance\(\s*\"SHA-?1\"|sha1\.New\(|createHash\(\s*['\"]sha1|SHA1with", "SHA-1", WEAK, "Disallowed for signatures; check the use"),
    (r"\b3DES\b|DESede|TripleDES|des-ede3|DES-CBC3", "3DES", WEAK, "Disallowed block cipher"),
    (r"\bRC4\b|arcfour", "RC4", WEAK, "Broken stream cipher"),
    (r"getInstance\(\s*\"DES[/\"]|\bDES\.new\(|des\.NewCipher", "DES", WEAK, "Broken block cipher"),
    (r"ssh-dss|diffie-hellman-group1-sha1|diffie-hellman-group14-sha1|diffie-hellman-group-exchange-sha1", "Weak SSH algorithm", WEAK, "Remove from sshd_config"),
    (r"AES/ECB|MODE_ECB|aes-\d+-ecb|NewECB", "AES in ECB mode", WEAK, "ECB leaks patterns; use GCM"),
    (r"(rsa\.generate_private_key|RSA\.generate|initialize|GenerateKey|modulusLength)\D{0,40}\b(512|768|1024)\b|\brsa:1024\b|rsa_keygen_bits:1024", "RSA under 2048 bits", WEAK, "Disallowed key size"),
    (r"\bRSA\b|rsa\.generate_private_key|KeyPairGenerator\.getInstance\(\s*\"RSA\"|rsa\.GenerateKey|RSACryptoServiceProvider|ssh-rsa|rsa-sha2-", "RSA", QV, "Quantum-vulnerable public-key algorithm"),
    (r"\bECDSA\b|\bECDHE?\b|ec\.generate_private_key|KeyPairGenerator\.getInstance\(\s*\"EC\"|ecdsa\.GenerateKey|elliptic\.P(256|384|521)|prime256v1|secp(256|384|521)r1|nistp(256|384|521)", "Elliptic curve (ECDSA/ECDH)", QV, "Quantum-vulnerable public-key algorithm"),
    (r"\bx25519\b|curve25519|\bed25519\b|\bX448\b|\bed448\b", "Curve25519/448 (X25519, Ed25519)", QV, "Quantum-vulnerable public-key algorithm"),
    (r"\bDHE\b|diffie-hellman|ffdhe\d+|DHParameterSpec|dhparam", "Diffie-Hellman", QV, "Quantum-vulnerable key exchange"),
]
COMPILED = [(re.compile(p, re.I if not p.startswith(r"\bRSA\b") else 0), n, s, note) for p, n, s, note in RULES]
SKIP_DIRS = {".git", "node_modules", "__pycache__", ".venv", "venv", "dist", "build", "target", ".idea"}
TEXT_EXT = {".py", ".java", ".go", ".js", ".ts", ".c", ".h", ".cpp", ".cs", ".rb", ".php", ".rs", ".kt", ".swift", ".conf", ".cnf", ".cfg", ".ini",
            ".yaml", ".yml", ".json", ".xml", ".properties", ".toml", ".sh", ".tf", ".security", ".config", ".txt", ""}

def scan_file(path, max_bytes):
    try:
        if os.path.getsize(path) > max_bytes:
            return
        with open(path, "rb") as fh:
            raw = fh.read()
        if b"\0" in raw[:2048]:
            return
        text = raw.decode("utf-8", "replace")
    except OSError:
        return
    for num, line in enumerate(text.splitlines(), 1):
        stripped = line.strip()
        if not stripped or len(stripped) > 1000:
            continue
        seen = set()
        for rx, name, status, note in COMPILED:
            if name in seen:
                continue
            if rx.search(stripped):
                seen.add(name)
                yield [path, num, name, status, note, stripped[:160]]
                if status in (WEAK, HYBRID, PQ):
                    break

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folder"); ap.add_argument("--csv", default="crypto-findings.csv"); ap.add_argument("--max-mb", type=float, default=2)
    a = ap.parse_args()
    if not os.path.isdir(a.folder):
        sys.exit(f"Not a folder: {a.folder}")
    rows, files = [], 0
    for root, dirs, names in os.walk(a.folder):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in sorted(names):
            if os.path.splitext(name)[1].lower() not in TEXT_EXT:
                continue
            files += 1
            rows.extend(scan_file(os.path.join(root, name), int(a.max_mb * 1e6)))
    with open(a.csv, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh); w.writerow(["File", "Line", "Finding", "Status", "Note", "Text"]); w.writerows(rows)
    counts = {}
    for r in rows:
        counts[r[3]] = counts.get(r[3], 0) + 1
    print(f"{files} files scanned, {len(rows)} findings -> {a.csv}")
    for k in (WEAK, QV, REVIEW, HYBRID, PQ):
        if k in counts:
            print(f"  {k}: {counts[k]}")

if __name__ == "__main__":
    main()
