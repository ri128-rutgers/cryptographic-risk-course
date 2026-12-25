/* Awareness course depth: plain-language explanation, cases from the record, scenarios by role, and a final assessment. */
CRM.extend("c1m1", { mins: 15, before: [
  {h:"A day of ordinary work, and where the two protections appear"},
  {table:{head:["What you did","Encryption protected","A signature proved"],rows:[
    ["Opened your laptop and signed in","Your password on its way to the directory","That the sign-in page belonged to your employer"],
    ["Installed a software update","Nothing in particular","That the update came from the vendor and was not altered"],
    ["Sent a contract for electronic signature","The document in transit","Who signed, and that the text did not change afterwards"],
    ["Paid a supplier","Account numbers and amounts","That the payment instruction came from your bank portal"],
    ["Joined a video call","The audio and video","That you joined the real meeting service"]]}},
  {p:"You never chose the algorithms involved. They were chosen by the people who built the browser, the operating system, the bank's servers and the signing service. That is why this change reaches every organization: the cryptography is inside products everyone uses."},
  {h:"Why it has worked for so long"},
  {p:"Both protections rest on mathematical problems that are easy to set and impractical to solve, such as finding the two large prime numbers that were multiplied to make a very large number. Ordinary computers would need longer than the age of the universe. In 1994 the mathematician Peter Shor showed that a large enough quantum computer could solve these particular problems quickly. No such machine exists yet. The method is proven; the open question is engineering."},
  {refs:["shor","bernsteinLange"]},
  {h:"Words you will hear"},
  {table:{head:["Term","Plain meaning"],rows:[
    ["Public-key cryptography","The family of methods behind both protections. This is what must be replaced."],
    ["Post-quantum cryptography (PQC)","New public-key methods that run on ordinary computers and resist quantum attack."],
    ["Symmetric encryption (AES)","The method that scrambles the data itself. It stays."],
    ["Certificate","A digital identity card for a website, device or person, backed by a signature."],
    ["Key","The secret value that locks and unlocks. Keys have sizes and lifetimes."],
    ["Cryptographic agility","The ability to change algorithms quickly without rebuilding systems."],
    ["Inventory, or CBOM","A list of where cryptography is used: a cryptographic bill of materials."]]}}
], quiz: [
  {id:"c1m1q4",q:"Who chose the encryption used when you sign in to your bank?",o:["You did","The people who built your browser and the bank's systems","Your internet provider","Nobody; it is automatic and fixed forever"],a:1,why:"Cryptography is built into products, which is why suppliers set much of every organization's timeline."}
]});

CRM.extend("c1m2", { mins: 20, before: [
  {h:"What a quantum computer is, and is not"},
  {p:"A quantum computer is not a faster ordinary computer. It is a different kind of machine that is very good at a small number of mathematical tasks. One of those tasks happens to be the problem that today's public-key cryptography depends on. It will not speed up spreadsheets or replace data centers. For this subject only one fact matters: when a machine of sufficient size and reliability exists, RSA and elliptic-curve cryptography stop protecting anything."},
  {p:"How big is \"sufficient\"? Published engineering estimates have fallen steeply: about 20 million physical qubits in a peer-reviewed 2021 paper, and under one million in a 2025 preprint by the same lead author. Today's machines are far smaller. The trend is what planners watch, because every reduction shortens the time available."},
  {refs:["gidneyEkera","gidney25"]},
  {h:"What history says about changing cryptography"},
  {p:"Three past episodes show why organizations should not wait for certainty."},
  {table:{head:["Episode","What happened","Lesson"],rows:[
    ["SHA-1, 2005 to 2017","Weaknesses were shown in 2005. A practical break was demonstrated in 2017. Many systems still used it then.","Retiring one algorithm took over a decade, even with warning."],
    ["Heartbleed, 2014","A flaw in a widely used encryption library exposed keys on a large share of web servers. Organizations had to patch and replace certificates within days.","Those who knew where their cryptography was recovered fastest."],
    ["Logjam, 2015","Researchers showed that a common key-exchange setting was weak enough for a well-funded adversary to break, and that millions of servers shared it.","Old settings linger for years, and adversaries plan around them."]]}},
  {refs:["shattered","heartbleed","logjam"]},
  {callout:{kind:"key",title:"The pattern",text:"In each case the mathematics gave years of notice, the fix existed, and the delay came from not knowing where the old method was used. That is an organizational problem, and it is the one this course prepares you for."}}
], quiz: [
  {id:"c1m2q4",q:"What does the SHA-1 episode show?",o:["That algorithms never fail","That retiring a widely used algorithm took more than a decade even with clear warning","That quantum computers already exist","That encryption is unnecessary"],a:1,why:"Weaknesses were shown in 2005 and a practical break in 2017, with systems still depending on it."}
]});

