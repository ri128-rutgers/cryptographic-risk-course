# Instructor and Facilitator Guide

The program teaches one capability, cryptographic risk management and agility, through a six-step cycle (find, rank, verify, change, prove, sustain). Post-quantum migration is the main case; certificate lifetimes and a library flaw are the second and third. In every session, name the step you are on and ask what would be different under another trigger.

Keep this folder out of a public repository if you grade with it. Move it to a private repository or your learning-management system. Note that the answers to the on-site checks are in the page's JavaScript and can be read by any learner; the checks are for practice and retrieval. Grade on the work products and the capstone.

## 1. Delivery formats

| Format | Awareness | Practitioner | Board accountability |
|---|---|---|---|
| Asynchronous | Self-paced, about 2 hours | Nine units over 9 weeks (or 7, with the two cases as a double week); weekly work product submitted for feedback | Pre-read, about 1 hour |
| Synchronous online | One 90-minute session plus the workshop as homework | Weekly 90-minute live session (30 review, 40 lab clinic, 20 next week) plus self-paced material | One two-hour session (agenda below) |
| On-site | Half-day with sector breakouts | Five-day intensive (mapping below) or two 2.5-day blocks | Two hours in a regular committee meeting slot |

Time figures are the designer's estimates. No cohort has taken the courses yet; measure the first run and adjust.

## 2. Practitioner: weekly facilitation notes

| Week | Learners arrive with | Live session focus | Common difficulty | Work product |
|---|---|---|---|---|
| 1 | Lab kit installed; bench results | Read a handshake line by line together; review draft charters | Confusing key exchange with the certificate | Charter, RACI, rules of engagement, first readings |
| 2 | Signed rules of engagement | Footprint map walk-through; triage findings from a learner's real scan | Treating a public-site scan as the inventory; scanner library limits | Inventory, CBOM, unknowns register |
| 3 | Data lifetime register draft | Score three systems by hand; stress-test Z | Ranking by score alone; mixing fix-now with the program | Risk register, roadmap, one risk acceptance |
| 4 | Supplier list | Read a real CMVP certificate together; run the fallback test | Accepting "validated" without checking version and algorithm list | Vendor assessment, questionnaire, two clauses |
| 5 | OpenSSL 3.5 or later working | Build the compatibility matrix live; run the agility drill | Removing fallback without data; skipping the path test | Test evidence, runbook, agility plan |
| 6 | All prior work products | Pair up and reperform two assertions each | Assertions with no evidence written as facts | Plan, metrics, verification record, status packet |
| Case 2 | Their certificate list | Lifetime report on a learner's real certificates; renewal drill live | Reading the public-TLS schedule as binding on internal authorities | Certificate automation plan |
| Case 3 | Library inventory from two hosts | Run the tabletop with timed injects; one learner plays the risk owner | Declaring victory after patching, before reissuing keys | Emergency runbook |
| Final | Capstone package | Presentations: five minutes each, as if to a risk committee | | Capstone and final assessment |

Five-day intensive: Day 1 = Weeks 1 and 2 learn; Day 2 = Week 2 labs; Day 3 = Weeks 3 and 4; Day 4 = Week 5; Day 5 = Week 6, the Case 3 tabletop, and capstone presentations on the lab environment. Case 2 is pre-work or a follow-up session. Assign the readings in advance.

## 3. Board session: two-hour agenda

| Minutes | Activity | Material |
|---|---|---|
| 0-10 | The three sentences; how this risk differs | Module 1 |
| 10-25 | What we certify and disclose, and who signs. Counsel speaks to what applies. | Module 2; Standards Mapper for the organization's sectors |
| 25-45 | The seven questions and what to listen for | Module 3 |
| 45-80 | Case 1 (Northfield Mutual, fictional): individual reading 10, small groups 15, plenary decision 10 | Module 4 |
| 80-100 | Case 2 (Lakeshore Health, fictional): what a stronger packet looks like; what is still missing | Module 4 |
| 100-115 | Our own status: management presents the real packet; directors ask the seven questions | Board Status Packet tool |
| 115-120 | Decisions, conditions, next review date | Board decision record template |

Facilitation points: do not explain algorithms; redirect to evidence. Ask "how do we know?" after every management statement. Record the decision in the template before the session ends. Both cases are fictional teaching cases.

## 4. Grading the practitioner work products

Each weekly work product: 0 to 4 against the self-check table in the lesson (0 missing, 1 below, 2 partly meets, 3 meets, 4 exceeds), averaged across criteria. Use `grading-sheet.csv`. Capstone weights are in the capstone lesson. Suggested award rule: every weekly product at 2 or above, capstone at 70 percent or above, final assessment at 80 percent or above.

Evidence rules for graders:
- Raw tool output must be attached, with tool version and date. A table without the output behind it scores at most 2.
- Any assertion without evidence must be labeled as a claim. An unlabeled unsupported assertion caps that criterion at 1.
- Scans of systems without a signed rules of engagement are not accepted.

## 5. Model answers

See `capstone-model-answers.md` for the lab environment. Learner results on their own organizations will differ; grade the method and the evidence.

## 6. Keeping the course current

Check quarterly, and on any NIST or regulator announcement: `content/standards.js`, `content/references.js`, `content/mandates.js`, `templates/cryptographic-standard.md`. Update `CRM.reviewed`. Items most likely to change: NIST's announced faster deprecation schedule; FIPS 206; sector rules still in proposal; library release support in Week 4.
