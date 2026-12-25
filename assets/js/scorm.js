/* Optional SCORM 1.2 reporting. Does nothing unless the page is launched by a learning-management
   system that exposes the SCORM API and the launch URL carries ?scorm=c1, c2, c3 or all.
   Reports completion and best average score for that course. No network calls are made by this file:
   SCORM talks to the LMS through a JavaScript object on the parent window.
   Not yet tested inside an LMS; see delivery/corporate.md. */
(function () {
  "use strict";
  var m = /[?&]scorm=(c1|c2|c3|all)\b/.exec(location.search); if (!m) return;
  var which = m[1], api = null, win = window, hops = 0;
  try { while (win && hops++ < 10) { if (win.API) { api = win.API; break; } if (win.parent && win.parent !== win) win = win.parent; else if (win.opener) win = win.opener; else break; } } catch (e) { api = null; }
  if (!api) return;
  try { api.LMSInitialize(""); } catch (e) { return; }
  function report() {
    try {
      var C = window.CRM, st = C.ui.state(), ids = which === "all" ? ["c1", "c2", "c3"] : [which], total = 0, done = 0, sum = 0;
      ids.forEach(function (id) { C.courses[id].modules.forEach(function (mod) { total++; var d = st.done[mod.id]; if (d && d.passed) { done++; sum += d.score; } }); });
      api.LMSSetValue("cmi.core.lesson_status", done === total ? "completed" : "incomplete");
      if (done) { api.LMSSetValue("cmi.core.score.min", "0"); api.LMSSetValue("cmi.core.score.max", "100"); api.LMSSetValue("cmi.core.score.raw", String(Math.round(sum / done))); }
      api.LMSSetValue("cmi.core.lesson_location", location.hash.slice(0, 250));
      api.LMSCommit("");
    } catch (e) { /* reporting is best-effort */ }
  }
  window.addEventListener("hashchange", report);
  document.addEventListener("click", function () { setTimeout(report, 400); });
  window.addEventListener("pagehide", function () { report(); try { api.LMSFinish(""); } catch (e) { /* ignore */ } });
  document.addEventListener("DOMContentLoaded", function () { setTimeout(report, 300); if (which !== "all" && (location.hash === "" || location.hash === "#/")) location.hash = "#/course/" + which; });
})();
