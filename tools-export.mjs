// Builds portable exports from the course content. Run: node tools-export.mjs
// Output: exports/ (syllabi, lesson text as Markdown, question banks in CSV, GIFT, Aiken and QTI 1.2,
// an exam blueprint) and exports/scorm/ (one SCORM 1.2 package per course, if the 'zip' command exists).
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, cpSync } from "node:fs";
import { execFileSync } from "node:child_process";
const html = readFileSync("index.html", "utf8");
const files = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const window = {}; globalThis.window = window;
for (const f of files) new Function("window", "CRM", readFileSync(f, "utf8").replace(/window\.CRM = window\.CRM \|\| \{\};/g, ""))(window, (window.CRM = window.CRM || {}));
const C = window.CRM, cfg = C.config, out = "exports";
rmSync(out, { recursive: true, force: true }); mkdirSync(out + "/lessons", { recursive: true }); mkdirSync(out + "/question-banks", { recursive: true });
const src = id => C.standards[id] || C.refs[id];
const plain = t => String(t).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const esc = t => String(t).replace(/\|/g, "\\|").replace(/\n/g, " ");
function md(b) {
  if (b.p) return b.p + "\n";
  if (b.h) return "### " + b.h + "\n";
  if (b.list) return b.list.map(x => "- " + x).join("\n") + "\n";
  if (b.steps) return b.steps.map((x, i) => (i + 1) + ". " + x).join("\n") + "\n";
  if (b.callout) return "> **" + b.callout.title + ".** " + b.callout.text + "\n";
  if (b.code) return "*" + b.code.caption + "*\n\n```\n" + b.code.text + "\n```\n";
  if (b.output) return "*" + b.output.caption + "*\n\n```\n" + b.output.text + "\n```\n";
  if (b.table) return "| " + b.table.head.map(esc).join(" | ") + " |\n|" + b.table.head.map(() => "---").join("|") + "|\n" + b.table.rows.map(r => "| " + r.map(esc).join(" | ") + " |").join("\n") + "\n";
  if (b.std) return "Standards: " + b.std.map(id => { const x = src(id); return x ? `[${x.n}](${x.u})` : id; }).join("; ") + "\n";
  if (b.refs) return "Sources: " + b.refs.map(id => { const x = C.refs[id]; return x ? `${x.a} (${x.y}), [${x.t}](${x.u}), ${x.v}` : id; }).join("; ") + "\n";
  if (b.reading) return "**Assigned reading**\n\n| Source | Read | Read it to answer |\n|---|---|---|\n" + b.reading.map(r => { const x = src(r.id); return `| ${x ? `[${x.n}](${x.u})` : r.id} | ${esc(r.read)} | ${esc(r.q)} |`; }).join("\n") + "\n";
  if (b.tool) return "*Interactive tool: " + b.tool.label + " (on the course site).*\n";
  if (b.viz) return "*Interactive visual on the course site: " + b.viz + ".*\n";
  if (b.sector) return "*Sector-specific rules table: see the Standards Mapper on the course site.*\n";
  if (b.reflect) return "**Apply it.** " + b.reflect.prompt + "\n";
  if (b.deliverable) return "**" + b.deliverable.title + "**\n\n" + b.deliverable.items.map(x => "- [ ] " + x).join("\n") + "\n";
  if (b.download) return "*Template: " + b.download.label + " (`" + b.download.file + "`).*\n";
  if (b.details) return "<details><summary>" + b.details.summary + "</summary>\n\n" + b.details.blocks.map(md).join("\n") + "\n</details>\n";
  return "";
}
const DOMAIN = { c1m0: "Foundations and triggers", c1m1: "Foundations and triggers", c1m2: "Foundations and triggers", c1m3: "Rank", c1m4: "Standards and timelines", c1m5: "Governance and accountability", c1ws: "Governance and accountability", c1m6: "Verify",
  c2w1: "Foundations and triggers", c2w2: "Find", c2w3: "Rank", c2w4: "Verify", c2w5: "Change", c2w6: "Prove", c2k2: "Sustain", c2k3: "Sustain",
  c3m1: "Foundations and triggers", c3m2: "Governance and accountability", c3m3: "Governance and accountability", c3m4: "Prove", c3m5: "Sustain" };
