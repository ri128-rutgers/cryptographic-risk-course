# Post-Quantum Interoperability and Performance Test Plan

System under test:        Change:        Owner:        Date:
Structure follows NIST SP 1800-38C (interoperability and performance testing).

## 1. Objective and exit criteria
State what must be true to proceed, for example: all supported clients connect; handshake failure rate within [x] of baseline; p95 handshake time within [y] ms of baseline; rollback rehearsed.

## 2. Versions under test
| Component | Version | Cryptographic library and version |
|---|---|---|
| Server | | |
| Clients (list every supported client, including the oldest) | | |
| Network devices on the path (firewall, load balancer, inspection proxy) | | |

## 3. Interoperability matrix
| # | Server offers | Client offers | Expected | Result line observed | Pass |
|---|---|---|---|---|---|
| 1 | X25519MLKEM768:X25519 | Hybrid | `Negotiated TLS1.3 group: X25519MLKEM768` | | |
| 2 | X25519MLKEM768:X25519 | X25519 only | Classical fallback | | |
| 3 | X25519MLKEM768:X25519 | Oldest supported client | Connects | | |
| 4 | X25519MLKEM768 only | X25519 only | Handshake failure (alert 40). Documents the effect of removing fallback | | |
| 5 | Any; post-quantum certificate | Oldest supported client | Record result | | |

## 4. Path tests
- ClientHello larger than one packet passes every device on the path (test from each network zone and through each proxy).
- Certificate chain size within limits of constrained clients.
- TLS inspection devices: confirm they pass or correctly re-negotiate the hybrid group.

## 5. Performance
Measure before and after, same tool, same load: handshake bytes sent and received; handshake time p50/p95; CPU at peak; connection rate. Record with `openssl s_client` byte counts and your load tool.

## 6. Negative and security tests
- Disallowed protocol versions and suites are refused.
- Downgrade: a client offering both groups always receives the hybrid group.
- Session resumption works and does not bypass the new group policy.

## 7. Rollback rehearsal
Trigger:        Step:        Time to complete:        Verified by capture: yes / no

## 8. Evidence
Store raw outputs with tool versions and dates at [location]. List anything not tested and why.

Mapping: NIST SP 800-53 CA-2, SA-11, SC-8, SC-13; NIST CSF 2.0 ID.IM-02, PR.DS-02.
