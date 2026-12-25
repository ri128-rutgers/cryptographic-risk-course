/* Two tools added after the competitive benchmark:
   Proving Ground: performance tasks answered by doing the work on the real lab files, graded in the browser.
   Capability Baseline: an organization self-assessment taken before and after, so the change can be shown. */
(function () {
  "use strict";
  var C = window.CRM, U = C.ui, h = U.h, add = U.add;
  function st() { return U.state(); }
  function hash(s) { var h1 = 0xdeadbeef ^ 7, h2 = 0x41c6ce57 ^ 7; for (var i = 0; i < s.length; i++) { var ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }
  function norm(s) { return String(s).toLowerCase().replace(/[\s,_\-]+/g, "").replace(/bytes?$|days?$|years?$/g, ""); }
  C.provingHash = function (s) { return hash(norm(s)); };

  /* Answers are stored as hashes of the normalized answer, so the page does not show them in clear.
     This deters casual copying; it is not exam security. */
  var TASKS = [
    { id: "p1", step: "Find", pts: 5, q: "Open `labs/sample-data/s_client-tls13-hybrid-mldsa.txt` (or load the lab samples in the Discovery Workbench). Which TLS 1.3 key-exchange group was negotiated?", hint: "Look for the line that begins \"Negotiated TLS1.3 group\".", a: ["ru2qqkyscr"] },
    { id: "p2", step: "Find", pts: 5, q: "In the same capture, how many bytes did the client read from the server during the handshake?", hint: "\"SSL handshake has read ... bytes\".", a: ["2ecylq2dlvo"] },
    { id: "p3", step: "Find", pts: 5, q: "What is the RSA key size, in bits, of the certificate `legacy-rsa1024-sha1.pem`? Decode it; do not trust the file name.", hint: "Paste the certificate into the Workbench or run `openssl x509 -noout -text`.", a: ["1usd69voh64"] },
    { id: "p4", step: "Find", pts: 10, q: "Load all lab samples into the Discovery Workbench. How many findings are classified \"Fix now\"?", hint: "Use the \"Load lab samples\" button and read the first tile.", a: ["2c7vx37k0vh"] },
    { id: "p5", step: "Find", pts: 10, q: "Run `crypto_scan.py` on `labs/sample-configs/before`. How many \"Fix now\" findings does it report?", hint: "The summary line prints counts by status.", a: ["uvqa3at41j"] },
    { id: "p6", step: "Find", pts: 5, q: "Which file in `labs/sample-configs/before/app` requests the 3DES cipher? Give the file name.", hint: "The scanner output names the file and line.", a: ["1v777q4en55"] },
    { id: "p7", step: "Rank", pts: 10, q: "A system carries data that must stay private 12 years. Migration will take 3 years. Your planning value for how long today's encryption holds is 10 years. By how many years is it exposed (X + Y − Z)?", hint: "The exposure test from Week 3.", a: ["yfwyujuwr8"] },
    { id: "p8", step: "Rank", pts: 10, q: "In the Change Planner (quantum trigger, Z = 8): a vendor-managed file link, data lifetime 30 years, internet exposure, key exchange. What score does it get?", hint: "3 × lifetime band + 2 × exposure + 2 × role + 2 × changeability.", a: ["186q98j0rwz"] },
    { id: "p9", step: "Verify", pts: 10, q: "A server offers only X25519MLKEM768. A client offers only X25519. Run it, or read Week 5: which TLS alert number does the client receive?", hint: "It is a handshake failure.", a: ["ilku64rse8"] },
    { id: "p10", step: "Verify", pts: 10, q: "Run `pqc_bench.py`. What is the size in bytes of an ML-DSA-65 signature?", hint: "Sizes are fixed by FIPS 204; your machine will report the same number.", a: ["fyrjagcki2"] },
    { id: "p11", step: "Change", pts: 10, q: "Run `agility_drill.py`. In stage 3, is the earlier Ed25519 signature still accepted? Answer true or false.", hint: "Read the last result line of stage 3.", a: ["j6ylsfd87g", "u5ripgh8fe"] },
    { id: "p12", step: "Prove", pts: 10, q: "Run `crypto_scan.py` on `labs/sample-configs/after`. How many findings are classified \"Hybrid\"?", hint: "Compare with the before scan; this is your change evidence.", a: ["12xjnegmj2u"] },
    { id: "p13", step: "Prove", pts: 5, q: "On what date does the certificate `pq-mldsa65.pem` expire? Answer as YYYY-MM-DD.", hint: "The lifetime report or the CBOM both show it.", a: ["2eap6smkkfm"] },
    { id: "p14", step: "Sustain", pts: 10, q: "Run `cert_lifetime_report.py` on `labs/sample-data`. About how many renewals a year would those eight certificates need at a 47-day maximum?", hint: "The last line of the report.", a: ["jzy70povse"] },
    { id: "p15", step: "Sustain", pts: 10, q: "In the Change Planner, switch the trigger to **Emergency**. An internet-facing system you can patch yourself lands in which track? Give the first word of the track name.", hint: "Enter one system with internet exposure and \"We can change it by configuration\".", a: ["vd2kne15ap"] }
  ];

  function proving(box) {
    var s = st(); s.tools.proving = s.tools.proving || { done: {}, tries: {} }; var P = s.tools.proving;
    var total = TASKS.reduce(function (a, t) { return a + t.pts; }, 0), scoreEl = h("div", { class: "tiles" }), list = h("div");
    function score() { return TASKS.reduce(function (a, t) { return a + (P.done[t.id] ? t.pts : 0); }, 0); }
    function drawScore() {
      scoreEl.textContent = ""; var by = {}; TASKS.forEach(function (t) { by[t.step] = by[t.step] || [0, 0]; by[t.step][1] += t.pts; if (P.done[t.id]) by[t.step][0] += t.pts; });
      add(scoreEl, [h("div", { class: "tile s-pq" }, [h("div", { class: "tile-n", text: score() + " / " + total }), h("div", { class: "tile-l", text: "Points" })])].concat(Object.keys(by).map(function (k) { return h("div", { class: "tile" }, [h("div", { class: "tile-n", text: by[k][0] + "/" + by[k][1] }), h("div", { class: "tile-l", text: k })]); })));
    }
    TASKS.forEach(function (t, i) {
      var fb = h("span", { class: "muted small", role: "status" }), inp = h("input", { type: "text", maxlength: "60", "aria-label": "Answer to task " + (i + 1), class: "cell", disabled: !!P.done[t.id], value: P.done[t.id] ? "Solved" : "" });
      var btn = h("button", { type: "button", class: "btn small", disabled: !!P.done[t.id], onclick: function () {
        if (!inp.value.trim()) return; P.tries[t.id] = (P.tries[t.id] || 0) + 1;
        if (t.a.indexOf(hash(norm(inp.value))) >= 0) { P.done[t.id] = new Date().toISOString(); inp.value = "Solved"; inp.disabled = true; btn.disabled = true; fb.textContent = "Correct. +" + t.pts; fb.className = "small good"; drawScore(); }
        else { fb.textContent = "Not yet. Attempt " + P.tries[t.id] + (P.tries[t.id] >= 2 ? ". Hint: " + t.hint : "."); fb.className = "small bad"; }
        U.save(); } }, "Check");
      add(list, h("div", { class: "card flat task" + (P.done[t.id] ? " solved" : "") }, [h("div", null, [h("span", { class: "tag", text: t.step }), h("span", { class: "tag", text: t.pts + " pts" }), h("strong", { text: " Task " + (i + 1) })]), h("p", null, U.fmt(t.q)), h("div", { class: "btn-row" }, [inp, btn, fb])]));
    });
    add(box, [h("p", null, U.fmt("Fifteen tasks you can only answer by doing the work: reading real captures, decoding real certificates, running the lab scripts and using the tools. Each is tagged with its step in the capability cycle. Lab files are in the [labs folder](labs/sample-data/) of this site and load into the Discovery Workbench with one button. To run the scripts with nothing installed, open the repository in a cloud development container (see `labs/README.md`).")), scoreEl, list,
      h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn primary", onclick: function () { var rec = { record: "Proving Ground", generated: new Date().toISOString(), points: score(), of: total, tasks: TASKS.map(function (t) { return { task: t.id, step: t.step, points: t.pts, solvedAt: P.done[t.id] || null, attempts: P.tries[t.id] || 0 }; }) }; var txt = JSON.stringify(rec, null, 2); U.sha256Hex(txt).then(function (hex) { U.download("proving-ground-record.json", JSON.stringify({ record: rec, sha256: hex }, null, 2), "application/json"); }); } }, "Export record"),
        h("button", { type: "button", class: "btn danger", onclick: function (e) { var b = e.currentTarget; if (b.dataset.sure) { s.tools.proving = { done: {}, tries: {} }; U.save(); location.reload(); } else { b.dataset.sure = "1"; b.textContent = "Select again to reset"; } } }, "Reset")]),
      h("p", { class: "muted small", text: "Answers are checked in your browser against stored hashes. That deters copying; it is not exam security. For a graded credential, an assessor should watch the work or review the evidence files." })]);
    drawScore();
  }

  /* ---------- Capability Baseline ---------- */
  var ITEMS = [
    ["Find", "We have an inventory of where cryptography is used, with an owner for each system."], ["Find", "The inventory covers code, certificates, cloud keys and suppliers, not only public websites."], ["Find", "We know our inventory's coverage as a percentage and keep a list of what we cannot see."],
    ["Rank", "We know which data must stay confidential longest, from a retention schedule."], ["Rank", "Systems are ranked by a written method, and weak-today items are tracked separately."], ["Rank", "The ranking has been tested against a shorter time assumption."],
    ["Verify", "Critical suppliers have given dated commitments in writing."], ["Verify", "We check supplier claims against validation lists or our own tests."], ["Verify", "Contracts require notice of algorithm changes and include updates in maintenance."],
    ["Change", "We have changed a cryptographic setting in production with a rehearsed rollback."], ["Change", "Certificates are issued and renewed without manual steps."], ["Change", "New systems must select algorithms by configuration, not in code."],
    ["Prove", "We keep before-and-after evidence that others can reproduce."], ["Prove", "Certifications are signed on the basis of a written verification record."], ["Prove", "Our work is mapped to the frameworks we report against."],
    ["Sustain", "A named person leads cryptographic change, with time and authority."], ["Sustain", "We have timed an algorithm-change drill."], ["Sustain", "We could say within a day where a flawed cryptographic library runs."]
  ];
  var SCALE = ["No", "Partly", "Mostly", "Yes, with evidence"], STEPS = ["Find", "Rank", "Verify", "Change", "Prove", "Sustain"];
  function byStep(v) { var o = {}; STEPS.forEach(function (k) { o[k] = [0, 0]; }); ITEMS.forEach(function (it, i) { o[it[0]][1] += 3; o[it[0]][0] += (v[i] || 0); }); return o; }
  function baseline(box) {
    var s = st(); s.tools.baseline = s.tools.baseline || { cur: [], snaps: [] }; var B = s.tools.baseline, out = h("div", { role: "status" });
    function draw() {
      out.textContent = ""; if (!B.snaps.length) { add(out, h("p", { class: "muted", text: "Rate all 18 statements, then save a snapshot. Save another after the course or after a quarter of work to see the change." })); return; }
      var first = B.snaps[0], last = B.snaps[B.snaps.length - 1], a = byStep(first.v), b = byStep(last.v), ta = 0, tb = 0;
      var rows = STEPS.map(function (k) { ta += a[k][0]; tb += b[k][0]; var b1 = h("div", { class: "bar slate" }), b2 = h("div", { class: "bar navy" }); b1.style.width = Math.max(2, 100 * a[k][0] / a[k][1]) + "%"; b2.style.width = Math.max(2, 100 * b[k][0] / b[k][1]) + "%"; return h("div", { class: "pace-row" }, [h("div", { class: "pace-label", text: k }), h("div", null, [h("div", { class: "pace-track" }, b1), B.snaps.length > 1 ? h("div", { class: "pace-track gap-top" }, b2) : null]), h("div", { class: "pace-val", text: a[k][0] + (B.snaps.length > 1 ? " → " + b[k][0] : "") + " / " + a[k][1] })]); });
      var weakest = STEPS.slice().sort(function (x, y) { return b[x][0] - b[y][0]; }).slice(0, 2);
      add(out, [h("h2", { text: B.snaps.length > 1 ? "Change: " + ta + " → " + tb + " of 54" : "Baseline: " + ta + " of 54" }), h("p", { class: "muted", text: "First snapshot " + first.d.slice(0, 10) + (B.snaps.length > 1 ? " (grey). Latest " + last.d.slice(0, 10) + " (blue). " + B.snaps.length + " snapshots saved." : ".") }), rows,
        h("p", null, [h("strong", { text: "Start with: " }), weakest.join(" and ") + ". The Practitioner units for those steps are where the largest gain is."]),
        h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn", onclick: function () { U.download("capability-baseline.md", "# Cryptographic capability baseline\n\n| Step | First (" + first.d.slice(0, 10) + ") | Latest (" + last.d.slice(0, 10) + ") | Of |\n|---|---|---|---|\n" + STEPS.map(function (k) { return "| " + k + " | " + a[k][0] + " | " + b[k][0] + " | " + a[k][1] + " |"; }).join("\n") + "\n| **Total** | " + ta + " | " + tb + " | 54 |\n\n## Statements, latest ratings\n\n" + ITEMS.map(function (it, i) { return "- [" + it[0] + "] " + it[1] + " **" + SCALE[last.v[i] || 0] + "**"; }).join("\n") + "\n\nSelf-assessed. Ratings of \"Yes, with evidence\" should cite the evidence in the verification record.\n", "text/markdown"); } }, "Export comparison"),
          h("button", { type: "button", class: "btn danger", onclick: function () { B.snaps = []; U.save(); draw(); } }, "Clear snapshots")])]);
    }
    add(box, [h("p", { class: "muted", text: "Eighteen statements, three for each step of the cycle. Rate your organization as it is today. Saved on this device. The scale is this program's own teaching aid, not a standard." }),
      STEPS.map(function (k) { return h("fieldset", { class: "card flat rate" }, [h("legend", null, h("strong", { text: k }))].concat(ITEMS.map(function (it, i) { if (it[0] !== k) return null; var sel = h("select", { "aria-label": it[1], onchange: function () { B.cur[i] = +sel.value; U.save(); } }, SCALE.map(function (lab, v) { return h("option", { value: String(v), selected: (B.cur[i] || 0) === v }, v + " · " + lab); })); return h("label", { class: "base-row" }, [h("span", { text: it[1] }), sel]); }))); }),
      h("div", { class: "btn-row" }, h("button", { type: "button", class: "btn primary", onclick: function () { var v = ITEMS.map(function (_, i) { return B.cur[i] || 0; }); if (B.snaps.length < 20) B.snaps.push({ d: new Date().toISOString(), v: v }); U.save(); draw(); U.announce("Snapshot saved."); } }, "Save snapshot")), out]); draw();
  }

  C.toolList.push({ id: "proving", title: "Proving Ground", blurb: "Fifteen graded tasks on real captures, certificates and scripts. Shows what you can do, by cycle step.", render: proving });
  C.toolList.push({ id: "baseline", title: "Capability Baseline", blurb: "Rate your organization on the six steps before and after, and export the measured change.", render: baseline });
  C.proving = { tasks: TASKS, norm: norm, hash: hash };
})();
