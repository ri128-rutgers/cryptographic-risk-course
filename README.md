# Cryptographic Risk and Agility

Three courses and six working tools for managing cryptographic risk and changing cryptography on demand.
Post-quantum migration is the worked case; a scheduled change (certificate lifetimes) and an emergency
(a library flaw) run the same six-step cycle again: find, rank, verify, change, prove, sustain.
A static site: no build step, no server, no dependencies, no third-party requests.

**To rebrand or re-target:** edit `content/config.js`. **To deliver through a university, a corporate
LMS, a certification body, a marketplace or a live cohort:** see `delivery/README.md` and run
`node tools-export.mjs`.

| Course | For | Length (designer's estimate) |
|---|---|---|
| 1. Awareness | Anyone who buys, approves or manages technology | About 2 hours, self-paced: 7 lessons, a workshop, a 10-question final drawn from the course bank |
| 2. Practitioner | Security, IT, audit, vendor management | Six weeks on the post-quantum case, two further cases and a capstone, at 7 to 10 hours a unit, most of it labs, assigned reading and work products; final of 20 questions drawn from a bank of 71 |
| 3. Board accountability | Directors and the officers who sign | About 1 hour of pre-reading and a two-hour facilitated session with two cases |

No cohort has taken the courses yet. Measure the first run and adjust the stated times.

**Tools (in the browser):** Discovery Workbench (classified inventory, CycloneDX 1.6 CBOM), Standards Mapper,
Change Planner, Agility Self-Assessment, Vendor Claim Checker, Board Status Packet.

**Proof of capability:** the Proving Ground (15 graded tasks on the real lab files), the Capability Baseline (before and after, by cycle step) and the Outcomes page (seven hard problems, what you leave with, how to check). A `.devcontainer/` lets learners run every lab in a browser through GitHub Codespaces with nothing installed.

**Lab kit (`labs/`):** real certificates and handshake captures including ML-DSA, SLH-DSA and hybrid ML-KEM;
before-and-after configuration and code fixtures; scripts for certificate inventory, configuration and code
scanning, CBOM comparison, post-quantum benchmarking and an agility drill; Semgrep rules; a build-pipeline workflow.

**Take-away kit (`templates/`):** 19 documents a practitioner adapts and uses at work: charter, responsibility
chart, cryptographic standard, rules of engagement, inventory schema, data lifetime register, risk acceptance,
vendor questionnaire, contract clauses, test plan, change runbook, agility requirements, verification record,
metrics, migration plan, board decision record, and three awareness hand-outs.

**Instructor materials (`instructor/`):** delivery formats, weekly facilitation notes, the board session agenda,
grading rules and sheet, and model answers for the lab environment. Move this folder to a private location
before publishing if you grade with it.

## Publish on GitHub Pages

1. Create a repository and upload the contents of this folder to its root (keep `.nojekyll`).
2. In the repository: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Turn on "Enforce HTTPS". The site appears at `https://<user>.github.io/<repository>/`.

All paths are relative, so a project page or a custom domain both work. To preview locally:
`python3 -m http.server` in this folder, then open http://localhost:8000. Opening `index.html`
directly also works, except the SHA-256 fingerprint, which browsers only allow over HTTPS or localhost.

## Edit the content (modular)

| File | Holds |
|---|---|
| `content/course1.js`, `course2.js`, `course3.js` | Modules, lessons, labs, checks |
| `content/standards.js` | Every standard and tool cited, with its link. Lessons refer to these by id |
| `content/mandates.js` | Sector rules, dates, who signs; the CSF and SP 800-53 crosswalk; the review date |
| `content/c1/depth.js`, `content/c2/week1.js` to `week6.js`, `content/c3/depth.js` | Depth added to each module: worked examples, readings, labs, self-checks, questions |
| `content/references.js` | Further standards, RFCs and the peer-reviewed and practitioner references |
| `content/extend.js` | `CRM.extend(moduleId, {...})` and `CRM.addModule(...)`, used by the depth files |
| `content/config.js` | Program name, subtitle, provider, accent, credential wording, edition |
| `content/reframe.js` | The capability framing, the triggers lesson, and Cases 2 and 3 |
| `content/samples.js` | Generated from `labs/sample-data` by `node tools-build-samples.mjs` |
| `assets/js/analyzer.js` | Classification rules and exports for the Discovery Workbench |

A lesson is a list of blocks: `{p}`, `{h}`, `{list}`, `{steps}`, `{callout}`, `{code}`, `{table}`,
`{std:[ids]}`, `{tool}`, `{viz}`, `{sector:true}`, `{reflect}`, `{deliverable}`, `{output}` (real tool output),
`{reading}`, `{refs:[ids]}`, `{download}`, `{details}` (collapsible answers). A module with `draw: n` shows n questions drawn at random from its bank. Text accepts `**bold**`,
`` `code` `` and `[label](https://...)`. To add a sector, add one entry to `CRM.sectors`; it then appears in
the home page selector, every "In your sector" block and the Standards Mapper. When a rule or date changes,
edit `mandates.js` or `standards.js` once and update `CRM.reviewed`.

## Test

`node tests/run.mjs` runs 49 checks: the certificate parser (including ML-DSA and SLH-DSA), the classifier against real
handshake captures, the exports, and the planner's scoring against the worked example in Week 3.

## Design principles

Evidence is reusable. One clear document beats a platform. An attestation is a claim to test.
Build a capability, not a project. Built for the person in the middle. Standard building blocks only:
public standards, public guidance and open-source tools; no vendor products.

## Limits

- The site records progress in the learner's browser. It does not authenticate learners, grade work products
  or issue credentials; the offering institution does that.
- Sector rules are general information as of the review date, not legal advice.
- The Discovery Workbench reads what you give it. It does not scan networks.
