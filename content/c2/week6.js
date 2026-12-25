/* Practitioner, Week 6 depth: plan, metrics, verification, audit readiness, and running the capability.
   Also adds the capstone and the final assessment. */
CRM.extend("c2w6", { mins: 480,
before: [
  {h:"Learn: anatomy of a migration plan"},
  {p:"The plan is a decision document. An executive should be able to approve or change it in one sitting. Keep it to these parts, in this order."},
  {table:{head:["Part","Content","Source in your work"],rows:[
    ["1. Decision requested","What you are asking for: budget, priority, a policy, a risk acceptance","Week 3 case for wave 1"],
    ["2. Exposure today","Coverage, fix-now count, long-lived data on classical key exchange","Weeks 2 and 3"],
    ["3. Waves","What changes, in what order, by when, by which pattern, owned by whom","Planner roadmap; Week 5 patterns"],
    ["4. Dependencies","Supplier dates, hardware refresh, certificate automation","Week 4"],
    ["5. Cost and effort","A range per wave, with the basis for the estimate","Pilot measurements"],
    ["6. Risks to the plan","What could slip, the effect, the mitigation","Sensitivity test; unknowns register"],
    ["7. Standing capability","Inventory refresh, agility actions, reporting cadence, owner","Week 5 agility plan"],
    ["8. Assumptions and limits","Z, data lifetimes, what was not inspected or tested","All weeks"]]}},
  {download:{file:"templates/migration-plan.md",label:"Migration plan"}},
  {h:"Learn: estimating without inventing numbers"},
  {p:"Do not borrow cost figures from vendors or articles. Estimate from your own pilot: time one change of each pattern in a test system, then multiply by the count of systems using that pattern, and present a range. State what the estimate excludes. A plan built on one measured pilot is more credible than one built on an industry average."},
  {table:{head:["Pattern","Count from inventory","Measured effort in pilot","Range for the wave"],rows:[
    ["Configure","Number of endpoints","Hours per endpoint, including test and change approval","Count × low and high"],
    ["Upgrade","Number of applications","Days per application","Count × low and high"],
    ["Front it","Number of legacy systems","Days per gateway deployment","Count × low and high"],
    ["Rebuild trust","Number of hierarchies and relying systems","Pilot of one hierarchy","Stated as a project"],
    ["Replace","Devices by type","Supplier quote and refresh schedule","Tied to the budget cycle"]]}},
  {h:"Learn: metrics with definitions"},
  {p:"A metric without a definition will be gamed or misread. Fix the numerator, the denominator and the source for each. The template includes these five and a place to record the baseline."},
  {table:{head:["Metric","Definition","Source"],rows:[
    ["Inventory coverage","Systems inspected from two vantage points ÷ systems in the asset register","Inventory; asset register"],
    ["Harvest-now exposure closed","Long-lived-data flows using post-quantum or hybrid key exchange ÷ all long-lived-data flows","Handshake captures; flow list from Week 3"],
    ["Supplier readiness","Critical suppliers with a dated written commitment and at least rank-3 evidence ÷ critical suppliers","Vendor assessments"],
    ["Fix-now items open","Count, with the age of the oldest","Vulnerability management"],
    ["Time to change an algorithm","Elapsed days from decision to verified change in a named test system","Agility drill; change records"]]}},
  {download:{file:"templates/metrics.csv",label:"Metric definitions and baseline"}},
  {h:"Learn: the verification record"},
  {p:"The verification record is what the signer relies on and what an auditor tests. Write it as a table of assertions. For each: the claim, the evidence, how the evidence was obtained, when, by whom, and the limit of what it shows. An assertion with no evidence is recorded as a claim, in those words."},
  {table:{head:["Assertion","Evidence","Method","Limit"],rows:[
    ["Key exchange on the patient portal uses a hybrid group","Handshake capture, 14 March; OpenSSL 3.5.4","Reperformed by the migration lead from an external network","Shows the edge only; origin link inspected separately"],
    ["No public endpoint offers a protocol before TLS 1.2","Nmap output for 212 endpoints, 10 March","Automated scan of the registered address ranges","Unregistered endpoints would not appear"],
    ["Supplier X supports ML-KEM-768 in release 9.2","Module certificate number and algorithm list; supplier CBOM","Inspection of NIST list; document review","Not tested on the wire; scheduled for April"],
    ["All critical suppliers are ready","None","Not verified","**Claim without evidence**"]]}},
  {download:{file:"templates/verification-record.md",label:"Verification record"}},
  {callout:{kind:"key",title:"A fingerprint proves sameness, not truth",text:"The SHA-256 fingerprint on a status packet lets anyone confirm that a copy matches the original. It does not show the contents are correct. Correctness comes from the evidence behind each assertion, which is why the verification record matters more than the hash."}},
  {h:"Learn: how an auditor will test your work"},
  {p:"Auditors use four techniques, in rising order of strength: **inquiry** (asking), **inspection** (reading documents and configurations), **observation** (watching a process run), and **reperformance** (running the test themselves). Prepare for reperformance: keep the commands, tool versions and target lists so that someone else can repeat your test and get your result. Evidence that only its author can reproduce is weak evidence."},
  {h:"Learn: mapping to the frameworks you report against"},
  {p:"One body of work satisfies many frameworks. Map once and reuse. The Standards Mapper holds the CSF and SP 800-53 crosswalk; this table adds the industry frameworks. Clause numbers were written from the published standards and should be confirmed against the current text with your compliance team."},
  {table:{head:["Work product","NIST CSF 2.0","SP 800-53 Rev. 5","ISO/IEC 27001:2022","PCI DSS 4.0.1","Others"],rows:[
    ["Cryptographic standard","GV.PO-01","SC-13, SC-12","A.5.1, A.8.24","12.3.3","SP 800-171 3.13.11; NYDFS 500.15"],
    ["Inventory and CBOM","ID.AM-01, ID.AM-02, ID.AM-07","CM-8, PM-5","A.5.9","12.3.3, 12.5.1","SOC 2 CC6.1"],
    ["Risk ranking and register","ID.RA-01, ID.RA-05","RA-3, PM-9","Clause 6.1.2, 8.2","12.3.1","HIPAA 164.308(a)(1)(ii)(A)"],
    ["Vendor assessment and clauses","GV.SC-05, GV.SC-07","SA-9, SR-3, SR-6","A.5.19 to A.5.22","12.8","SOC 2 CC9.2"],
    ["Test evidence in transit","PR.DS-02","SC-8, SC-8(1)","A.8.24","4.2.1","HIPAA 164.312(e)(1)"],
    ["Keys and certificates","PR.DS-01, PR.AA-01","SC-12, SC-17, SC-28","A.8.24","3.6, 3.7","HIPAA 164.312(a)(2)(iv)"],
    ["Plan, metrics, status packet","GV.RM-01, GV.OV-03, ID.IM-01","PM-1, PM-6, CA-7","Clause 9.1, 9.3","12.4","NYDFS 500.4, 500.17"]]}},
  {std:["cswp48","csf2","sp80053","iso27001","pcidss","soc2","hipaa","nydfs500"]},
  {tool:{id:"mapper",label:"Open the Standards Mapper for your sectors"}},
  {h:"Learn: running the capability after the project"},
  {p:"Cryptography will change again: NIST has announced a faster deprecation schedule, further algorithms are being standardized, and implementation flaws will be found. The program ends; the capability does not. Give it an owner, a cadence and triggers."},
  {table:{head:["Rhythm","Activity"],rows:[
    ["Continuous","Code scanning in the build pipeline; certificate automation; alerts on new weak configurations"],
    ["Monthly","Inventory refresh and CBOM comparison; fix-now review"],
    ["Quarterly","Metrics and status packet to the risk committee; supplier commitments reviewed"],
    ["Yearly","Agility drill on a named system; cryptographic standard reviewed; plan re-baselined; evidence pack refreshed for certification"],
    ["On a trigger","New NIST or regulator timeline; a flaw in a library you use; a supplier misses a date; an algorithm is weakened: rerun ranking and report within an agreed number of days"]]}},
  {std:["sp80037","cswp39"]},
  {reading:[
    {id:"cswp48",read:"The mapping tables",q:"Which CSF outcomes and SP 800-53 controls does NIST associate with discovery and with interoperability testing?"},
    {id:"csf2",read:"The Govern function",q:"Which Govern outcomes does your charter and status packet give evidence for?"},
    {id:"etsi103619",read:"The three-stage method",q:"How does ETSI's inventory, plan, execute sequence compare with your plan? What did you omit?"},
    {id:"bis158",read:"The roadmap summary",q:"What does the paper ask of institutions beyond algorithm replacement?"}]},
  {h:"Lab 6, continued: assemble and have it tested"},
  {steps:["Write the migration plan from the template, using your roadmap, supplier dates and pilot measurements.","Record the baseline for the five metrics, with definitions.","Write the verification record. Mark every assertion that lacks evidence as a claim.","Map your six work products to the frameworks your organization reports against.","Build the status packet and export it with its fingerprint.","Give the verification record and your commands to a colleague. Ask them to reperform two assertions without your help. Record what they could not reproduce and fix it."]},
  {details:{summary:"Self-check: what a good Week 6 submission contains",blocks:[
    {table:{head:["Criterion","Meets the standard","Exceeds"],rows:[
      ["Plan","All eight parts; waves have dates, owners and patterns","Cost ranges based on a measured pilot"],
      ["Metrics","Five metrics with numerator, denominator, source and baseline","Targets and dates per metric"],
      ["Verification record","Each assertion has evidence, method, date, author and limit","Two assertions reperformed by someone else"],
      ["Honesty","Claims without evidence are labeled as such","Unknowns carried through to the status packet"],
      ["Mapping","Work products mapped to CSF or SP 800-53","Mapped to the sector frameworks that apply"],
      ["Status packet","One page, with fingerprint","Decision requested is explicit"]]}}]}}
],
quiz: [
  {id:"c2w6q5",q:"An assertion in your verification record has no evidence. What do you do?",o:["Delete it","Record it as a claim without evidence, in those words","Mark it verified","Ask the vendor to sign it"],a:1,why:"The signer and the auditor need to see what is supported and what is not."},
  {id:"c2w6q6",q:"Which audit technique gives the strongest evidence, and how do you prepare for it?",o:["Inquiry; rehearse answers","Reperformance; keep commands, tool versions and target lists so another person can repeat the test","Inspection; print the policy","Observation; schedule a demo"],a:1,why:"Evidence others can reproduce is the strongest."},
  {id:"c2w6q7",q:"How should the 'harvest-now exposure closed' metric be defined?",o:["Number of servers upgraded","Long-lived-data flows on post-quantum or hybrid key exchange ÷ all long-lived-data flows","Percentage of staff trained","Number of certificates issued"],a:1,why:"The metric must measure the exposure itself, with a fixed numerator, denominator and source."},
  {id:"c2w6q8",q:"What does a SHA-256 fingerprint on a status packet establish?",o:["That the contents are true","That a copy is identical to the original","Who wrote it","That the migration is complete"],a:1,why:"A hash shows integrity of the record, not the truth of its claims."},
  {id:"c2w6q9",q:"Where should cost estimates in the plan come from?",o:["A vendor's white paper","A measured pilot of each pattern, multiplied by counts from your inventory, shown as a range","An industry average","The previous year's budget"],a:1,why:"Your own measured effort is the only defensible basis."},
  {id:"c2w6q10",q:"NIST publishes a faster deprecation schedule. What should already exist to handle it?",o:["Nothing; start a new project","A trigger in the operating rhythm: rerun the ranking, update the plan and report within an agreed time","A new vendor","A press release"],a:1,why:"A standing capability has defined triggers and a response time."}
]});

