/* MED QUEST — integra o banco principal com os lotes expandidos carregados antes deste arquivo. */
(function () {
  "use strict";
  const base = Array.isArray(window.MQ_OFFICIAL_QUESTIONS) ? window.MQ_OFFICIAL_QUESTIONS : [];
  const expanded = Array.isArray(window.MQ_EXPANDED_QUESTIONS) ? window.MQ_EXPANDED_QUESTIONS : [];
  const seen = new Set();
  const combined = [];
  for (const q of base.concat(expanded)) {
    if (!q || typeof q !== "object" || !q.id || seen.has(q.id)) continue;
    if (!Array.isArray(q.options) || q.options.length !== 5 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) continue;
    if (!q.prompt || !q.explain) continue;
    seen.add(q.id);
    combined.push(q);
  }
  window.MQ_OFFICIAL_QUESTIONS = combined;
  window.MQ_QUESTION_BANK_AUDIT = {
    main: base.length,
    expanded: expanded.length,
    loaded: combined.length,
    duplicatesOrInvalid: base.length + expanded.length - combined.length
  };
})();