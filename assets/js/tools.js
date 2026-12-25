/* Six working tools. Each runs locally; state is kept in this browser only. */
(function () {
  "use strict";
  var C = window.CRM, U = C.ui, h = U.h, add = U.add, A = C.analyzer;
  function st() { return U.state(); }
  function tstate(id, def) { var s = st(); if (!s.tools[id]) s.tools[id] = def; return s.tools[id]; }
  function field(label, input, hint) { return h("label", { class: "field" }, [h("span", { class: "field-label", text: label }), input, hint ? h("span", { class: "muted small", text: hint }) : null]); }
  function text(val, on, attrs) { var i = h("input", Object.assign({ type: "text", maxlength: "200", value: val || "", oninput: function () { on(i.value); } }, attrs || {})); return i; }
  function select(val, opts, on, label) { var s = h("select", { "aria-label": label || null, onchange: function () { on(s.value); } }, opts.map(function (o) { return h("option", { value: String(o[0]), selected: String(o[0]) === String(val) }, o[1]); })); return s; }
  function table(head, rows, cls) { return h("div", { class: "table-wrap" }, h("table", { class: cls || null }, [h("thead", null, h("tr", null, head.map(function (t) { return h("th", { scope: "col", text: t }); }))), h("tbody", null, rows)])); }
  function chip(status, label) { return h("span", { class: "status s-" + status, text: label }); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function mdCell(v) { return String(v == null ? "" : v).replace(/\|/g, "/").replace(/\r?\n/g, " "); }
  function csv(rows) { return rows.map(function (r) { return r.map(function (v) { v = String(v == null ? "" : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(","); }).join("\r\n"); }

  /* ---------- 1. Discovery Workbench ---------- */
  function discovery(box) {
    var S = tstate("discovery", { scope: "", findings: [] }), out = h("div"), status = h("p", { class: "muted", role: "status" });
    var ta = h("textarea", { rows: "9", spellcheck: "false", "aria-label": "Paste certificates or tool output", placeholder: "Paste PEM certificates, or output from openssl s_client, openssl x509 -text, nmap --script ssl-enum-ciphers, testssl.sh, sslyze, ssh -Q kex, sshd_config, or lines of configuration or code." });
    function merge(list, src) {
      var seen = {}; S.findings.forEach(function (f) { seen[f.kind + "|" + f.name + "|" + f.system] = 1; });
      var n = 0; list.forEach(function (f) { if (src) f.source = src + (f.source ? ", " + f.source : ""); var k = f.kind + "|" + f.name + "|" + f.system; if (!seen[k] && S.findings.length < 2000) { seen[k] = 1; S.findings.push(f); n++; } });
      U.save(); status.textContent = n + " new finding" + (n === 1 ? "" : "s") + " added" + (list.length - n ? "; " + (list.length - n) + " duplicate" + (list.length - n === 1 ? "" : "s") + " skipped" : "") + "."; draw();
    }
    function bytesToPem(buf) { var b = new Uint8Array(buf), s = ""; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return "-----BEGIN CERTIFICATE-----\n" + btoa(s) + "\n-----END CERTIFICATE-----"; }
    var file = h("input", { type: "file", multiple: true, class: "sr", id: "disc-file", onchange: function () {
      Array.prototype.slice.call(file.files, 0, 100).forEach(function (f) { if (f.size > 5e6) { status.textContent = f.name + " is over 5 MB and was skipped."; return; } var rd = new FileReader();
        rd.onload = function () { var b = new Uint8Array(rd.result), txt; if (b[0] === 0x30 && b[1] === 0x82) txt = bytesToPem(rd.result); else txt = new TextDecoder("utf-8", { fatal: false }).decode(b); merge(A.analyze(txt), f.name); }; rd.readAsArrayBuffer(f); }); file.value = "";
    } });
    function draw() {
      out.textContent = ""; var F = S.findings; if (!F.length) { add(out, h("p", { class: "muted", text: "No findings yet. Paste output above, add files, or load the lab samples." })); return; }
      var sum = A.summary(F), order = ["weak", "qv", "review", "hybrid", "pq", "ok"];
      add(out, h("div", { class: "tiles" }, order.map(function (k) { return h("div", { class: "tile s-" + k }, [h("div", { class: "tile-n", text: String(sum[k]) }), h("div", { class: "tile-l", text: A.STATUS[k].label })]); })));
      var sorted = F.slice().sort(function (a, b) { return A.RANK[b.status] - A.RANK[a.status]; });
      add(out, table(["Status", "Type", "Finding", "What to do", "System", "Owner", ""], sorted.map(function (f) {
        return h("tr", null, [h("td", null, chip(f.status, f.label)), h("td", { text: f.kind }), h("td", null, [h("strong", { text: f.name }), h("div", { class: "muted small", text: f.detail }), h("div", { class: "muted small", text: f.source })]), h("td", null, [h("div", { text: f.action }), h("div", { class: "muted small", text: f.ref })]),
          h("td", null, text(f.system, function (v) { f.system = v; U.save(); }, { "aria-label": "System for " + f.name, class: "cell" })), h("td", null, text(f.owner, function (v) { f.owner = v; U.save(); }, { "aria-label": "Owner for " + f.name, class: "cell" })),
          h("td", null, h("button", { type: "button", class: "btn tiny", "aria-label": "Remove " + f.name, onclick: function () { S.findings.splice(S.findings.indexOf(f), 1); U.save(); draw(); } }, "Remove"))]);
      }), "dense"));
      add(out, h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { U.download("cbom.cdx.json", JSON.stringify(A.toCbom(F, { scope: S.scope }), null, 2), "application/vnd.cyclonedx+json"); } }, "Export CBOM (CycloneDX 1.6)"),
        h("button", { type: "button", class: "btn", onclick: function () { U.download("crypto-inventory.csv", A.toCsv(F), "text/csv"); } }, "Export CSV"),
        h("button", { type: "button", class: "btn", onclick: function () { var w = F.filter(function (f) { return f.status === "weak" || f.status === "qv"; }); var P = tstate("planner", { z: 8, systems: [] }), names = {}; P.systems.forEach(function (x) { names[x.name] = 1; }); var n = 0; w.forEach(function (f) { var nm = f.system || f.name; if (!names[nm] && P.systems.length < 300) { names[nm] = 1; n++; P.systems.push({ name: nm, life: 10, exposure: 2, role: f.kind === "certificate" || f.kind === "signature" ? 2 : 3, change: 2, weak: f.status === "weak", owner: f.owner || "" }); } }); U.save(); status.textContent = n + " system" + (n === 1 ? "" : "s") + " sent to the Change Planner."; } }, "Send to Change Planner"),
        h("button", { type: "button", class: "btn danger", onclick: function () { S.findings = []; U.save(); draw(); } }, "Clear findings")]));
    }
    add(box, [h("div", { class: "card flat" }, [h("p", null, U.fmt("Reads what real tools produce and sorts every algorithm into **fix now**, **plan to replace**, **review**, **hybrid**, **post-quantum** or **keep**, following NIST IR 8547 and SP 800-131A. Certificates are decoded in your browser. **Never paste private keys or passwords.**")),
      field("Scope name (appears in the CBOM)", text(S.scope, function (v) { S.scope = v; U.save(); })), ta,
      h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { if (/PRIVATE KEY-----/.test(ta.value)) { status.textContent = "That text contains a private key. It was not analyzed. Remove it and treat the key as exposed if it left a secure system."; ta.value = ""; return; } merge(A.analyze(ta.value), "pasted"); ta.value = ""; } }, "Analyze"),
        h("label", { class: "btn", for: "disc-file" }, "Add files"), file, C.samples ? h("button", { type: "button", class: "btn", onclick: function () { var all = []; C.samples.forEach(function (x) { A.analyze(x.text).forEach(function (f) { f.source = x.name + (f.source ? ", " + f.source : ""); all.push(f); }); }); merge(all, ""); } }, "Load lab samples") : null]), status,
      h("details", null, [h("summary", { text: "The seven places to look, and the command for each" }), table(["Place", "Tool", "Command"], [["Network endpoints", "OpenSSL, Nmap, testssl.sh", "nmap --script ssl-enum-ciphers -p 443 host"], ["Certificates and trust stores", "OpenSSL, lab script", "python3 labs/scripts/cert_inventory.py <folder>"], ["Remote administration", "ssh-audit", "ssh-audit host"], ["Source code and libraries", "Semgrep, CodeQL, CBOMkit", "semgrep scan --metrics=off --config labs/rules/crypto-semgrep.yaml ."], ["Cloud keys and secrets", "Provider command line", "List keys and their algorithms from the provider's key service"], ["Data at rest and backups", "Platform settings", "Record the algorithm and key length for each store"], ["Suppliers", "Vendor Claim Checker", "Request a cryptographic bill of materials"]].map(function (r) { return h("tr", null, [h("td", { text: r[0] }), h("td", { text: r[1] }), h("td", null, h("code", { text: r[2] }))]); }))])]), out]);
    draw();
  }

  /* A sector playbook assembled from the same data the mapper shows, plus the program's standard first 90 days. */
  function playbook(k) {
    var sec = C.sectors[k]; if (!sec) return "";
    return "# Cryptographic risk and agility playbook: " + sec.name + "\n\nReviewed " + C.reviewed + ". General information, not legal advice. Confirm applicability with counsel.\n\n## What is at stake\n\n" + sec.data + ".\n\n## Rules that name or imply cryptography\n\n| Rule | Status | What it requires | Dates | Who signs or answers |\n|---|---|---|---|---|\n" +
      sec.items.map(function (it) { return "| " + mdCell(it.rule) + " | " + mdCell(it.status) + " | " + mdCell(it.req) + " | " + mdCell((it.dates || []).join("; ")) + " | " + mdCell(it.who) + " |"; }).join("\n") +
      "\n\n## First 90 days\n\n| Days | Action | Output | Tool or template |\n|---|---|---|---|\n| 1-15 | Name the lead; sign the charter and rules of engagement | Charter, RACI | templates/program-charter.md, rules-of-engagement.md |\n| 15-45 | Discover across the footprint; start the unknowns register | Inventory, CBOM, coverage figure | Discovery Workbench; labs/scripts |\n| 30-60 | Agree data lifetimes with records and counsel; rank; route fix-now items | Ranked register, roadmap | Change Planner; data-lifetime-register.csv |\n| 45-75 | Question the ten most critical suppliers; test one claim | Vendor assessments | Vendor Claim Checker; vendor-questionnaire.md |\n| 60-90 | Pilot one change in a lab; time an agility drill; brief the board | Test evidence, status packet, decision record | Board Status Packet; change-runbook-tls.md |\n\n## Evidence an examiner or auditor is likely to ask for\n\n" +
      C.controlMap.map(function (m) { return "- **" + m.wp + "** (CSF 2.0 " + m.csf.join(", ") + "; SP 800-53 " + m.sp.join(", ") + "): " + m.note; }).join("\n") +
      "\n\n## Triggers to watch\n\n- NIST's revised deprecation timeline (announced December 3, 2026; not yet published at the review date)\n- Public TLS certificate lifetimes: 100 days from March 15, 2027; 47 days from March 15, 2029\n- Any change to the rules in the table above\n- A flaw in a cryptographic library you run\n";
  }
  C.playbook = playbook;
  /* ---------- 2. Standards Mapper ---------- */
  function mapper(box) {
    var S = tstate("mapper", { sectors: [U.sectorKey()] }), out = h("div");
    function rowsFor() { var rows = []; S.sectors.forEach(function (k) { var sec = C.sectors[k]; if (sec) sec.items.forEach(function (it) { rows.push([sec.name, it]); }); }); return rows; }
    function draw() {
      out.textContent = ""; var rows = rowsFor(); if (!rows.length) { add(out, h("p", { class: "muted", text: "Choose at least one sector." })); return; }
      add(out, [h("h2", { text: "What applies, by when, and who answers for it" }), table(["Sector", "Rule", "Status", "What it requires", "Dates", "Who signs or answers"], rows.map(function (r) { var it = r[1], sd = it.std && C.standards[it.std]; return h("tr", null, [h("td", { text: r[0] }), h("td", null, sd ? U.link(it.rule, sd.u) : it.rule), h("td", { text: it.status }), h("td", { text: it.req }), h("td", null, (it.dates || []).map(function (d) { return h("div", { text: d }); })), h("td", { text: it.who })]); }), "dense"),
        h("h2", { text: "Work products mapped to controls" }), h("p", { class: "muted", text: "Use this crosswalk to report course work products against NIST Cybersecurity Framework 2.0 outcomes and SP 800-53 Rev. 5 controls. NIST CSWP 48 (draft) gives the fuller mapping." }),
        table(["Work product", "CSF 2.0", "SP 800-53", "Why"], C.controlMap.map(function (m) { return h("tr", null, [h("td", null, h("strong", { text: m.wp })), h("td", null, m.csf.map(function (x) { return h("span", { class: "tag", text: x }); })), h("td", null, m.sp.map(function (x) { return h("span", { class: "tag", text: x }); })), h("td", { text: m.note })]); })),
        h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { U.download("mandate-map.csv", csv([["Sector", "Rule", "Status", "Requirement", "Dates", "Who answers"]].concat(rows.map(function (r) { var it = r[1]; return [r[0], it.rule, it.status, it.req, (it.dates || []).join("; "), it.who]; })).concat([[], ["Work product", "CSF 2.0", "SP 800-53", "Note"]]).concat(C.controlMap.map(function (m) { return [m.wp, m.csf.join(" "), m.sp.join(" "), m.note]; }))), "text/csv"); } }, "Export CSV"), h("button", { type: "button", class: "btn", onclick: function () { window.print(); } }, "Print"), h("button", { type: "button", class: "btn", onclick: function () { S.sectors.forEach(function (k) { U.download("playbook-" + k + ".md", playbook(k), "text/markdown"); }); } }, "Download sector playbook")]),
        h("p", { class: "muted small", text: "General information reviewed " + C.reviewed + ". Rules change and several items here are proposals or drafts, marked in the Status column. Confirm applicability with counsel." })]);
    }
    add(box, [h("fieldset", { class: "card flat checks" }, [h("legend", { text: "Sectors you operate in" }), Object.keys(C.sectors).map(function (k) { var id = "map-" + k, cb = h("input", { type: "checkbox", id: id, checked: S.sectors.indexOf(k) >= 0, onchange: function () { var i = S.sectors.indexOf(k); if (cb.checked && i < 0) S.sectors.push(k); if (!cb.checked && i >= 0) S.sectors.splice(i, 1); U.save(); draw(); } }); return h("label", { class: "check", for: id }, [cb, C.sectors[k].name]); })]), out]); draw();
  }

  /* ---------- 3. Migration Planner ---------- */
  var EXPO = [[3, "Internet or partner links"], [2, "Internal network"], [1, "Isolated"]], ROLE = [[3, "Key exchange or encryption in transit"], [2, "Signatures or certificates"], [4, "Root of trust or firmware signing"], [1, "Symmetric or hashing only"]], CHG = [[1, "We can change it by configuration"], [2, "Needs a software upgrade"], [3, "Vendor controls the date"], [4, "Needs hardware replacement"]];
  /* trigger: "quantum" (harvest-now, the default), "deprecation" (a dated retirement or rule change), "emergency" (a flaw exploitable now) */
  function scoreSystem(x, z, trigger) {
    var y = [0.5, 1, 2, 4][x.change - 1], gap = x.life + y - z, life = x.life >= 20 ? 4 : x.life >= 10 ? 3 : x.life >= 5 ? 2 : 1, score, wave, why;
    if (trigger === "emergency") {
      score = x.exposure * 4 + x.role * 2 + life;
      if (x.change >= 3) { wave = 3; why = "A supplier or hardware controls the fix. Compensate now: restrict access, front it or take it offline; escalate under the contract."; }
      else if (x.exposure === 3) { wave = 0; why = "Reachable from the internet or partners. Patch or mitigate first, then reissue keys that may have been exposed."; }
      else if (x.exposure === 2) { wave = 1; why = "Internal exposure. Patch after the exposed systems."; }
      else { wave = 2; why = "Isolated. Patch in the normal cycle and confirm."; }
      return { score: score, wave: wave, why: why, gap: gap };
    }
    if (trigger === "deprecation") {
      score = x.change * 3 + x.exposure * 2 + x.role * 2;
      if (x.weak) { wave = 0; why = "Already past its date or weak today."; }
      else if (x.change === 4 || x.role === 4) { wave = 4; why = "Longest lead time: hardware or a root of trust. Start now to meet the date."; }
      else if (x.change === 3) { wave = 1; why = "A supplier controls the date. Get a written commitment first; it sets your critical path."; }
      else if (x.exposure === 3) { wave = 2; why = "Customer- or partner-facing: an outage or non-conformance is visible. Change early."; }
      else { wave = 3; why = "Internal and within your control. Schedule before the date."; }
      return { score: score, wave: wave, why: why, gap: gap };
    }
    score = life * 3 + x.exposure * 2 + x.role * 2 + x.change * 2;
    if (x.weak) { wave = 0; why = "Weak today. Fix regardless of quantum risk."; }
    else if (x.role === 4 || x.change === 4) { wave = 4; why = "Long lead time: start planning now on its own track."; }
    else if (x.role === 1) { wave = 5; why = "Symmetric or hashing only: confirm key length, no migration needed."; }
    else if (x.role === 3 && gap > 0 && x.exposure >= 2) { wave = 1; why = "Carries data that outlives the assumed protection: harvest-now exposure of about " + Math.round(gap) + " year" + (Math.round(gap) === 1 ? "" : "s") + "."; }
    else if (x.role === 3) { wave = 2; why = "Key exchange with lower exposure or shorter-lived data."; }
    else { wave = x.exposure === 3 ? 3 : 2; why = wave === 3 ? "Public-facing signatures: move as the certificate ecosystem supports it." : "Internal signatures and code signing."; }
    return { score: score, wave: wave, why: why, gap: gap };
  }
  var TRIG = { quantum: { label: "New attack class: quantum (harvest now, decrypt later)", waves: ["Fix now", "Wave 1: long-lived data, key exchange", "Wave 2: remaining key exchange, internal signatures", "Wave 3: public-facing signatures", "Long-lead track", "No migration needed"], formula: "Score = 3 × data lifetime band + 2 × exposure + 2 × role + 2 × changeability." },
    deprecation: { label: "Scheduled change: a retirement date or rule (for example certificate lifetimes)", waves: ["Past due", "First: supplier-controlled", "Second: customer- and partner-facing", "Third: internal", "Long-lead track"], formula: "Score = 3 × changeability + 2 × exposure + 2 × role. Data lifetime is not used for this trigger." },
    emergency: { label: "Emergency: a flaw or exposure that can be exploited now", waves: ["Hours: exposed and patchable", "Days: internal", "Normal cycle: isolated", "Compensate now: supplier- or hardware-bound"], formula: "Score = 4 × exposure + 2 × role + data lifetime band. Changeability decides the track." } };
  function planner(box) {
    var S = tstate("planner", { z: 8, systems: [] }), out = h("div"), list = h("div"); if (!TRIG[S.trigger]) S.trigger = "quantum"; var WAVES = TRIG[S.trigger].waves;
    function drawList() {
      list.textContent = ""; if (!S.systems.length) { add(list, h("p", { class: "muted", text: "Add each system or data flow. Findings can also be sent here from the Discovery Workbench." })); return; }
      add(list, table(["System", "Years data must stay private", "Exposure", "Cryptographic role", "Changeability", "Weak today", "Owner", ""], S.systems.map(function (x, i) { var n = h("input", { type: "number", min: "0", max: "100", value: String(x.life), class: "cell num", "aria-label": "Years private for " + x.name, oninput: function () { x.life = Math.max(0, Math.min(100, +n.value || 0)); U.save(); drawPlan(); } }), cb = h("input", { type: "checkbox", checked: !!x.weak, "aria-label": "Weak today: " + x.name, onchange: function () { x.weak = cb.checked; U.save(); drawPlan(); } });
        return h("tr", null, [h("td", null, text(x.name, function (v) { x.name = v; U.save(); drawPlan(); }, { class: "cell", "aria-label": "System name" })), h("td", null, n), h("td", null, select(x.exposure, EXPO, function (v) { x.exposure = +v; U.save(); drawPlan(); }, "Exposure")), h("td", null, select(x.role, ROLE, function (v) { x.role = +v; U.save(); drawPlan(); }, "Role")), h("td", null, select(x.change, CHG, function (v) { x.change = +v; U.save(); drawPlan(); }, "Changeability")), h("td", null, cb), h("td", null, text(x.owner, function (v) { x.owner = v; U.save(); }, { class: "cell", "aria-label": "Owner" })),
          h("td", null, h("button", { type: "button", class: "btn tiny", onclick: function () { S.systems.splice(i, 1); U.save(); drawList(); drawPlan(); } }, "Remove"))]); }), "dense"));
    }
    function scored() { return S.systems.map(function (x) { return { x: x, r: scoreSystem(x, S.z, S.trigger) }; }).sort(function (a, b) { return a.r.wave - b.r.wave || b.r.score - a.r.score; }); }
    function markdown() { var md = "# Cryptographic change roadmap\n\nDate: " + today() + "\nTrigger: " + TRIG[S.trigger].label + "\n" + (S.trigger === "quantum" ? "Assumption: today's public-key encryption holds for " + S.z + " years. This is a planning assumption, not a forecast.\n" : "") + "Method: " + TRIG[S.trigger].formula + "\n"; var cur = -1; scored().forEach(function (o) { if (o.r.wave !== cur) { cur = o.r.wave; md += "\n## " + WAVES[cur] + "\n\n| System | Score | Reason | Owner |\n|---|---|---|---|\n"; } md += "| " + mdCell(o.x.name) + " | " + o.r.score + " | " + mdCell(o.r.why) + " | " + mdCell(o.x.owner) + " |\n"; }); return md + "\n## Standing track\n\nInventory refresh, agility improvements, quarterly reporting.\n"; }
    function drawPlan() {
      out.textContent = ""; if (!S.systems.length) return; var sc = scored(), cur = -1, wrap = h("div", { class: "waves" }), col;
      sc.forEach(function (o) { if (o.r.wave !== cur) { cur = o.r.wave; col = h("section", { class: "wave w" + cur }, h("h3", { text: WAVES[cur] })); wrap.appendChild(col); } col.appendChild(h("div", { class: "wave-item" }, [h("div", null, [h("strong", { text: o.x.name || "Unnamed" }), h("span", { class: "tag", text: "score " + o.r.score })]), h("div", { class: "muted small", text: o.r.why })])); });
      add(out, [h("h2", { text: "Roadmap" }), wrap, h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { U.download("migration-roadmap.md", markdown(), "text/markdown"); } }, "Export roadmap"), h("button", { type: "button", class: "btn", onclick: function () { U.download("risk-register.csv", csv([["System", "Years private", "Exposure", "Role", "Changeability", "Weak today", "Score", "Wave", "Reason", "Owner"]].concat(sc.map(function (o) { var x = o.x; function lab(L, v) { return (L.filter(function (p) { return p[0] === v; })[0] || [0, ""])[1]; } return [x.name, x.life, lab(EXPO, x.exposure), lab(ROLE, x.role), lab(CHG, x.change), x.weak ? "yes" : "no", o.r.score, WAVES[o.r.wave], o.r.why, x.owner]; }))), "text/csv"); } }, "Export risk register")]),
        h("p", { class: "muted small", text: TRIG[S.trigger].formula + " The weights are a starting point; record any change you make to them." })]);
    }
    var z = h("input", { type: "number", min: "1", max: "40", value: String(S.z), class: "num", oninput: function () { S.z = Math.max(1, Math.min(40, +z.value || 8)); U.save(); drawPlan(); } });
    var trigSel = select(S.trigger, Object.keys(TRIG).map(function (k) { return [k, TRIG[k].label]; }), function (v) { S.trigger = v; WAVES = TRIG[v].waves; U.save(); drawPlan(); }, "Trigger");
    add(box, [h("div", { class: "card flat" }, [field("What is forcing the change?", trigSel, "The same systems are ranked differently for a new attack class, a scheduled change and an emergency."), field("Planning assumption: years today's public-key encryption will hold (quantum trigger only)", z, "Nobody knows this number. Pick one, write it down, and test the plan against a shorter one."), list,
      h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn", onclick: function () { if (S.systems.length < 300) { S.systems.push({ name: "", life: 10, exposure: 3, role: 3, change: 2, weak: false, owner: "" }); U.save(); drawList(); drawPlan(); } } }, "Add a system"), h("button", { type: "button", class: "btn danger", onclick: function () { S.systems = []; U.save(); drawList(); drawPlan(); } }, "Clear")])]), out]);
    drawList(); drawPlan();
  }

  /* ---------- 4. Agility Self-Assessment ---------- */
  var PRACT = [["Know what you have", "A maintained inventory and CBOM", ["No inventory", "Partial, manual inventory", "Complete inventory, refreshed by hand", "Complete, refreshed automatically"]], ["Separate policy from code", "Algorithm chosen by configuration", ["Algorithms hard-coded", "Some central libraries", "Most applications use a shared interface", "Algorithm set by policy, changed without code"]], ["Negotiate, do not hard-code", "Protocols offer several algorithms", ["Single fixed algorithm", "Negotiation on some endpoints", "Negotiation on most; old options still on", "Negotiation everywhere; old options can be dropped by configuration"]], ["Automate keys and certificates", "Short lifetimes, automated renewal", ["Manual issuance, long lifetimes", "Some automation", "Most certificates automated", "All automated; bulk re-issuance tested"]], ["Mind hardware limits", "Devices can take larger keys and new algorithms", ["Not assessed", "Known for some devices", "Known for all; gaps listed", "Gaps funded with replacement dates"]], ["Test continuously", "Interoperability and performance tests with each change", ["No testing", "One-off tests", "Tests before each release", "Automated tests in the pipeline"]], ["Require it of suppliers", "Agility written into contracts", ["Not asked", "Asked informally", "In new contracts", "In all critical contracts, with CBOMs received"]], ["Govern it", "A named owner, a policy and a review cadence", ["No owner", "Owner named", "Owner and policy", "Owner, policy, metrics reviewed on a schedule"]]];
  function agility(box) {
    var S = tstate("agility", { v: [] }), res = h("div", { role: "status" });
    function draw() {
      res.textContent = ""; var done = PRACT.filter(function (p, i) { return S.v[i] != null; }).length; if (done < PRACT.length) { add(res, h("p", { class: "muted", text: done + " of " + PRACT.length + " rated." })); return; }
      var total = S.v.reduce(function (a, b) { return a + b; }, 0), pct = Math.round(100 * total / (PRACT.length * 3)), low = PRACT.map(function (p, i) { return [p[0], S.v[i], i]; }).sort(function (a, b) { return a[1] - b[1]; }).slice(0, 3);
      add(res, [h("h2", { text: "Result: " + pct + "% (" + total + " of " + PRACT.length * 3 + ")" }), h("div", { class: "agility-bars" }, PRACT.map(function (p, i) { var b = h("div", { class: "bar " + (S.v[i] <= 1 ? "accent" : "navy") }); b.style.width = Math.max(4, 100 * S.v[i] / 3) + "%"; return h("div", { class: "pace-row" }, [h("div", { class: "pace-label", text: p[0] }), h("div", { class: "pace-track" }, b), h("div", { class: "pace-val", text: S.v[i] + " / 3" })]); })),
        h("h3", { text: "Raise these three first" }), h("ol", null, low.map(function (l) { return h("li", null, [h("strong", { text: l[0] }), ": now \"" + PRACT[l[2]][2][l[1]] + "\"" + (l[1] < 3 ? "; next step \"" + PRACT[l[2]][2][l[1] + 1] + "\"." : ".")]); })),
        h("div", { class: "btn-row" }, h("button", { type: "button", class: "btn primary", onclick: function () { U.download("agility-assessment.md", "# Cryptographic agility self-assessment\n\nDate: " + today() + "\nBasis: practices described in NIST CSWP 39. Scoring scale is this course's own.\nResult: " + pct + "% (" + total + "/" + PRACT.length * 3 + ")\n\n| Practice | Score | Current state |\n|---|---|---|\n" + PRACT.map(function (p, i) { return "| " + p[0] + " | " + S.v[i] + "/3 | " + p[2][S.v[i]] + " |"; }).join("\n") + "\n\n## Raise first\n\n" + low.map(function (l, n) { return (n + 1) + ". " + l[0] + " (owner: ; date: )"; }).join("\n") + "\n", "text/markdown"); } }, "Export assessment"))]);
    }
    add(box, [h("p", { class: "muted", text: "Rate each practice as it is today, not as planned. The practices follow NIST CSWP 39; the four-point scale is a teaching aid, not a NIST score." }),
      PRACT.map(function (p, i) { return h("fieldset", { class: "card flat rate" }, [h("legend", null, [h("strong", { text: p[0] }), h("span", { class: "muted", text: " · " + p[1] })]), p[2].map(function (lab, v) { var id = "ag-" + i + "-" + v, r = h("input", { type: "radio", name: "ag-" + i, id: id, checked: S.v[i] === v, onchange: function () { S.v[i] = v; U.save(); draw(); } }); return h("label", { class: "opt", for: id }, [r, h("span", { text: v + " · " + lab })]); })]); }), res]); draw();
  }

  /* ---------- 5. Vendor Claim Checker ---------- */
  var CHECKS = [["Algorithm and standard named", "ML-KEM (FIPS 203), ML-DSA (FIPS 204) or SLH-DSA (FIPS 205). Anything else needs an explanation."], ["Parameter set named", "For example ML-KEM-768 or ML-DSA-65."], ["Module validation checked", "The module appears on NIST's validated-modules list and the algorithm is on the certificate."], ["Confirmed on the wire", "A handshake you ran shows the named group, for example X25519MLKEM768."], ["Scope stated", "Which products, versions and regions, and from what date."], ["Agility confirmed", "Algorithms can be changed by configuration or update."], ["In writing", "A cryptographic bill of materials and a dated roadmap in the contract."]];
  var ANS = [["", "Not assessed"], ["yes", "Yes, with evidence"], ["claim", "Claimed, no evidence"], ["no", "No"]];
  function vendor(box) {
    var S = tstate("vendor", { name: "", product: "", a: [], e: [] }), res = h("div", { role: "status" });
    function draw() {
      res.textContent = ""; var yes = 0, claim = 0, no = 0, blank = 0; CHECKS.forEach(function (c, i) { var a = S.a[i] || ""; if (a === "yes") yes++; else if (a === "claim") claim++; else if (a === "no") no++; else blank++; });
      if (blank) { add(res, h("p", { class: "muted", text: (CHECKS.length - blank) + " of " + CHECKS.length + " checks answered." })); return; }
      var rating = yes === 7 ? ["pq", "Verified", "All seven checks are supported by evidence you hold."] : (yes >= 4 && !no) ? ["hybrid", "Progressing", "Evidence for most checks. Close the open items before renewal."] : (yes + claim >= 4) ? ["review", "Claims to verify", "Mostly statements without evidence. Ask for the documents and run the handshake test."] : ["weak", "Not ready", "Too few checks met. Treat as a timeline risk and escalate."];
      add(res, [h("h2", null, ["Rating: ", chip(rating[0], rating[1])]), h("p", { text: rating[2] + " " + yes + " with evidence, " + claim + " claimed, " + no + " not met." }),
        h("div", { class: "btn-row" }, h("button", { type: "button", class: "btn primary", onclick: function () { U.download("vendor-assessment.md", "# Vendor cryptography assessment\n\nSupplier: " + mdCell(S.name) + "\nProduct and version: " + mdCell(S.product) + "\nDate: " + today() + "\nRating: " + rating[1] + "\n\n| Check | Answer | Evidence and date |\n|---|---|---|\n" + CHECKS.map(function (c, i) { return "| " + c[0] + " | " + (ANS.filter(function (a) { return a[0] === (S.a[i] || ""); })[0][1]) + " | " + mdCell(S.e[i]) + " |"; }).join("\n") + "\n\n## Open items and owners\n\n\n## Proposed contract language\n\n\nNote: a supplier attestation is a claim to test. Record what was tested, by whom, and on which version.\n", "text/markdown"); } }, "Export assessment"))]);
    }
    add(box, [h("div", { class: "card flat grid two" }, [field("Supplier", text(S.name, function (v) { S.name = v; U.save(); })), field("Product and version", text(S.product, function (v) { S.product = v; U.save(); }))]),
      CHECKS.map(function (c, i) { return h("div", { class: "card flat check-row" }, [h("div", null, [h("strong", { text: (i + 1) + ". " + c[0] }), h("div", { class: "muted", text: c[1] })]), select(S.a[i] || "", ANS, function (v) { S.a[i] = v; U.save(); draw(); }, c[0]), text(S.e[i], function (v) { S.e[i] = v; U.save(); }, { placeholder: "Evidence: document, test output, date", "aria-label": "Evidence for " + c[0], maxlength: "500" })]); }),
      h("p", null, U.fmt("Look up modules on the [NIST validated-modules list](" + C.standards.cmvp.u + ").")), res]); draw();
  }

  /* ---------- 6. Board Status Packet ---------- */
  var METRICS = [["inv", "Systems inventoried (%)"], ["pqkx", "Long-lived-data traffic on post-quantum key exchange (%)"], ["sup", "Critical suppliers with a dated commitment (n of N)"], ["fix", "Fix-now items open"], ["days", "Days to change an algorithm in a test system"]];
  var BF = [["org", "Organization", 1], ["period", "Reporting period", 1], ["lead", "Program lead and reporting line", 1], ["cant", "What we cannot yet see", 3], ["risks", "Top three risks", 4], ["tested", "What was tested, and the result", 3], ["decisions", "Decisions or resources needed from the board", 3], ["evidence", "Evidence list (document, date, owner)", 4], ["limits", "Limits and unknowns", 3], ["cert", "Certifications or disclosures this supports, and who signs", 2]];
  function board(box) {
    var S = tstate("board", { f: {}, m: {} }), fp = h("p", { class: "fingerprint", role: "status" }), prev = h("article", { class: "packet", "aria-label": "Status packet preview" });
    function canonical() { var o = { title: "Cryptographic risk and agility: status packet", date: today(), fields: {}, metrics: {} }; BF.forEach(function (b) { o.fields[b[0]] = (S.f[b[0]] || "").trim(); }); METRICS.forEach(function (m) { o.metrics[m[0]] = (S.m[m[0]] || "").trim(); }); return JSON.stringify(o, null, 1); }
    function draw() {
      prev.textContent = ""; var f = S.f;
      add(prev, [h("div", { class: "kicker", text: "Status packet · " + today() }), h("h2", { text: (f.org || "Organization") + ": cryptographic risk and agility" }), h("p", { class: "muted", text: (f.period || "Period") + " · Lead: " + (f.lead || "not named") }),
        h("div", { class: "tiles" }, METRICS.map(function (m) { return h("div", { class: "tile" }, [h("div", { class: "tile-n", text: S.m[m[0]] || "–" }), h("div", { class: "tile-l", text: m[1] })]); })),
        h("div", { class: "grid two" }, BF.slice(3).map(function (b) { return h("section", null, [h("h3", { text: b[1] }), h("p", { class: "pre", text: f[b[0]] || "Not stated" })]); }))]);
      var gaps = BF.filter(function (b) { return !(f[b[0]] || "").trim(); }).map(function (b) { return b[1]; }).concat(METRICS.filter(function (m) { return !(S.m[m[0]] || "").trim(); }).map(function (m) { return m[1]; }));
      if (gaps.length) add(prev, h("p", { class: "callout warn" }, "Not stated: " + gaps.join("; ") + ". A reader should treat each as a gap."));
      U.sha256Hex(canonical()).then(function (hex) { fp.textContent = hex ? "SHA-256 fingerprint of this packet: " + hex : "Fingerprint unavailable: open the site over HTTPS."; if (hex) prev.appendChild(h("p", { class: "muted small mono", text: "SHA-256 " + hex })); });
    }
    add(box, [h("p", { class: "muted", text: "One page a director can read in five minutes. The fingerprint lets anyone confirm later that a copy matches the original; it shows the record is unchanged, not that its contents are true." }),
      h("div", { class: "split" }, [h("div", { class: "card flat" }, [BF.map(function (b) { var el = b[2] > 1 ? h("textarea", { rows: String(b[2]), maxlength: "1500", oninput: function () { S.f[b[0]] = el.value; U.save(); draw(); } }) : h("input", { type: "text", maxlength: "200", oninput: function () { S.f[b[0]] = el.value; U.save(); draw(); } }); el.value = S.f[b[0]] || ""; return field(b[1], el); }),
        h("h3", { text: "Five metrics" }), METRICS.map(function (m) { return field(m[1], text(S.m[m[0]], function (v) { S.m[m[0]] = v; U.save(); draw(); }, { maxlength: "20" })); })]), h("div", null, [prev, fp,
        h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { window.print(); } }, "Print or save as PDF"), h("button", { type: "button", class: "btn", onclick: function () { var c = canonical(); U.sha256Hex(c).then(function (hex) { U.download("status-packet.json", JSON.stringify({ packet: JSON.parse(c), sha256OfCanonicalPacket: hex, how: "SHA-256 over JSON.stringify(packet, null, 1) encoded as UTF-8" }, null, 2), "application/json"); }); } }, "Export with fingerprint")])])])]); draw();
  }

  C.toolList = [
    { id: "discovery", title: "Discovery Workbench", blurb: "Paste certificates and scanner output. Get a classified inventory and a CycloneDX cryptographic bill of materials.", render: discovery },
    { id: "mapper", title: "Standards Mapper", blurb: "See which rules apply in your sectors, the dates, who signs, and how your work maps to CSF 2.0 and SP 800-53.", render: mapper },
    { id: "planner", title: "Change Planner", blurb: "Rank systems for any cryptographic change: a new attack class, a scheduled retirement, or an emergency. Export a roadmap and risk register.", render: planner },
    { id: "agility", title: "Agility Self-Assessment", blurb: "Rate eight practices from NIST CSWP 39 and find the three to raise first.", render: agility },
    { id: "vendor", title: "Vendor Claim Checker", blurb: "Seven checks that turn a supplier's statement into evidence, with an exportable assessment.", render: vendor },
    { id: "board", title: "Board Status Packet", blurb: "One page for directors and signers, with a SHA-256 fingerprint so copies can be verified.", render: board }
  ];
  C.planner = { scoreSystem: scoreSystem };
})();
