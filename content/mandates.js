/* Sector mandates, dates, accountability and NIST mapping.
   Used by the Standards Mapper and by the "In your sector" callouts.
   Each item: what applies, its status, who answers for it, and which
   NIST references and course work products give evidence.
   Review this file whenever a regulator changes a rule. */
window.CRM = window.CRM || {};
CRM.reviewed = "2026-12-24";
CRM.sectors = {
  federal:{name:"Federal agencies and contractors",caseName:"a benefits portal used by the public",
    data:"citizen records, tax and benefits data, controlled unclassified information",
    items:[
      {rule:"Executive Order 14412 and OMB M-26-15",std:"eo14412",status:"In force",req:"Post-quantum key establishment on high value assets and high impact systems by Dec 31, 2030; signatures by Dec 31, 2031. Each agency names a migration lead and keeps a cryptographic inventory.",who:"Agency head through the named migration lead",dates:["2030-12-31 key establishment","2031-12-31 signatures"]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Final; faster schedule announced",req:"Quantum-vulnerable public-key algorithms deprecated after 2030 and disallowed after 2035.",who:"System owners and authorizing officials",dates:["After 2030 deprecated","After 2035 disallowed"]},
      {rule:"CNSA 2.0 for national security systems",std:"cnsa2",status:"In force",req:"National security systems and their vendors move to the CNSA 2.0 suite; new acquisitions are expected to comply from Jan 1, 2027.",who:"System owner and the vendor",dates:["2027-01-01 new acquisitions"]},
      {rule:"Proposed acquisition rule under EO 14412",std:"eo14412",status:"Proposed",req:"Covered contractors would have to comply with NIST cryptographic standards, including post-quantum standards.",who:"Contractor executives who certify compliance",dates:["Proposed for 2030-12-31"]}
    ]},
  banking:{name:"Banks and payments",caseName:"online wire transfers and card payments",
    data:"account numbers, balances, payment instructions and card data",
    items:[
      {rule:"PCI DSS v4.0.1 requirement 12.3.3",std:"pcidss",status:"Required since Mar 31, 2025",req:"A documented inventory of cipher suites and protocols in use, reviewed every 12 months, with monitoring of their continued viability and a plan to respond to change.",who:"An executive signs the annual Attestation of Compliance",dates:["Annual"]},
      {rule:"23 NYCRR Part 500",std:"nydfs500",status:"In force",req:"Encryption of nonpublic information, oversight by the senior governing body, and an annual certification of material compliance.",who:"Highest-ranking executive and the CISO sign by April 15 each year",dates:["Each April 15"]},
      {rule:"New York DFS industry letter on the post-quantum transition",std:"nydfs500",status:"Issued Dec 3, 2026",req:"Regulated entities are told to plan and begin the transition.",who:"Senior governing body",dates:[]},
      {rule:"G7 Cyber Expert Group roadmap",std:null,status:"Guidance, Jan 2026",req:"Critical financial systems transition in 2030 to 2032; full migration by 2035.",who:"Board risk committee",dates:["2030 to 2032 critical systems","2035 full migration"]},
      {rule:"SEC cyber disclosure rules (public companies)",std:"secCyber",status:"In force",req:"Annual report describes the board's oversight of cyber risk; material incidents disclosed within four business days.",who:"Board and management; the annual report is certified by the chief executive and finance chief",dates:["Annual"]}
    ]},
  insurance:{name:"Insurers",caseName:"a claims portal and agent connections",
    data:"health, financial and claims files held for decades",
    items:[
      {rule:"State laws based on NAIC Model Law 668",std:"naic668",status:"In force in adopting states",req:"A written information security program, risk assessment, oversight of third-party providers and board oversight.",who:"Board oversees; the insurer certifies compliance to the commissioner each year",dates:["Annual certification"]},
      {rule:"23 NYCRR Part 500",std:"nydfs500",status:"In force for New York licensees",req:"Encryption, governing-body oversight and an annual certification.",who:"Highest-ranking executive and the CISO",dates:["Each April 15"]},
      {rule:"G7 Cyber Expert Group roadmap",std:null,status:"Guidance, Jan 2026",req:"Critical systems 2030 to 2032; everything by 2035.",who:"Board risk committee",dates:["2030 to 2032","2035"]}
    ]},
  advisers:{name:"Financial advisers and broker-dealers",caseName:"a client portal holding account statements",
    data:"client identities, holdings and account numbers",
    items:[
      {rule:"SEC Regulation S-P (as amended 2024)",std:"regSP",status:"In force",req:"Written policies to safeguard customer information, an incident response program and oversight of service providers.",who:"The firm's principals and chief compliance officer",dates:[]},
      {rule:"FTC Safeguards Rule (firms outside SEC registration)",std:"ftcSafeguards",status:"In force",req:"Encrypt customer information in transit and at rest; a qualified individual reports in writing to the board or equivalent at least annually.",who:"The designated qualified individual and the board or owner",dates:["Annual report"]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"No quantum-specific date applies directly; the federal dates set the benchmark that clients and examiners will use.",who:"Firm principals",dates:["After 2030","After 2035"]}
    ]},
  healthcare:{name:"Hospitals and health systems",caseName:"a patient portal",
    data:"medical records, prescriptions and insurance details that stay sensitive for a lifetime",
    items:[
      {rule:"HIPAA Security Rule",std:"hipaa",status:"In force",req:"Risk analysis and risk management are required. Encryption is an addressable specification: implement it or document why an alternative is reasonable.",who:"The covered entity; the board answers through federal enforcement and breach reporting",dates:[]},
      {rule:"Proposed HIPAA Security Rule update (90 FR 898)",std:"hipaa",status:"Proposed; final action targeted for July 2027",req:"Would make encryption mandatory, require a technology asset inventory and annual compliance audits.",who:"The covered entity",dates:["Not final"]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"No quantum-specific health-sector date yet; HIPAA guidance points to NIST standards for valid encryption.",who:"Security official named under HIPAA",dates:["After 2030","After 2035"]}
    ]},
  legal:{name:"Law firms",caseName:"a client document portal and e-signature workflow",
    data:"privileged client files, deal documents and litigation material",
    items:[
      {rule:"ABA Model Rule 1.6(c), as adopted by each state",std:"aba16",status:"In force",req:"Reasonable efforts to prevent unauthorized access to, or disclosure of, client information.",who:"The lawyer and the firm's partners",dates:[]},
      {rule:"Client security requirements",std:null,status:"Contractual",req:"Regulated clients pass their own obligations down through outside-counsel guidelines and security questionnaires.",who:"The engagement partner and the firm's security lead",dates:["Per engagement"]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"The dates clients in banking, health and government will hold their law firms to.",who:"Firm management",dates:["After 2030","After 2035"]}
    ]},
  audit:{name:"Audit and assurance firms",caseName:"a review of a client's migration program",
    data:"client working papers and the evidence behind attestations",
    items:[
      {rule:"Attestation and assessment standards the firm works under",std:null,status:"In force",req:"Conclusions must rest on sufficient evidence. For cryptography that means testing whether an inventory is complete and whether a vendor's claim is supported.",who:"The engagement partner who signs the report",dates:["Per engagement"]},
      {rule:"PCI DSS v4.0.1 requirement 12.3.3 (for assessors)",std:"pcidss",status:"In force",req:"Assessors test the client's cryptographic inventory and its plan for cryptographic change.",who:"The qualified assessor",dates:["Annual"]},
      {rule:"NIST CSWP 48",std:"cswp48",status:"Draft",req:"Maps discovery and migration capabilities to Cybersecurity Framework outcomes and SP 800-53 controls, which gives auditors test criteria.",who:"Audit methodology lead",dates:[]}
    ]},
  utilities:{name:"Utilities and critical infrastructure",caseName:"remote access to control systems and links between control centers",
    data:"operational commands and telemetry on equipment that stays in service for decades",
    items:[
      {rule:"NERC CIP standards",std:"nercCip",status:"In force for the bulk electric system",req:"Protect the confidentiality and integrity of data sent between control centers, and manage electronic access.",who:"The CIP senior manager",dates:[]},
      {rule:"CISA post-quantum guidance for critical infrastructure",std:"cisaQuantum",status:"Guidance",req:"Inventory quantum-vulnerable systems, engage vendors on roadmaps and prioritize long-lived equipment.",who:"Owner or operator",dates:[]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"Long equipment lifetimes mean purchases made now must already support the new algorithms or be upgradable.",who:"Asset owner",dates:["After 2030","After 2035"]}
    ]},
  stategov:{name:"State and local government",caseName:"online services for residents and a police records system",
    data:"resident records, tax data and criminal justice information",
    items:[
      {rule:"FBI CJIS Security Policy",std:"cjis",status:"In force for agencies handling criminal justice information",req:"Encryption that meets federal validation requirements for criminal justice information in transit and at rest.",who:"The agency's CJIS systems officer",dates:[]},
      {rule:"Federal program requirements (for example IRS safeguards for tax data)",std:null,status:"In force where federal data is held",req:"Federal data-sharing agreements carry federal encryption standards down to the state or locality.",who:"Agency head",dates:[]},
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"Federal standards flow down through grants, data-sharing agreements and procurement.",who:"Chief information officer",dates:["After 2030","After 2035"]}
    ]},
  other:{name:"Any organization holding sensitive data",caseName:"a customer portal",
    data:"customer, employee and commercial information",
    items:[
      {rule:"NIST IR 8547",std:"ir8547",status:"Benchmark",req:"The reference schedule that customers, insurers and regulators will apply.",who:"Executive team",dates:["After 2030","After 2035"]},
      {rule:"Customer contracts and security questionnaires",std:null,status:"Contractual",req:"Regulated customers pass their obligations to suppliers and ask for evidence.",who:"Account owner and security lead",dates:["Per contract"]},
      {rule:"EU and UK timelines (if you operate there)",std:"euRoadmap",status:"Guidance",req:"EU: start by the end of 2026, high-risk use cases by the end of 2030. UK: discovery by 2028, highest priority by 2031, complete by 2035.",who:"Regional leadership",dates:["2026","2028","2030","2031","2035"]}
    ]}
};
/* How course work products map to framework outcomes. Used by the Mapper
   to show which evidence answers which control. */
