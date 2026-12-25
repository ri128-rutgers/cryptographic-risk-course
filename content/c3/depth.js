/* Board accountability depth: what oversight requires, how to read evidence, a second case, and a final assessment. */
CRM.extend("c3m1", { mins: 15, before: [
  {h:"Three sentences for the boardroom"},
  {list:["**What it is.** The methods that protect our data in transit and prove that software and transactions are genuine are being replaced worldwide, on dates set by standards bodies and regulators.","**Why now.** Data copied today can be read later, so information that must stay private for years is already exposed; and the largest technology firms and U.S. agencies have moved their own targets earlier.","**What is asked of us.** To know where we use these methods, to change the most exposed first, to hold suppliers to dates, and to be able to show evidence when we certify or disclose."]},
  {h:"How this differs from other cyber risks"},
  {table:{head:["Most cyber risks","This one"],rows:[
    ["Uncertain whether and when an attack happens","The change is scheduled; dates are published"],
    ["An incident is visible when it occurs","Copying encrypted traffic leaves no trace"],
    ["Controls are added on top of systems","The control is inside nearly every system and supplier product"],
    ["Addressed by a project","Needs a standing ability to change again"]]}},
  {refs:["joseph","mosca"]}
]});

CRM.extend("c3m2", { mins: 20, before: [
  {h:"What oversight means here"},
  {p:"Directors are not expected to understand algorithms. They are expected to see that a reporting system exists, that it brings them accurate information on a known, material risk, and that they respond to what it shows. Courts and regulators look for a record that the board asked, received evidence, and acted. Your counsel should advise on the duties that apply in your jurisdiction and sector; this course gives you the questions and the record."},
  {h:"Before you sign or approve a certification"},
  {p:"A certification of compliance is a statement by a named person that the organization meets stated requirements, usually based on data and documentation sufficient to demonstrate it. Before signing or approving, a prudent signer asks for three things."},
  {steps:["**The basis.** Which documents and tests support the statement, and where are they kept?","**The gaps.** What was not inspected, what is known to fall short, and what is the plan and date for each?","**The chain.** Who below me has confirmed their part in writing, and what did they rely on?"]},
  {callout:{kind:"warn",title:"A gap disclosed is different from a gap concealed",text:"Regimes that require certification generally provide a way to acknowledge areas of non-compliance with a remediation timeline. Signing an unqualified statement over a known gap is the outcome to avoid. Ask counsel which form applies."}},
  {download:{file:"templates/board-decision-record.md",label:"Board decision record"}}
]});

CRM.extend("c3m3", { mins: 30, before: [
  {h:"What to listen for in each answer"},
  {table:{head:["Question","A strong answer includes","A red flag"],rows:[
    ["Who leads this?","A name, a reporting line, time allocated, authority over suppliers and budget","\"The security team\" or \"IT\""],
    ["How complete is the inventory?","A coverage percentage, how it was measured, and a list of what cannot be seen","\"Complete\" or no number"],
    ["Which data lasts longest, and is it protected?","Named record types with lifetimes; which flows have moved; which have not","A general statement about encryption"],
    ["Which suppliers control our timeline?","A count with dated written commitments, and a plan for those without","\"Our vendors are handling it\""],
    ["What have we tested?","A before-and-after result on a named system, with a date","\"It is on the roadmap\""],
    ["How fast could we change an algorithm?","A measured number of days from a drill on a named system","\"Quickly\" or \"it depends\""],
    ["What do you need from us?","A specific decision, amount or priority","\"Nothing at this time\" while gaps remain"]]}},
  {h:"Reading the five metrics"},
  {p:"Ask for the same five numbers each quarter, each with its definition, so that movement means something. A number that only goes up should make you ask how it is measured. A coverage figure that falls after a better scan is good news: the organization found more."},
  {table:{head:["Metric","Healthy direction","Ask when"],rows:[
    ["Inventory coverage","Rising toward a stated target","It reaches 100 percent quickly, or is not defined"],
    ["Harvest-now exposure closed","Rising; long-lived data first","It rises while coverage is low"],
    ["Suppliers with dated commitments","Rising","Commitments lack dates or documents"],
    ["Fix-now items open","Falling; oldest item is young","Items age across quarters"],
    ["Days to change an algorithm","Falling, measured by a drill","It has never been measured"]]}},
  {h:"Questions for your auditor"},
  {list:["Did you reperform any of management's tests, or rely on inquiry?","Which assertions in the status packet did you find unsupported?","How does management's inventory coverage compare with the asset register you use?","Would you be able to rely on this evidence for the certifications we file?"]}
]});

