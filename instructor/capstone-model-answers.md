# Capstone Model Answers: Lab Environment (Option B)

Produced by running the course tools on the shipped lab files on 2026-12-24 with OpenSSL 3.5.4, Python cryptography 50.0.1 and Semgrep 1.190.0. Rerun to confirm after any change to the lab kit.

## Discovery

`python3 labs/scripts/cert_inventory.py labs/sample-data` gives 8 certificates:

| Certificate | Public key | Signature | Status |
|---|---|---|---|
| api.lab.example | ECDSA P-256 | ecdsa-with-SHA256 | Plan to replace |
| Lab Fixture Root CA | ECDSA P-384 | ecdsa-with-SHA384 | Plan to replace |
| legacy.lab.example | RSA-1024 | sha1WithRSAEncryption | **Fix now** |
| portal.lab.example | RSA-2048 | sha256WithRSAEncryption | Plan to replace |
| Lab Fixture Code Signing | RSA-4096 | sha512WithRSAEncryption | Plan to replace |
| gateway.lab.example | Ed25519 | ed25519 | Plan to replace |
| pq.lab.example | ML-DSA-65 | ML-DSA-65 | Post-quantum |
| Lab Fixture Firmware Signing | SLH-DSA | SLH-DSA | Post-quantum |

Totals: 1 fix now, 5 plan to replace, 2 post-quantum. Both CBOM exports validate against the CycloneDX 1.6 schema.

Discovery Workbench with "Load lab samples": 27 distinct findings: 3 fix now, 12 plan to replace, 2 review, 1 hybrid, 4 post-quantum, 5 keep.

`crypto_scan.py labs/sample-configs/before`: 4 files, 12 findings (7 fix now, 5 plan to replace).
`crypto_scan.py labs/sample-configs/after`: 3 files, 10 findings (0 fix now, 5 plan to replace, 2 hybrid, 3 post-quantum).
Semgrep with the course rules on `labs/sample-configs`: 6 findings in `billing.py` and `TokenService.java`.

Expected learner observations: the text scanner does not flag the RSA host-key file path in `sshd_config`; the 1,024-bit RSA key in `billing.py` is caught as weak only by the Semgrep rule; certificates alone say nothing about key exchange.

## Ranking (planning value Z = 8)

| System | Role | Expected wave | Reason |
|---|---|---|---|
| legacy.lab.example (RSA-1024, SHA-1); nginx TLS 1.0/1.1 and 3DES; sshd SHA-1 key exchange and MAC; MD5, SHA-1 and 3DES in code | any | Fix now | Weak today |
| Customer portal key exchange (long-lived customer records, internet) | Key exchange | 1 | X + Y exceeds Z on an observable network |
| Internal API key exchange | Key exchange | 2 | Internal exposure |
| SSH gateway key exchange | Key exchange | 1 or 2 depending on stated exposure | Accept either with a reason |
| Code-signing service (RSA-4096) | Signature | 2 | Internal signatures |
| Portal and API certificates | Signature | 3 | Public-facing signatures |
| Root CA (P-384), firmware signing | Root of trust | Long-lead | Start planning now |

## Migration test evidence (measured)

| Server certificate | Key exchange | Client sent | Server returned |
|---|---|---|---|
| ECDSA P-256 | X25519 | 370 | 823 |
| ECDSA P-256 | X25519MLKEM768 | 1,546 | 1,902 |
| RSA-2048 | X25519 | 370 | 1,409 |
| RSA-2048 | X25519MLKEM768 | 1,556 | 2,487 |
| ML-DSA-65 | X25519MLKEM768 | 1,556 | 10,261 |

Learner byte counts may differ by a few bytes with other OpenSSL versions or certificate names. The pattern must hold.

Compatibility: hybrid-with-fallback server connects with hybrid, classical-only and OpenSSL 3.0 clients; hybrid-only server refuses a classical-only client with alert 40; an ML-DSA-only certificate is refused by an OpenSSL 3.0 client with alert 40.

Agility drill: three stages; the Ed25519 signature verifies in stage 2 and is refused in stage 3; no application code changes.

## What a strong verification record says about the lab environment

- Key exchange on the portal moved to a hybrid group: supported (capture).
- Weak protocol versions and ciphers removed from the web server and SSH configuration: supported (before and after scans).
- Signatures and certificates: not migrated; five plan-to-replace items remain; stated as such.
- Application code: `billing.py` and `TokenService.java` unchanged in the after folder; fix-now items remain open there; stated as a gap.
- Supplier readiness: not applicable to the lab environment; stated as not assessed.
