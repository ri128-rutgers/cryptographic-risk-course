# Rules of Engagement: Cryptographic Discovery

Version:        Valid from:        to:

## Purpose
Authorize discovery of cryptographic configuration for the migration program. No exploitation, no credential testing, no denial-of-service techniques.

## Targets
| Network range or system | Owner | Permitted techniques | Permitted window | Excluded hosts |
|---|---|---|---|---|
| | | Active TLS/SSH enumeration; certificate retrieval | | |
| | | Passive capture of handshake metadata only | | |
| | | Configuration and code read access | | |

## Tools and versions
[nmap x.y with ssl-enum-ciphers; testssl.sh; OpenSSL 3.5.x; ssh-audit; lab scripts; Semgrep]

## Fragile and regulated systems
Medical devices, industrial controllers, payment terminals and [list] are **not** actively scanned. Use vendor documentation, configuration review or passive observation.

## Third parties
Cloud and hosted services are tested only as the provider's policy allows. Supplier endpoints are tested only with the supplier's written consent.

## Data handling
Captures contain handshake metadata only. No payload retention. Evidence stored at [location], retained [period]. Private keys are never collected.

## Contacts and stop conditions
Discovery lead:            On-call for each owner:
Stop immediately and notify the owner if: service degradation is reported; an unexpected system responds; credentials or personal data are exposed.

## Authorization
System owner:                Date:
Security operations:         Date:
Program sponsor:             Date:

Mapping: NIST SP 800-53 CA-8, RA-5; NIST SP 800-115.
