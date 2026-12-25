/* Reframe: the subject is cryptographic risk and agility. Post-quantum migration is the worked case.
   This file loads last. It rewrites course-level framing, adds the triggers lesson, and adds two further
   cases to the Practitioner course so the same cycle is run on different triggers. */
(function () {
  var C = CRM.courses, K = (CRM.config && CRM.config.credentials) || {};

  /* ---------- Course-level framing ---------- */
  C.c1.tagline = "Why the cryptography inside every system keeps changing, what the current change means for your organization, and what to ask.";
  C.c1.outcomes = ["Explain in plain terms what encryption and digital signatures protect", "Name the events that force cryptography to change, and why the pace is rising", "Apply the exposure test to your own organization's data", "Name the current replacement standards and the dates that apply to your sector", "Ask a supplier five questions that separate a real answer from a slogan"];
  C.c2.tagline = "Build the capability to find cryptography across the enterprise, rank the risk, test claims, change it and prove it. Run it on post-quantum migration, then on two other triggers.";
  C.c2.outcomes = ["Build and maintain a cryptographic inventory across network, code, certificates, cloud and vendors, expressed as a CBOM", "Rank systems for any cryptographic change using data lifetime, exposure, role and changeability", "Test a supplier's cryptographic claims against published standards and validation lists", "Plan, run and verify a cryptographic change in a lab, with a rollback path", "Engineer for cryptographic agility using NIST CSWP 39 and measure it with a drill", "Produce a plan and a verification record an executive can sign and an auditor can test", "Apply the same cycle to a scheduled change (certificate lifetimes) and an emergency (a library flaw)"];
  C.c2.time = "Eight units plus a capstone, 7 to 10 hours each";
  C.c2.assessment = "Weekly checks, six graded work products, two case exercises, a capstone package tested by a peer, and a final assessment of 20 questions drawn from the course bank.";
  C.c3.tagline = "Oversee cryptographic risk as a standing capability, test management's evidence, and sign with confidence. The post-quantum transition is the current test.";
  C.c3.outcomes = ["State the risk in business terms and explain why it recurs", "Identify what your organization must attest to, and who signs", "Ask management seven questions and judge the quality of the answers", "Read a status packet and decide whether the evidence supports the conclusion", "Set the cadence, triggers and resourcing for a standing capability"];
  ["c1", "c2", "c3"].forEach(function (id) { if (K[id]) C[id].badge = K[id]; });

  /* ---------- The triggers, shared by all three courses ---------- */
  var TRIGGERS = {table:{head:["Trigger","Example from the record","Notice you get","What it demands"],rows:[
    ["An algorithm is weakened or broken","SHA-1: weaknesses shown in 2005, practical collision in 2017","Years, usually","Find every use; replace on a schedule"],
    ["A standards body sets a retirement date","NIST IR 8547: RSA and elliptic-curve algorithms deprecated after 2030, disallowed after 2035","Years, with dates","A funded, sequenced program"],
    ["A new class of attack becomes feasible","A cryptographically relevant quantum computer; harvest now, decrypt later","Uncertain","Act on data lifetime, before certainty"],
    ["A flaw in a widely used library","Heartbleed in OpenSSL, 2014; timing flaws in early ML-KEM implementations, 2023","Days","Know where the library runs; patch; reissue keys"],
    ["Certificate and key rules tighten","Public TLS certificates: 200 days from March 2026, 100 from March 2027, 47 from March 2029","Scheduled","Automation of issuance and renewal"],
    ["A weak configuration is found in the field","Logjam, 2015: shared, undersized Diffie-Hellman parameters","Weeks","Scan, reconfigure, verify"],
    ["A supplier or certificate authority fails or is distrusted","A certificate authority removed from browser trust stores","Weeks to months","Reissue from another authority; contract terms"],
    ["A key is exposed","A private key found in a code repository or backup","Hours","Revoke, rotate, find what it protected"]]}};

  CRM.addModule("c1", { id:"c1m0", title:"Why the locks keep changing", mins: 15, blocks:[
    {p:"The cryptography inside your systems is not installed once and left alone. It is replaced every few years, for one of a handful of reasons, and the gaps between changes are getting shorter. This course uses the largest change now under way, the move to post-quantum standards, to show you how to think about all of them."},
    {h:"Eight things that force a change"},
    TRIGGERS,
    {refs:["shattered","heartbleed","logjam","kyberslash"]},
    {viz:"pace"},
    {callout:{kind:"key",title:"The skill that lasts",text:"Each trigger is different. The response is the same six steps: find where the cryptography is, rank what matters, verify what you are told, change it, prove it, and keep the ability ready for next time. An organization that can do this for one trigger can do it for the next."}},
    {h:"How this course is organized"},
    {p:"The next lessons take the post-quantum change as the worked case: what the two protections are, why they are under pressure, what replaces them and by when, and what it means in your sector and your role. Read each lesson twice over: once for the case, once for the pattern you would reuse."}
  ], quiz:[
    {id:"c1m0q1",q:"Which statement about cryptography in an organization is most accurate?",o:["It is chosen once and lasts the life of the system","It is replaced periodically for several different reasons, and the pace of change is rising","It only changes when a quantum computer is built","It is the vendor's concern alone"],a:1,why:"Algorithm breaks, retirement dates, library flaws, certificate rules and exposed keys all force change."},
    {id:"c1m0q2",q:"A flaw is announced in an encryption library used across the internet. Which organizations recover fastest?",o:["The largest","Those that already know where the library runs and can patch and reissue keys quickly","Those with the newest hardware","Those with the most vendors"],a:1,why:"Knowing where your cryptography is, and being able to change it, is the capability every trigger tests."},
    {id:"c1m0q3",q:"Why does this course use post-quantum migration as its example?",o:["It is the only cryptographic change that matters","It is the largest current case, with published dates, and it exercises every step an organization will need again","Because quantum computers are already breaking encryption","Because the other changes are finished"],a:1,why:"The case is current and complete; the method is what carries over."}
  ]}, 0);

  CRM.extend("c2w1", { first:[
    {h:"The capability, and the case"},
    {p:"This course teaches one capability: managing cryptographic risk and changing cryptography on demand. It is organized as a cycle of six steps. You will run the whole cycle on post-quantum migration over six weeks, because that case is current, dated and touches every part of an enterprise. Then you will run it twice more, faster, on a scheduled change and on an emergency, so that you leave with the method and not only the case."},
    {table:{head:["Step","What you do","Where in this course"],rows:[
      ["1. Find","Discover cryptography across the whole footprint; keep an inventory and CBOM","Week 2"],
      ["2. Rank","Score by data lifetime, exposure, role and who controls the change","Week 3"],
      ["3. Verify","Turn supplier and internal claims into ranked evidence","Week 4"],
      ["4. Change","Pick the migration pattern; test; change with a rollback","Week 5"],
      ["5. Prove","Before-and-after evidence, a verification record, mapping to frameworks","Week 6"],
      ["6. Sustain","Owner, cadence, drills, triggers and response times","Weeks 5 and 6; Cases 2 and 3"]]}},
    {h:"What sets the cycle in motion"},
    TRIGGERS,
    {p:"For each trigger the questions are the same. Where do we use it? Which uses matter most? What do our suppliers control? How do we change it safely? How do we show it was done? The first time through takes months. The aim of agility is that the next time takes days."},
    {refs:["ott","joseph"]},
    {std:["cswp39","rfc7696"]}
  ], quiz:[
    {id:"c2w1q9",q:"Which of these is a cryptographic change trigger that gives the least notice?",o:["A NIST retirement date","A flaw in a widely used library, or an exposed private key","The CA/Browser Forum lifetime schedule","A new FIPS standard"],a:1,why:"Library flaws and key exposures demand a response in hours or days."},
    {id:"c2w1q10",q:"What is the purpose of running the cycle three times in this course?",o:["Repetition for its own sake","To show that inventory, ranking, verification, change and proof are the same steps whatever the trigger","To cover three different algorithms","To extend the course"],a:1,why:"The method carries over; the case does not."}
  ]});

  /* ---------- Case 2: a scheduled change ---------- */
  CRM.addModule("c2", { id:"c2k2", title:"Case 2 · A scheduled change: certificate lifetimes", mins: 300, blocks:[
    {p:"Run the cycle again on a different trigger. This one has nothing to do with quantum computing, has fixed dates, and is already under way."},
    {h:"The trigger"},
    {p:"Under the CA/Browser Forum's Ballot SC-081v3, the maximum validity of a publicly trusted TLS certificate fell to 200 days on March 15, 2026, falls to 100 days on March 15, 2027 and to 47 days on March 15, 2029. The period for which domain validation can be reused falls with it. An organization that renews by hand once a year will need to renew roughly eight times a year by 2029."},
    {std:["cabf","rfc8555","sp80057","sp80052"]},
    {h:"Find"},
    {p:"The inventory you built in Week 2 already holds every certificate. Add three fields: who issues it, how it is renewed (automated or by hand), and what breaks if it expires. The lab script reports lifetimes against the schedule. This is its real output on the lab certificates, run with the date set to December 24, 2026."},
    {code:{caption:"Report certificate lifetimes against the schedule",text:"python3 labs/scripts/cert_lifetime_report.py labs/sample-data --csv lifetimes.csv"}},
    {output:{caption:"Output from the course build",text:"Subject                          validity   left  200d     100d     47d\napi.lab.example                       365    365  too long too long too long\nLab Fixture Root CA                  3650   3650  too long too long too long\nLab Fixture Firmware Signing         3650   3650  too long too long too long\nlegacy.lab.example                    365    365  too long too long too long\nportal.lab.example                    365    365  too long too long too long\npq.lab.example                        365    365  too long too long too long\nLab Fixture Code Signing              730    730  too long too long too long\ngateway.lab.example                   365    365  too long too long too long\n\n8 certificates. Renewals per year if all were public TLS certificates renewed at two-thirds of life:\n  max 398 days: about 11 renewals a year\n  max 200 days: about 22 renewals a year\n  max 100 days: about 44 renewals a year\n  max  47 days: about 93 renewals a year"}},
    {callout:{kind:"warn",title:"Read the scope correctly",text:"The schedule binds publicly trusted TLS server certificates. It does not bind your internal certificate authority, code-signing or root certificates, which is why the report's verdict on the root and signing certificates is a prompt for a policy decision, not a violation. Decide what lifetimes your internal certificates should have and write it in the cryptographic standard."}},
    {h:"Rank"},
    {p:"Use the Change Planner with the trigger set to **scheduled deprecation**. Data lifetime matters less here; what matters is which certificates are public, which are renewed by hand, and which would cause an outage. Put hand-renewed public certificates on customer-facing systems first."},
    {tool:{id:"planner",label:"Open the Change Planner and choose the trigger"}},
    {h:"Verify"},
    {p:"Ask each certificate supplier and each hosting or edge provider: do you support automated issuance through ACME or an equivalent interface; what is your renewal window; and what happens to our service if renewal fails. Rank the answers on the same evidence scale as Week 4."},
    {h:"Change and prove"},
    {p:"The change is automation. The drill below builds a throwaway certificate authority, then issues and verifies a batch of server certificates with a chosen lifetime and algorithm, and times it. These are real results from the course build."},
    {code:{caption:"Renewal drill: reissue a batch, with lifetime and algorithm as parameters",text:"./labs/scripts/renewal_drill.sh 25 47 ec\n./labs/scripts/renewal_drill.sh 25 47 rsa\n./labs/scripts/renewal_drill.sh 25 47 ML-DSA-65     # needs OpenSSL 3.5 or later"}},
    {output:{caption:"Output from the course build (OpenSSL 3.5.4)",text:"Issued and verified 25 certificates (ec, 47 days, 660 bytes each) in 0.54 s: 21 ms each\nIssued and verified 25 certificates (rsa, 47 days, 1196 bytes each) in 1.50 s: 60 ms each\nIssued and verified 25 certificates (ML-DSA-65, 47 days, 7603 bytes each) in 0.61 s: 25 ms each"}},
    {p:"Two conclusions. The cryptography is not the slow part: issuing takes milliseconds. What takes weeks in a real organization is approval, distribution and installation by hand. And once issuance is a script, the third line shows that changing the **algorithm** is the same act as changing the **lifetime**: one parameter. Certificate automation built for the 47-day schedule is the machinery that will carry the post-quantum signature migration."},
    {h:"Sustain"},
    {list:["Add \"certificates issued and renewed with no manual step\" to your metrics (it is in the metrics template).","Alert on any certificate inside its renewal window that has not renewed.","Rehearse reissuing everything from a second authority once a year."]},
    {h:"Your task"},
    {steps:["Run the lifetime report on a folder of your own certificates, or export them from your inventory.","Mark each as public or internal, automated or manual, and name what fails if it expires.","Compute renewals per year at 100 and 47 days.","Run the renewal drill with two algorithms. Record the times.","Write a one-page automation plan: which certificates first, which protocol or tool, who owns it, and the date by which no public certificate is renewed by hand."]},
    {deliverable:{id:"c2k2d",title:"Case 2 work product: certificate automation plan",items:["Lifetime report with public or internal, automated or manual, and impact of expiry","Renewals per year under each limit","Renewal drill output for two algorithms","Automation plan with owners and dates","Internal certificate lifetime policy proposed for the cryptographic standard"]}}
  ], quiz:[
    {id:"c2k2q1",q:"What is the maximum validity of a publicly trusted TLS certificate issued from March 15, 2029?",o:["398 days","200 days","100 days","47 days"],a:3,why:"Ballot SC-081v3 steps the limit to 200 days in 2026, 100 in 2027 and 47 in 2029."},
    {id:"c2k2q2",q:"The lifetime report marks your internal root certificate 'too long'. What does that mean?",o:["A compliance violation","Nothing by itself: the schedule binds public TLS server certificates; it is a prompt to set an internal lifetime policy","The certificate is expired","The certificate is post-quantum"],a:1,why:"Internal authorities are outside the schedule's scope. Decide and document your own policy."},
    {id:"c2k2q3",q:"The renewal drill issued ML-DSA-65 certificates as quickly as elliptic-curve ones. What is the lesson?",o:["Post-quantum certificates are unnecessary","Once issuance is automated, changing the algorithm is a parameter; the slow part in practice is manual approval, distribution and installation","RSA is fastest","Automation is optional"],a:1,why:"Automation built for short lifetimes is the base of certificate agility."},
    {id:"c2k2q4",q:"Which planner factor matters least for this trigger?",o:["Who controls the change","Data lifetime","Exposure","Whether the system is customer-facing"],a:1,why:"This trigger is date-driven and outage-driven, not harvest-driven."}
  ]}, C.c2.modules.length - 1);

  /* ---------- Case 3: an emergency ---------- */
  CRM.addModule("c2", { id:"c2k3", title:"Case 3 · An emergency: a flaw in a cryptographic library", mins: 300, blocks:[
    {p:"Run the cycle a third time, under time pressure. This is a tabletop exercise with a hands-on first step. The scenario is fictional; the pattern follows real events such as Heartbleed in 2014."},
    {refs:["heartbleed","kyberslash","timing"]},
    {h:"Hands-on first: where do we run it?"},
    {p:"The first question in any library emergency is where the library runs. The lab script answers it for one machine. This is its real output on the machine that built this course, with the floor set to 3.5.0."},
    {code:{caption:"Inventory cryptographic libraries on a host",text:"python3 labs/scripts/crypto_lib_inventory.py --below 3.5.0 --csv libs.csv"}},
    {output:{caption:"Output from the course build (paths shortened; three entries with no embedded version string omitted)",text:"command-line tool                      OpenSSL 3.0.13 30 Jan 2024    BELOW 3.5.0   /usr/bin/openssl\nPython ssl module                      OpenSSL 3.5.9 29 Sep 2026                   /usr/local/bin/python3\nPython cryptography 50.0.1 (bundled)   OpenSSL 4.0.2 25 Aug 2026                   .../site-packages/cryptography\nshared library                         GnuTLS 3.8.3                                .../libgnutls.so.30.37.1\nshared library                         OpenSSL 3.0.13 30 Jan 2024    BELOW 3.5.0   .../libcrypto.so.3\nshared library                         Mbed TLS 2.28.8                             .../libmbedcrypto.so.2.28.8\nshared library                         OpenSSL 3.5.9 29 Sep 2026                   .../semgrep/bin/...\n\n10 entries. Statically linked and vendored copies inside other binaries are not detected."}},
    {p:"One ordinary machine carries **three different OpenSSL versions and two other cryptographic libraries**: the operating system's, the one the language runtime was built with, and copies bundled inside two installed packages. A fourth copy on the same machine, a statically linked build used for this course's labs, does not appear at all, exactly as the last line warns. Patching the operating system package would have fixed one of four. That is the lesson of every library emergency: the inventory must reach bundled and embedded copies, and suppliers' products contain copies you cannot see."},
    {h:"The scenario"},
    {p:"You are the cryptographic lead at a mid-sized organization. Work through the injects in order. For each, write what you do in the next hour, what you need to know, and who you tell. Do not read ahead."},
    {callout:{kind:"warn",title:"Inject 1 · Tuesday 09:10",text:"A flaw is published in a widely used TLS library, versions 3.0.0 to 3.0.14. An attacker who can connect to a server can read fragments of its memory, which may include session keys and the server's private key. A fixed version is available. Exploitation has not yet been reported."}},
    {details:{summary:"Discuss, then open: what a strong first hour looks like",blocks:[
      {list:["Query the inventory and CBOM for the library and version range. State the coverage figure with the answer.","Run library discovery on hosts not yet covered; ask application owners about bundled copies.","Rank: internet-facing servers first, then partner links, then internal.","Open the supplier list: which products embed the library? Send the question now.","Tell security operations and the risk owner what is known, what is unknown and when the next update comes."]}]}},
    {callout:{kind:"warn",title:"Inject 2 · Tuesday 14:30",text:"Your inventory shows 61 affected servers. Coverage is 70 percent. Two critical suppliers have not replied. A proof-of-concept exploit is now public."}},
    {details:{summary:"Discuss, then open",blocks:[
      {list:["Patch internet-facing systems under the emergency change process; use the Week 5 runbook structure with a compressed canary.","For systems that cannot be patched today, compensate: restrict access, place a patched gateway in front, or take them offline.","Treat the unknown 30 percent as affected until shown otherwise. Scan it now.","Escalate the two silent suppliers through the contract's vulnerability clause."]}]}},
    {callout:{kind:"warn",title:"Inject 3 · Wednesday 10:00",text:"Patching of internet-facing servers is complete. The security lead asks: \"Are we done?\""}},
    {details:{summary:"Discuss, then open",blocks:[
      {p:"No. If private keys may have been read from memory, patching does not restore them. Every certificate and key that lived on an affected, exposed server must be reissued and the old certificates revoked. After Heartbleed, researchers found that many patched sites had not replaced their certificates. Organizations with certificate automation (Case 2) do this in hours; others take weeks. Sessions recorded before the patch may also be readable if the key exchange did not provide forward secrecy."},
      {list:["Reissue and revoke for every exposed server. Use the renewal drill pattern.","Rotate any secrets that passed through those servers, by priority.","Rescan and diff the CBOM to prove the versions changed.","Record what was patched, reissued, compensated and still open."]}]}},
    {callout:{kind:"warn",title:"Inject 4 · Friday 16:00",text:"The audit committee chair asks for a one-page account by Monday: what happened, what we did, how we know, and what we will change."}},
    {details:{summary:"Discuss, then open",blocks:[
      {p:"This is the status packet and verification record from Week 6, written in three days. Every assertion needs evidence and a stated limit: for example, \"61 of 61 known affected servers patched (scan output attached); inventory coverage was 70 percent at the start and is 92 percent now; two supplier products remain unconfirmed.\" The changes to propose are the capability gaps the incident exposed: coverage, bundled-library visibility, certificate automation, supplier response terms."}]}},
    {h:"What the three cases have in common"},
    {table:{head:["Step","Post-quantum migration","Certificate lifetimes","Library flaw"],rows:[
      ["Find","Public-key algorithms across the footprint","Certificates, issuers, renewal method","Library versions, including bundled copies"],
      ["Rank","Data lifetime and exposure","Public, manual, outage impact","Exposure, then patchability"],
      ["Verify","Supplier algorithms and validation","Supplier automation support","Supplier embedded copies and fix dates"],
      ["Change","Six patterns over years","Automate issuance","Patch, compensate, reissue keys"],
      ["Prove","Before-and-after captures; CBOM diff","Renewal drill; automation metric","Rescan; revocation records; CBOM diff"],
      ["Sustain","Cadence, drill, triggers","Renewal alerts; second authority","Emergency runbook; response-time target"],
      ["Clock","Years","Months","Hours to days"]]}},
    {h:"Your task"},
    {steps:["Run `crypto_lib_inventory.py` on two machines you administer. Count the distinct cryptographic libraries and versions.","Run the tabletop with two colleagues, one playing the risk owner. Time each inject at 15 minutes.","Write your organization's one-page emergency runbook for a cryptographic library flaw, with a target time for each step.","List the three capability gaps the exercise exposed and add them to your plan."]},
    {deliverable:{id:"c2k3d",title:"Case 3 work product: emergency runbook",items:["Library inventory output for two hosts, with the count of distinct versions","Tabletop notes for each inject","One-page emergency runbook with target times and named roles","Reissue-and-revoke procedure, referencing your certificate automation","Three capability gaps added to the plan, each with an owner"]}}
  ], quiz:[
    {id:"c2k3q1",q:"After patching a library flaw that could have leaked private keys, what remains to be done?",o:["Nothing","Reissue the certificates and keys from affected servers and revoke the old ones","Reinstall the operating system","Wait for the vendor"],a:1,why:"A patch stops further leakage. It does not restore a key that may already have been read."},
    {id:"c2k3q2",q:"The operating system's package manager reports the cryptographic library is fully patched. Why is that not sufficient?",o:["It is sufficient","Language runtimes, installed packages and supplier products often carry their own bundled or statically linked copies","Package managers are unreliable","Patches take a week to apply"],a:1,why:"The course build machine carried three OpenSSL versions plus a static copy the scan could not see."},
    {id:"c2k3q3",q:"Your inventory covers 70 percent of systems when the flaw is announced. How should the other 30 percent be treated?",o:["As unaffected","As affected until shown otherwise, and scanned immediately","Ignored until the next audit","As the vendor's problem"],a:1,why:"Unknown is not safe. Coverage gaps are the first thing an emergency exposes."},
    {id:"c2k3q4",q:"Which earlier work most shortens the response to this emergency?",o:["The board packet","A current inventory with library versions, and automated certificate reissuance","The awareness course","A longer password policy"],a:1,why:"Find and Change are the steps that take the time. Both were built in the earlier weeks and in Case 2."},
    {id:"c2k3q5",q:"What do the three cases in this course have in common?",o:["The same algorithm","The same six steps: find, rank, verify, change, prove, sustain","The same deadline","The same vendor"],a:1,why:"The trigger and the clock differ. The capability is the same."}
  ]}, C.c2.modules.length - 1);

  /* ---------- Board course: the recurring risk ---------- */
  CRM.extend("c3m1", { first:[
    {h:"A recurring risk, not a one-time project"},
    {p:"Cryptography is inside nearly every system and supplier product the organization depends on, and it is replaced periodically. The causes vary: an algorithm is retired, a flaw is found in common software, certificate rules tighten, a key is exposed, a new kind of attack becomes feasible. Each time, the organization is tested on the same things: does it know where its cryptography is, can it change it quickly, and can it show that it did."},
    TRIGGERS,
    {p:"The move to post-quantum standards is the largest such change in a generation and the one with dates attached, so this course uses it as the case. What the board is overseeing, though, is the standing capability. A management team that handles this change well will handle the next one; one that treats it as a single project will be back with the same gaps."}
  ]});
  CRM.extend("c3m5", { before:[
    {h:"Two questions that test the capability, whatever the trigger"},
    {list:["\"If a flaw were announced tomorrow in the encryption software we use most, how long before you could tell us where it runs?\" A strong answer is a number of hours, from a drill.","\"How many of our public certificates are renewed without a person touching them?\" A strong answer is a percentage and a date for the rest."]}
  ]});

  /* ---------- Rebuild drawn banks so they include the new material ---------- */
  function rebank(courseId, finalId) { var c = C[courseId], fin = CRM.findModule(finalId), seen = {}, bank = []; c.modules.forEach(function (m) { if (m.id === finalId && m.draw) return; m.quiz.forEach(function (q) { if (!seen[q.id]) { seen[q.id] = 1; bank.push(q); } }); }); if (fin.draw) { (fin.own || []).forEach(function (q) { if (!seen[q.id]) { seen[q.id] = 1; bank.push(q); } }); fin.quiz = bank; } }
  var f1 = CRM.findModule("c1m6"); f1.own = f1.quiz.filter(function (q) { return /^c1m6q/.test(q.id); });
  var f3 = CRM.findModule("c3m5"); f3.own = f3.quiz.filter(function (q) { return /^c3m5q/.test(q.id); });
  rebank("c1", "c1m6"); rebank("c2", "c2cap"); rebank("c3", "c3m5");
})();
