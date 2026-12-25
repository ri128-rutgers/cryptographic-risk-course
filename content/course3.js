/* Course 3: Board accountability. A 45-minute pre-read and a two-hour session. */
window.CRM = window.CRM || {}; CRM.courses = CRM.courses || {};
CRM.courses.c3 = {
  id:"c3", tier:3, title:"Board accountability", badge:"Certificate of completion: Board accountability",
  tagline:"Oversee the migration, test management's evidence, and sign with confidence.",
  audience:"Directors, trustees, audit and risk committee members, and the officers who sign certifications.",
  time:"45-minute pre-read, then a two-hour session", pass:80,
  outcomes:["State the risk in business terms and explain why it is on the agenda now","Identify what your organization must attest to, and who signs","Ask management seven questions and judge the quality of the answers","Read a status packet and decide whether the evidence supports the conclusion","Set the cadence and resourcing for a standing capability"],
  assessment:"A short check on each module and an oversight exercise on a sample management report.",
  modules:[
  {id:"c3m1", title:"The risk in board terms", mins:10, blocks:[
    {p:"The encryption and digital signatures that protect your organization's data and transactions are being replaced, on a schedule set by standards bodies and regulators. Three things make it a board matter."},
    {list:["**It is dated.** Federal systems must switch key exchange by the end of 2030. NIST retires today's public-key methods after 2030 and disallows them after 2035, and has said it will bring those dates forward.","**The exposure may already exist.** Data copied today can be read later, so records with long confidentiality lives are at risk before any system is breached.","**Someone signs.** Annual certifications, attestations and disclosures already cover the controls involved."]},
    {viz:"pace"},
    {callout:{kind:"key",title:"Not a one-time project",text:"The last comparable change took about twelve years. This one has four to five. The next may come on short notice. The asset to fund is the ability to change cryptography quickly, repeatedly."}},
    {std:["ir8547","nistDec3","eo14412"]}
  ], quiz:[
    {id:"c3m1q1",q:"Why can this risk be present before any breach is detected?",o:["It cannot","Encrypted data copied today can be decrypted later, so confidentiality may already be lost in effect","Because auditors are slow","Because encryption is optional"],a:1,why:"Harvest-now, decrypt-later means the exposure starts at capture, not at decryption."},
    {id:"c3m1q2",q:"What should the board fund: a migration project or a capability?",o:["A single project with an end date","A standing capability to inventory and change cryptography, of which this migration is the first use","Neither","A new firewall"],a:1,why:"Algorithms and guidance will change again."}
  ]},
  {id:"c3m2", title:"What you are accountable for, and who signs", mins:15, blocks:[
    {p:"Accountability differs by sector. The table shows what applies to yours. Use the Standards Mapper to compare others."},
    {sector:true},
    {tool:{id:"mapper",label:"Open the Standards Mapper"}},
    {h:"What a signature commits you to"},
    {p:"When an officer signs a certification of compliance, or the annual report describes how the board oversees cyber risk, the statement covers the encryption controls beneath it. If the organization cannot show where its cryptography is and what state it is in, the signer is relying on an assumption."},
    {table:{head:["Statement","Who stands behind it","What it rests on"],rows:[
      ["Annual certification to a financial regulator","Highest-ranking executive and the CISO","Documented compliance, including encryption"],
      ["Card-industry attestation of compliance","An executive officer","Among other things, a reviewed inventory of cryptography"],
      ["Annual report disclosure of cyber oversight","Board and management","A real oversight process"],
      ["Insurer's annual certification to the commissioner","The insurer, overseen by its board","A written security program"],
      ["Assurances in customer contracts","The signing executive","Whatever the contract says about protecting data"]]}},
    {callout:{kind:"warn",title:"Confirm with counsel",text:"This course describes the general shape of these obligations. Which ones bind your organization, and how, is a question for your general counsel."}}
  ], quiz:[
    {id:"c3m2q1",q:"An executive signs an annual certification that the organization's cybersecurity program complies with a regulation requiring encryption. Management has no inventory of where encryption is used. What is the exposure?",o:["None","The signer is attesting to controls the organization cannot demonstrate","Only a technical one","It is the vendor's problem"],a:1,why:"A certification without evidence rests on assumption, and the signer carries it."},
    {id:"c3m2q2",q:"Which body is expected to oversee cyber risk management under New York's financial cybersecurity regulation?",o:["The help desk","The senior governing body, usually the board or a board committee","An outside auditor only","No one"],a:1,why:"The 2023 amendments place oversight on the senior governing body."}
  ]},
  {id:"c3m3", title:"Oversight: questions, metrics and evidence", mins:20, blocks:[
    {h:"Seven questions for management"},
    {steps:["**Who leads this, and to whom do they report?**","**How complete is our inventory of cryptography, and what can we not see?**","**Which data must stay private the longest, and is the traffic carrying it protected against capture-now, read-later?**","**Which suppliers control our timeline, and which have given dated commitments?**","**What have we tested, and what did the test show?**","**How long would it take us to change an algorithm across a critical system today?**","**What do you need from the board: budget, priority, or a decision?**"]},
    {h:"What a good answer sounds like"},
    {table:{head:["Weak","Strong"],rows:[
      ["\"We are quantum-safe.\"","\"Sixty percent of systems are inventoried. Here is the list of what we cannot yet see and when we will.\""],
      ["\"Our vendors are handling it.\"","\"Nine of fourteen critical suppliers have given dates in writing. These five have not, and here is our plan for each.\""],
      ["\"It is on the roadmap.\"","\"Key exchange on the patient portal moved in March. Here is the before-and-after test.\""],
      ["\"We will be ready by the deadline.\"","\"On current funding, wave one completes in the third quarter. These two items are at risk.\""]]}},
    {h:"Five metrics for the dashboard"},
    {list:["Share of systems inventoried","Share of long-lived-data traffic on post-quantum key exchange","Critical suppliers with a dated commitment","Fix-now items open","Days to change an algorithm in a test system"]},
    {callout:{kind:"key",title:"Ask for a defensible record",text:"The board's protection is a dated record of what it asked, what it was told, what evidence it saw and what it decided. One clear page each quarter, with the evidence cited, serves better than a long report."}},
    {std:["csf2","cswp48"]}
  ], quiz:[
    {id:"c3m3q1",q:"Management reports: \"All critical vendors have confirmed they are post-quantum ready.\" What is the best follow-up?",o:["Thank them and move on","Ask what each vendor committed to in writing, by what date, and how the claims were tested","Ask for the vendors' logos","Ask whether quantum computers exist"],a:1,why:"Confirmation is a claim. Commitments, dates and tests are evidence."},
    {id:"c3m3q2",q:"Which metric tells the board most about agility?",o:["Number of staff trained","Days to change an algorithm in a test system","Number of certificates","Annual security budget"],a:1,why:"It measures the capability directly."},
    {id:"c3m3q3",q:"Why should the board keep its own dated record of this oversight?",o:["It is not necessary","It shows what was asked, what evidence was seen and what was decided, which is what examiners and courts look for","To increase paperwork","Because management cannot be trusted"],a:1,why:"A defensible record is the board's evidence of oversight."}
  ]},
  {id:"c3m4", title:"Exercise: read the packet and decide", mins:60, blocks:[
    {p:"The case below is fictional and written for teaching. Read the status packet as a committee member, then answer the questions. In a live session, work in groups of three or four and compare decisions."},
    {callout:{kind:"sector",title:"Teaching case: Northfield Mutual (fictional)",text:"A regional insurer with life, annuity and health lines, licensed in several states including New York. Its annual certification to the New York regulator is due April 15 and is signed by the chief executive and the CISO."}},
    {h:"Management's status packet, first quarter"},
    {table:{head:["Item","Reported"],rows:[
      ["Program lead","Deputy CISO, named in January; reports to the CISO"],
      ["Inventory","External websites and the claims portal scanned. Internal systems, code and cloud keys \"in progress\". Coverage not stated."],
      ["Long-lived data","Life and annuity policy files identified as the longest-lived. The link to the reinsurer carrying those files uses classical key exchange."],
      ["Suppliers","\"All eleven critical vendors have confirmed quantum readiness.\" No dates or documents attached."],
      ["Testing","Hybrid key exchange enabled on the public website in February. Before-and-after output attached."],
      ["Fix-now items","Two internal servers still accept an outdated protocol version. Remediation \"scheduled\"."],
      ["Agility","Not assessed."],
      ["Ask of the board","None."],
      ["Conclusion","\"The program is on track. Management recommends the certification be signed.\""]]}},
    {h:"Your task"},
    {steps:["Mark each row as supported by evidence, a claim without evidence, or a gap.","Decide which single item most affects whether the certification should be signed as proposed.","Write the three requests you would make of management before the next meeting.","Decide: sign as proposed, sign with conditions, or defer."]},
    {reflect:{id:"c3m4r1",prompt:"Your three requests of management, each with a date."}},
    {reflect:{id:"c3m4r2",prompt:"Your decision and the reason, in two sentences."}},
    {tool:{id:"board",label:"Build a status packet for your own organization"}},
    {callout:{kind:"key",title:"Debrief",text:"The website test is the only item backed by evidence, and it is the least important system. The reinsurer link carries the longest-lived data and is unprotected. The vendor line is a claim. Inventory coverage is unknown. A reasonable committee would ask for coverage numbers, written vendor dates and a plan for the reinsurer link, and would want the certification's supporting documentation to say plainly what is not yet known."}}
  ], quiz:[
    {id:"c3m4q1",q:"Which row in the Northfield packet is supported by evidence?",o:["Suppliers","Testing on the public website","Agility","Inventory coverage"],a:1,why:"It is the only row with attached output. The others are statements."},
    {id:"c3m4q2",q:"Which item most affects the organization's real exposure?",o:["The public website","The classical key exchange on the reinsurer link carrying life and annuity files","The program lead's title","The two internal servers"],a:1,why:"It carries the longest-lived data across an external link, which is the harvest-now case."},
    {id:"c3m4q3",q:"The packet says inventory is \"in progress\" with no coverage figure. What should the committee ask for?",o:["Nothing","The share of systems inventoried, the list of what cannot be seen, and a date for each","A larger font","A new vendor"],a:1,why:"Unknowns must be sized and dated before anyone attests."},
    {id:"c3m4q4",q:"Management asks nothing of the board. How should the committee read that?",o:["As good news","As a prompt to ask whether the program has the authority and budget it needs","As a reason to cut the budget","As irrelevant"],a:1,why:"A program this size with no request usually means the need has not been examined."}
  ]},
  {id:"c3m5", title:"Sustain it: cadence and resourcing", mins:15, blocks:[
    {h:"A cadence that works"},
    {table:{head:["When","What the committee does"],rows:[["Each quarter","Reviews the one-page status packet and its five metrics"],["Twice a year","Reviews the supplier list and the long-lead items"],["Once a year","Before any certification is signed, reviews the verification record and its stated limits"],["When guidance changes","Asks what the change means for dates and funding"]]}},
    {h:"What to resource"},
    {list:["A named lead with authority across business units","Inventory tooling that refreshes without a manual project each time","Contract terms that bind suppliers to dates and evidence","Time for testing before each change","Training: awareness for buyers and approvers, practitioner skills for the teams"]},
    {deliverable:{id:"c3d1",title:"Board accountability record",items:["The seven questions put to management, with the date","Management's answers and the evidence cited","The committee's decision and conditions","The next review date","Counsel's confirmation of which certifications and disclosures apply"]}},
    {callout:{kind:"key",title:"Completing the course",text:"Your oversight exercise and accountability record are assessed by the facilitator. The credential is issued by the institution offering the course."}}
  ], quiz:[
    {id:"c3m5q1",q:"When should the committee review the verification record?",o:["Never","Before any certification that depends on it is signed","Only after an incident","Every ten years"],a:1,why:"The signer should see the evidence and its limits first."},
    {id:"c3m5q2",q:"NIST announces a faster retirement schedule. What is the committee's first question?",o:["Who is to blame","What the change means for our dates and funding","Whether to stop the program","Whether to change auditors"],a:1,why:"Guidance changes should translate into a revised plan."}
  ]}
  ]
};
