# Cryptographic Agility Requirements

For architecture review, new projects and procurement. Based on NIST CSWP 39 and IETF RFC 7696 (BCP 201). "Shall" marks a requirement; record any deviation with a risk acceptance.

| # | Requirement | How to verify |
|---|---|---|
| A1 | The system shall select cryptographic algorithms from configuration or a central policy service, not from constants in application code. | Change the algorithm in a test environment without a code change. |
| A2 | Every signature, token, certificate, encrypted record and wrapped key shall carry an identifier of the algorithm and key used. | Inspect stored objects and message formats. |
| A3 | The system shall support at least two approved algorithms for each cryptographic function at the same time, with a defined preference order. | Configuration review; negotiate each in test. |
| A4 | The set of algorithms accepted for verification or decryption shall be configurable separately from the algorithm used for new operations. | Retire an algorithm in test; old objects are refused. |
| A5 | Network protocols shall negotiate algorithms and shall allow an algorithm to be disabled by configuration. | Disable a group or suite; confirm with a handshake capture. |
| A6 | Certificates and keys shall be issued, renewed and revoked by automation, with no manual step. | Reissue all certificates in test; time it. |
| A7 | Data formats, database columns, message fields and hardware interfaces shall accommodate keys and signatures of at least [5,000] bytes, or be versioned so that they can. | Schema and interface review. |
| A8 | The system shall use maintained cryptographic libraries or validated modules; no locally written implementations of cryptographic primitives. | Dependency list; code scan. |
| A9 | The system shall publish its cryptographic use to the inventory as a CycloneDX CBOM at each release. | CBOM present in the release artifacts and validates. |
| A10 | The build pipeline shall scan for disallowed and quantum-vulnerable algorithm use and fail on new disallowed use. | Pipeline configuration; a seeded test. |
| A11 | Hardware (security modules, tokens, embedded devices) shall be field-upgradable to new algorithms, or have a stated replacement date. | Supplier documentation; contract. |
| A12 | The owner shall run an algorithm-change drill at least yearly and record the elapsed time from decision to verified change. | Drill record. |
| A13 | Suppliers shall meet A1 to A11 for delivered products, by contract. | Contract clauses; supplier evidence. |

Mapping: NIST SP 800-53 SA-8, SA-15, SC-13, CM-3; NIST SP 800-218 PW.4, PW.7; NIST CSF 2.0 PR.PS-06, ID.IM-01.
