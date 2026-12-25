# Lab kit

Open-source tools only. **Scan only systems you own or are authorized in writing to test** (see `templates/rules-of-engagement.md`).

## Set up

| Tool | Needed for | Install |
|---|---|---|
| OpenSSL 3.5 or later | ML-KEM, ML-DSA, SLH-DSA and hybrid handshakes | Package manager, a current container image, or build from github.com/openssl/openssl |
| Python 3.9+ with `cryptography` 46 or later | Inventory, benchmark and agility scripts | `pip install -U cryptography` |
| Semgrep | Structural code scanning with `rules/crypto-semgrep.yaml` | `pip install semgrep` |
| Nmap, testssl.sh, SSLyze, ssh-audit | Network discovery | Package manager or project sites |
| Wireshark / tshark | Passive discovery | Package manager |
| CodeQL, CBOMkit (optional) | Deeper code analysis and CBOM generation | Project sites |

Check: `openssl version` and `openssl list -kem-algorithms | grep -i mlkem`.

## Zero-install option: a cloud development container

The repository includes `.devcontainer/`. On GitHub, choose **Code, Codespaces, Create codespace** and the labs open in a browser with OpenSSL 3.5, Python, Semgrep, Nmap and tshark installed, and the course site previewed on port 8000. The same folder works with VS Code Dev Containers or `docker build .devcontainer`. The container definition was written for this course and has **not been built or run** in the course build environment; build it once and check `openssl list -kem-algorithms` before a class depends on it. Codespaces usage is billed to the account that opens it beyond GitHub's free allowance.

## Contents

| Path | What it is |
|---|---|
| `sample-data/` | 8 certificates (RSA-1024/SHA-1, RSA-2048, RSA-4096, ECDSA P-256 and P-384, Ed25519, ML-DSA-65, SLH-DSA-SHA2-128s) and 7 captures (TLS 1.2, TLS 1.3 classical, TLS 1.3 hybrid with RSA and with ML-DSA, hybrid and fallback summaries, one certificate text dump) |
| `sample-configs/before`, `after` | A small estate before and after a first migration step: web server, SSH, and application code, including an agility-ready signing module |
| `scripts/cert_inventory.py` | Certificates in a folder to CSV and a CycloneDX 1.6 CBOM |
| `scripts/crypto_scan.py` | Configuration and source files to classified findings (CSV) |
| `scripts/cbom_diff.py` | What changed between two CBOMs |
| `scripts/pqc_bench.py` | Measured sizes and timings, classical and post-quantum |
| `scripts/agility_drill.py` | Change a signing algorithm by policy alone |
| `scripts/cert_lifetime_report.py` | Certificate lifetimes against the CA/Browser Forum schedule; renewals per year |
| `scripts/renewal_drill.sh` | Issue and verify a batch of certificates with lifetime and algorithm as parameters, timed |
| `scripts/crypto_lib_inventory.py` | Cryptographic libraries and versions on a host, with a version floor |
| `scripts/tls_probe.sh` | Handshake summary and certificate for each `host:port` in a file |
| `rules/crypto-semgrep.yaml` | Semgrep rules for Python, Java, Go and JavaScript |
| `ci/crypto-scan.yml` | GitHub Actions workflow that runs the scans on every pull request |

All sample certificates and captures were generated with OpenSSL for these labs; the names are lab fixtures and the private keys were discarded. The configuration and code fixtures were written for the labs.

## Quick start

    python3 labs/scripts/pqc_bench.py
    python3 labs/scripts/cert_inventory.py labs/sample-data --csv inventory.csv --cbom cbom.json
    python3 labs/scripts/crypto_scan.py labs/sample-configs/before --csv before.csv
    python3 labs/scripts/crypto_scan.py labs/sample-configs/after  --csv after.csv
    semgrep scan --metrics=off --config labs/rules/crypto-semgrep.yaml labs/sample-configs
    python3 labs/scripts/agility_drill.py
    python3 labs/scripts/cert_lifetime_report.py labs/sample-data
    ./labs/scripts/renewal_drill.sh 25 47 ec
    python3 labs/scripts/crypto_lib_inventory.py --below 3.5.0

## What was run when this kit was built (2026-12-24)

Run and output captured: every script above; the Semgrep rules; certificate generation for all eight types; TLS 1.2 and 1.3 handshakes, hybrid X25519MLKEM768 handshakes with RSA and ML-DSA-65 certificates, fallback and failure cases (OpenSSL 3.5.4 server; 3.5.4 and 3.0.13 clients); CBOM validation against the CycloneDX 1.6 schema.

Not run: `tls_probe.sh` against external hosts; the tshark, Nmap, ssh-audit, dig and cloud commands in the lessons; the nginx, Apache, HAProxy and OpenSSH configuration lines; the GitHub Actions workflow (checked for valid YAML only). Test these in your own lab before relying on them.
