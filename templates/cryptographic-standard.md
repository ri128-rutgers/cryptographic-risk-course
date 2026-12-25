# Cryptographic Standard

Version:        Owner:        Approved by:        Review: at least yearly and on any NIST or regulator change

Basis: NIST IR 8547 (transition schedule), FIPS 203/204/205, SP 800-131A, SP 800-57, SP 800-52, SP 800-208, CSWP 39.
Confirm every date below against the current NIST publications before approval. NIST has announced a revised, faster schedule.

## 1. Key establishment
| Algorithm | Status | Until | Notes |
|---|---|---|---|
| ML-KEM-768 (FIPS 203) | Approved, preferred | | General use; in TLS 1.3 as X25519MLKEM768 |
| ML-KEM-1024 (FIPS 203) | Approved | | High assurance; CNSA 2.0 |
| X25519, ECDH P-256/P-384, alone | Approved for existing systems | Deprecated after 2030; disallowed after 2035 | New systems must use a hybrid or ML-KEM |
| RSA key transport | Not for new systems | Deprecated after 2030; disallowed after 2035 | |
| Finite-field DH below 2048 bits; any export or static-anonymous suite | Disallowed | Now | |

## 2. Digital signatures
| Algorithm | Status | Until | Notes |
|---|---|---|---|
| ML-DSA-65 (FIPS 204) | Approved, preferred for new internal systems | | ML-DSA-87 for high assurance |
| SLH-DSA (FIPS 205) | Approved | | Long-lived signatures; large signatures |
| LMS, XMSS (SP 800-208) | Approved for firmware and software signing only | | State must be managed in hardware |
| RSA 2048 or larger, ECDSA P-256/P-384, Ed25519 | Approved for existing systems | Deprecated after 2030; disallowed after 2035 | |
| RSA below 2048, DSA, any signature with SHA-1 or MD5 | Disallowed | Now | |

## 3. Symmetric encryption, hashing, message authentication
| Algorithm | Status | Notes |
|---|---|---|
| AES-256-GCM, ChaCha20-Poly1305 | Approved, preferred | |
| AES-128-GCM | Approved | Use AES-256 for data with a lifetime over [n] years |
| SHA-384, SHA-512, SHA-256, SHA-3 | Approved | |
| 3DES, RC4, DES, AES-ECB, MD5, SHA-1 (except HMAC-SHA-1 in legacy protocols under exception) | Disallowed | Now |

## 4. Protocols
- TLS 1.3 required for new systems; TLS 1.2 permitted with approved suites; earlier versions disallowed.
- TLS 1.3 key exchange: offer X25519MLKEM768 first. Classical fallback permitted until [date], reviewed quarterly.
- SSH: `mlkem768x25519-sha256` preferred; SHA-1 key exchange and `ssh-rsa` (SHA-1) disallowed.
- IPsec/IKEv2 and other protocols: [state position and review date].

## 5. Keys and certificates
- Public TLS certificates: issued and renewed by automation (ACME). Maximum lifetime follows the CA/Browser Forum schedule (100 days from March 15, 2027; 47 days from March 15, 2029).
- Internal certificates: maximum lifetime [n] days; automated.
- Private keys generated and stored in [validated module / HSM / key service]. No private keys in source control.
- Cryptographic modules: FIPS 140-3 validated where validation is available for the algorithm.

## 6. Agility requirements
All new and substantially changed systems meet the Cryptographic Agility Requirements (separate document).

## 7. Inventory
Every system records its cryptographic use in the inventory and CBOM. Refreshed [monthly].

## 8. Exceptions
Use of a deprecated or disallowed algorithm requires a signed Risk Acceptance with an expiry date. Exceptions are reported quarterly.

## 9. Mapping
NIST SP 800-53 SC-12, SC-13, SC-17, SC-8, SC-28; ISO/IEC 27001 A.8.24; PCI DSS 12.3.3, 4.2.1; NIST CSF 2.0 PR.DS-01, PR.DS-02.
