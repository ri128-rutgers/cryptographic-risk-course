/* Course 2: Practitioner. Six weeks, 6 to 8 hours a week.
   Each week: learn, lab with real tools, a work product, and a check. */
window.CRM = window.CRM || {}; CRM.courses = CRM.courses || {};
CRM.courses.c2 = {
  id:"c2", tier:2, title:"Practitioner", badge:"Certificate of completion: Practitioner",
  tagline:"Find vulnerable cryptography across the enterprise, test vendor claims, migrate with agility, and prove it.",
  audience:"Security, IT operations, vendor management, IT audit and payments teams. No cryptography background needed.",
  time:"Six weeks plus a capstone, 7 to 10 hours a week", pass:80,
  outcomes:["Build a cryptographic inventory across network, code, certificates, cloud and vendors, and express it as a CBOM","Rank systems by exposure using data lifetime and NIST transition guidance","Test a vendor's post-quantum claims against published standards and validation lists","Run and verify a post-quantum upgrade in a lab, with a rollback path","Design for cryptographic agility using NIST CSWP 39","Produce a migration plan and a verification record that an executive can sign and an auditor can test"],
  assessment:"Weekly checks, six graded work products, a capstone package tested by a peer, and a final assessment of 20 questions drawn from the course bank.",
  modules:[
  {id:"c2w1", title:"Week 1 · Set up the program", mins:360, blocks:[
    {h:"Learn: the migration lead's job"},
    {p:"Most organizations now name one person to lead this work. That person sits between the specialists who understand the math and the executives who sign for the result. This course is built for that seat: you will not design algorithms, you will find where they are used, decide what to change first, prove it was changed, and keep the ability to change again."},
    {h:"The standards you will work from"},
    {std:["ir8547","fips203","fips204","fips205","cswp39","sp180038","cswp48","csf2","sp80053"]},
    {p:"**NIST IR 8547** sets the schedule. **FIPS 203, 204 and 205** are the replacements. **CSWP 39** describes cryptographic agility. **SP 1800-38** shows discovery and interoperability testing in practice. **CSWP 48** maps that work to the Cybersecurity Framework and SP 800-53, which is how you will report it."},
    {h:"The path you will follow"},
    {steps:["**Inventory** where cryptography is used, across the whole digital footprint.","**Rank** systems by how long their data must stay private and how exposed they are.","**Engage vendors**, because most cryptography is inherited.","**Change key exchange first**, which stops harvest-now, decrypt-later for new traffic.","**Then change signatures and certificates**, starting with long-lived roots of trust.","**Verify and attest**, and keep the ability to change again."]},
    {sector:true},
    {h:"Design principles for everything you produce"},
    {list:["**Evidence is reusable.** Produce one verified record that can answer many requesters: a customer, an auditor, a regulator.","**One clear document beats a platform.** If a single page answers the question, stop there.","**An attestation is a claim to test.** No single statement settles a supply chain; check what stands behind it.","**Build a capability, not a project.** The ability to change algorithms repeatedly is the asset.","**Standard building blocks only.** Open standards, public guidance and open-source tools."]},
    {h:"Lab 1: stand up your lab and take a first reading"},
    {p:"Use the lab kit in the `labs` folder of this site's repository. You need a computer with OpenSSL and Python 3. Only scan systems you own or are authorized in writing to test."},
    {code:{caption:"Read one server's certificate and the session it negotiates",text:"openssl s_client -connect example.org:443 -servername example.org </dev/null 2>/dev/null \\\n  | openssl x509 -noout -subject -issuer -dates -text \\\n  | grep -E \"Subject:|Issuer:|Not After|Signature Algorithm|Public Key Algorithm|Public-Key\""}},
    {code:{caption:"Capture the handshake summary for the workbench",text:"openssl s_client -connect example.org:443 -servername example.org </dev/null 2>&1 \\\n  | grep -E \"Protocol|Cipher|Server Temp Key|Peer signature|Negotiated TLS1.3 group\""}},
    {p:"Paste the output of either command, or a certificate in PEM form, into the Discovery Workbench. It classifies each finding against NIST guidance and starts your inventory."},
    {tool:{id:"discovery",label:"Open the Discovery Workbench"}},
    {deliverable:{id:"c2d1",title:"Work product 1: program charter (one page)",items:["Named migration lead and executive sponsor","Scope: business units, environments and vendors in and out","The mandates that apply to you, from the Standards Mapper","Decision rights: who approves a cryptographic change","Reporting cadence to leadership"]}}
  ], quiz:[
    {id:"c2w1q1",q:"Which NIST publication sets the dates for retiring quantum-vulnerable public-key algorithms?",o:["FIPS 140-3","NIST IR 8547","SP 800-52","CSF 2.0"],a:1,why:"IR 8547 is the transition report: deprecated after 2030, disallowed after 2035, with a faster schedule announced."},
    {id:"c2w1q2",q:"Why is key exchange usually migrated before signatures?",o:["It is easier to spell","Key exchange protects confidentiality, and captured traffic can be decrypted later","Signatures are already post-quantum","Regulators forbid changing signatures"],a:1,why:"Harvest-now, decrypt-later targets confidentiality, so new key exchange gives the earliest risk reduction."},
    {id:"c2w1q3",q:"Before running any scan in this course, what must be true?",o:["The target is on the public internet","You own the system or hold written authorization","The scan runs at night","Nothing; scanning is always permitted"],a:1,why:"Scanning systems without authorization can be unlawful and can disrupt service."}
  ]},
  {id:"c2w2", title:"Week 2 · Discover across the whole footprint", mins:480, blocks:[
    {h:"Learn: where cryptography hides"},
    {p:"A scan of public websites finds a small share of an organization's cryptography. A complete inventory looks in seven places."},
    {table:{head:["Where","What to look for","How"],rows:[
      ["Network services","TLS versions, key-exchange groups, cipher suites, SSH algorithms","OpenSSL, testssl.sh, Nmap, SSLyze, ssh-audit"],
      ["Certificates and PKI","Key type and size, signature algorithm, expiry, issuing authority","Certificate stores, the internal authority's database, the lab's inventory script"],
      ["Source code and builds","Calls to cryptographic libraries, hard-coded algorithms","CBOMkit, Semgrep, CodeQL, text search"],
      ["Servers and endpoints","Library versions, key stores, disk and backup encryption","Package inventory, key store listings"],
      ["Cloud","Key-management keys, managed certificates, load-balancer policies","Provider command lines and consoles"],
      ["Vendors and SaaS","What the supplier uses on your behalf","Questionnaire, contract, supplier CBOM"],
      ["Hardware and devices","Firmware signing, embedded keys, hardware security modules","Vendor documentation, device configuration"]]}},
    {callout:{kind:"key",title:"Record the gaps",text:"An honest inventory lists what you could not see: an unmanaged device, a vendor that did not answer. Unknowns are findings, and they are what an auditor asks about first."}},
    {std:["sp180038","cisaQuantum","cdxCbom"]},
    {h:"Learn: the cryptographic bill of materials"},
    {p:"A cryptographic bill of materials, or CBOM, is a machine-readable inventory of algorithms, certificates, protocols and keys and where each is used. The open format is CycloneDX, which added cryptography in version 1.6 and expanded it in 1.7. Using a standard format lets you merge inputs from many tools and hand the result to an auditor or a customer."},
    {h:"Lab 2a: network"},
    {code:{caption:"Enumerate what a server offers (authorized targets only)",text:"nmap --script ssl-enum-ciphers -p 443,8443 host.example.org\n./testssl.sh --jsonfile tls-host.json host.example.org:443\npython -m sslyze --json_out=sslyze-host.json host.example.org:443"}},
    {code:{caption:"SSH: what this client supports, and what a server offers",text:"ssh -Q kex\nssh -Q key\nssh-audit host.example.org"}},
    {h:"Lab 2b: certificates"},
    {code:{caption:"Inventory a folder of certificates into CSV and a CycloneDX CBOM (lab kit)",text:"python3 labs/scripts/cert_inventory.py labs/sample-data --csv inventory.csv --cbom cbom.json"}},
    {code:{caption:"Windows certificate store (PowerShell)",text:"Get-ChildItem Cert:\\LocalMachine\\My | Select-Object Subject, NotAfter,\n  @{n='SignatureAlgorithm';e={$_.SignatureAlgorithm.FriendlyName}},\n  @{n='KeyAlgorithm';e={$_.PublicKey.Oid.FriendlyName}}"}},
    {code:{caption:"Java key store",text:"keytool -list -v -keystore keystore.p12"}},
    {h:"Lab 2c: code"},
    {code:{caption:"A first pass with text search; follow with CBOMkit, Semgrep or CodeQL",text:"grep -rnEi \"RSA|ECDSA|ECDH|DiffieHellman|\\bDSA\\b|MD5|SHA-?1\\b|3DES|RC4\" \\\n  --include=*.{py,java,go,js,ts,cs,c,cpp,rb,php,yaml,yml,conf} src/"}},
    {h:"Lab 2d: cloud"},
    {code:{caption:"List key types in the major clouds",text:"aws kms list-keys --query 'Keys[].KeyId' --output text | tr '\\t' '\\n' | \\\n  xargs -I{} aws kms describe-key --key-id {} --query 'KeyMetadata.[KeyId,KeySpec,KeyUsage]' --output text\naws acm list-certificates --query 'CertificateSummaryList[].[DomainName,KeyAlgorithm,NotAfter]' --output table\naz keyvault key list --vault-name MyVault --query '[].{name:name,kty:kty}' -o table\ngcloud kms keys list --location us --keyring my-ring --format='table(name,purpose,versionTemplate.algorithm)'"}},
    {p:"Bring every output into the Discovery Workbench, tag each finding with the system and its owner, and export the CBOM."},
    {tool:{id:"discovery",label:"Open the Discovery Workbench"}},
    {deliverable:{id:"c2d2",title:"Work product 2: inventory and CBOM",items:["Findings from at least four of the seven places","Each finding tagged with system, owner and data type","A list of what could not be inspected, and why","CBOM exported in CycloneDX format","A one-paragraph summary a non-specialist can read"]}}
  ], quiz:[
    {id:"c2w2q1",q:"Your external scan shows every public website uses TLS 1.3. What can you conclude about the organization's cryptography?",o:["It is fully inventoried","Only that those public endpoints negotiate TLS 1.3; internal services, code, certificates, cloud keys and vendors remain unknown","It is post-quantum","Nothing needs to change"],a:1,why:"Public endpoints are one of seven places. TLS 1.3 also does not by itself mean post-quantum key exchange."},
    {id:"c2w2q2",q:"A certificate shows \"Public Key Algorithm: rsaEncryption, 2048 bit\" and \"Signature Algorithm: sha256WithRSAEncryption\". How should it be classified?",o:["Post-quantum","Quantum-vulnerable: plan replacement under NIST IR 8547","Broken today; revoke at once","Not cryptography"],a:1,why:"RSA-2048 with SHA-256 is acceptable today but is quantum-vulnerable and on the retirement schedule."},
    {id:"c2w2q3",q:"Why express the inventory as a CycloneDX CBOM rather than a spreadsheet alone?",o:["It looks more technical","A standard, machine-readable format can be merged across tools, validated and handed to auditors and customers","Spreadsheets are prohibited","It encrypts the inventory"],a:1,why:"A common format makes the evidence reusable, which is one of the design principles."},
    {id:"c2w2q4",q:"A key vendor does not answer your questionnaire. What belongs in the inventory?",o:["Nothing; leave the vendor out","An entry marked unknown, with the date asked and the follow-up owner","An assumption that it is compliant","A guess based on its marketing"],a:1,why:"Unknowns are findings. Recording them keeps the inventory honest and drives follow-up."}
  ]},
  {id:"c2w3", title:"Week 3 · Rank by risk", mins:360, blocks:[
    {h:"Learn: what makes a system urgent"},
    {p:"You cannot change everything at once, and you do not need to. Four factors decide the order."},
    {table:{head:["Factor","Question","Why it matters"],rows:[
      ["Data lifetime","How long must this data stay private?","Sets harvest-now exposure"],
      ["Exposure","Does the traffic cross networks others can observe?","Internet-facing and partner links are captured most easily"],
      ["Cryptographic role","Is this key exchange, a signature, or a long-lived root of trust?","Key exchange first; roots of trust take longest to replace"],
      ["Changeability","Can you change it yourself, or does a vendor or a hardware refresh control the date?","Long lead times must start earliest"]]}},
    {h:"Learn: reading NIST's categories"},
    {p:"NIST IR 8547 sorts algorithms into acceptable, deprecated and disallowed, by date. Deprecated means the algorithm may still be used but the risk is yours to accept and document. Disallowed means it may no longer be used under NIST standards. Separately, some classical choices are weak now and should be fixed regardless of quantum risk: MD5, SHA-1 for signatures, 3DES, RC4, RSA below 2048 bits, and TLS before 1.2."},
    {std:["ir8547","sp800131a","sp80057"]},
    {callout:{kind:"warn",title:"Two different lists",text:"\"Fix now\" items are weak today. \"Plan to replace\" items are sound today but quantum-vulnerable. Keep them apart in your report so that an urgent fix is not buried in a long-term program."}},
    {h:"Lab 3: score and sequence"},
    {p:"Enter your systems in the Change Planner. It scores each one on the four factors, groups them into waves and drafts a roadmap you can export."},
    {tool:{id:"planner",label:"Open the Change Planner"}},
    {viz:"exposure"},
    {deliverable:{id:"c2d3",title:"Work product 3: ranked risk register",items:["Every inventoried system scored on the four factors","A separate fix-now list of weak classical cryptography","Systems grouped into waves with a reason for each","Long-lead items flagged: vendors, hardware, roots of trust","Assumptions stated, including the data lifetimes you used"]}}
  ], quiz:[
    {id:"c2w3q1",q:"Two systems both use RSA-2048 key exchange. System A carries cafeteria menus over the internet. System B carries patient records between hospitals. Which goes first, and why?",o:["A, because it is simpler","B, because its data must stay private for a lifetime and the traffic can be captured","Neither; RSA-2048 is fine","Both at the same moment"],a:1,why:"Data lifetime and exposure drive priority."},
    {id:"c2w3q2",q:"A scan finds a server still offering TLS 1.0 with 3DES. Where does that belong?",o:["In the long-term post-quantum wave","On the fix-now list; it is weak today regardless of quantum risk","Nowhere; it is acceptable","In the vendor questionnaire only"],a:1,why:"Weak classical cryptography is an immediate fix, separate from the post-quantum program."},
    {id:"c2w3q3",q:"Under IR 8547, what does \"deprecated\" mean for an algorithm?",o:["It is banned","It may be used, but the organization must accept and document the risk","It is recommended","It was never approved"],a:1,why:"Deprecated is a warning state before disallowed."},
    {id:"c2w3q4",q:"Why flag an internal certificate authority's root key as a long-lead item even though it is not exposed to harvest-now attacks?",o:["It is not important","Roots of trust are long-lived and everything issued beneath them depends on them, so replacement takes years","Because it uses AES","It expires monthly"],a:1,why:"Replacing a root means re-issuing and re-distributing trust across the estate."}
  ]},
  {id:"c2w4", title:"Week 4 · Vendors and the supply chain", mins:360, blocks:[
    {h:"Learn: most of your cryptography is inherited"},
    {p:"Your timeline is set largely by suppliers: cloud providers, software vendors, device makers and service firms. Your job is to turn their statements into evidence and their intentions into commitments."},
    {h:"How to test a claim"},
    {steps:["**Name the algorithm and standard.** ML-KEM under FIPS 203; ML-DSA under FIPS 204; SLH-DSA under FIPS 205. A product that names something else needs an explanation.","**Name the parameter set.** For example ML-KEM-768 or ML-DSA-65.","**Check validation.** Look up the cryptographic module on NIST's validated-modules list and confirm the algorithm appears on the certificate.","**Check the protocol.** In TLS 1.3, hybrid key exchange appears as a named group such as X25519MLKEM768. Confirm it on the wire.","**Check scope.** Which products, which versions, which regions, from what date.","**Check agility.** Can algorithms be changed by configuration or update?","**Get it in writing.** A cryptographic bill of materials and a dated roadmap in the contract."]},
    {std:["fips1403","cmvp","sp800227","cnsa2"]},
    {callout:{kind:"key",title:"An attestation is a claim to test",text:"A signed statement from a supplier is useful evidence, but it does not settle the question. Ask what was tested, by whom, on which version, and whether you can reproduce the check."}},
    {h:"Contract language to adapt with counsel"},
    {list:["Supplier will support NIST FIPS 203 for key establishment and FIPS 204 or 205 for digital signatures in the listed products by a stated date.","Supplier will provide a CycloneDX cryptographic bill of materials for each major release.","Supplier will use cryptographic modules validated under FIPS 140-3 where validation is available.","Supplier will give notice of any cryptographic algorithm change or deprecation.","Algorithm updates are included in maintenance and do not require repurchase."]},
    {h:"Lab 4: assess one real supplier"},
    {p:"Pick a supplier that holds long-lived data for you. Work through the Vendor Claim Checker using the supplier's public documentation and its answers to your questions. Export the assessment."},
    {tool:{id:"vendor",label:"Open the Vendor Claim Checker"}},
    {deliverable:{id:"c2d4",title:"Work product 4: vendor assessment",items:["One supplier assessed against all seven checks","Evidence cited for each answer, with a date","Open items and an owner for each","Proposed contract language for the next renewal","A rating a procurement lead can act on"]}}
  ], quiz:[
    {id:"c2w4q1",q:"A vendor says its appliance is \"FIPS validated and quantum-safe\". What is the most useful next step?",o:["Take the statement as proof","Look up the module's certificate on NIST's validated-modules list and check which algorithms it covers","Ask for a discount","Assume it uses ML-KEM"],a:1,why:"A validation certificate lists the algorithms tested. Many validated modules do not yet include post-quantum algorithms."},
    {id:"c2w4q2",q:"In a TLS 1.3 session, where would you see evidence of post-quantum key exchange?",o:["In the certificate's subject name","In the negotiated key-exchange group, for example X25519MLKEM768","In the HTTP headers","In the server's hostname"],a:1,why:"Hybrid key exchange is negotiated as a named group in the handshake."},
    {id:"c2w4q3",q:"A supplier provides a signed letter stating it is \"post-quantum ready\". How should you treat it?",o:["As conclusive","As a claim to test: ask what was tested, on which version, and whether it can be reproduced","As worthless","As a contract"],a:1,why:"Attestations are evidence to examine, not proof."},
    {id:"c2w4q4",q:"Which contract term most directly supports cryptographic agility?",o:["A longer warranty","Algorithm updates included in maintenance, with notice of changes","A lower price","A non-disclosure clause"],a:1,why:"Agility depends on being able to receive and deploy algorithm changes without repurchase."}
  ]},
  {id:"c2w5", title:"Week 5 · Migrate, and build in agility", mins:480, blocks:[
    {h:"Learn: hybrid key exchange"},
    {p:"The common first step is hybrid key exchange: a classical method and ML-KEM combined, so the session stays protected if either one holds. In TLS 1.3 the widely deployed group is X25519MLKEM768. Hybrid schemes are a transition measure, and NIST SP 800-227 covers how to combine mechanisms safely."},
    {std:["fips203","sp800227","sp80052"]},
    {h:"Learn: signatures and public-key infrastructure"},
    {p:"Signatures move next. Post-quantum signatures and keys are larger, which affects certificate sizes, handshake size and constrained devices. Plan the order: internal authorities and code signing first where you control both ends, public-facing certificates as the ecosystem supports them, and long-lived roots early because they take longest."},
    {std:["fips204","fips205","sp800208"]},
    {h:"Learn: cryptographic agility"},
    {p:"NIST CSWP 39 describes agility as the capability to replace and adapt cryptographic algorithms in protocols, applications, software, hardware and infrastructure without interrupting running systems. In practice it rests on a few engineering habits."},
    {table:{head:["Practice","What it looks like"],rows:[
      ["Know what you have","A maintained inventory and CBOM, refreshed automatically"],
      ["Separate policy from code","Applications call a cryptographic interface; the algorithm is chosen by configuration"],
      ["Negotiate, do not hard-code","Protocols offer several algorithms and can drop one without a rebuild"],
      ["Automate keys and certificates","Short lifetimes and automated renewal make re-issuance routine"],
      ["Mind hardware limits","Check that devices and security modules can take larger keys and new algorithms"],
      ["Test continuously","Interoperability and performance tests run with each change"],
      ["Require it of suppliers","Agility written into contracts"],
      ["Govern it","A named owner, a policy and a review cadence"]]}},
    {std:["cswp39"]},
    {tool:{id:"agility",label:"Run the Agility Self-Assessment"}},
    {h:"Lab 5: test an upgrade and prove it"},
    {p:"This lab needs OpenSSL 3.5 or later, which includes ML-KEM and ML-DSA. Check with `openssl version`. If your system has an older release, use a current container image or build, or use the Open Quantum Safe provider."},
    {code:{caption:"1. Baseline: a classical server and what a client negotiates",text:"openssl req -x509 -newkey rsa:2048 -nodes -keyout rsa.key -out rsa.crt -subj \"/CN=lab-portal\" -days 30\nopenssl s_server -accept 8443 -cert rsa.crt -key rsa.key -tls1_3 -groups X25519 -www >/dev/null 2>&1 &\nSERVER=$!; sleep 1\nopenssl s_client -connect localhost:8443 </dev/null 2>&1 | grep -E \"^New|Temp Key|Negotiated TLS1.3 group|Peer signature type|handshake has read\"\nkill $SERVER"}},
    {code:{caption:"2. Upgrade key exchange to the hybrid group, keeping a fallback",text:"openssl s_server -accept 8443 -cert rsa.crt -key rsa.key -tls1_3 -groups X25519MLKEM768:X25519 -www >/dev/null 2>&1 &\nSERVER=$!; sleep 1\n# A client that offers the hybrid group\nopenssl s_client -connect localhost:8443 -groups X25519MLKEM768 </dev/null 2>&1 | grep -E \"Negotiated TLS1.3 group|Temp Key|handshake has read\"\n# A client that offers only the classical group: the fallback\nopenssl s_client -connect localhost:8443 -groups X25519 </dev/null 2>&1 | grep -E \"Negotiated TLS1.3 group|Temp Key|handshake has read\"\nkill $SERVER"}},
    {code:{caption:"3. Issue a post-quantum signing certificate and inspect it",text:"openssl genpkey -algorithm ML-DSA-65 -out mldsa.key\nopenssl req -x509 -new -key mldsa.key -out mldsa.crt -subj \"/CN=lab-portal-pq\" -days 30\nopenssl x509 -in mldsa.crt -noout -text | grep -E \"Signature Algorithm|Public Key Algorithm\"\nls -l rsa.crt mldsa.crt"}},
    {p:"Record three things: the negotiated group before and after, the result when an older client connects, and the difference in certificate size. Paste the outputs into the Discovery Workbench to confirm how each is classified."},
    {callout:{kind:"warn",title:"Rollback is part of the test",text:"The second command in step 2 shows that a client without the new group still connects. In production, keep that fallback until your inventory shows no remaining classical-only clients, then remove it. A system that accepts a weaker option can be pushed down to it."}},
    {deliverable:{id:"c2d5",title:"Work product 5: test evidence and agility plan",items:["Before and after handshake output, with dates and versions","Result for an older client, and the rollback step","Measured size or performance differences","Agility Self-Assessment exported, with the three lowest-scoring practices","Actions to raise those three, each with an owner"]}}
  ], quiz:[
    {id:"c2w5q1",q:"What does a hybrid key exchange such as X25519MLKEM768 provide?",o:["Twice the speed","Protection that holds if either the classical or the post-quantum component remains secure","A way to avoid inventory","A replacement for certificates"],a:1,why:"Hybrid combines both, hedging against a flaw in either during the transition."},
    {id:"c2w5q2",q:"After enabling the hybrid group on a server, an older client still connects using X25519. What does that tell you?",o:["The upgrade failed","The fallback works, and sessions from that client are not yet protected against harvest-now attacks","The client is post-quantum","Nothing"],a:1,why:"Fallback keeps service running but leaves those sessions classical. Track and retire them."},
    {id:"c2w5q3",q:"Which practice is at the heart of cryptographic agility under NIST CSWP 39?",o:["Hard-coding the strongest algorithm in every application","Separating the choice of algorithm from application code so it can be changed by configuration","Avoiding certificate renewal","Using one vendor for everything"],a:1,why:"Abstraction lets algorithms change without rewriting applications."},
    {id:"c2w5q4",q:"Why should you measure certificate and handshake size during the lab?",o:["For decoration","Post-quantum keys and signatures are larger, which can affect networks, devices and performance","Because smaller is always insecure","It is required by HIPAA"],a:1,why:"Size differences drive real engineering constraints, especially on constrained devices."}
  ]},
  {id:"c2w6", title:"Week 6 · Plan, verify and attest", mins:420, blocks:[
    {h:"Learn: the migration plan"},
    {p:"A plan an executive can approve fits on a few pages: what will change, in what order, by when, at what cost, with what risk if it slips. Build it from the waves in your risk register and the lead times your vendors gave you."},
    {list:["Wave 1: fix-now items and key exchange on systems carrying long-lived data","Wave 2: remaining key exchange; internal signatures and code signing","Wave 3: public-facing signatures and certificates as the ecosystem supports them","Throughout: roots of trust, hardware and vendor-controlled systems on their own long-lead tracks","Standing: inventory refresh, agility improvements, quarterly status"]},
    {h:"Learn: metrics leadership can read"},
    {table:{head:["Metric","What it shows"],rows:[["Share of systems inventoried","Coverage, and the size of the unknown"],["Share of long-lived-data traffic on post-quantum key exchange","Harvest-now exposure closed"],["Critical suppliers with a dated commitment","Supply-chain readiness"],["Fix-now items open","Hygiene"],["Days to change an algorithm in a test system","Agility"]]}},
    {h:"Learn: the verification record"},
    {p:"The verification record states what was checked, how, when, by whom and what was found. It is what the signer relies on and what an auditor tests. Keep it short, cite the evidence, and state the limits plainly. Map each section to the framework outcomes your organization reports against."},
    {std:["cswp48","csf2","sp80053"]},
    {tool:{id:"mapper",label:"Map your work products to controls"}},
    {h:"Lab 6: assemble the status packet"},
    {p:"Use the Board Status Packet tool to combine your metrics, top risks, decisions needed and evidence list into one page. The tool computes a SHA-256 fingerprint of the packet so that any later copy can be checked against the original."},
    {tool:{id:"board",label:"Open the Board Status Packet"}},
    {deliverable:{id:"c2d6",title:"Work product 6: migration plan and verification record",items:["Waves with dates, owners and cost ranges","The five metrics with current values","Verification record: what was checked, how, when, by whom","Limits and unknowns stated","One-page status packet with its fingerprint","Mapped to Cybersecurity Framework outcomes or SP 800-53 controls"]}},
    {callout:{kind:"key",title:"Completing the course",text:"Submit work products 1 to 6 to your instructor or program administrator. The credential is issued by the institution offering the course, on its own platform, after the work is assessed. This site records your progress on your own device and does not issue credentials."}}
  ], quiz:[
    {id:"c2w6q1",q:"Which metric best shows that harvest-now, decrypt-later exposure is being closed?",o:["Number of meetings held","Share of long-lived-data traffic using post-quantum key exchange","Number of vendors contacted","Size of the security team"],a:1,why:"It measures the control that addresses the risk."},
    {id:"c2w6q2",q:"What belongs in a verification record?",o:["Only good news","What was checked, how, when, by whom, what was found, and what could not be checked","Marketing language","The vendor's brochure"],a:1,why:"Limits and unknowns are part of a defensible record."},
    {id:"c2w6q3",q:"An executive must sign an annual certification that depends on your work. What serves them best?",o:["A 200-page technical appendix","One clear page backed by cited evidence they can hand to an examiner","A verbal assurance","A dashboard with no dates"],a:1,why:"One clear, evidenced document is often enough, and it can be reused with other requesters."},
    {id:"c2w6q4",q:"Why does the plan include a standing track after the three waves?",o:["To extend the budget","Because algorithms and guidance will change again, so inventory and agility must be maintained","Because waves always fail","It should not"],a:1,why:"The goal is a capability, not a one-time project."}
  ]}
  ]
};
