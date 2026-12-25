/* Course 1: Awareness. About two hours, self-paced.
   Block types: p, h, list, steps, callout{kind,title,text}, code{text,caption},
   table{head,rows}, std[ids], tool{id,label}, viz, sector, reflect{id,prompt},
   deliverable{id,title,items}. Text supports **bold**, `code`, [label](url). */
window.CRM = window.CRM || {}; CRM.courses = CRM.courses || {};
CRM.courses.c1 = {
  id:"c1", tier:1, title:"Awareness", badge:"Certificate of completion: Awareness",
  tagline:"What is changing, why it matters to your organization, and what to ask.",
  audience:"Managers, procurement, legal, compliance, project leads: anyone who buys or approves technology.",
  time:"About 2 hours, self-paced", pass:80,
  outcomes:["Explain in plain terms what encryption and digital signatures protect","Describe the three pressures on today's cryptography and what is and is not proven","Apply the exposure test to your own organization's data","Name the replacement standards and the dates that apply to your sector","Ask a supplier five questions that separate a real answer from a slogan"],
  assessment:"Six short checks and a scenario-based final. Pass mark 80 percent.",
  modules:[
  {id:"c1m1", title:"Two protections you use every day", mins:15, blocks:[
    {p:"Every time you sign in to a bank, a patient portal or a work system, two protections run without you seeing them. Almost every rule about protecting sensitive data assumes they work."},
    {viz:"twoLocks"},
    {h:"Encryption: the sealed envelope"},
    {p:"Encryption scrambles information so that only the intended recipient can read it. It protects data **in transit**, as it moves between your device and a server, and **at rest**, while it sits in a database or a backup."},
    {h:"Digital signatures: the tamper-proof seal"},
    {p:"A digital signature proves that something is genuine and has not been altered. It is how your browser knows a website is really your bank, how your laptop knows a software update came from the vendor, and how an e-signed contract holds up."},
    {callout:{kind:"key",title:"If either fails",text:"If encryption fails, private records can be read by anyone who copied them. If signatures fail, fakes pass as real: a look-alike portal, a forged software update, an altered record."}},
    {h:"Where they live in your organization"},
    {list:["Websites and portals (the padlock in the browser)","Email, messaging and video calls","Remote access and VPNs","Payments and e-signatures","Software updates and device firmware","Backups and cloud storage","Every vendor system that holds your data"]},
    {p:"Both protections rest on mathematical problems that were assumed too hard to solve. The next module covers why that assumption now has an end date."},
    {reflect:{id:"c1m1r",prompt:"Name one system at your organization where a forged signature would do more harm than a leaked record."}}
  ], quiz:[
    {id:"c1m1q1",q:"A hospital's software vendor pushes an update. Which protection tells the hospital's servers that the update really came from the vendor?",o:["Encryption","A digital signature","A firewall","A password"],a:1,why:"Signatures prove origin and integrity. Encryption would hide the update's contents but would not prove who sent it."},
    {id:"c1m1q2",q:"Which statement is accurate?",o:["Encryption only matters for data stored on disks","Encryption protects data both in transit and at rest","Signatures keep data secret","Only technology companies depend on these protections"],a:1,why:"Encryption covers data moving across networks and data sitting in storage."},
    {id:"c1m1q3",q:"Your organization uses a cloud payroll provider. Whose cryptography protects your employees' payroll data in that system?",o:["Yours alone","Mostly the provider's, which you inherit","Nobody's; cloud data is not encrypted","The employees'"],a:1,why:"Most organizations inherit the bulk of their cryptography from suppliers, which is why vendor questions matter."}
  ]},
  {id:"c1m2", title:"Three pressures on the same locks", mins:20, blocks:[
    {p:"For decades the question was when a quantum computer would be large enough to break today's public-key cryptography. In 2026 the picture widened. Three separate pressures now act on the same locks."},
    {h:"1. Quantum: the machine needed keeps shrinking"},
    {viz:"qubits"},
    {p:"Published estimates of the physical qubits needed to break a standard RSA-2048 key have fallen from about one billion in 2012 to 20 million in 2019, under one million in 2025 and under 100,000 in 2026. These are paper estimates with differing hardware assumptions, and no machine near this size exists. The direction is what matters for planning."},
    {h:"2. AI: software now does frontier mathematics"},
    {p:"In December 2026 two AI developers said their researchers had independently found weaknesses in cryptography that secures the internet. The algorithms were not named publicly. No quantum computer was involved."},
    {h:"3. Plumbing: a lock is only as good as its installation"},
    {p:"Old protocol versions, weak settings, expired certificates and unpatched vendor software can fail long before the underlying math does. Automated tools, including AI, find such flaws faster than before."},
    {callout:{kind:"warn",title:"What is and is not established",text:"As of late December 2026, no working break of RSA-2048 or of standard elliptic-curve keys has been shown in public. NIST says it remains confident in its post-quantum standards. What changed is the planning assumption: government and industry now say to move faster, and NIST has said a more aggressive retirement schedule is coming."}},
    {std:["nistDec3","ir8547"]},
    {h:"Who is raising the concern"},
    {table:{head:["Who","When","What they said"],rows:[
      ["NSA","Dec 2, 2026","Told owners, operators and vendors of national security systems to accelerate the move to post-quantum cryptography immediately."],
      ["NIST","Dec 3, 2026","Remains confident in the new standards; will issue a faster retirement schedule for older methods."],
      ["Anthropic and OpenAI","Dec 5, 2026","Researchers at both independently found weaknesses in cryptography in current use."],
      ["Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle","Dec 2, 2026","Joint statement urging adoption of the NIST post-quantum standards."],
      ["Google, Cloudflare, Microsoft","2026","Each moved its own completion target to 2029."]]}},
    {callout:{kind:"key",title:"One answer to all three",text:"Know where your cryptography is, verify it, and be able to change it quickly. That capability, called cryptographic agility, is useful whichever pressure arrives first."}}
  ], quiz:[
    {id:"c1m2q1",q:"A colleague says, \"Quantum computers that can break encryption do not exist, so there is nothing to do yet.\" What is the best response?",o:["They are right; wait for a working machine","The risk is not only quantum, and migration takes years, so planning starts before the threat is proven","Encryption has already been broken, so it is too late","Only government needs to act"],a:1,why:"Three pressures converge, large migrations take years, and data copied today can be read later."},
    {id:"c1m2q2",q:"What did NIST say on December 3, 2026?",o:["That RSA has been broken","That its post-quantum standards are withdrawn","That it remains confident in its post-quantum standards and will publish a faster retirement schedule for older methods","Nothing"],a:2,why:"NIST reaffirmed FIPS 203 to 205 and announced a more aggressive deprecation timeline to come."},
    {id:"c1m2q3",q:"Which is an example of the \"plumbing\" pressure?",o:["A larger quantum computer","A server still accepting an outdated protocol version","A new mathematical proof","A longer password policy"],a:1,why:"Plumbing failures are about how cryptography is configured and deployed, not the math."}
  ]},
  {id:"c1m3", title:"Harvest now, decrypt later", mins:20, blocks:[
    {p:"Nothing has to be broken today for the damage to begin. An adversary can copy encrypted data now, store it cheaply, and open it when the old locks fail. The name for this is **Harvest Now, Decrypt Later**."},
    {viz:"hndl"},
    {h:"Why some organizations are exposed first"},
    {p:"The longer data must stay private, the more exposed it is. A card number is replaced in a few years. A medical record, a client's legal file or a life insurance policy stays sensitive for decades."},
    {table:{head:["Data","How long it must stay private"],rows:[["Payment card number","Until the card is reissued"],["Account and loan records","The life of the account"],["Privileged legal files","Decades"],["Medical records","A lifetime"],["Genetic data","Beyond a lifetime"]]}},
    {h:"The exposure test"},
    {p:"Three numbers decide whether data you send today is already at risk. Move the sliders to match your own organization."},
    {viz:"exposure"},
    {callout:{kind:"key",title:"Reading the result",text:"If the years your data must stay private plus the years your migration will take are more than the years today's locks will hold, data sent today is already exposed. Nobody knows the third number, which is why the first two are the ones to manage."}},
    {reflect:{id:"c1m3r",prompt:"Which of your organization's records must stay private the longest, and roughly how long?"}}
  ], quiz:[
    {id:"c1m3q1",q:"A law firm's files for a merger must stay confidential for 15 years. The firm expects its migration to take 4 years. For the data to be safe, how long must today's encryption hold?",o:["At least 4 years","At least 11 years","At least 15 years","More than 19 years"],a:3,why:"Data lifetime plus migration time is 19 years. If today's locks fail sooner, data sent before the migration finishes is exposed."},
    {id:"c1m3q2",q:"Why does harvest-now, decrypt-later affect encryption more urgently than signatures?",o:["Signatures cannot be forged","Encrypted data captured today can be decrypted later, while a signature must be forged at the time it is relied on","Signatures are already post-quantum","It does not; they are identical"],a:1,why:"Captured ciphertext keeps its value. A forged signature generally has to be produced while the old algorithm is still trusted."},
    {id:"c1m3q3",q:"Which organization faces the greatest harvest-now exposure?",o:["A retailer holding card numbers that expire in three years","A health system holding lifetime medical records","A news site with public articles","A weather service"],a:1,why:"Exposure grows with how long the data must stay private."}
  ]},
  {id:"c1m4", title:"What replaces what, and by when", mins:20, blocks:[
    {p:"NIST ran a public, eight-year process to choose replacements. The first three standards were finalized in August 2024. Click each row to see what it means."},
    {viz:"swapmap"},
    {std:["fips203","fips204","fips205","pqcProject"]},
    {h:"What stays"},
    {p:"Symmetric encryption such as **AES-256** and modern hash functions such as **SHA-2** and **SHA-3** remain in use. The change is concentrated in public-key cryptography: key exchange and signatures."},
    {h:"The dates"},
    {table:{head:["Date","What happens","Source"],rows:[
      ["In force now","FIPS 203, 204 and 205 are approved for use","NIST"],
      ["Mar 15, 2027","Chrome stops trusting a common class of certificate-authority keys","Google"],
      ["2029","Google, Cloudflare and Microsoft aim to complete their own migrations","Company announcements"],
      ["Dec 31, 2030","Federal high value systems use post-quantum key establishment","EO 14412"],
      ["After 2030","Quantum-vulnerable public-key algorithms are deprecated","NIST IR 8547"],
      ["Dec 31, 2031","Federal high value systems use post-quantum signatures","EO 14412"],
      ["After 2035","Quantum-vulnerable public-key algorithms are disallowed","NIST IR 8547"]]}},
    {callout:{kind:"warn",title:"Treat these as the latest possible dates",text:"NIST said on December 3, 2026 that a revised, more aggressive timeline will follow. Plan to the earlier end."}},
    {h:"Why this change will not be the last"},
    {viz:"pace"},
    {p:"The retirement of the SHA-1 hash function took about twelve years. The federal dates for this change are four to five years away. The next change could come on short notice. Organizations that build in the ability to swap algorithms will not have to repeat a multi-year program each time."},
    {std:["cswp39"]}
  ], quiz:[
    {id:"c1m4q1",q:"Which standard replaces RSA and elliptic-curve methods for key exchange?",o:["AES-256","ML-KEM (FIPS 203)","SHA-3","TLS 1.2"],a:1,why:"ML-KEM is the key-encapsulation mechanism standardized in FIPS 203."},
    {id:"c1m4q2",q:"Under NIST IR 8547 as published, what happens to quantum-vulnerable public-key algorithms after 2035?",o:["They are recommended","They are deprecated","They are disallowed","Nothing changes"],a:2,why:"Deprecated after 2030, disallowed after 2035, with a faster schedule announced."},
    {id:"c1m4q3",q:"What does \"cryptographic agility\" mean?",o:["Encrypting data faster","Being able to replace cryptographic algorithms without rebuilding systems","Using the longest keys available","Outsourcing security to a vendor"],a:1,why:"Agility is the standing capability to change algorithms as standards and threats change."}
  ]},
  {id:"c1m5", title:"What it means for your sector", mins:20, blocks:[
    {p:"Rules differ by sector, but they share a pattern: an obligation to protect data, a growing expectation of evidence, and a named person who answers for it."},
    {sector:true},
    {tool:{id:"mapper",label:"Open the Standards Mapper to compare sectors"}},
    {h:"The supply chain passes it down"},
    {p:"Regulated organizations pass their obligations to suppliers through contracts and security questionnaires. A law firm serving banks, a software company selling to hospitals and a contractor serving a federal agency will each be asked what cryptography they use and when they will change it."},
    {h:"Three groups inside every organization"},
    {table:{head:["Group","What they need","Course"],rows:[["Everyone who buys or approves technology","To recognize the issue and ask the right questions","Awareness (this course)"],["Teams who carry out the change","To find, test, migrate and verify","Practitioner"],["Directors and officers who sign","To oversee the work and stand behind attestations","Board accountability"]]}},
    {reflect:{id:"c1m5r",prompt:"Who in your organization would sign a statement that customer data is protected to current standards? Do they know this change is coming?"}}
  ], quiz:[
    {id:"c1m5q1",q:"A regional bank's card-payment environment is assessed each year. What does the card-industry standard already require about cryptography?",o:["Nothing","A documented inventory of cipher suites and protocols in use, reviewed at least every 12 months","Use of quantum computers","That all data be deleted annually"],a:1,why:"PCI DSS v4.0.1 requirement 12.3.3 has required this since March 31, 2025."},
    {id:"c1m5q2",q:"Why would a law firm with no regulator for cryptography still need to act?",o:["It would not","Its regulated clients pass their requirements down, and the duty to protect client information applies","Law firms do not use encryption","Because of quantum computers in courtrooms"],a:1,why:"Client requirements and the professional duty of reasonable efforts both apply."},
    {id:"c1m5q3",q:"Under New York's financial cybersecurity regulation, who signs the annual certification of compliance?",o:["Any employee","An outside vendor","The highest-ranking executive and the CISO","Nobody signs it"],a:2,why:"23 NYCRR 500.17(b) requires both signatures, due each April 15."}
  ]},
  {id:"c1m6", title:"Your part: five questions to ask", mins:25, blocks:[
    {p:"You do not need to be a cryptographer to move this forward. Whenever you buy, renew or approve a system that holds sensitive data, ask these five questions and expect specific answers."},
    {steps:["**Which algorithms protect our data in your product today?** A real answer names them: for example RSA-2048, ECDHE with P-256, AES-256.","**Which NIST post-quantum standards do you support, and since which release?** Look for FIPS 203 for key exchange and FIPS 204 or 205 for signatures.","**Is your cryptographic module validated, and can you give the certificate number?** Validation under FIPS 140-3 can be checked on NIST's public list.","**Can algorithms be changed by configuration or update, without replacing the product?** This is cryptographic agility.","**Will you give us a cryptographic bill of materials and a dated roadmap in the contract?** Evidence and commitments, not a slide."]},
    {callout:{kind:"warn",title:"Phrases that are not answers",text:"\"Quantum-safe\", \"military-grade\" and \"bank-level encryption\" say nothing testable. Ask for the algorithm, the standard, the version and the date."}},
    {std:["fips1403","cmvp","cdxCbom"]},
    {tool:{id:"vendor",label:"Try the Vendor Claim Checker"}},
    {h:"What to do this month"},
    {deliverable:{id:"c1d1",title:"Awareness action list",items:["Find out who, if anyone, leads this work at your organization","Add the five questions to your next purchase or renewal","List your three longest-lived categories of sensitive data","Share the exposure test result with your manager","Enroll the people who will carry out the work in the Practitioner course"]}}
  ], quiz:[
    {id:"c1m6q1",q:"A vendor's proposal says its product is \"quantum-safe with military-grade encryption\". What should you do?",o:["Accept it; the claim is clear","Ask which algorithms and NIST standards are implemented, in which version, and for the validation certificate","Reject the vendor immediately","Ask for a discount"],a:1,why:"The phrases are not testable. Algorithms, standards, versions and validation are."},
    {id:"c1m6q2",q:"A supplier says its new release uses ML-KEM for key exchange but still signs with RSA. How should you read that?",o:["The product is fully migrated","Partly migrated: key exchange addresses harvest-now risk, and signatures remain to be changed","The product is insecure today","ML-KEM is not a real standard"],a:1,why:"Key exchange first is a sound order, but signatures must follow, and the roadmap should say when."},
    {id:"c1m6q3",q:"You are renewing a five-year contract for a records system. Which term best protects your organization?",o:["A promise to \"stay current\"","A dated commitment to support named NIST standards, delivery of a cryptographic bill of materials, and the right to updates without repurchase","A lower price","A longer contract"],a:1,why:"Named standards, dates, evidence and upgrade rights make the commitment enforceable."},
    {id:"c1m6q4",q:"Which action shows cryptographic agility rather than a one-time fix?",o:["Buying the longest keys available","Replacing one algorithm everywhere by hand","Designing systems so algorithms are set by policy and can be changed through configuration","Turning off encryption during upgrades"],a:2,why:"Agility is the ability to change again, not just to change once."}
  ]}
  ]
};
