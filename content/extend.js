/* Helpers that let extension files add depth to a module without editing the core lesson.
   CRM.extend("c2w2", { before:[blocks], after:[blocks], quiz:[items], mins:n })
     first:  placed at the start of the lesson
     before: inserted ahead of the module's first work product (or appended if none)
     after:  appended to the end of the lesson
   CRM.addModule("c2", module, index) inserts a whole module. */
window.CRM = window.CRM || {};
CRM.refs = CRM.refs || {};
CRM.findModule = function (id) { var hit = null; Object.keys(CRM.courses).forEach(function (c) { CRM.courses[c].modules.forEach(function (m) { if (m.id === id) hit = m; }); }); return hit; };
CRM.extend = function (id, x) {
  var m = CRM.findModule(id); if (!m) return;
  if (x.first) m.blocks = x.first.concat(m.blocks);
  if (x.before) { var i = -1; m.blocks.forEach(function (b, n) { if (i < 0 && b.deliverable) i = n; }); if (i < 0) i = m.blocks.length; Array.prototype.splice.apply(m.blocks, [i, 0].concat(x.before)); }
  if (x.after) m.blocks = m.blocks.concat(x.after);
  if (x.quiz) m.quiz = (m.quiz || []).concat(x.quiz);
  if (x.mins) m.mins = x.mins;
  if (x.title) m.title = x.title;
};
CRM.addModule = function (courseId, mod, index) { var c = CRM.courses[courseId]; if (index == null) c.modules.push(mod); else c.modules.splice(index, 0, mod); };
