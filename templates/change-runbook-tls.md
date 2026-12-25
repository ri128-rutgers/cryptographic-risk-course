# Change Runbook: Enable Hybrid Post-Quantum Key Exchange on [system]

Change reference:        Window:        Change owner:        Decision-maker at hold points:

## Pre-checks (all must pass)
- [ ] Server library supports the group (`openssl list -kem-algorithms` shows X25519MLKEM768, or product release notes).
- [ ] Test plan completed in pre-production; matrix attached.
- [ ] Packet-size path test passed from every client network zone.
- [ ] Known classical-only clients listed, with owners notified.
- [ ] Monitoring in place: handshake failure rate by client type; share of handshakes per group; handshake time.
- [ ] Baseline recorded for one week.
- [ ] Rollback rehearsed in pre-production.

## Steps
| # | Action | Command or setting | Verify | Hold point |
|---|---|---|---|---|
| 1 | Capture baseline handshake | `openssl s_client -connect host:443 -brief` | Group and bytes recorded | |
| 2 | Enable group on canary node, fallback kept | e.g. `ssl_ecdh_curve X25519MLKEM768:X25519:prime256v1;` | Canary negotiates hybrid with test client | Yes |
| 3 | Observe [n] hours | Dashboards | Failure rate within threshold | Yes |
| 4 | Expand to [25% / 50% / 100%] | | Same checks at each stage | Yes |
| 5 | Post-change capture and scan | Same commands as baseline | Before/after compared | |
| 6 | Update inventory and CBOM; run `cbom_diff.py` | | Change evidence stored | |

## Rollback
Trigger: handshake failure rate above baseline by [x] for [n] minutes, or [named critical client] cannot connect.
Step: remove `X25519MLKEM768` from the group list; reload. Expected time: [n] minutes.
Verify: capture shows classical group; failure rate returns to baseline.

## After the change
- Fallback review date:        Target share of classical handshakes before removing fallback:
- Not covered by this change (for example certificates and signatures):
- Evidence location:

Mapping: NIST SP 800-53 CM-3, CM-4, SC-8; NIST CSF 2.0 PR.PS-01, ID.IM-02.