const xml = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const csvCell = v => '"' + String(v ?? "").replace(/"/g, '""') + '"';
let bankRows = [["Course", "Module", "Domain", "Question ID", "Question", "A", "B", "C", "D", "Correct", "Explanation"]], blueprint = {};
for (const id of ["c1", "c2", "c3"]) {
  const c = C.courses[id]; mkdirSync(`${out}/lessons/${id}`, { recursive: true });
  let syl = `# ${cfg.programName}: ${c.title}\n\n${cfg.programSubtitle}\n\n**Summary.** ${c.tagline}\n\n**Audience.** ${c.audience}\n\n**Time (designer's estimate).** ${c.time}\n\n**Credential.** ${c.badge}\n\n## Learning outcomes\n\n${c.outcomes.map(o => "- " + o).join("\n")}\n\n## Assessment\n\n${c.assessment} Pass mark for checks: ${c.pass} percent.\n\n## Outline\n\n| # | Unit | Minutes | Work product | Assigned reading |\n|---|---|---|---|---|\n`;
  const stds = new Set(), seen = new Set(); let gift = "", aiken = "", items = "";
  c.modules.forEach((m, i) => {
    const flat = []; (function walk(bs) { bs.forEach(b => { flat.push(b); if (b.details) walk(b.details.blocks); }); })(m.blocks);
    const dels = flat.filter(b => b.deliverable).map(b => b.deliverable.title), reads = flat.filter(b => b.reading).flatMap(b => b.reading.map(r => (src(r.id) || {}).n || r.id));
    flat.forEach(b => (b.std || []).forEach(s => stds.add(s)));
    syl += `| ${i + 1} | ${esc(m.title)} | ${m.mins} | ${esc(dels.join("; "))} | ${esc(reads.join("; "))} |\n`;
    writeFileSync(`${out}/lessons/${id}/${String(i + 1).padStart(2, "0")}-${m.id}.md`, `# ${m.title}\n\n*${c.title} · about ${m.mins} minutes*\n\n` + m.blocks.map(md).join("\n") + (m.draw ? "" : "\n## Check your understanding\n\n" + m.quiz.map((q, n) => `${n + 1}. ${q.q}\n` + q.o.map((o, k) => `   ${"ABCD"[k]}. ${o}`).join("\n") + `\n\n   *Answer: ${"ABCD"[q.a]}. ${q.why}*\n`).join("\n")));
    (m.draw ? (m.own || []) : m.quiz).forEach(q => { if (seen.has(q.id)) return; seen.add(q.id); const dom = DOMAIN[m.id] || "Other";
      blueprint[dom] = blueprint[dom] || { c1: 0, c2: 0, c3: 0 }; blueprint[dom][id]++;
      bankRows.push([c.title, m.title, dom, q.id, q.q, q.o[0], q.o[1], q.o[2] || "", q.o[3] || "", "ABCD"[q.a], q.why]);
      const g = t => plain(t).replace(/([~=#{}:])/g, "\\$1");
      gift += `// ${m.title} | ${dom}\n::${q.id}::${g(q.q)} {\n` + q.o.map((o, k) => `  ${k === q.a ? "=" : "~"}${g(o)}${k === q.a ? " #" + g(q.why) : ""}`).join("\n") + "\n}\n\n";
      aiken += plain(q.q).replace(/\n/g, " ") + "\n" + q.o.map((o, k) => `${"ABCD"[k]}. ${plain(o)}`).join("\n") + `\nANSWER: ${"ABCD"[q.a]}\n\n`;
      items += `<item ident="${q.id}" title="${xml(q.id)}"><itemmetadata><qtimetadata><qtimetadatafield><fieldlabel>question_type</fieldlabel><fieldentry>multiple_choice_question</fieldentry></qtimetadatafield><qtimetadatafield><fieldlabel>points_possible</fieldlabel><fieldentry>1</fieldentry></qtimetadatafield></qtimetadata></itemmetadata><presentation><material><mattext texttype="text/plain">${xml(plain(q.q))}</mattext></material><response_lid ident="response1" rcardinality="Single"><render_choice>${q.o.map((o, k) => `<response_label ident="${q.id}_${k}"><material><mattext texttype="text/plain">${xml(plain(o))}</mattext></material></response_label>`).join("")}</render_choice></response_lid></presentation><resprocessing><outcomes><decvar maxvalue="100" minvalue="0" varname="SCORE" vartype="Decimal"/></outcomes><respcondition continue="No"><conditionvar><varequal respident="response1">${q.id}_${q.a}</varequal></conditionvar><setvar action="Set" varname="SCORE">100</setvar><displayfeedback feedbacktype="Response" linkrefid="general_fb"/></respcondition></resprocessing><itemfeedback ident="general_fb"><flow_mat><material><mattext texttype="text/plain">${xml(plain(q.why))}</mattext></material></flow_mat></itemfeedback></item>`; });
  });
  syl += `\n## Standards and guidance used\n\n${[...stds].map(s => { const x = C.standards[s]; return x ? `- [${x.n}](${x.u}): ${x.t} (${x.o}, ${x.d})` : ""; }).filter(Boolean).join("\n")}\n\n## Delivery\n\nAsynchronous, synchronous online or on-site. See delivery/README.md.\n\nContent reviewed ${C.reviewed}. Educational material, not legal advice.\n`;
  writeFileSync(`${out}/syllabus-${id}.md`, syl);
  writeFileSync(`${out}/question-banks/${id}.gift.txt`, gift); writeFileSync(`${out}/question-banks/${id}.aiken.txt`, aiken);
  const qdir = `${out}/question-banks/${id}-qti`; mkdirSync(qdir + "/bank", { recursive: true });
  writeFileSync(`${qdir}/bank/bank.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<questestinterop xmlns="http://www.imsglobal.org/xsd/ims_qtiasiv1p2"><assessment ident="${id}_bank" title="${xml(cfg.programName + ": " + c.title + " question bank")}"><section ident="root_section">${items}</section></assessment></questestinterop>\n`);
  writeFileSync(`${qdir}/imsmanifest.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<manifest identifier="${id}_qti" xmlns="http://www.imsglobal.org/xsd/imsccv1p1/imscp_v1p1"><metadata><schema>IMS Content</schema><schemaversion>1.1.3</schemaversion></metadata><organizations/><resources><resource identifier="bank" type="imsqti_xmlv1p2"><file href="bank/bank.xml"/></resource></resources></manifest>\n`);
  console.log(id, c.modules.length, "units,", seen.size, "questions");
}
writeFileSync(`${out}/question-banks/all-questions.csv`, bankRows.map(r => r.map(csvCell).join(",")).join("\r\n"));
const doms = Object.keys(blueprint), tot = id => doms.reduce((a, d) => a + blueprint[d][id], 0);
writeFileSync(`${out}/exam-blueprint.md`, `# Exam blueprint\n\nGenerated from the question bank on ${new Date().toISOString().slice(0, 10)}. Domains follow the capability cycle. Use it to build a proctored exam for a certification edition: draw from each domain in proportion, add new items to thin domains, and retire exposed items (the practice bank ships inside the public site).\n\n| Domain | Awareness items | Practitioner items | Board items | Practitioner weight |\n|---|---|---|---|---|\n` + doms.map(d => `| ${d} | ${blueprint[d].c1} | ${blueprint[d].c2} | ${blueprint[d].c3} | ${Math.round(100 * blueprint[d].c2 / tot("c2"))}% |`).join("\n") + `\n| **Total** | ${tot("c1")} | ${tot("c2")} | ${tot("c3")} | 100% |\n\nA defensible certification exam needs more than this: a job-task analysis, items written and reviewed by several subject experts, a pilot, a cut-score study and item statistics. Treat this bank as practice items and a starting outline.\n`);
// SCORM 1.2 packages: the whole site plus a manifest that launches one course
try {
  execFileSync("zip", ["-v"], { stdio: "ignore" }); mkdirSync(out + "/scorm", { recursive: true });
  for (const id of ["c1", "c2", "c3"]) {
    const stage = `${out}/scorm/_${id}`; mkdirSync(stage, { recursive: true });
    for (const p of ["index.html", "assets", "content", "templates", "labs"]) cpSync(p, `${stage}/${p}`, { recursive: true });
    const t = xml(cfg.programName + ": " + C.courses[id].title);
    writeFileSync(`${stage}/imsmanifest.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<manifest identifier="cra-${id}" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">\n<metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>\n<organizations default="org"><organization identifier="org"><title>${t}</title><item identifier="item1" identifierref="res1"><title>${t}</title></item></organization></organizations>\n<resources><resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="index.html?scorm=${id}"><file href="index.html"/></resource></resources>\n</manifest>\n`);
    execFileSync("zip", ["-qr", `../${cfg.shortName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${id}-scorm12.zip`, "."], { cwd: stage });
    rmSync(stage, { recursive: true, force: true });
  }
  console.log("SCORM packages written");
} catch (e) { console.log("zip not available: SCORM packages skipped"); }
