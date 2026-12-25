#!/usr/bin/env python3
"""Find cryptographic libraries on a host and report their versions.

Usage:  python3 crypto_lib_inventory.py [root ...] [--below 3.5.0] [--csv libs.csv]

Answers the first question in an emergency ("where do we run the affected library?") for
one machine: the OpenSSL command-line tool, the library Python is linked to, the library
bundled in the 'cryptography' package, and every libssl / libcrypto / libgnutls / libnss /
libwolfssl / libmbedtls shared library under the given roots (default: common library paths).
Shared-library versions are read from the file's embedded version string where present.
Statically linked copies inside other programs are NOT found; say so in your report.
Standard library only.
"""
import argparse, csv, os, re, shutil, ssl, subprocess, sys

PAT = re.compile(r"lib(ssl|crypto|gnutls|nss3|wolfssl|mbedtls|mbedcrypto)\.so[.\d]*$")
VER = re.compile(rb"(OpenSSL \d+\.\d+\.\d+[a-z]?(?:-[\w.]+)?\s+\d+ \w+ \d{4}|GnuTLS \d+\.\d+\.\d+|wolfSSL \d+\.\d+\.\d+|mbed TLS \d+\.\d+\.\d+|Mbed TLS \d+\.\d+\.\d+)")

def embedded_version(path):
    try:
        with open(path, "rb") as fh:
            m = VER.search(fh.read())
        return m.group(1).decode() if m else ""
    except OSError:
        return ""

def vtuple(text):
    m = re.search(r"(\d+)\.(\d+)\.(\d+)", text or "")
    return tuple(int(x) for x in m.groups()) if m else None

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("roots", nargs="*", default=["/usr/lib", "/usr/lib64", "/lib", "/usr/local", "/opt"])
    ap.add_argument("--below", help="flag versions lower than this, e.g. 3.5.0"); ap.add_argument("--csv")
    a = ap.parse_args()
    rows = []
    exe = shutil.which("openssl")
    if exe:
        try:
            rows.append(["command-line tool", exe, subprocess.run([exe, "version"], capture_output=True, text=True, timeout=10).stdout.strip()])
        except Exception:
            pass
    rows.append(["Python ssl module", sys.executable, ssl.OPENSSL_VERSION])
    try:
        from cryptography.hazmat.backends.openssl import backend
        import cryptography
        rows.append([f"Python cryptography {cryptography.__version__} (bundled)", os.path.dirname(cryptography.__file__), backend.openssl_version_text()])
    except Exception:
        pass
    seen = set()
    for root in a.roots:
        for d, dirs, files in os.walk(root, followlinks=False):
            for f in files:
                if PAT.search(f):
                    p = os.path.join(d, f); real = os.path.realpath(p)
                    if real in seen:
                        continue
                    seen.add(real)
                    rows.append(["shared library", real, embedded_version(real) or "version not embedded; check the package manager"])
    floor = vtuple(a.below) if a.below else None
    for r in rows:
        v = vtuple(r[2]); flag = ""
        if floor and v and "OpenSSL" in r[2] and v < floor:
            flag = f"BELOW {a.below}"
        r.append(flag)
        print(f"{r[0]:<40} {r[2]:<42} {flag:<12} {r[1]}")
    print(f"\n{len(rows)} entries. Statically linked and vendored copies inside other binaries are not detected.")
    if a.csv:
        with open(a.csv, "w", newline="") as fh:
            w = csv.writer(fh); w.writerow(["Kind", "Path", "Version", "Flag"]); w.writerows(rows)

if __name__ == "__main__":
    main()
