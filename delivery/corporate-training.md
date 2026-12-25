# Corporate Training

## What to tailor, and how long it takes

| Tailoring | How | Effort |
|---|---|---|
| Name, colors, confidentiality line | `content/config.js`: `provider`, `providerNote`, `accent`, `edition: "corporate"` | Minutes |
| Sector rules and examples | Learners choose a sector; to add the client's own obligations, add an entry to `CRM.sectors` in `content/mandates.js` | An hour |
| The client's technology stack | Add commands for their platforms to Week 2 and Week 5 via `CRM.extend` in a new file under `content/c2/`; replace lab fixtures with sanitized client configurations | Days |
| The client's own standard and templates | Swap files in `templates/` for the client's versions | Hours |
| Length | Drop or reorder units; the Awareness course can run as a 45-minute briefing by removing the workshop | Minutes |

## Formats that fit a corporate buyer

- **Executive briefing** (60 to 90 minutes): Board course modules 1 to 3 plus the organization's own status packet.
- **All-staff awareness** (self-paced): Course 1 as a SCORM package in the client's LMS.
- **Practitioner intensive** (five days on-site, or two blocks): mapping in `instructor/README.md`. Run the labs on the lab kit first, then on client systems under signed rules of engagement.
- **Working session**: Weeks 2 and 3 run against the client's real estate to produce their first inventory and ranked register. This is training that leaves a deliverable behind.
- **Tabletop**: Case 3 as a two-hour exercise for the incident and risk teams.

## Completion records

Use the SCORM 1.2 packages in `exports/scorm/` (one per course). Each reports completion and average check score to the LMS. The adapter (`assets/js/scorm.js`) has not been tested inside an LMS: load one package into the client's sandbox before committing to it. If SCORM is not available, learners can download a completion record with a SHA-256 fingerprint from the Progress page; it is self-reported.

## Private hosting and security

The site is static files with no server code, no external requests and a strict content security policy (`SECURITY.md`), so it can be served from an internal web server or opened from a file share. Tools keep all data in the learner's browser. Remind learners not to paste private keys or regulated data into any tool, and agree with the client where lab evidence from their systems may be stored.

## Scoping questions for the first conversation

Who leads cryptographic change today? What is forcing the question now: a regulator, a customer, an audit finding, a board request? Which teams need which tier? Do they want training, or training plus a first inventory?
