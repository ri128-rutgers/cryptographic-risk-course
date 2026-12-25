/* Cryptographic discovery analyzer.
   Runs entirely in the browser (or in Node for tests). Nothing is uploaded.
   Reads: PEM certificates, `openssl x509 -text`, `openssl s_client`,
   nmap ssl-enum-ciphers, testssl/sslyze text, SSH algorithm lists, and
   free text such as configuration or source code.
   Classifies against NIST IR 8547 and SP 800-131A and exports CycloneDX CBOM. */
(function (root) {
  "use strict";
  var RANK = { weak: 5, qv: 4, review: 3, hybrid: 2, ok: 1, pq: 0 };
  var STATUS = {
    weak:   { label: "Fix now", action: "Weak today regardless of quantum risk. Remove or replace now.", ref: "NIST SP 800-131A" },
    qv:     { label: "Plan to replace", action: "Sound today but quantum-vulnerable. Deprecated after 2030 and disallowed after 2035; NIST has announced a faster schedule.", ref: "NIST IR 8547" },
    review: { label: "Review", action: "Check version, parameters or standardization status before relying on it.", ref: "NIST IR 8547" },
    hybrid: { label: "Hybrid", action: "Combines classical and post-quantum key exchange. A sound transition step; confirm the post-quantum part is ML-KEM.", ref: "NIST SP 800-227" },
    ok:     { label: "Keep", action: "Symmetric encryption or hashing that remains approved.", ref: "NIST IR 8547" },
    pq:     { label: "Post-quantum", action: "A NIST post-quantum standard. Record the parameter set and where it is used.", ref: "FIPS 203, 204, 205" }
  };
  /* Ordered: first match wins. p = CycloneDX primitive; q = NIST quantum security level. */
  var RULES = [
    { re: /(x25519mlkem768|secp256r1mlkem768|secp384r1mlkem1024|mlkem768x25519|mlkem1024nistp384|mlkem768nistp256)/i, name: function (m) { return m[1]; }, s: "hybrid", p: "kem", q: 3, kind: "key-exchange" },
    { re: /(sntrup761x25519|x25519kyber768)/i, name: function (m) { return m[1]; }, s: "review", p: "kem", q: 0, kind: "key-exchange", note: "Hybrid with a post-quantum algorithm that is not the final NIST standard. Plan to move to an ML-KEM hybrid." },
    { re: /ml[-_ ]?kem[-_ ]?(512|768|1024)?|kyber[-_ ]?(512|768|1024)?/i, name: function (m) { var n = m[1] || m[2]; return "ML-KEM" + (n ? "-" + n : ""); }, s: "pq", p: "kem", q: function (m) { return ({ "512": 1, "768": 3, "1024": 5 })[m[1] || m[2]] || 3; }, kind: "key-exchange" },
    { re: /ml[-_ ]?dsa[-_ ]?(44|65|87)?|dilithium[-_ ]?([235])?/i, name: function (m) { return "ML-DSA" + (m[1] ? "-" + m[1] : ""); }, s: "pq", p: "signature", q: function (m) { return ({ "44": 2, "65": 3, "87": 5 })[m[1]] || 3; }, kind: "signature" },
    { re: /slh[-_ ]?dsa|sphincs/i, name: "SLH-DSA", s: "pq", p: "signature", q: 1, kind: "signature" },
    { re: /\b(lms|xmss|hss)\b/i, name: function (m) { return m[1].toUpperCase(); }, s: "pq", p: "signature", q: 1, kind: "signature", note: "Stateful hash-based signature (NIST SP 800-208). State must be managed carefully." },
    { re: /fn[-_ ]?dsa|falcon[-_ ]?(512|1024)?/i, name: "FN-DSA (Falcon)", s: "review", p: "signature", q: 1, kind: "signature", note: "Selected by NIST; the standard (planned FIPS 206) is not final." },
    { re: /\bhqc\b/i, name: "HQC", s: "review", p: "kem", q: 1, kind: "key-exchange", note: "Selected by NIST in 2025 as a backup; the standard is not final." },
    { re: /sslv[23]|ssl ?[23]\.0/i, name: function (m) { return m[0].toUpperCase(); }, s: "weak", p: "other", q: 0, kind: "protocol" },
    { re: /tlsv?[ _]?1\.3|tls13/i, name: "TLS 1.3", s: "ok", p: "other", q: 0, kind: "protocol", note: "Protocol version only. Check the key-exchange group separately." },
    { re: /tlsv?[ _]?1\.2|tls12/i, name: "TLS 1.2", s: "review", p: "other", q: 0, kind: "protocol", note: "Acceptable with strong suites, but post-quantum key exchange is defined for TLS 1.3. Plan the move." },
    { re: /tlsv?[ _]?1\.1|tlsv?[ _]?1\.0|tlsv1(?![.\d])/i, name: function (m) { return /1\.1/.test(m[0]) ? "TLS 1.1" : "TLS 1.0"; }, s: "weak", p: "other", q: 0, kind: "protocol" },
    { re: /\bmd5\b|md5with/i, name: "MD5", s: "weak", p: "hash", q: 0, kind: "hash" },
    { re: /sha-?1(?![0-9])|sha1with/i, name: "SHA-1", s: "weak", p: "hash", q: 0, kind: "hash", note: "Disallowed for digital signatures. Remove from certificates and protocols." },
    { re: /3des|des-cbc3|tdea|triple[-_ ]?des|des-?ede/i, name: "3DES", s: "weak", p: "block-cipher", q: 0, kind: "cipher" },
    { re: /\brc4\b|arcfour/i, name: "RC4", s: "weak", p: "stream-cipher", q: 0, kind: "cipher" },
    { re: /\bdes\b/i, name: "DES", s: "weak", p: "block-cipher", q: 0, kind: "cipher" },
    { re: /ssh-dss|dsawith|\bdsa\b/i, name: "DSA", s: "weak", p: "signature", q: 0, kind: "signature" },
    { re: /diffie-hellman-group1-|diffie-hellman-group14-sha1|group-exchange-sha1/i, name: function (m) { return m[0]; }, s: "weak", p: "key-agree", q: 0, kind: "key-exchange" },
    { re: /rsassa-pss|rsa-pss|rsaencryption|sha(256|384|512)withrsa|ssh-rsa|rsa-sha2|\brsa\b/i, name: "RSA", s: "qv", p: "pke", q: 0, kind: "public-key" },
    { re: /ecdsa|ecdh(e)?|ecmqv|prime256v1|secp(256|384|521)r1|nistp(256|384|521)|\bp-?(256|384|521)\b|ec public key|id-ecpublickey/i, name: function (m) { var c = /256/.test(m[0]) ? " P-256" : /384/.test(m[0]) ? " P-384" : /521/.test(m[0]) ? " P-521" : ""; return (/ecdh/i.test(m[0]) ? "ECDH" : /ecdsa/i.test(m[0]) ? "ECDSA" : "Elliptic curve") + c; }, s: "qv", p: "key-agree", q: 0, kind: "public-key" },
    { re: /x25519|x448|curve25519|curve448/i, name: function (m) { return /448/.test(m[0]) ? "X448" : "X25519"; }, s: "qv", p: "key-agree", q: 0, kind: "key-exchange" },
    { re: /ed25519|ed448|eddsa/i, name: function (m) { return /448/.test(m[0]) ? "Ed448" : "Ed25519"; }, s: "qv", p: "signature", q: 0, kind: "signature" },
    { re: /diffie-hellman|ffdhe\d*|\bdhe?\b/i, name: "Diffie-Hellman", s: "qv", p: "key-agree", q: 0, kind: "key-exchange" },
    { re: /aes[-_ ]?256|chacha20/i, name: function (m) { return /chacha/i.test(m[0]) ? "ChaCha20" : "AES-256"; }, s: "ok", p: "ae", q: 5, kind: "cipher" },
    { re: /aes[-_ ]?192/i, name: "AES-192", s: "ok", p: "block-cipher", q: 3, kind: "cipher" },
    { re: /aes[-_ ]?128/i, name: "AES-128", s: "ok", p: "block-cipher", q: 1, kind: "cipher", note: "Remains approved. Many organizations standardize on AES-256 for long-lived data." },
    { re: /sha-?3|shake(128|256)/i, name: "SHA-3", s: "ok", p: "hash", q: 4, kind: "hash" },
    { re: /sha-?512|sha-?384|sha-?256|sha-?224|sha-?2\b/i, name: function (m) { var n = (m[0].match(/512|384|256|224/) || ["2"])[0]; return "SHA-" + n; }, s: "ok", p: "hash", q: function (m) { return /512/.test(m[0]) ? 5 : /384/.test(m[0]) ? 4 : 2; }, kind: "hash" }
  ];
  function val(v, m) { return typeof v === "function" ? v(m) : v; }
  function classify(text) {
    for (var i = 0; i < RULES.length; i++) {
      var m = RULES[i].re.exec(text);
      if (m) { var r = RULES[i]; return { name: val(r.name, m), status: r.s, primitive: r.p, qlevel: val(r.q, m), kind: r.kind, note: r.note || "" }; }
    }
    return null;
  }
  /* Every distinct algorithm named in a string, e.g. a cipher suite. */
  function classifyAll(text) {
    var out = [], seen = {}, rest = String(text), guard = 0;
    while (guard++ < 12) {
      var best = null, bestIdx = -1, bestM = null;
      for (var i = 0; i < RULES.length; i++) {
        var m = RULES[i].re.exec(rest);
        if (m && (bestIdx < 0 || m.index < bestIdx)) { best = RULES[i]; bestIdx = m.index; bestM = m; }
      }
      if (!best) break;
      var c = { name: val(best.name, bestM), status: best.s, primitive: best.p, qlevel: val(best.q, bestM), kind: best.kind, note: best.note || "" };
      if (!seen[c.name]) { seen[c.name] = 1; out.push(c); }
      rest = rest.slice(0, bestIdx) + " " + rest.slice(bestIdx + bestM[0].length);
    }
    return out;
  }
  function worst(list) { var w = "pq"; list.forEach(function (c) { if (RANK[c.status] > RANK[w]) w = c.status; }); return w; }
  function finding(kind, name, detail, parts, source) {
    var s = worst(parts.length ? parts : [{ status: "review" }]);
    var notes = parts.map(function (p) { return p.note; }).filter(Boolean);
    return { kind: kind, name: name, detail: detail || "", status: s, label: STATUS[s].label, action: STATUS[s].action + (notes.length ? " " + notes.join(" ") : ""), ref: STATUS[s].ref, parts: parts, source: source || "", system: "", owner: "" };
  }

  /* ---------- X.509 (DER) ---------- */
  var OID = {
    "1.2.840.113549.1.1.1": "rsaEncryption", "1.2.840.113549.1.1.4": "md5WithRSAEncryption", "1.2.840.113549.1.1.5": "sha1WithRSAEncryption",
    "1.2.840.113549.1.1.10": "RSASSA-PSS", "1.2.840.113549.1.1.11": "sha256WithRSAEncryption", "1.2.840.113549.1.1.12": "sha384WithRSAEncryption",
    "1.2.840.113549.1.1.13": "sha512WithRSAEncryption", "1.2.840.10045.2.1": "id-ecPublicKey", "1.2.840.10045.4.1": "ecdsa-with-SHA1",
    "1.2.840.10045.4.3.2": "ecdsa-with-SHA256", "1.2.840.10045.4.3.3": "ecdsa-with-SHA384", "1.2.840.10045.4.3.4": "ecdsa-with-SHA512",
    "1.2.840.10045.3.1.7": "P-256", "1.3.132.0.34": "P-384", "1.3.132.0.35": "P-521", "1.3.101.112": "Ed25519", "1.3.101.113": "Ed448",
    "1.2.840.10040.4.1": "DSA", "1.2.840.10040.4.3": "dsaWithSHA1", "2.16.840.1.101.3.4.3.2": "dsaWithSHA256",
    "2.16.840.1.101.3.4.3.17": "ML-DSA-44", "2.16.840.1.101.3.4.3.18": "ML-DSA-65", "2.16.840.1.101.3.4.3.19": "ML-DSA-87",
    "2.16.840.1.101.3.4.4.1": "ML-KEM-512", "2.16.840.1.101.3.4.4.2": "ML-KEM-768", "2.16.840.1.101.3.4.4.3": "ML-KEM-1024",
    "2.5.4.3": "CN", "2.5.4.10": "O", "2.5.4.11": "OU", "2.5.4.6": "C"
  };
  for (var k = 20; k <= 31; k++) OID["2.16.840.1.101.3.4.3." + k] = "SLH-DSA";
  function b64ToBytes(b64) {
    var bin = (typeof atob === "function") ? atob(b64) : Buffer.from(b64, "base64").toString("binary");
    var out = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i); return out;
  }
  function tlv(b, off) {
    if (off + 2 > b.length) throw new Error("Truncated data");
    var tag = b[off], len = b[off + 1], hdr = 2;
    if (len & 0x80) { var n = len & 0x7f; if (n < 1 || n > 4) throw new Error("Unsupported length"); len = 0; for (var i = 0; i < n; i++) len = (len * 256) + b[off + 2 + i]; hdr = 2 + n; }
    if (off + hdr + len > b.length) throw new Error("Length exceeds data");
    return { tag: tag, start: off + hdr, end: off + hdr + len, next: off + hdr + len };
  }
  function children(b, node) { var out = [], p = node.start; while (p < node.end) { var c = tlv(b, p); out.push(c); p = c.next; } return out; }
  function oidStr(b, node) {
    var p = node.start, parts = [Math.floor(b[p] / 40), b[p] % 40], v = 0; p++;
    for (; p < node.end; p++) { v = v * 128 + (b[p] & 0x7f); if (!(b[p] & 0x80)) { parts.push(v); v = 0; } }
    return parts.join(".");
  }
  function str(b, node) { var s = ""; for (var p = node.start; p < node.end; p++) s += String.fromCharCode(b[p]); try { return decodeURIComponent(escape(s)); } catch (e) { return s; } }
  function nameStr(b, node) {
    var out = [];
    children(b, node).forEach(function (set) { children(b, set).forEach(function (seq) { var kv = children(b, seq); var key = OID[oidStr(b, kv[0])]; if (key) out.push(key + "=" + str(b, kv[1])); }); });
    return out.join(", ");
  }
  function timeStr(b, node) {
    var s = str(b, node), y, r;
    if (node.tag === 0x17) { y = parseInt(s.slice(0, 2), 10); y += y < 50 ? 2000 : 1900; r = s.slice(2); } else { y = parseInt(s.slice(0, 4), 10); r = s.slice(4); }
    return y + "-" + r.slice(0, 2) + "-" + r.slice(2, 4) + "T" + r.slice(4, 6) + ":" + r.slice(6, 8) + ":" + (r.slice(8, 10) || "00") + "Z";
  }
  function parseCertDer(b) {
    var cert = tlv(b, 0), c = children(b, cert), tbs = children(b, c[0]), i = 0;
    if (tbs[0].tag === 0xa0) i = 1;
    var sigOid = oidStr(b, children(b, tbs[i + 1])[0]);
    var issuer = nameStr(b, tbs[i + 2]), validity = children(b, tbs[i + 3]), subject = nameStr(b, tbs[i + 4]);
    var spki = children(b, tbs[i + 5]), alg = children(b, spki[0]), keyOid = oidStr(b, alg[0]);
    var keyAlg = OID[keyOid] || keyOid, bits = null, curve = "";
    if (keyAlg === "rsaEncryption") {
      var bs = spki[1], inner = tlv(b, bs.start + 1), mod = tlv(b, inner.start), len = mod.end - mod.start, p = mod.start;
      while (len > 1 && b[p] === 0) { p++; len--; }
      bits = len * 8; var top = b[p], lead = 0; while (lead < 8 && !(top & (0x80 >> lead))) lead++; bits -= lead;
    } else if (keyAlg === "id-ecPublicKey" && alg[1] && alg[1].tag === 0x06) { curve = OID[oidStr(b, alg[1])] || oidStr(b, alg[1]); }
    return { subject: subject, issuer: issuer, notBefore: timeStr(b, validity[0]), notAfter: timeStr(b, validity[1]), sigAlg: OID[sigOid] || sigOid, keyAlg: keyAlg, keyBits: bits, curve: curve };
  }
  function certFinding(c, src) {
    var keyName = c.keyAlg === "rsaEncryption" ? "RSA-" + c.keyBits : c.keyAlg === "id-ecPublicKey" ? "ECDSA " + c.curve : c.keyAlg;
    var parts = [];
    var kc = classify(keyName) || { name: keyName, status: "review", primitive: "unknown", qlevel: 0, kind: "public-key", note: "Unrecognized key algorithm." };
    kc = { name: keyName, status: kc.status, primitive: kc.primitive, qlevel: kc.qlevel, kind: "public-key", note: kc.note };
    if (c.keyAlg === "rsaEncryption" && c.keyBits < 2048) { kc.status = "weak"; kc.note = "RSA keys under 2048 bits are disallowed."; }
    parts.push(kc);
    classifyAll(c.sigAlg).forEach(function (p) { parts.push(p); });
    var f = finding("certificate", (c.subject.match(/CN=([^,]+)/) || [0, c.subject || "certificate"])[1], "Key " + keyName + "; signed with " + c.sigAlg + "; issuer " + (c.issuer || "unknown") + "; expires " + c.notAfter.slice(0, 10), parts, src);
    f.cert = c; f.keyName = keyName;
    if (new Date(c.notAfter).getTime() < Date.now()) f.action = "This certificate has expired. " + f.action;
    return f;
  }
  function parsePem(text) {
    var out = [], re = /-----BEGIN CERTIFICATE-----([A-Za-z0-9+\/=\s]+?)-----END CERTIFICATE-----/g, m, n = 0;
    while ((m = re.exec(text)) && n < 200) {
      n++;
      try { out.push(certFinding(parseCertDer(b64ToBytes(m[1].replace(/\s+/g, ""))), "PEM certificate " + n)); }
      catch (e) { out.push({ kind: "certificate", name: "Unreadable certificate " + n, detail: e.message, status: "review", label: STATUS.review.label, action: "Could not parse this block. Inspect it with openssl x509 -text.", ref: "", parts: [], source: "PEM certificate " + n, system: "", owner: "" }); }
    }
    return out;
  }

  /* ---------- Text from tools, configuration and code ---------- */
  function parseText(text) {
    var out = [], seen = {}, lines = String(text).replace(/-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g, "").split(/\r?\n/), pendingKey = null;
    function add(kind, name, detail, parts, src) { var key = kind + "|" + name; if (seen[key] || !parts.length) return; seen[key] = 1; out.push(finding(kind, name, detail, parts, src)); }
    lines.slice(0, 20000).forEach(function (raw, idx) {
      var line = raw.trim(); if (!line || line.length > 2000) return;
      var src = "line " + (idx + 1), m;
      if ((m = /Public[- ]Key:\s*\((\d+) bit\)/i.exec(line)) && pendingKey) {
        var nm = /rsa/i.test(pendingKey) ? "RSA-" + m[1] : pendingKey + " " + m[1] + "-bit"; var c0 = classify(nm) || classify(pendingKey);
        if (c0) { var c1 = { name: nm, status: (/rsa/i.test(pendingKey) && +m[1] < 2048) ? "weak" : c0.status, primitive: c0.primitive, qlevel: c0.qlevel, kind: "public-key", note: (/rsa/i.test(pendingKey) && +m[1] < 2048) ? "RSA keys under 2048 bits are disallowed." : c0.note }; add("public-key", nm, "Certificate public key", [c1], src); }
        pendingKey = null; return;
      }
      if ((m = /Public Key Algorithm:\s*(.+)$/i.exec(line))) { pendingKey = m[1].trim(); if (!/rsa/i.test(pendingKey)) { var pk = classifyAll(pendingKey); add("public-key", pendingKey, "Certificate public key", pk, src); } return; }
      if ((m = /Signature Algorithm:\s*(.+)$/i.exec(line))) { add("signature", m[1].trim(), "Certificate signature", classifyAll(m[1]), src); return; }
      if ((m = /Negotiated TLS1\.3 group:\s*(\S+)/i.exec(line))) { if (!/NULL/i.test(m[1])) add("key-exchange", m[1], "Negotiated TLS 1.3 key-exchange group", classifyAll(m[1]), src); return; }
      if ((m = /(?:Server|Peer) Temp Key:\s*([^,]+)(?:,\s*(\d+) bits)?/i.exec(line))) { add("key-exchange", m[1].trim(), "Key exchange used by this session", classifyAll(m[1]), src); return; }
      if ((m = /Peer signature type:\s*(\S+)/i.exec(line))) { add("signature", m[1], "Signature used by the server in the handshake", classifyAll(m[1]), src); return; }
      if ((m = /^New,\s*(\S+),\s*Cipher is\s*(\S+)/i.exec(line))) { add("protocol", m[1].replace(/v/, " ").replace("TLS", "TLS").replace("  ", " "), "Negotiated protocol version", classifyAll(m[1]), src); if (!/\(NONE\)/.test(m[2])) add("cipher-suite", m[2], "Negotiated cipher suite", classifyAll(m[2]), src); return; }
      if ((m = /^Protocol\s*:\s*(\S+)/i.exec(line))) { add("protocol", m[1], "Negotiated protocol version", classifyAll(m[1]), src); return; }
      if ((m = /^Cipher\s*:\s*(\S+)/i.exec(line))) { if (m[1] !== "0000") add("cipher-suite", m[1], "Negotiated cipher suite", classifyAll(m[1]), src); return; }
      if ((m = /^\|?\s*(SSLv\d|TLSv1\.\d):\s*$/i.exec(line))) { add("protocol", m[1], "Protocol version offered", classifyAll(m[1]), src); return; }
      if ((m = /\b(TLS_[A-Z0-9_]{8,})\b(?:\s*\(([^)]+)\))?/.exec(line))) { var parts = classifyAll(m[1] + " " + (m[2] || "")); add("cipher-suite", m[1], m[2] ? "Offered cipher suite; key exchange " + m[2] : "Offered cipher suite", parts, src); return; }
      if ((m = /^(?:KexAlgorithms|HostKeyAlgorithms|PubkeyAcceptedAlgorithms|Ciphers|MACs)\s+(.+)$/i.exec(line))) { m[1].split(",").forEach(function (t) { t = t.trim().replace(/^[+\-^]/, ""); if (t) add("ssh-algorithm", t, "SSH configuration", classifyAll(t), src); }); return; }
      if (/^[a-z0-9@.\-+_]{6,80}$/i.test(line) && /(sha|25519|nistp|group|rsa|dss|mlkem|sntrup|ecdh|ed448|aes|chacha|hmac)/i.test(line)) { add("ssh-algorithm", line, "Algorithm name", classifyAll(line), src); return; }
      if ((m = /\b((?:ECDHE|DHE|ECDH|RSA|AES|DES|EDH|PSK|CAMELLIA|ADH|AECDH)[A-Z0-9]*(?:-[A-Z0-9]+){2,})\b/.exec(line))) { add("cipher-suite", m[1], "Cipher suite", classifyAll(m[1]), src); return; }
      var gen = classifyAll(line);
      gen.forEach(function (c) { if (c.kind === "hash" && c.status === "ok") return; add("mention", c.name, "Named in " + src + ": " + line.slice(0, 120), [c], src); });
    });
    return out;
  }
  function analyze(text) { return parsePem(text).concat(parseText(text)); }

  /* ---------- Exports ---------- */
  function uuid() {
    var b = new Uint8Array(16), g = (typeof crypto !== "undefined" && crypto.getRandomValues) ? crypto : require("crypto").webcrypto;
    g.getRandomValues(b); b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "item"; }
  var PRIMS = { drbg: 1, mac: 1, "block-cipher": 1, "stream-cipher": 1, signature: 1, hash: 1, pke: 1, xof: 1, kdf: 1, "key-agree": 1, kem: 1, ae: 1, combiner: 1, other: 1, unknown: 1 };
  function toCbom(findings, meta) {
    meta = meta || {}; var comps = [], refs = {};
    function algRef(p) {
      var ref = "crypto/algorithm/" + slug(p.name);
      if (!refs[ref]) { refs[ref] = 1; comps.push({ type: "cryptographic-asset", "bom-ref": ref, name: p.name, cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: PRIMS[p.primitive] ? p.primitive : "unknown", nistQuantumSecurityLevel: p.qlevel || 0 } } }); }
      return ref;
    }
    findings.forEach(function (f, i) {
      var props = [{ name: "crm:status", value: f.label }, { name: "crm:reference", value: f.ref || "" }];
      if (f.system) props.push({ name: "crm:system", value: f.system }); if (f.owner) props.push({ name: "crm:owner", value: f.owner });
      if (f.kind === "certificate" && f.cert) {
        var keyRef = algRef(f.parts[0]), sigParts = f.parts.slice(1), sigRef = sigParts.length ? algRef({ name: f.cert.sigAlg, primitive: "signature", qlevel: Math.min.apply(null, sigParts.map(function (p) { return p.qlevel || 0; })) }) : keyRef;
        comps.push({ type: "cryptographic-asset", "bom-ref": "crypto/certificate/" + slug(f.name) + "-" + i, name: f.name, properties: props, cryptoProperties: { assetType: "certificate", certificateProperties: { subjectName: f.cert.subject, issuerName: f.cert.issuer, notValidBefore: f.cert.notBefore, notValidAfter: f.cert.notAfter, signatureAlgorithmRef: sigRef, subjectPublicKeyRef: keyRef, certificateFormat: "X.509" } } });
      } else if (f.kind === "protocol") {
        var ver = (f.name.match(/\d\.\d|\d/) || [""])[0];
        comps.push({ type: "cryptographic-asset", "bom-ref": "crypto/protocol/" + slug(f.name) + "-" + i, name: f.name, properties: props, cryptoProperties: { assetType: "protocol", protocolProperties: { type: /ssl|tls/i.test(f.name) ? "tls" : "other", version: ver } } });
      } else { f.parts.forEach(function (p) { algRef(p); }); if (f.parts.length > 1) comps.push({ type: "cryptographic-asset", "bom-ref": "crypto/suite/" + slug(f.name) + "-" + i, name: f.name, properties: props, cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "combiner", nistQuantumSecurityLevel: Math.min.apply(null, f.parts.map(function (p) { return p.qlevel || 0; })) } } }); }
    });
    return { bomFormat: "CycloneDX", specVersion: "1.6", serialNumber: "urn:uuid:" + uuid(), version: 1,
      metadata: { timestamp: new Date().toISOString(), component: { type: "application", name: meta.scope || "Cryptographic inventory", "bom-ref": "scope" }, properties: [{ name: "crm:generator", value: "Cryptographic Risk and Agility course, Discovery Workbench" }] },
      components: comps };
  }
  function csvCell(v) { v = String(v == null ? "" : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
  function toCsv(findings) {
    var rows = [["Type", "Name", "Status", "Detail", "Action", "Reference", "System", "Owner", "Source"]];
    findings.forEach(function (f) { rows.push([f.kind, f.name, f.label, f.detail, f.action, f.ref, f.system, f.owner, f.source]); });
    return rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
  }
  function summary(findings) { var s = { weak: 0, qv: 0, review: 0, hybrid: 0, ok: 0, pq: 0 }; findings.forEach(function (f) { s[f.status]++; }); return s; }

  var api = { classify: classify, classifyAll: classifyAll, parsePem: parsePem, parseText: parseText, analyze: analyze, toCbom: toCbom, toCsv: toCsv, summary: summary, STATUS: STATUS, RANK: RANK };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.CRM = root.CRM || {}; root.CRM.analyzer = api; }
})(typeof window !== "undefined" ? window : globalThis);
