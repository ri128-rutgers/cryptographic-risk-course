/* Application shell: storage, routing, lesson rendering, checks, review, progress.
   No dependencies, no network calls, no inline script or style (strict CSP). */
(function () {
  "use strict";
  var C = window.CRM = window.CRM || {};
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- DOM helpers (never innerHTML with data) ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "css") Object.keys(v).forEach(function (p) { el.style.setProperty(p, v[p]); });
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "checked" || k === "disabled" || k === "selected" || k === "open") el[k] = !!v;
      else if (k === "value") el.value = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    add(el, kids); return el;
  }
  function add(el, kids) {
    if (kids == null) return el;
    (Array.isArray(kids) ? kids : [kids]).forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) add(el, k); else el.appendChild(typeof k === "string" || typeof k === "number" ? document.createTextNode(String(k)) : k);
    }); return el;
  }
  function s(tag, attrs, kids) { var el = document.createElementNS(SVGNS, tag); if (attrs) Object.keys(attrs).forEach(function (k) { if (k === "text") el.textContent = attrs[k]; else el.setAttribute(k, attrs[k]); }); add(el, kids); return el; }
  function safeUrl(u) { return /^https:\/\//i.test(u) || /^#\//.test(u) ? u : null; }
  function link(label, url) { var u = safeUrl(url); if (!u) return document.createTextNode(label); var ext = u.charAt(0) !== "#"; return h("a", { href: u, target: ext ? "_blank" : null, rel: ext ? "noopener noreferrer" : null }, label); }
  /* **bold**, `code`, [label](url) */
  function fmt(text) {
    var out = [], re = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g, last = 0, m;
    text = String(text);
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      if (m[1]) out.push(h("strong", { text: m[1] })); else if (m[2]) out.push(h("code", { text: m[2] })); else out.push(link(m[3], m[4]));
      last = re.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last)); return out;
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || "text/plain" }), url = URL.createObjectURL(blob), a = h("a", { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }
  function copy(text, btn) {
    function done() { if (btn) { var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = t; }, 1400); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(); }); else fallback();
    function fallback() { var ta = h("textarea", { class: "sr" }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { /* no clipboard */ } ta.remove(); }
  }
  function sha256Hex(text) {
    if (!(window.crypto && crypto.subtle)) return Promise.resolve(null);
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); });
  }
  function announce(msg) { var el = document.getElementById("live"); if (el) { el.textContent = ""; setTimeout(function () { el.textContent = msg; }, 30); } }

  /* ---------- Storage (this device only) ---------- */
  var KEY = "crm.progress.v1", mem = null;
  var blank = function () { return { v: 1, profile: { sector: "", role: "" }, done: {}, answers: {}, review: {}, notes: {}, checks: {}, tools: {}, theme: "" }; };
  function load() { if (mem) return mem; try { var raw = localStorage.getItem(KEY); mem = raw ? Object.assign(blank(), JSON.parse(raw)) : blank(); } catch (e) { mem = blank(); } return mem; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* storage unavailable; keep in memory */ } }
  var st = load();

  /* ---------- Course helpers ---------- */
  var ORDER = ["c1", "c2", "c3"];
  function course(id) { return C.courses[id]; }
  function modDone(m) { return !!(st.done[m.id] && st.done[m.id].passed); }
  function courseProgress(c) { var n = c.modules.filter(modDone).length; return { done: n, total: c.modules.length, pct: Math.round(100 * n / c.modules.length) }; }
  function sectorKey() { return C.sectors[st.profile.sector] ? st.profile.sector : "other"; }
  function reviewDue() { return Object.keys(st.review).filter(function (q) { return st.review[q] < 2; }); }
  function findQuestion(qid) { var hit = null; ORDER.forEach(function (cid) { course(cid).modules.forEach(function (m) { (m.quiz || []).forEach(function (q) { if (q.id === qid) hit = { q: q, m: m, c: course(cid) }; }); }); }); return hit; }

  /* ---------- Visual components ---------- */
  var viz = {};
  viz.twoLocks = function () {
    function lane(cls, title, body, fail) { return h("div", { class: "lane " + cls }, [h("div", { class: "lane-main" }, [h("div", { class: "lane-title", text: title }), h("div", { text: body })]), h("div", { class: "lane-fail" }, [h("span", { class: "kicker", text: "If it fails" }), h("div", { text: fail })])]); }
    return h("figure", { class: "viz" }, [h("div", { class: "lock-grid" }, [
      h("div", { class: "actor" }, [h("div", { class: "actor-title", text: "You" }), h("div", { text: "sign in to a portal" })]),
      h("div", { class: "lanes" }, [lane("lock", "Encryption: the sealed envelope", "Scrambles information on its way so only the recipient can read it.", "Private records can be read by anyone who copied them."),
        lane("seal", "Digital signature: the tamper-proof seal", "Proves the site, the update and the document are genuine.", "Fakes pass as real: a look-alike site, a forged update.")]),
      h("div", { class: "actor alt" }, [h("div", { class: "actor-title", text: "The organization" }), h("div", { text: "and every vendor behind it" })])]),
      h("figcaption", { text: "Two protections run on every connection. Both are being replaced." })]);
  };
  viz.qubits = function () {
    var pts = [["2012", 1e9, "about 1 billion"], ["2019", 2e7, "20 million"], ["2025", 1e6, "under 1 million"], ["2026", 1e5, "under 100,000"]];
    var W = 640, H = 230, x0 = 70, x1 = 600, yTop = 24, yBot = 180, g = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Estimated physical qubits needed to break RSA-2048 fell from about one billion in 2012 to under one hundred thousand in 2026" });
    function y(v) { return yBot - (Math.log10(v) - 4) / (9.4 - 4) * (yBot - yTop); }
    [1e5, 1e6, 1e7, 1e8, 1e9].forEach(function (v) { g.appendChild(s("line", { x1: x0, x2: x1, y1: y(v), y2: y(v), class: "grid" })); g.appendChild(s("text", { x: x0 - 8, y: y(v) + 4, class: "axis", "text-anchor": "end", text: "10" + ["⁵", "⁶", "⁷", "⁸", "⁹"][Math.log10(v) - 5] })); });
    var path = "", step = (x1 - x0 - 60) / (pts.length - 1);
    pts.forEach(function (p, i) { var cx = x0 + 30 + i * step, cy = y(p[1]); path += (i ? " L " : "M ") + cx + " " + cy; });
    g.appendChild(s("path", { d: path, class: "line" }));
    pts.forEach(function (p, i) { var cx = x0 + 30 + i * step, cy = y(p[1]); g.appendChild(s("circle", { cx: cx, cy: cy, r: i === pts.length - 1 ? 7 : 5, class: i === pts.length - 1 ? "dot hot" : "dot" })); g.appendChild(s("text", { x: cx, y: cy - 12, class: "lbl", "text-anchor": "middle", text: p[2] })); g.appendChild(s("text", { x: cx, y: yBot + 22, class: "axis", "text-anchor": "middle", text: p[0] })); });
    return h("figure", { class: "viz" }, [g, h("figcaption", { text: "Published estimates of physical qubits needed to break RSA-2048 (log scale). Paper estimates with differing assumptions; no machine near this size exists. Sources: Fowler and others 2012; Gidney and Ekerå 2019; Gidney 2025; Webster and others 2026." })]);
  };
  viz.hndl = function () {
    var steps = [["Harvest", "Encrypted data is copied as it travels. For now it is unreadable."], ["Hold", "Storage is cheap. The copy waits for years."], ["Decrypt", "Once the old lock can be broken, everything copied becomes readable."]], cur = 0;
    var cards = steps.map(function (t, i) { return h("button", { type: "button", class: "step-card", "aria-pressed": "false", onclick: function () { show(i); } }, [h("span", { class: "kicker", text: "Step " + (i + 1) }), h("span", { class: "step-title", text: t[0] }), h("span", { class: "step-body", text: t[1] })]); });
    function show(i) { cur = i; cards.forEach(function (c, j) { c.classList.toggle("on", j <= i); c.classList.toggle("hot", j === 2 && i === 2); c.setAttribute("aria-pressed", j === i ? "true" : "false"); }); }
    var fig = h("figure", { class: "viz" }, [h("div", { class: "step-row" }, cards), h("div", { class: "viz-actions" }, [h("button", { type: "button", class: "btn small", onclick: function () { show((cur + 1) % 3); } }, "Next step")]), h("figcaption", { text: "Nothing has to be broken today for the damage to begin." })]);
    show(0); return fig;
  };
  viz.exposure = function () {
    var v = Object.assign({ x: 15, y: 4, z: 8 }, st.tools.exposure || {});
    var barX = h("div", { class: "bar navy" }), barY = h("div", { class: "bar slate" }), barZ = h("div", { class: "bar accent" }), verdict = h("div", { class: "verdict", role: "status" });
    function slider(key, label, max) {
      var out = h("output", { text: v[key] + " years" });
      var inp = h("input", { type: "range", min: "0", max: String(max), step: "1", value: String(v[key]), "aria-label": label, oninput: function () { v[key] = +inp.value; out.textContent = v[key] + " years"; draw(); st.tools.exposure = v; save(); } });
      return h("label", { class: "slider" }, [h("span", { text: label }), inp, out]);
    }
    function draw() {
      var scale = Math.max(v.x + v.y, v.z, 1);
      barX.style.width = (100 * v.x / scale) + "%"; barY.style.width = (100 * v.y / scale) + "%"; barZ.style.width = (100 * v.z / scale) + "%";
      barX.textContent = v.x ? "Must stay private: " + v.x : ""; barY.textContent = v.y ? "Migration: " + v.y : ""; barZ.textContent = "Today's locks hold: " + v.z;
      var gap = v.x + v.y - v.z;
      verdict.className = "verdict " + (gap > 0 ? "bad" : "good");
      verdict.textContent = gap > 0 ? "Exposed: data sent today could be read about " + gap + " year" + (gap === 1 ? "" : "s") + " before it stops being sensitive." : "Covered on these assumptions, with " + (-gap) + " year" + (gap === -1 ? "" : "s") + " of margin. The third number is the one nobody knows.";
    }
    var fig = h("figure", { class: "viz" }, [h("div", { class: "sliders" }, [slider("x", "Years your data must stay private", 50), slider("y", "Years your migration will take", 15), slider("z", "Years today's encryption will hold (your assumption)", 30)]),
      h("div", { class: "bars" }, [h("div", { class: "bar-row" }, [barX, barY]), h("div", { class: "bar-row" }, [barZ])]), verdict, h("figcaption", { text: "The exposure test, after Michele Mosca's inequality. Saved on this device only." })]);
    draw(); return fig;
  };
  viz.swapmap = function () {
    var rows = [
      ["Key exchange", "RSA, Diffie-Hellman, elliptic curve", "ML-KEM (FIPS 203)", "Agrees the secret key that protects a session. Change this first: it stops harvest-now, decrypt-later for new traffic. Often deployed as a hybrid such as X25519MLKEM768 during the transition."],
      ["Signatures", "RSA, ECDSA, EdDSA", "ML-DSA (FIPS 204), SLH-DSA (FIPS 205)", "Proves origin and integrity: certificates, software updates, documents. Keys and signatures are larger, so certificates and devices need testing."],
      ["Still to come", "None", "FN-DSA (planned FIPS 206), HQC", "NIST selected both; neither standard is final. FN-DSA offers smaller signatures. HQC is a backup key-exchange method built on different mathematics."],
      ["Stays", "AES-256, SHA-2, SHA-3", "No change", "Symmetric encryption and hashing remain approved. Use 256-bit keys for long-lived data."]];
    var detail = h("div", { class: "swap-detail", role: "status" });
    var btns = rows.map(function (r, i) { return h("button", { type: "button", class: "swap-row", "aria-expanded": "false", onclick: function () { pick(i); } }, [h("span", { class: "swap-label", text: r[0] }), h("span", { class: "swap-old" + (i < 2 ? " strike" : ""), text: r[1] }), h("span", { class: "swap-arrow", "aria-hidden": "true", text: "›" }), h("span", { class: "swap-new", text: r[2] })]); });
    function pick(i) { btns.forEach(function (b, j) { b.classList.toggle("on", i === j); b.setAttribute("aria-expanded", i === j ? "true" : "false"); }); detail.textContent = rows[i][3]; }
    var fig = h("figure", { class: "viz" }, [h("div", { class: "swap" }, btns), detail, h("figcaption", { text: "What replaces what. Select a row for detail." })]); pick(0); return fig;
  };
  viz.pace = function () {
    function row(label, pct, val, cls) { var bar = h("div", { class: "bar " + cls }); bar.style.width = pct + "%"; return h("div", { class: "pace-row" }, [h("div", { class: "pace-label", text: label }), h("div", { class: "pace-track" }, bar), h("div", { class: "pace-val", text: val })]); }
    return h("figure", { class: "viz" }, [row("SHA-1 retirement, 2005 to 2017", 100, "about 12 years", "navy"), row("This change, 2026 order to 2030", 38, "about 4.5 years", "accent"), row("The next change", 12, "short notice", "dashed"),
      h("figcaption", { text: "Each cryptographic change arrives faster than the last, which is why agility is the lasting skill." })]);
  };

  /* ---------- Lesson blocks ---------- */
  function stdChips(ids) { return h("div", { class: "chips" }, ids.map(function (id) { var x = C.standards[id]; return x ? h("a", { class: "chip", href: x.u, target: "_blank", rel: "noopener noreferrer", title: x.t + ". " + x.k }, [h("strong", { text: x.n }), " ", h("span", { text: x.d })]) : null; })); }
  function sectorBlock() {
    var wrap = h("div", { class: "sector" });
    function draw() {
      wrap.textContent = ""; var key = sectorKey(), sec = C.sectors[key];
      var sel = h("select", { "aria-label": "Your sector", onchange: function () { st.profile.sector = sel.value; save(); draw(); } }, Object.keys(C.sectors).map(function (k) { return h("option", { value: k, selected: k === key }, C.sectors[k].name); }));
      add(wrap, [h("div", { class: "sector-head" }, [h("span", { class: "kicker", text: "In your sector" }), sel]),
        h("p", { class: "muted", text: "Data at stake: " + sec.data + "." }),
        h("div", { class: "table-wrap" }, h("table", null, [h("thead", null, h("tr", null, ["Rule", "Status", "What it requires", "Who answers for it"].map(function (t) { return h("th", { scope: "col", text: t }); }))),
          h("tbody", null, sec.items.map(function (it) { var sd = it.std && C.standards[it.std]; return h("tr", null, [h("td", null, sd ? link(it.rule, sd.u) : it.rule), h("td", { text: it.status }), h("td", { text: it.req }), h("td", { text: it.who })]); }))])),
        h("p", { class: "muted small", text: "General information, reviewed " + C.reviewed + ". Confirm what applies to you with counsel." })]);
    }
    draw(); return wrap;
  }
  function reflectBlock(b) {
    var ta = h("textarea", { rows: "3", "aria-label": b.prompt, oninput: function () { st.notes[b.id] = ta.value.slice(0, 4000); save(); } }); ta.value = st.notes[b.id] || "";
    return h("div", { class: "reflect" }, [h("div", { class: "kicker", text: "Apply it" }), h("p", { text: b.prompt }), ta, h("p", { class: "muted small", text: "Saved on this device only." })]);
  }
  function deliverableBlock(b) {
    var items = b.items.map(function (t, i) { var id = b.id + "." + i; var cb = h("input", { type: "checkbox", id: id, checked: !!st.checks[id], onchange: function () { st.checks[id] = cb.checked; save(); } }); return h("li", null, [cb, h("label", { for: id }, fmt(t))]); });
    var md = "# " + b.title + "\n\nDate: \nPrepared by: \n\n" + b.items.map(function (t) { return "## " + t.replace(/\*\*/g, "") + "\n\n\n"; }).join("") + "## Evidence cited\n\n\n## Limits and unknowns\n\n";
    return h("div", { class: "deliverable" }, [h("div", { class: "kicker", text: "Work product" }), h("h3", { text: b.title }), h("ul", { class: "checklist" }, items), h("button", { type: "button", class: "btn small", onclick: function () { download(b.id + "-template.md", md, "text/markdown"); } }, "Download template")]);
  }
  function renderBlock(b) {
    if (b.p) return h("p", null, fmt(b.p));
    if (b.h) return h("h3", { text: b.h });
    if (b.list) return h("ul", null, b.list.map(function (t) { return h("li", null, fmt(t)); }));
    if (b.steps) return h("ol", { class: "steps" }, b.steps.map(function (t) { return h("li", null, fmt(t)); }));
    if (b.callout) return h("aside", { class: "callout " + b.callout.kind }, [h("div", { class: "callout-title", text: b.callout.title }), h("div", null, fmt(b.callout.text))]);
    if (b.code) { var pre = h("pre", { tabindex: "0" }, h("code", { text: b.code.text })); return h("figure", { class: "code" }, [h("figcaption", null, [h("span", { text: b.code.caption }), h("button", { type: "button", class: "btn tiny", onclick: function (e) { copy(b.code.text, e.currentTarget); } }, "Copy")]), pre]); }
    if (b.table) return h("div", { class: "table-wrap" }, h("table", null, [h("thead", null, h("tr", null, b.table.head.map(function (t) { return h("th", { scope: "col", text: t }); }))), h("tbody", null, b.table.rows.map(function (r) { return h("tr", null, r.map(function (c) { return h("td", null, fmt(c)); })); }))]));
    if (b.std) return stdChips(b.std);
    if (b.tool) return h("p", null, h("a", { class: "btn", href: "#/tools/" + b.tool.id }, b.tool.label));
    if (b.viz && viz[b.viz]) return viz[b.viz]();
    if (b.sector) return sectorBlock();
    if (b.reflect) return reflectBlock(b.reflect);
    if (b.deliverable) return deliverableBlock(b.deliverable);
    if (b.details) return h("details", { class: "more" }, [h("summary", { text: b.details.summary }), h("div", { class: "more-body" }, b.details.blocks.map(renderBlock))]);
    if (b.download) return h("p", { class: "dl" }, [h("a", { class: "btn small", href: b.download.file, download: true }, "Download: " + b.download.label), b.download.note ? h("span", { class: "muted small", text: " " + b.download.note }) : null]);
    if (b.reading) return h("div", { class: "reading" }, [h("div", { class: "kicker", text: "Assigned reading" }), h("div", { class: "table-wrap" }, h("table", null, [h("thead", null, h("tr", null, ["Source", "Read", "Read it to answer"].map(function (t) { return h("th", { scope: "col", text: t }); }))), h("tbody", null, b.reading.map(function (r) { var x = C.standards[r.id] || (C.refs && C.refs[r.id]); return h("tr", null, [h("td", null, x ? link(x.n, x.u) : r.id), h("td", { text: r.read }), h("td", { text: r.q })]); }))]))]);
    if (b.refs) return h("div", { class: "refs" }, [h("div", { class: "kicker", text: "Sources for this section" }), h("ul", null, b.refs.map(function (id) { var x = C.refs && C.refs[id]; return x ? h("li", null, [x.a + " (" + x.y + "). ", link(x.t, x.u), ". " + x.v + (x.peer ? "" : " (not peer-reviewed)")]) : null; }))]);
    if (b.output) return h("figure", { class: "code out" }, [h("figcaption", null, h("span", { text: b.output.caption })), h("pre", { tabindex: "0" }, h("code", { text: b.output.text }))]);
    return null;
  }

  /* ---------- Checks ---------- */
  function questionEl(q, name, onAnswer) {
    var fb = h("div", { class: "feedback", role: "status" });
    var opts = q.o.map(function (t, i) { var id = name + "-" + i; return h("label", { class: "opt", for: id }, [h("input", { type: "radio", name: name, id: id, value: String(i), checked: st.answers[q.id] === i, onchange: function () { st.answers[q.id] = i; save(); } }), h("span", { text: t })]); });
    var fs = h("fieldset", { class: "question" }, [h("legend", { text: q.q }), opts, fb]);
    fs.grade = function () {
      var sel = fs.querySelector("input:checked"); if (!sel) { fb.className = "feedback warn"; fb.textContent = "Choose an answer."; return null; }
      var okAns = +sel.value === q.a; fb.className = "feedback " + (okAns ? "good" : "bad"); fb.textContent = (okAns ? "Correct. " : "Not quite. ") + q.why;
      opts.forEach(function (o, i) { o.classList.toggle("right", i === q.a); o.classList.toggle("wrong", i === +sel.value && !okAns); });
      if (onAnswer) onAnswer(okAns); return okAns;
    };
    return fs;
  }
  function quizBlock(c, m, after) {
    var pool = m.quiz.slice();
    if (m.draw && m.draw < pool.length) { for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t; } pool = pool.slice(0, m.draw); pool.forEach(function (q) { delete st.answers[q.id]; }); }
    var qs = pool.map(function (q, i) { return questionEl(q, m.id + "q" + i); }), result = h("div", { class: "result", role: "status" });
    var btn = h("button", { type: "button", class: "btn primary", onclick: function () {
      var graded = qs.map(function (el) { return el.grade(); }); if (graded.indexOf(null) >= 0) { result.textContent = "Answer every question, then check again."; return; }
      var right = graded.filter(Boolean).length, pct = Math.round(100 * right / qs.length), passed = pct >= c.pass;
      pool.forEach(function (q, i) { if (!graded[i]) st.review[q.id] = 0; else if (st.review[q.id] != null && st.review[q.id] < 2) st.review[q.id]++; });
      var prev = st.done[m.id]; st.done[m.id] = { score: Math.max(pct, prev ? prev.score : 0), passed: passed || !!(prev && prev.passed), at: new Date().toISOString() }; save();
      result.className = "result " + (passed ? "good" : "bad"); result.textContent = right + " of " + qs.length + " correct (" + pct + "%). " + (passed ? "Module complete." : "Pass mark is " + c.pass + "%. Review the explanations and try again; missed questions are added to your review list.");
      announce(result.textContent); if (after) after();
    } }, "Check answers");
    return h("section", { class: "quiz", "aria-labelledby": m.id + "-check" }, [h("h3", { id: m.id + "-check", text: m.draw ? "Assessment: " + m.draw + " questions drawn from a bank of " + m.quiz.length : "Check your understanding" }), qs, h("div", { class: "quiz-actions" }, [btn, result])]);
  }

  /* ---------- Views ---------- */
  var main = function () { return document.getElementById("main"); };
  var CFG = C.config || { programName: "Cryptographic Risk and Agility", credentials: {} };
  function setTitle(t) { document.title = (t ? t + " · " : "") + CFG.programName; }
  function ring(pct) { var r = 20, c = 2 * Math.PI * r; return s("svg", { viewBox: "0 0 48 48", class: "ring", role: "img", "aria-label": pct + " percent complete" }, [s("circle", { cx: 24, cy: 24, r: r, class: "ring-bg" }), s("circle", { cx: 24, cy: 24, r: r, class: "ring-fg", "stroke-dasharray": c, "stroke-dashoffset": c * (1 - pct / 100), transform: "rotate(-90 24 24)" }), s("text", { x: 24, y: 28, "text-anchor": "middle", class: "ring-txt", text: pct + "%" })]); }
  function nextModule(c) { for (var i = 0; i < c.modules.length; i++) if (!modDone(c.modules[i])) return i; return 0; }
  function courseCard(c) {
    var p = courseProgress(c), nm = nextModule(c);
    return h("article", { class: "card course tier" + c.tier }, [h("div", { class: "card-top" }, [h("div", null, [h("div", { class: "kicker", text: "Tier " + c.tier }), h("h3", { text: c.title })]), ring(p.pct)]),
      h("p", { text: c.tagline }), h("dl", { class: "meta" }, [h("dt", { text: "For" }), h("dd", { text: c.audience }), h("dt", { text: "Time" }), h("dd", { text: c.time }), h("dt", { text: "Credential" }), h("dd", { text: (CFG.credentials && CFG.credentials[c.id]) || c.badge })]),
      h("div", { class: "card-actions" }, [h("a", { class: "btn primary", href: "#/course/" + c.id + "/" + nm }, p.done ? (p.done === p.total ? "Review" : "Continue") : "Start"), h("a", { class: "btn", href: "#/course/" + c.id }, "Outline")])]);
  }
  var CYCLE = [["Find", "Where cryptography is used, across the whole footprint"], ["Rank", "By data lifetime, exposure, role and who controls the change"], ["Verify", "Turn supplier and internal claims into evidence"], ["Change", "By pattern, with a tested rollback"], ["Prove", "Before-and-after evidence others can repeat"], ["Sustain", "Owner, cadence, drills and triggers"]];
  function cycleStrip() { return h("ol", { class: "cycle", "aria-label": "The capability cycle" }, CYCLE.map(function (c, i) { return h("li", null, [h("span", { class: "cycle-n", text: String(i + 1) }), h("strong", { text: c[0] }), h("span", { text: c[1] })]); })); }
  var ROLES = { buyer: ["I buy, approve or manage technology", "c1"], doer: ["I carry out or audit the technical work", "c2"], board: ["I am a director or an officer who signs", "c3"] };
  function viewHome() {
    setTitle("");
    var rec = h("div", { class: "rec", role: "status" });
    function drawRec() { rec.textContent = ""; var r = ROLES[st.profile.role]; if (!r) return; var c = course(r[1]); add(rec, [h("span", { text: "Recommended start: " }), h("a", { href: "#/course/" + c.id + "/" + nextModule(c) }, c.title), h("span", { text: " · examples will use " + C.sectors[sectorKey()].caseName + "." })]); }
    var secSel = h("select", { id: "p-sector", onchange: function () { st.profile.sector = secSel.value; save(); drawRec(); } }, [h("option", { value: "" }, "Choose a sector")].concat(Object.keys(C.sectors).map(function (k) { return h("option", { value: k, selected: st.profile.sector === k }, C.sectors[k].name); })));
    var roleSel = h("select", { id: "p-role", onchange: function () { st.profile.role = roleSel.value; save(); drawRec(); } }, [h("option", { value: "" }, "Choose a role")].concat(Object.keys(ROLES).map(function (k) { return h("option", { value: k, selected: st.profile.role === k }, ROLES[k][0]); })));
    var due = reviewDue().length;
    var toolCards = C.toolList.map(function (t) { return h("a", { class: "card tool", href: "#/tools/" + t.id }, [h("h3", { text: t.title }), h("p", { text: t.blurb })]); });
    add(main(), [
      h("section", { class: "hero" }, [h("div", { class: "kicker", text: (CFG.provider ? CFG.provider + " · " : "") + "Three courses · six tools · one capability" }), h("h1", { text: CFG.programName }), CFG.programSubtitle ? h("p", { class: "subtitle", text: CFG.programSubtitle }) : null,
        h("p", { class: "lead", text: CFG.lead }), cycleStrip(),
        h("div", { class: "tailor" }, [h("label", { for: "p-sector" }, ["Sector", secSel]), h("label", { for: "p-role" }, ["Role", roleSel])]), rec,
        due ? h("p", null, h("a", { class: "btn", href: "#/review" }, due + " question" + (due === 1 ? "" : "s") + " to review")) : null]),
      h("section", { "aria-labelledby": "courses-h" }, [h("h2", { id: "courses-h", text: "Courses" }), h("div", { class: "grid three" }, ORDER.map(function (id) { return courseCard(course(id)); }))]),
      h("section", { "aria-labelledby": "tools-h" }, [h("h2", { id: "tools-h", text: "Tools" }), h("p", { class: "muted", text: "Each tool runs in your browser. Nothing you enter leaves this device." }), h("div", { class: "grid three" }, toolCards)]),
      h("section", { "aria-labelledby": "how-h" }, [h("h2", { id: "how-h", text: "How it is taught" }), h("div", { class: "grid four" }, [["Do, then read", "Every module has a lab or exercise with real tools and real output."], ["Your sector, your case", "Examples, mandates and cases follow the sector you choose."], ["Retrieval and review", "Short checks with explanations; missed questions return until answered right twice."], ["Work you keep", "Each course ends in documents you can use at work and reuse with auditors and customers."]].map(function (x) { return h("div", { class: "card flat" }, [h("h3", { text: x[0] }), h("p", { text: x[1] })]); }))])]);
    drawRec();
  }
  function viewCourse(id) {
    var c = course(id); if (!c) return viewNotFound(); setTitle(c.title); var p = courseProgress(c);
    add(main(), [h("nav", { class: "crumbs", "aria-label": "Breadcrumb" }, [h("a", { href: "#/" }, "Courses"), " / ", c.title]),
      h("header", { class: "page-head" }, [h("div", null, [h("div", { class: "kicker", text: "Tier " + c.tier + " · " + c.time }), h("h1", { text: c.title }), h("p", { class: "lead", text: c.tagline })]), ring(p.pct)]),
      h("div", { class: "grid two" }, [h("div", { class: "card flat" }, [h("h2", { text: "You will be able to" }), h("ul", null, c.outcomes.map(function (o) { return h("li", { text: o }); }))]),
        h("div", { class: "card flat" }, [h("h2", { text: "Who it is for" }), h("p", { text: c.audience }), h("h2", { text: "Assessment and credential" }), h("p", { text: c.assessment }), h("p", { class: "muted", text: ((CFG.credentials && CFG.credentials[c.id]) || c.badge) + ". " + ((CFG.credentials && CFG.credentials.issuerNote) || "") })])]),
      h("h2", { text: "Modules" }), h("ol", { class: "modlist" }, c.modules.map(function (m, i) { var d = st.done[m.id]; return h("li", null, h("a", { href: "#/course/" + c.id + "/" + i, class: modDone(m) ? "done" : "" }, [h("span", { class: "mod-title", text: m.title }), h("span", { class: "mod-meta", text: (m.mins >= 120 ? Math.round(m.mins / 60) + " hours" : m.mins + " min") + (d ? " · best " + d.score + "%" : "") + (modDone(m) ? " · complete" : "") })])); }))]);
  }
  function viewModule(id, idx) {
    var c = course(id), m = c && c.modules[idx]; if (!m) return viewNotFound(); setTitle(m.title);
    var side = h("nav", { class: "side", "aria-label": c.title + " modules" }, [h("a", { class: "side-head", href: "#/course/" + c.id }, c.title), h("ol", null, c.modules.map(function (mm, i) { return h("li", null, h("a", { href: "#/course/" + c.id + "/" + i, "aria-current": i === idx ? "page" : null, class: modDone(mm) ? "done" : "" }, mm.title)); }))]);
    var nav = h("div", { class: "pager" }, [idx > 0 ? h("a", { class: "btn", href: "#/course/" + c.id + "/" + (idx - 1) }, "Previous") : h("span"), idx < c.modules.length - 1 ? h("a", { class: "btn primary", href: "#/course/" + c.id + "/" + (idx + 1) }, "Next module") : h("a", { class: "btn primary", href: "#/progress" }, "See your progress")]);
    var body = h("article", { class: "lesson" }, [h("nav", { class: "crumbs", "aria-label": "Breadcrumb" }, [h("a", { href: "#/" }, "Courses"), " / ", h("a", { href: "#/course/" + c.id }, c.title), " / ", m.title]),
      h("div", { class: "kicker", text: (m.mins >= 120 ? "About " + Math.round(m.mins / 60) + " hours" : m.mins + " minutes") + (modDone(m) ? " · complete" : "") }), h("h1", { text: m.title }), m.blocks.map(renderBlock), m.quiz && m.quiz.length ? quizBlock(c, m, function () { side.querySelectorAll("a")[idx + 1].classList.toggle("done", modDone(m)); }) : null, nav]);
    add(main(), h("div", { class: "with-side" }, [side, body]));
  }
  function viewStandards() {
    setTitle("Standards");
    var q = h("input", { type: "search", placeholder: "Filter standards", "aria-label": "Filter standards", oninput: draw }), list = h("div", { class: "grid two" }), toolsEl = h("div", { class: "table-wrap" });
    function draw() { list.textContent = ""; var f = q.value.toLowerCase(); Object.keys(C.standards).forEach(function (k) { var x = C.standards[k]; if (f && (x.n + x.t + x.o + x.k).toLowerCase().indexOf(f) < 0) return; list.appendChild(h("div", { class: "card flat std" }, [h("div", { class: "kicker", text: x.o + " · " + x.d }), h("h3", null, link(x.n, x.u)), h("p", { class: "std-title", text: x.t }), h("p", { text: x.k })])); }); }
    add(toolsEl, h("table", null, [h("thead", null, h("tr", null, ["Tool", "Use it to", "Covers"].map(function (t) { return h("th", { scope: "col", text: t }); }))), h("tbody", null, C.tools.map(function (t) { return h("tr", null, [h("td", null, link(t.n, t.u)), h("td", { text: t.use }), h("td", { text: t.scope })]); }))]));
    add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Standards and tools" }), h("p", { class: "lead", text: "The authoritative sources this program is built on, and the open tools used in the labs. Reviewed " + C.reviewed + "." })])), q, list, h("h2", { text: "Open tools used in the labs" }), toolsEl, h("h2", { text: "Research and practitioner references" }), h("p", { class: "muted", text: "Cited in the lessons. Items marked as not peer-reviewed are preprints, reports or practitioner write-ups." }), h("ul", { class: "reflist" }, Object.keys(C.refs || {}).map(function (k) { var x = C.refs[k]; return h("li", null, [x.a + " (" + x.y + "). ", link(x.t, x.u), ". " + x.v + (x.peer ? "." : " (not peer-reviewed).")]); }))]); draw();
  }
  function viewTools(id) {
    if (!id) { setTitle("Tools"); return add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Tools" }), h("p", { class: "lead", text: "Discovery, mapping, migration and oversight tools. Everything runs in your browser; nothing is uploaded." })])), h("div", { class: "grid three" }, C.toolList.map(function (t) { return h("a", { class: "card tool", href: "#/tools/" + t.id }, [h("h3", { text: t.title }), h("p", { text: t.blurb })]); }))]); }
    var t = C.toolList.filter(function (x) { return x.id === id; })[0]; if (!t) return viewNotFound(); setTitle(t.title);
    var box = h("div", { class: "tool-body" });
    add(main(), [h("nav", { class: "crumbs", "aria-label": "Breadcrumb" }, [h("a", { href: "#/tools" }, "Tools"), " / ", t.title]), h("header", { class: "page-head" }, h("div", null, [h("h1", { text: t.title }), h("p", { class: "lead", text: t.blurb })])), box]); t.render(box);
  }
  function viewReview() {
    setTitle("Review"); var due = reviewDue();
    add(main(), h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Review" }), h("p", { class: "lead", text: due.length ? "Questions you missed come back here until you answer each correctly twice." : "Nothing to review. Questions you miss in any module will appear here." })])));
    due.slice(0, 10).forEach(function (qid, i) { var hit = findQuestion(qid); if (!hit) { delete st.review[qid]; save(); return; } delete st.answers[qid];
      var el = questionEl(hit.q, "rev" + i, function (okAns) { st.review[qid] = okAns ? (st.review[qid] || 0) + 1 : 0; save(); }); var btn = h("button", { type: "button", class: "btn", onclick: function () { if (el.grade() !== null) btn.disabled = true; } }, "Check");
      add(main(), h("div", { class: "card flat" }, [h("div", { class: "kicker", text: hit.c.title + " · " + hit.m.title }), el, btn])); });
  }
  function viewProgress() {
    setTitle("Progress");
    var rec = h("pre", { class: "record", tabindex: "0" });
    function record() { var r = { generated: new Date().toISOString(), profile: st.profile, courses: ORDER.map(function (id) { var c = course(id); return { course: c.title, modules: c.modules.map(function (m) { var d = st.done[m.id]; return { module: m.title, complete: modDone(m), bestScore: d ? d.score : null, completedAt: d ? d.at : null }; }) }; }) }; return JSON.stringify(r, null, 2); }
    var fp = h("p", { class: "muted small" });
    var imp = h("input", { type: "file", accept: "application/json,.json", class: "sr", id: "imp", onchange: function () { var f = imp.files[0]; if (!f || f.size > 2e6) return; var rd = new FileReader(); rd.onload = function () { try { var d = JSON.parse(rd.result); if (d && d.v === 1 && typeof d.done === "object") { mem = Object.assign(blank(), d); st = mem; save(); route(); } else announce("That file is not a progress export."); } catch (e) { announce("That file could not be read."); } }; rd.readAsText(f); } });
    add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Your progress" }), h("p", { class: "lead", text: "Stored in this browser on this device. Export it to keep a copy or move to another device." })])),
      h("div", { class: "grid three" }, ORDER.map(function (id) { var c = course(id), p = courseProgress(c); return h("div", { class: "card flat" }, [h("div", { class: "card-top" }, [h("h3", { text: c.title }), ring(p.pct)]), h("p", { text: p.done + " of " + p.total + " modules complete" }), h("ul", { class: "ticks" }, c.modules.map(function (m) { return h("li", { class: modDone(m) ? "done" : "", text: m.title }); }))]); })),
      h("h2", { text: "Completion record" }), h("p", { class: "muted", text: "A plain record of what you completed, with a SHA-256 fingerprint. Give it to your instructor with your work products. It is a self-reported record, not a credential." }), rec, fp,
      h("div", { class: "btn-row" }, [h("button", { type: "button", class: "btn", onclick: function () { download("completion-record.json", rec.textContent, "application/json"); } }, "Download record"),
        h("button", { type: "button", class: "btn", onclick: function () { download("crm-progress.json", JSON.stringify(st), "application/json"); } }, "Export all progress"), h("label", { class: "btn", for: "imp" }, "Import progress"), imp,
        h("button", { type: "button", class: "btn danger", onclick: function (e) { var b = e.currentTarget; if (b.dataset.sure) { mem = blank(); st = mem; save(); route(); } else { b.dataset.sure = "1"; b.textContent = "Select again to erase everything"; } } }, "Reset")])]);
    rec.textContent = record(); sha256Hex(rec.textContent).then(function (hex) { fp.textContent = hex ? "SHA-256: " + hex : "Fingerprint unavailable in this browser context."; });
  }
  function viewAbout() {
    setTitle("About");
    add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "About this program" })])),
      h("div", { class: "card flat" }, [h("h2", { text: "What this program teaches" }), h("p", { text: "Cryptography is not installed once. Algorithms are deprecated, libraries are found flawed, certificate lifetimes shrink, regulators move dates, and new attacks arrive. The program teaches one repeatable cycle for all of these and runs it in full on the largest current case, the move to post-quantum standards, then again on two different triggers so that the method, not the case, is what stays with you." }), cycleStrip()]),
      h("div", { class: "card flat" }, [h("h2", { text: "Design principles" }), h("ul", null, ["**Evidence is reusable.** One verified record should answer many requesters.", "**One clear document beats a platform.** If a single page answers the question, stop there.", "**An attestation is a claim to test.** No single statement settles a supply chain.", "**Build a capability, not a project.** Cryptography will change again.", "**Built for the person in the middle.** The migration lead who sits between specialists and signers.", "**Standard building blocks only.** Public standards, public guidance, open-source tools. No vendor products are used or recommended."].map(function (t) { return h("li", null, fmt(t)); }))]),
      h("div", { class: "card flat" }, [h("h2", { text: "Privacy and security" }), h("ul", null, ["No accounts, cookies, analytics or third-party scripts.", "No network requests after the page loads. Tools run locally; nothing you paste is uploaded.", "Progress is stored in this browser only and can be exported or erased on the Progress page.", "A strict content security policy blocks inline script and outside resources.", "Do not paste private keys, passwords or regulated data into any tool. Certificates and scan output are enough."].map(function (t) { return h("li", { text: t }); }))]),
      h("div", { class: "card flat" }, [h("h2", { text: "Sources and currency" }), h("p", null, fmt("Content was reviewed on " + C.reviewed + " against the sources on the [Standards](#/standards) page. Standards and rules change; check the source before relying on a date. This is educational material, not legal advice."))])]);
  }
  function viewValue() {
    setTitle("What you leave with");
    add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Seven hard problems, and what you leave with" }), h("p", { class: "lead", text: "Each row is a problem that stalls organizations, the document or capability this program leaves behind, and how anyone can check that it is real." })])),
      h("div", { class: "value-grid" }, (C.value || []).map(function (v, i) { return h("article", { class: "card flat value-card" }, [h("div", null, [h("div", { class: "kicker", text: "Problem " + (i + 1) }), h("h3", { text: v.problem }), h("p", { class: "muted", text: v.why })]), h("div", null, [h("div", { class: "kicker", text: "You leave with" }), h("p", { text: v.leave }), h("p", null, h("a", { class: "btn small", href: "#/tools/" + v.tool }, "Open the tool"))]), h("div", null, [h("div", { class: "kicker", text: "How to check" }), h("p", { text: v.proof })])]); })),
      h("p", { class: "muted", text: "No training removes a risk by itself. What these give you is the evidence, the plan and the practiced ability; the organization still has to fund and carry out the changes." })]);
  }
  function viewCredentials() {
    setTitle("Credentials");
    var P = (st.tools.proving || { done: {} }), pts = 0; ((C.proving && C.proving.tasks) || []).forEach(function (t) { if (P.done && P.done[t.id]) pts += t.pts; });
    function checks(prefixes) { var n = 0, d = 0; Object.keys(st.checks).forEach(function (k) { if (prefixes.some(function (p) { return k.indexOf(p) === 0; })) { n++; if (st.checks[k]) d++; } }); return [d, n]; }
    function row(ok, text) { return h("li", { class: ok ? "done" : "", text: text }); }
    function card(c, extra) { var p = courseProgress(c), fin = c.modules[c.modules.length - 1], fd = st.done[fin.id]; return h("div", { class: "card flat" }, [h("div", { class: "kicker", text: "Offered now" }), h("h3", { text: (CFG.credentials && CFG.credentials[c.id]) || c.badge }), h("ul", { class: "ticks" }, [row(p.done === p.total, "All units complete (" + p.done + " of " + p.total + ")"), row(!!(fd && fd.passed), "Final assessment at " + c.pass + " percent" + (fd ? " (best " + fd.score + "%)" : ""))].concat(extra)), h("p", { class: "muted small", text: "Shown from progress on this device. Your provider checks the evidence and issues the certificate." })]); }
    var w2 = checks(["c2d", "c2k", "c2cap"]);
    var stages = [["0", "Certificate program", "Offered now", "Three certificates of completion, issued by the provider after assessment."], ["1", "Assessed certificate", "Next", "Independent assessor; final drawn from a private question bank."], ["2", "Certification design", "Planned", "Job-task analysis with practitioners; exam specification; governance."], ["3", "Pilot certification", "Planned", "Proctored exam; item analysis; passing standard set by a recognised method."], ["4", "Operating certification", "Planned", "Open enrollment; three-year renewal; public register."], ["5", "Accreditation", "Optional", "Assessment of the scheme against ISO/IEC 17024."]];
    add(main(), [h("header", { class: "page-head" }, h("div", null, [h("h1", { text: "Credentials" }), h("p", { class: "lead", text: "Today the program awards certificates of completion. A professional certification is planned as a separate, independently assessed track; it is not yet offered." })])),
      h("h2", { text: "Certificates of completion" }),
      h("div", { class: "grid three" }, [card(course("c1"), [row(!!(st.notes.c1ws1 && st.notes.c1ws6), "Workshop action note written")]),
        card(course("c2"), [row(w2[1] > 0 && w2[0] === w2[1], "Work product checklists ticked (" + w2[0] + " of " + (w2[1] || "all") + " items opened so far)"), row(pts >= 100, "Proving Ground at 100 of 125 points (now " + pts + ")"), row(false, "Work products and capstone graded by an instructor")]),
        card(course("c3"), [row(false, "Facilitated session attended"), row(false, "Board decision record completed")])]),
      h("p", null, [h("a", { class: "btn", href: "#/progress" }, "Download your completion record"), " ", h("a", { class: "btn", href: "#/tools/proving" }, "Open the Proving Ground")]),
      h("div", { class: "card flat" }, [h("h2", { text: "Certificate or certification?" }), h("div", { class: "table-wrap" }, h("table", null, [h("thead", null, h("tr", null, ["", "Certificate of completion (now)", "Certification (planned)"].map(function (t) { return h("th", { scope: "col", text: t }); }))), h("tbody", null, [["Says", "You completed defined training and met its assessment", "You meet a standard of competence, whoever trained you"], ["Assessed by", "The training provider", "Assessors independent of training, with a proctored exam"], ["Standard set by", "The course design", "A job-task analysis and a practitioner panel"], ["Lapses", "No; it is dated", "Yes; renewed on a cycle"], ["How to describe it", "\"Completed the ... program\"", "\"Certified\", once it exists"]].map(function (r) { return h("tr", null, r.map(function (c, i) { return h(i ? "td" : "th", i ? null : { scope: "row" }, c); })); }))]))]),
      h("h2", { text: "Pathway to certification" }),
      h("ol", { class: "pathway" }, stages.map(function (s2) { return h("li", { class: s2[2] === "Offered now" ? "now" : "" }, [h("span", { class: "cycle-n", text: "Stage " + s2[0] + " · " + s2[2] }), h("strong", { text: s2[1] }), h("span", { text: s2[3] })]); })),
      h("p", { class: "muted", text: "Certificate holders are intended to be eligible to sit the certification exam without further training, and to submit their capstone for independent re-marking as the performance component. This is a plan, not a commitment, until the certification opens." })]);
  }
  function viewNotFound() { setTitle("Not found"); add(main(), [h("h1", { text: "Page not found" }), h("p", null, h("a", { href: "#/" }, "Back to courses"))]); }

  /* ---------- Router ---------- */
  function route() {
    var parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean), m = main(); m.textContent = "";
    if (!parts.length) viewHome();
    else if (parts[0] === "course" && parts.length === 2) viewCourse(parts[1]);
    else if (parts[0] === "course" && parts.length === 3 && /^\d+$/.test(parts[2])) viewModule(parts[1], +parts[2]);
    else if (parts[0] === "tools") viewTools(parts[1]);
    else if (parts[0] === "standards") viewStandards();
    else if (parts[0] === "review") viewReview();
    else if (parts[0] === "progress") viewProgress();
    else if (parts[0] === "value") viewValue();
    else if (parts[0] === "credentials") viewCredentials();
    else if (parts[0] === "about") viewAbout();
    else viewNotFound();
    document.querySelectorAll(".topnav a").forEach(function (a) { var on = a.getAttribute("href") === "#/" + (parts[0] === "course" ? "" : parts[0] || ""); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    window.scrollTo(0, 0); m.focus({ preventScroll: true });
  }
  function applyTheme() { var t = st.theme; document.documentElement.classList.toggle("dark", t === "dark" || (!t && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches)); }
  C.ui = { h: h, s: s, add: add, fmt: fmt, link: link, download: download, copy: copy, sha256Hex: sha256Hex, announce: announce, state: function () { return st; }, save: save, sectorKey: sectorKey, viz: viz };
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    var tb = document.getElementById("theme"); if (tb) tb.addEventListener("click", function () { var dark = document.documentElement.classList.contains("dark"); st.theme = dark ? "light" : "dark"; save(); applyTheme(); tb.setAttribute("aria-pressed", String(!dark)); });
    var foot = document.getElementById("reviewed"); if (foot) foot.textContent = C.reviewed;
    var br = document.getElementById("brand"); if (br) br.textContent = CFG.shortName || CFG.programName;
    var pv = document.getElementById("provider"); if (pv) pv.textContent = [CFG.provider, CFG.providerNote, (CFG.editions && CFG.editions[CFG.edition] || {}).label].filter(Boolean).join(" · ") + " · ";
    if (/^#[0-9a-fA-F]{6}$/.test(CFG.accent || "")) { document.documentElement.style.setProperty("--accent", CFG.accent); document.documentElement.style.setProperty("--accent-ink", CFG.accent); }
    window.addEventListener("hashchange", route); route();
  });
})();