CRM.extend("c3m4", { mins: 75, before: [
  {h:"A model reading of the packet"},
  {p:"Complete your own reading first. Then compare."},
  {details:{summary:"Model answer",blocks:[
    {table:{head:["Item","Reading","Why"],rows:[
      ["Program lead","Supported","Named, with a reporting line and a date"],
      ["Inventory","Gap","Coverage not stated; three of the main areas are \"in progress\""],
      ["Long-lived data","Supported, and it reveals the largest exposure","The longest-lived data travels on classical key exchange to a third party"],
      ["Suppliers","Claim without evidence","\"Confirmed readiness\" with no dates or documents"],
      ["Testing","Supported, but on the wrong system","The public website carries little long-lived data"],
      ["Fix-now items","Gap","\"Scheduled\" with no date"],
      ["Agility","Gap","Not assessed"],
      ["Ask of the board","Red flag","Nothing is requested although gaps are open"],
      ["Conclusion","Not supported by the evidence above","\"On track\" is not shown"]]}},
    {p:"**The item that matters most:** the reinsurer link. It carries the longest-lived data, crosses networks others can observe, and is not protected. **Three requests:** a stated inventory coverage figure with a list of unknowns by a date; dated written commitments from the eleven suppliers, starting with the reinsurer; a dated fix for the two outdated servers. **Decision:** sign with conditions if the certification regime allows acknowledged gaps with a remediation timeline, or defer; do not sign as proposed. Record the reasons."}]}},
  {h:"A second case: Lakeshore Health (fictional)"},
  {p:"Lakeshore Health is a fictional three-hospital system used for teaching. Its audit committee receives this summary. Read it the same way."},
  {table:{head:["Item","Reported"],rows:[
    ["Program lead","\"The CISO's office\""],
    ["Inventory","71 percent of registered systems inspected from two vantage points. Medical devices and two acquired clinics not yet inspected; list attached; target date stated."],
    ["Long-lived data","Imaging and records exchange identified. Records exchange with the state network moved to hybrid key exchange in May; capture attached. Imaging link to the outside radiology group not yet moved."],
    ["Suppliers","6 of 15 critical suppliers have given dates in writing. The electronic health record vendor has given a date of late 2029."],
    ["Fix-now items","Four open; oldest is 20 days."],
    ["Agility","Drill on the test portal: 9 days from decision to verified change."],
    ["Ask of the board","Approve funding to replace 140 infusion pump controllers that cannot be updated; approve a risk acceptance for the health record system until the vendor's date."]]}},
  {details:{summary:"Model reading",blocks:[
    {p:"This packet is far stronger: it gives numbers, names its gaps, attaches evidence and asks for decisions. Three points remain. The lead is an office, not a person; ask for a name. The health record vendor's date leaves one year before the 2030 marker, with no slack; ask what happens if it slips and whether the contract holds the vendor to it. The imaging link carries lifetime data to a third party and has not moved; ask for its date. The risk acceptance is a proper request: approve it with an expiry date and compensating measures, and record it."}]}}
]});

CRM.extend("c3m5", { mins: 20, before: [
  {h:"An annual calendar for the committee"},
  {table:{head:["When","Item"],rows:[
    ["Each quarter","Five metrics; status packet with fingerprint; fix-now aging; supplier commitments"],
    ["Twice a year","Deep review of one area: inventory unknowns, or the top five suppliers"],
    ["Once a year","Results of the agility drill; re-baselined plan and budget; evidence reviewed before certifications are signed; the lead's capacity and authority"],
    ["On a trigger","A new regulator or standards timeline; a missed supplier date; a flaw in widely used cryptographic software: a report within an agreed number of days"]]}},
  {h:"Judging whether the capability is real"},
  {list:["There is a named lead with time, authority and a successor.","The inventory is refreshed on a schedule, and differences are reported.","Algorithm choice is a requirement in procurement and in new projects.","A drill has been run and timed, and the time is falling.","Evidence is kept so that someone else can repeat the tests."]},
  {h:"Final assessment"},
  {p:"The check below draws eight questions at random from the whole course. The pass mark is 80 percent."}
]});
(function () { var c = CRM.courses.c3, last = CRM.findModule("c3m5"), bank = []; c.modules.forEach(function (m) { bank = bank.concat(m.quiz); }); last.quiz = bank; last.draw = 8; last.title = "Sustain it, and the final assessment"; c.time = "About 1 hour of pre-reading, then a two-hour facilitated session"; })();