CRM.controlMap = [
  {wp:"Cryptographic inventory and CBOM",csf:["ID.AM-01","ID.AM-02","ID.AM-07"],sp:["CM-8","SA-4","PM-5"],note:"You cannot protect or migrate what is not inventoried."},
  {wp:"Risk ranking by data lifetime",csf:["ID.RA-01","ID.RA-05","GV.RM-06"],sp:["RA-3","RA-5","PM-9"],note:"Prioritize by exposure to harvest-now, decrypt-later."},
  {wp:"Vendor assessment and contract language",csf:["GV.SC-05","GV.SC-07","ID.AM-04"],sp:["SA-9","SR-3","SR-6"],note:"Most cryptography is inherited from suppliers."},
  {wp:"Test evidence for the upgrade",csf:["PR.DS-02","PR.PS-01","ID.IM-02"],sp:["SC-8","SC-13","CA-2"],note:"Show that data in transit is protected by approved algorithms."},
  {wp:"Key and certificate management plan",csf:["PR.DS-01","PR.DS-02","PR.AA-01"],sp:["SC-12","SC-17","SC-28"],note:"Keys and certificates carry the algorithms into production."},
  {wp:"Migration plan and agility plan",csf:["GV.RM-01","GV.PO-01","ID.IM-01"],sp:["PM-1","PL-2","SA-8"],note:"A dated plan, and the ability to change algorithms again."},
  {wp:"Verification record and status packet",csf:["GV.OV-01","GV.OV-03","GV.RR-01"],sp:["CA-7","PM-6","AU-6"],note:"What leadership signs on, and what an auditor tests."}
];
