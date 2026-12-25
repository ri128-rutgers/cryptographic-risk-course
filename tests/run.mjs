// Run with: node tests/run.mjs
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const A = require(join(root, "assets/js/analyzer.js"));
let pass = 0, fail = 0;
function ok(cond, msg) { if (cond) pass++; else { fail++; console.error("FAIL: " + msg); } }
const sd = join(root, "labs/sample-data");
const cert = f => A.parsePem(readFileSync(join(sd, f), "utf8"))[0];
let c = cert("portal-rsa2048-sha256.pem");
ok(c.keyName === "RSA-2048" && c.status === "qv", "RSA-2048 is plan-to-replace: " + JSON.stringify([c.keyName, c.status]));
ok(/portal\.lab\.example/.test(c.name), "subject CN parsed");
c = cert("legacy-rsa1024-sha1.pem");
ok(c.keyName === "RSA-1024" && c.status === "weak", "RSA-1024/SHA-1 is fix-now: " + JSON.stringify([c.keyName, c.status]));
c = cert("api-ecdsa-p256.pem");
ok(c.keyName === "ECDSA P-256" && c.status === "qv", "P-256 parsed: " + c.keyName);
c = cert("ca-ecdsa-p384.pem");
ok(c.keyName === "ECDSA P-384" && c.cert.sigAlg === "ecdsa-with-SHA384", "P-384 parsed: " + c.keyName + " " + c.cert.sigAlg);
c = cert("ssh-gw-ed25519.pem");
ok(c.keyName === "Ed25519" && c.status === "qv", "Ed25519 parsed: " + c.keyName + " " + c.status);
c = cert("signing-rsa4096-sha512.pem");
ok(c.keyName === "RSA-4096", "RSA-4096 parsed: " + c.keyName);
let f = A.analyze(readFileSync(join(sd, "s_client-tls12-rsa.txt"), "utf8"));
ok(f.some(x => x.kind === "certificate"), "s_client output: embedded certificate found");
ok(f.some(x => x.kind === "protocol" && /1\.2/.test(x.name) && x.status === "review"), "TLS 1.2 flagged for review");
ok(f.some(x => x.kind === "cipher-suite" && x.name === "ECDHE-RSA-AES256-GCM-SHA384" && x.status === "qv"), "TLS 1.2 suite is quantum-vulnerable");
ok(f.some(x => x.kind === "key-exchange" && x.name === "X25519" && x.status === "qv"), "X25519 temp key is quantum-vulnerable");
f = A.analyze(readFileSync(join(sd, "s_client-tls13-ecdsa.txt"), "utf8"));
ok(f.some(x => x.kind === "cipher-suite" && x.name === "TLS_AES_256_GCM_SHA384" && x.status === "ok"), "TLS 1.3 suite kept");
f = A.analyze(readFileSync(join(sd, "x509-text-legacy.txt"), "utf8"));
ok(f.some(x => x.name === "RSA-1024" && x.status === "weak"), "x509 text: RSA-1024 weak");
ok(f.some(x => /sha1/i.test(x.name) && x.status === "weak"), "x509 text: SHA-1 signature weak");
const t = (s) => A.analyze(s);
ok(t("Negotiated TLS1.3 group: X25519MLKEM768")[0].status === "hybrid", "hybrid group recognized");
ok(t("KexAlgorithms mlkem768x25519-sha256,curve25519-sha256,diffie-hellman-group14-sha1").map(x => x.status).join() === "hybrid,qv,weak", "ssh kex list: " + t("KexAlgorithms mlkem768x25519-sha256,curve25519-sha256,diffie-hellman-group14-sha1").map(x => x.status).join());
ok(t("|   TLSv1.0:\n|       TLS_RSA_WITH_3DES_EDE_CBC_SHA (rsa 2048) - C").every(x => x.status === "weak"), "nmap TLS1.0/3DES weak");
ok(A.classify("ML-KEM-768").status === "pq" && A.classify("ML-DSA-65").status === "pq" && A.classify("SLH-DSA-SHA2-128s").status === "pq", "NIST PQC standards recognized");
ok(A.classify("ML-KEM-1024").qlevel === 5 && A.classify("AES-256-GCM").status === "ok", "levels and AES");
ok(t("cipher = Cipher.getInstance(\"DESede/CBC/PKCS5Padding\"); md = MessageDigest.getInstance(\"MD5\")").filter(x => x.status === "weak").length === 2, "code line: 3DES and MD5 found");
ok(t("<script>alert(1)</script>").length === 0, "no finding from unrelated text");
// post-quantum fixtures generated with OpenSSL 3.5.4
c = cert("pq-mldsa65.pem");
ok(c.keyName === "ML-DSA-65" && c.status === "pq", "ML-DSA-65 certificate recognized: " + c.keyName + " " + c.status);
c = cert("fw-slhdsa128s.pem");
ok(c.keyName === "SLH-DSA" && c.status === "pq", "SLH-DSA certificate recognized: " + c.keyName + " " + c.status);
f = A.analyze(readFileSync(join(sd, "s_client-tls13-hybrid-mldsa.txt"), "utf8"));
ok(f.some(x => x.kind === "key-exchange" && x.name === "X25519MLKEM768" && x.status === "hybrid"), "real capture: hybrid group found");
ok(f.some(x => x.kind === "signature" && /mldsa65/i.test(x.name) && x.status === "pq"), "real capture: ML-DSA peer signature found");
f = A.analyze(readFileSync(join(sd, "s_client-brief-fallback-classical.txt"), "utf8"));
ok(f.some(x => x.kind === "key-exchange" && x.name === "X25519" && x.status === "qv"), "real capture: classical fallback (Peer Temp Key) flagged");
// planner scoring matches the worked example in Week 3
{
  const g = globalThis; g.window = g; g.CRM = { ui: { h(){}, add(){}, state(){ return { tools: {} }; } }, analyzer: A };
  require(join(root, "assets/js/tools.js"));
  const sc = g.CRM.planner.scoreSystem, z = 8;
  const t3 = [[{life:50,exposure:3,role:3,change:2},28,1],[{life:30,exposure:3,role:3,change:3},30,1],[{life:3,exposure:3,role:3,change:1},17,2],[{life:5,exposure:2,role:2,change:2},18,2],[{life:1,exposure:3,role:2,change:2},17,3],[{life:15,exposure:1,role:4,change:4},27,4]];
  t3.forEach(([x, score, wave], i) => { const r = sc(x, z); ok(r.score === score && r.wave === wave, "Week 3 worked example row " + (i + 1) + ": " + r.score + "/" + r.wave); });
  ok(sc({life:3,exposure:3,role:3,change:1}, 3).wave === 1, "sensitivity: payment API moves to wave 1 at Z = 3");
  ok(sc({life:1,exposure:1,role:1,change:1,weak:true}, 8).wave === 0, "weak items go to fix now");
  ok(sc({life:50,exposure:3,role:3,change:2}, 8, "emergency").wave === 0 && sc({life:50,exposure:2,role:3,change:2}, 8, "emergency").wave === 1 && sc({life:1,exposure:3,role:3,change:3}, 8, "emergency").wave === 3, "emergency trigger: exposed first, supplier-bound compensated");
  ok(sc({life:1,exposure:3,role:2,change:3}, 8, "deprecation").wave === 1 && sc({life:1,exposure:3,role:2,change:1}, 8, "deprecation").wave === 2 && sc({life:1,exposure:1,role:4,change:2}, 8, "deprecation").wave === 4, "deprecation trigger: supplier-controlled first, roots long-lead");
  ok(sc({life:50,exposure:3,role:3,change:2}, 8, "quantum").wave === sc({life:50,exposure:3,role:3,change:2}, 8).wave, "quantum is the default trigger");
}
// Proving Ground: stored hashes accept the answers the real lab data gives
{
  const g = globalThis; g.CRM.toolList = g.CRM.toolList || []; g.CRM.ui.fmt = x => x;
  require(join(root, "assets/js/proving.js"));
  const P = g.CRM.proving, by = Object.fromEntries(P.tasks.map(t => [t.id, t]));
  const accepts = (id, ans) => by[id].a.includes(P.hash(P.norm(ans)));
  const cap = readFileSync(join(sd, "s_client-tls13-hybrid-mldsa.txt"), "utf8");
  ok(accepts("p1", /Negotiated TLS1.3 group: (\S+)/.exec(cap)[1]), "p1 matches the capture");
  ok(accepts("p2", /handshake has read (\d+) bytes/.exec(cap)[1] + " bytes"), "p2 matches the capture");
  ok(accepts("p3", String(cert("legacy-rsa1024-sha1.pem").cert.keyBits)), "p3 matches the certificate");
  const seen = {}; const uniq = readdirSync(sd).flatMap(n => A.analyze(readFileSync(join(sd, n), "utf8"))).filter(x => { const k = x.kind + "|" + x.name; if (seen[k]) return false; seen[k] = 1; return true; });
  ok(accepts("p4", String(uniq.filter(x => x.status === "weak").length)), "p4 matches the workbench count");
  ok(accepts("p8", String(g.CRM.planner.scoreSystem({life:30,exposure:3,role:3,change:3}, 8).score)), "p8 matches the planner");
  ok(accepts("p13", cert("pq-mldsa65.pem").cert.notAfter.slice(0, 10)), "p13 matches the certificate expiry");
  ok(accepts("p11", "False") && accepts("p9", "40") && !accepts("p9", "41") && !accepts("p1", "x25519"), "answers normalize; wrong answers are refused");
  ok(P.tasks.length === 15 && P.tasks.reduce((a, t) => a + t.pts, 0) === 125, "15 tasks, 125 points");
}
// CBOM shape
const all = readdirSync(sd).map(n => readFileSync(join(sd, n), "utf8")).join("\n");
const bom = A.toCbom(A.analyze(all), { scope: "Lab" });
ok(bom.bomFormat === "CycloneDX" && bom.specVersion === "1.6" && /^urn:uuid:[0-9a-f-]{36}$/.test(bom.serialNumber), "CBOM header");
const refs = new Set(bom.components.map(c => c["bom-ref"]));
ok(refs.size === bom.components.length, "CBOM bom-refs unique");
ok(bom.components.filter(c => c.cryptoProperties.assetType === "certificate").every(c => refs.has(c.cryptoProperties.certificateProperties.signatureAlgorithmRef) && refs.has(c.cryptoProperties.certificateProperties.subjectPublicKeyRef)), "CBOM certificate refs resolve");
const csv = A.toCsv([{ kind: "x", name: "=cmd()", label: "", detail: "", action: "", ref: "", system: "", owner: "", source: "" }]);
ok(csv.includes("\"'=cmd()\""), "CSV neutralizes formula injection");
import("node:fs").then(fs => { fs.writeFileSync("/tmp/cbom-test.json", JSON.stringify(bom, null, 2)); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0); });