CRM.extend("c1m3", { mins: 20, before: [
  {h:"Three short cases"},
  {p:"Decide for each whether the organization is exposed today. Then open the answer."},
  {table:{head:["Case","Data","Must stay private","Migration will take"],rows:[
    ["A regional hospital sends imaging studies to a specialist over the internet","Patient images and reports","The patient's lifetime","4 years"],
    ["A retailer sends card payments to its processor","Card numbers","Until reissue, about 3 years","2 years"],
    ["A law firm exchanges merger documents with a client","Deal terms and privileged advice","At least 15 years","3 years"]]}},
  {details:{summary:"Answers",blocks:[
    {list:["**Hospital: exposed.** A lifetime plus four years exceeds any reasonable assumption about how long today's encryption will hold. This traffic should move first.","**Retailer: probably not exposed for this data.** Three plus two years is short. The retailer still has to migrate, on the standards' schedule, and its card-industry rules require an inventory.","**Law firm: exposed.** Fifteen plus three years is long, and the documents cross the internet. The firm also has a professional duty of confidentiality."]}]}},
  {h:"Why you cannot tell whether it has happened"},
  {p:"Copying encrypted traffic leaves no trace on your systems. There is no alert, no missing file and no ransom note. An organization cannot check whether it was harvested; it can only decide whether the data it sends today would matter if it were. That is why the response is preventive and why it is planned by data lifetime."}
], quiz: [
  {id:"c1m3q4",q:"How would an organization know its encrypted traffic had been copied for later decryption?",o:["An alert would fire","It usually would not; copying traffic in transit leaves no trace on the organization's systems","Files would go missing","The bank would call"],a:1,why:"The response has to be preventive, guided by how long the data stays sensitive."}
]});

CRM.extend("c1m4", { mins: 20, before: [
  {h:"The new standards in one table"},
  {table:{head:["Standard","Name","Replaces","Used for"],rows:[
    ["FIPS 203","ML-KEM","RSA and elliptic-curve key exchange","Agreeing the secret key for a session"],
    ["FIPS 204","ML-DSA","RSA and ECDSA signatures","Certificates, sign-in, software updates"],
    ["FIPS 205","SLH-DSA","The same, with a more conservative design","Long-lived signatures such as firmware"]]}},
  {p:"These were published by the U.S. National Institute of Standards and Technology in August 2024 after an open, eight-year international competition in which cryptographers attacked each other's proposals in public. Two late-stage candidates were broken during that process, which is the process working as intended."},
  {refs:["kyber","dilithium","sphincs","sidh","rainbow"]},
  {h:"What \"hybrid\" means"},
  {p:"During the changeover, many systems use an old method and a new method together for key exchange. An attacker would have to break both. Your browser very likely does this already when it connects to large websites. You will see it described with names such as X25519MLKEM768. For a non-specialist, the point is that hybrid is the cautious, widely used first step, and a supplier offering it is on the expected path."},
  {h:"Myths and facts"},
  {table:{head:["You may hear","What is true"],rows:[
    ["\"This is decades away.\"","The machine may be. The deadlines are not: U.S. federal systems must move key exchange by the end of 2030, and data copied now is exposed whenever the machine arrives."],
    ["\"We need to buy quantum technology.\"","No. Post-quantum cryptography runs on ordinary computers. It is a software and configuration change, plus some hardware replacement."],
    ["\"Our encryption is AES-256, so we are fine.\"","AES protects the data. The keys for it are agreed using public-key methods, and those are what must change."],
    ["\"Our vendors will handle it.\"","They will handle their products. Knowing which products, by when, and what you must configure is your job."],
    ["\"Once we migrate, we are done.\"","Algorithms and guidance will change again. The lasting need is the ability to change quickly."]]}}
], quiz: [
  {id:"c1m4q4",q:"A colleague says: \"We use AES-256, so quantum computers are not our problem.\" What is the best reply?",o:["Correct","AES stays, but the keys for it are agreed with public-key methods that must be replaced","AES is broken by quantum computers","We should stop encrypting"],a:1,why:"The exposure is in key exchange and signatures, not in AES."},
  {id:"c1m4q5",q:"What does a hybrid key exchange do?",o:["Uses two quantum computers","Combines a classical method and a post-quantum method so an attacker must break both","Removes encryption","Halves the key size"],a:1,why:"Hybrid is the common, cautious first step."}
]});

