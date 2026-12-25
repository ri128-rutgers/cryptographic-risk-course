# Capstone and final assessment

*Practitioner · about 600 minutes*

The capstone brings the six work products together into one package and has it tested by someone else. You may use your own organization, with authorization, or the lab environment supplied with the course.

### Option A: your own organization

Assemble the charter, inventory and CBOM, ranked risk register, one vendor assessment, test evidence with agility plan, and the migration plan with verification record and status packet. Scope it to one business service end to end if the whole organization is too large.

### Option B: the lab environment

Treat `labs/sample-data` and `labs/sample-configs/before` as the estate of a small organization that holds long-lived customer records, runs a customer portal, an internal API, an SSH gateway, a code-signing service and one legacy system. Produce the same package. Then apply the changes shown in `labs/sample-configs/after`, rescan, and prove what changed.

1. Run certificate, configuration and code discovery. Merge the results in the Discovery Workbench and export a validated CBOM.
2. Assign owners, data types and lifetimes. State coverage and unknowns.
3. Rank in the Change Planner. Separate the fix-now list. Stress-test Z.
4. Stand up the classical server, enable the hybrid group, and build the compatibility matrix with at least three clients.
5. Run the agility drill and write three agility requirements the organization should adopt.
6. Write the plan, metrics baseline, verification record and status packet with fingerprint.
7. Exchange packages with another learner or a colleague. Each reperforms two of the other's assertions and writes a half-page review.

### How the capstone is graded

| Area | Weight | What earns full marks |
|---|---|---|
| Discovery and CBOM | 20% | Two or more vantage points; valid CBOM; coverage and unknowns stated |
| Risk ranking | 15% | Factors traceable to evidence; fix-now separated; sensitivity shown |
| Supplier assessment | 10% | Seven checks with ranked evidence; open items owned |
| Migration test evidence | 20% | Before and after captures; compatibility matrix; rollback shown |
| Agility | 10% | Drill run; requirements written; self-assessment actions owned |
| Plan and verification record | 20% | Decision clear; assertions with evidence, method and limits; mapped to a framework |
| Peer reperformance | 5% | Two assertions reproduced by someone else, with differences resolved |

An instructor's guide with the full rubric, model answers for the lab environment and a grading sheet is in the `instructor` folder of the repository.

**Capstone package**

- [ ] Charter and rules of engagement
- [ ] Inventory, CBOM and unknowns register
- [ ] Ranked risk register and roadmap
- [ ] Vendor assessment
- [ ] Test evidence, compatibility matrix and agility plan
- [ ] Migration plan, metrics baseline and verification record
- [ ] Status packet with fingerprint
- [ ] Peer review received and your response

### Final assessment

Twenty questions are drawn at random from the full bank for this course each time you open this page. The pass mark is 80 percent. You may retake it; each attempt draws a new set.