CRM.addModule("c2", { id:"c2cap", title:"Capstone and final assessment", mins: 600, draw: 20, blocks:[
  {p:"The capstone brings the six work products together into one package and has it tested by someone else. You may use your own organization, with authorization, or the lab environment supplied with the course."},
  {h:"Option A: your own organization"},
  {p:"Assemble the charter, inventory and CBOM, ranked risk register, one vendor assessment, test evidence with agility plan, and the migration plan with verification record and status packet. Scope it to one business service end to end if the whole organization is too large."},
  {h:"Option B: the lab environment"},
  {p:"Treat `labs/sample-data` and `labs/sample-configs/before` as the estate of a small organization that holds long-lived customer records, runs a customer portal, an internal API, an SSH gateway, a code-signing service and one legacy system. Produce the same package. Then apply the changes shown in `labs/sample-configs/after`, rescan, and prove what changed."},
  {steps:["Run certificate, configuration and code discovery. Merge the results in the Discovery Workbench and export a validated CBOM.","Assign owners, data types and lifetimes. State coverage and unknowns.","Rank in the Change Planner. Separate the fix-now list. Stress-test Z.","Stand up the classical server, enable the hybrid group, and build the compatibility matrix with at least three clients.","Run the agility drill and write three agility requirements the organization should adopt.","Write the plan, metrics baseline, verification record and status packet with fingerprint.","Exchange packages with another learner or a colleague. Each reperforms two of the other's assertions and writes a half-page review."]},
  {h:"How the capstone is graded"},
  {table:{head:["Area","Weight","What earns full marks"],rows:[
    ["Discovery and CBOM","20%","Two or more vantage points; valid CBOM; coverage and unknowns stated"],
    ["Risk ranking","15%","Factors traceable to evidence; fix-now separated; sensitivity shown"],
    ["Supplier assessment","10%","Seven checks with ranked evidence; open items owned"],
    ["Migration test evidence","20%","Before and after captures; compatibility matrix; rollback shown"],
    ["Agility","10%","Drill run; requirements written; self-assessment actions owned"],
    ["Plan and verification record","20%","Decision clear; assertions with evidence, method and limits; mapped to a framework"],
    ["Peer reperformance","5%","Two assertions reproduced by someone else, with differences resolved"]]}},
  {p:"An instructor's guide with the full rubric, model answers for the lab environment and a grading sheet is in the `instructor` folder of the repository."},
  {deliverable:{id:"c2cap1",title:"Capstone package",items:["Charter and rules of engagement","Inventory, CBOM and unknowns register","Ranked risk register and roadmap","Vendor assessment","Test evidence, compatibility matrix and agility plan","Migration plan, metrics baseline and verification record","Status packet with fingerprint","Peer review received and your response"]}},
  {h:"Final assessment"},
  {p:"Twenty questions are drawn at random from the full bank for this course each time you open this page. The pass mark is 80 percent. You may retake it; each attempt draws a new set."}
], quiz: [] });
(function () { var c = CRM.courses.c2, cap = CRM.findModule("c2cap"); c.modules.forEach(function (m) { if (m.id !== "c2cap") cap.quiz = cap.quiz.concat(m.quiz); }); })();