CRM.extend("c1m5", { mins: 15, before: [
  {h:"What to do in your role"},
  {table:{head:["If you work in","Your part","A good first step"],rows:[
    ["Procurement and vendor management","Ask suppliers for dates and evidence; put it in contracts","Add the five questions to the next renewal"],
    ["Legal and compliance","Know which rules name cryptography, who signs, and what a signature asserts","List the certifications your organization files and who signs each"],
    ["Project and product management","Make algorithm choice a requirement, not an afterthought","Add \"algorithms can be changed by configuration\" to new project requirements"],
    ["Finance and budgeting","Expect a multi-year program with a standing cost afterwards","Ask for the plan's waves and the basis for the estimate"],
    ["Records management","Own the data lifetimes that drive priority","Supply the retention schedule to the migration lead"],
    ["Internal audit","Test evidence, not statements","Ask to see the inventory's coverage and its list of unknowns"],
    ["Executives","Name a lead, fund the first wave, review quarterly","Ask the seven questions in the Board course"]]}},
  {h:"Scenario: the renewal"},
  {p:"Your team is renewing a five-year contract for the system that stores customer records. The supplier's proposal says the product is \"quantum-ready\". What do you ask before signing?"},
  {details:{summary:"A strong answer",blocks:[
    {steps:["Which algorithms and standards: ML-KEM under FIPS 203, ML-DSA under FIPS 204?","In which product version, available from what date?","Is the cryptographic module validated, and under which certificate?","Can algorithms be changed by update or configuration, at no extra charge?","Will you give us a cryptographic bill of materials and a dated roadmap, in the contract?"]},
    {p:"A five-year term runs past the end of 2030. A contract signed now without these answers locks in the risk."}]}}
]});

CRM.extend("c1m6", { mins: 20, before: [
  {h:"A thirty-day plan for a non-specialist"},
  {steps:["**Week 1.** Find out who leads cryptographic migration in your organization. If nobody does, raise it with your manager and the security lead.","**Week 2.** List the three kinds of information in your area that must stay private the longest, and for how long.","**Week 3.** List your five most important technology suppliers and ask each the five questions.","**Week 4.** Add two lines to your next project or purchase: algorithms follow current NIST standards, and can be changed without replacing the product."]},
  {download:{file:"templates/five-questions-card.md",label:"The five questions, one page"}},
  {download:{file:"templates/awareness-brief.md",label:"Two-page briefing to share with your team"}},
  {h:"Final assessment"},
  {p:"The check below draws ten questions at random from the whole course. The pass mark is 80 percent, and each attempt draws a new set."}
]});
CRM.addModule("c1", { id:"c1ws", title:"Workshop: your one-page action note", mins: 30, blocks:[
  {p:"This workshop turns the course into something you can hand to your manager. Answer each prompt in a few lines. Your answers are saved on this device only. When you finish, download the worksheet and paste your answers into it, or copy them into an email."},
  {sector:true},
  {reflect:{id:"c1ws1",prompt:"1. Our information that must stay private the longest, and for roughly how long:"}},
  {reflect:{id:"c1ws2",prompt:"2. How that information travels: which systems and which outside parties carry it?"}},
  {reflect:{id:"c1ws3",prompt:"3. Our five most important technology suppliers for that information:"}},
  {reflect:{id:"c1ws4",prompt:"4. Which rule in the table above applies to us, and who signs for it?"}},
  {reflect:{id:"c1ws5",prompt:"5. Who leads cryptographic migration here? If nobody, who should I raise it with?"}},
  {reflect:{id:"c1ws6",prompt:"6. The one change I will make to my next purchase, contract or project:"}},
  {h:"Check your note against the exposure test"},
  {p:"Take your answer to prompt 1 and set the first slider. Ask your technology lead for a rough figure for the second. Leave the third at a cautious value. If the result says exposed, your note has its first sentence."},
  {viz:"exposure"},
  {download:{file:"templates/action-note-worksheet.md",label:"Action note worksheet"}},
  {tool:{id:"mapper",label:"Open the Standards Mapper for more than one sector"}}
], quiz: [
  {id:"c1wsq1",q:"Which fact from your own organization most determines how urgent this is?",o:["The number of employees","How long your most sensitive information must stay private, and whether it crosses networks others can observe","The brand of your laptops","Your annual revenue"],a:1,why:"Data lifetime and exposure drive priority."},
  {id:"c1wsq2",q:"Your action note names no lead for this work. What is the right next step?",o:["Wait for an audit","Raise it with your manager and the security lead, with the note as the reason","Hire a quantum physicist","Buy new hardware"],a:1,why:"The first action in most organizations is to name a lead."}
]}, 5);
(function () { var c = CRM.courses.c1, last = CRM.findModule("c1m6"), bank = []; c.modules.forEach(function (m) { bank = bank.concat(m.quiz); }); last.quiz = bank; last.draw = 10; last.title = "Your part, and the final assessment"; c.time = "About 2 hours, self-paced, including a 30-minute workshop"; })();
