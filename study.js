"use strict";

const PLACI_STUDY = (() => {
  const key = "placi-study-v1";
  const types = { multiple_choice: "Tipus test", written: "Desenvolupament breu", practical_case: "Supòsit pràctic" };
  const difficulty = { mitjana: "Mitjana", mitjana_alta: "Mitjana-alta", alta: "Alta", repte: "Repte" };
  const marks = { repassar: "Repassar", dubte: "Dubte", important: "Important", dominada: "Dominada" };
  const topicLevels = [0, 50, 100];
  const id = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  const now = () => new Date().toISOString();
  const fresh = () => ({ schema: 1, notes: {}, favorites: {}, marks: {}, topicProgress: {},
    cards: [], drafts: {}, history: [], bank: [], session: null, font: 1 });
  const isObject = value => Boolean(value && typeof value === "object" && !Array.isArray(value));
  const isText = value => typeof value === "string" && value.trim().length > 0;
  const optionalText = value => value === undefined || typeof value === "string";
  const textList = value => Array.isArray(value) && value.length > 0 && value.every(isText);
  const safeId = value => typeof value === "string" && /^[-a-z0-9_]{1,60}$/i.test(value) && !["__proto__", "constructor", "prototype"].includes(value);
  const validSource = source => isObject(source) && isText(source.document) && optionalText(source.kind)
    && isText(source.location) && typeof source.url === "string" && /^https:\/\/[^\s]+$/i.test(source.url);
  const W = PLACI_WRITING;
  const validPlan = plan => isObject(plan) && Object.entries(plan).every(([key, text]) => Object.hasOwn(W.planner, key) && typeof text === "string");
  const validWritingProfile = profile => isObject(profile) && Object.hasOwn(W.verbs, profile.verb)
    && isText(profile.subtopic) && isText(profile.evaluates) && textList(profile.keywords)
    && isText(profile.essential) && isText(profile.excellent) && optionalText(profile.application);

  function checkBank(items) {
    if (!Array.isArray(items) || items.length > 5000) throw new Error("El banc ha de contenir una llista de fins a 5.000 exercicis.");
    const seen = new Set(PLACI_BANK.items.map(item => item.id));
    for (const item of items) {
      const readable = isObject(item) && safeId(item.id) && isText(item.title) && Object.hasOwn(types, item.type)
        && Object.hasOwn(difficulty, item.difficulty) && Array.isArray(item.topic_ids) && item.topic_ids.length > 0
        && new Set(item.topic_ids).size === item.topic_ids.length
        && item.topic_ids.every(topic => Number.isInteger(topic) && topic >= 1 && topic <= 60)
        && Array.isArray(item.source_refs) && item.source_refs.length > 0 && item.source_refs.every(validSource);
      if (!readable) throw new Error("Cada exercici necessita un identificador vàlid, temes, tipus, dificultat i fonts.");
      if (seen.has(item.id)) throw new Error("L’identificador " + item.id + " ja existeix.");
      seen.add(item.id);
      if (item.type === "multiple_choice") {
        const valid = isText(item.prompt) && isText(item.explanation) && Array.isArray(item.options)
          && item.options.length >= 2 && item.options.length <= 8 && isObject(item.option_explanations)
          && item.options.every(option => isObject(option) && safeId(option.id) && isText(option.text)
            && isText(item.option_explanations[option.id]))
          && new Set(item.options.map(option => option.id)).size === item.options.length
          && item.options.some(option => option.id === item.correct_option_id);
        if (!valid) throw new Error("Revisa les opcions, la solució i les justificacions de " + item.id + ".");
        continue;
      }
      const practical = item.type === "practical_case";
      const max = practical ? 40 : 20;
      const valid = (practical
        ? isText(item.context) && isText(item.assignment) && textList(item.available_information) && textList(item.tasks)
        : isText(item.prompt) && (item.writing === undefined || validWritingProfile(item.writing)))
        && Number.isInteger(item.suggested_time_minutes) && item.suggested_time_minutes > 0 && item.suggested_time_minutes <= 240
        && isText(item.model_answer) && textList(item.answer_outline) && textList(item.common_errors)
        && (item.alternatives === undefined || textList(item.alternatives))
        && Array.isArray(item.rubric) && item.rubric.length > 0
        && item.rubric.every(row => isObject(row) && isText(row.criterion) && isText(row.indicator)
          && Number.isInteger(row.max_points) && row.max_points > 0 && row.max_points <= max)
        && item.rubric.reduce((sum, row) => sum + row.max_points, 0) === max;
      if (!valid) throw new Error("Revisa l’enunciat, la correcció i la suma de la rúbrica de " + item.id + ".");
    }
    return items.map(item => ({ ...item, domain: PLACI_BANK.domains.find(domain => item.topic_ids[0] <= domain.end).title,
      status: ["reviewed", "pending", "draft"].includes(item.status) ? item.status : "pending" }));
  }

  function restore(value) {
    if (!isObject(value) || value.schema !== 1) throw new Error("El fitxer no és una còpia compatible de Preparació PLACI.");
    const validTable = (table, validate) => isObject(table) && Object.entries(table).every(([key, item]) => safeId(key) && validate(item));
    const datedNote = note => isObject(note) && typeof note.text === "string" && typeof note.tags === "string" && isText(note.updatedAt);
    const scoreInRange = (score, max) => Number.isFinite(score) && score >= 0 && score <= max;
    const writingRubric = rubric => Array.isArray(rubric) && rubric.length === 7 &&
      new Set(rubric.map(row => row?.id)).size === 7 && rubric.every(row => isObject(row) && safeId(row.id)
        && isText(row.label) && isText(row.hint) && Number.isInteger(row.weight) && row.weight > 0) &&
      rubric.reduce((total, row) => total + row.weight, 0) === 100;
    const validAssessment = (mark, rubric, evaluated) => isObject(mark)
      && validTable(mark.criteria, level => typeof level === "string" && Object.hasOwn(W.ratings, level))
      && Object.keys(mark.criteria).every(id => rubric.some(row => row.id === id))
      && (!evaluated || rubric.every(row => Object.hasOwn(mark.criteria, row.id)))
      && validTable(mark.points, status => typeof status === "string" && Object.hasOwn(W.findings, status))
      && Object.keys(mark.points).every(key => /^\d+$/.test(key)) && typeof mark.note === "string";
    const validHistory = entry => isObject(entry) && safeId(entry.id) && isText(entry.title) && isText(entry.completedAt)
      && [20, 40, 60].includes(entry.max) && scoreInRange(entry.score, entry.max)
      && Array.isArray(entry.parts) && entry.parts.length > 0 && entry.parts.every(part => isObject(part)
        && [20, 40].includes(part.max) && scoreInRange(part.score, part.max)
        && (part.type === "test" ? Array.isArray(part.results) && part.results.every(result =>
          isObject(result) && safeId(result.itemId) && typeof result.answer === "string"
          && ["correct", "wrong", "blank"].includes(result.status) && scoreInRange(result.seconds, Number.MAX_SAFE_INTEGER))
          : ["written", "practical_case"].includes(part.type) && safeId(part.itemId) && typeof part.answer === "string"
            && typeof part.notes === "string" && typeof part.evaluated === "boolean"
            && (part.seconds === undefined || scoreInRange(part.seconds, Number.MAX_SAFE_INTEGER))
            && (part.plan === undefined || validPlan(part.plan))
            && (part.writingRubric === undefined || (part.type === "written" && writingRubric(part.writingRubric) &&
              validAssessment(part.assessment, part.writingRubric, part.evaluated)))
            && validTable(part.ratings, points => Number.isInteger(points) && scoreInRange(points, part.max))));
    if (!validTable(value.notes, note => datedNote(note) &&
      (note.previous === undefined || (Array.isArray(note.previous) && note.previous.every(datedNote))))
      || !validTable(value.favorites, flag => flag === true)
      || !validTable(value.marks, mark => Object.hasOwn(marks, mark))
      || !Array.isArray(value.cards) || !value.cards.every(card => isObject(card) && safeId(card.id) && isText(card.front) && isText(card.back))
      || !validTable(value.drafts, draft => isObject(draft) && typeof draft.answer === "string" && typeof draft.notes === "string"
        && (draft.plan === undefined || validPlan(draft.plan)))
      || !Array.isArray(value.history) || !value.history.every(validHistory)
      || ![1, 1.1, 1.2].includes(value.font)) throw new Error("Algunes dades de la còpia tenen un format incorrecte.");
    const topicProgress = value.topicProgress === undefined ? {} : value.topicProgress;
    const topicKeys = new Set(PLACI_BANK.topics.map(topic => String(topic.id)));
    if (!isObject(topicProgress) || !Object.entries(topicProgress).every(([key, level]) => topicKeys.has(key) && topicLevels.includes(level))) {
      throw new Error("Els estats del mapa d’estudi no tenen un format compatible.");
    }
    const bank = checkBank(value.bank);
    const byId = new Map([...PLACI_BANK.items, ...bank].map(item => [item.id, item]));
    const session = value.session;
    if (session !== null) {
      if (!isObject(session) || !safeId(session.id) || !isText(session.title) || (session.mode !== "study" && !Object.hasOwn(W.modes, session.mode))
        || !optionalText(session.originDetail)
        || !Array.isArray(session.ids) || session.ids.length === 0 || new Set(session.ids).size !== session.ids.length || !session.ids.every(itemId => byId.has(itemId))
        || !Number.isInteger(session.index) || session.index < 0 || session.index >= session.ids.length
        || !validTable(session.answers, answer => typeof answer === "string")
        || !validTable(session.checked, flag => flag === true) || !validTable(session.flags, flag => flag === true)
        || !validTable(session.tally, seconds => scoreInRange(seconds, Number.MAX_SAFE_INTEGER))
        || !validTable(session.noteDrafts, note => typeof note === "string")
        || (session.plans !== undefined && !validTable(session.plans, validPlan))
        || (session.deadline !== null && !Number.isFinite(session.deadline))) throw new Error("La sessió de la còpia és incompatible.");
    }
    return { ...fresh(), notes: value.notes, favorites: value.favorites, marks: value.marks, topicProgress, cards: value.cards,
      drafts: value.drafts, history: value.history, bank, session, font: value.font };
  }

  function load() {
    try {
      const content = localStorage.getItem(key);
      return content ? { data: restore(JSON.parse(content)), error: "" } : { data: fresh(), error: "" };
    } catch {
      return { data: fresh(), error: "No s’han pogut llegir les dades locals. Pots recuperar-les des d’una còpia al Quadern." };
    }
  }
  function save(data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }
  function shuffled(list) {
    const copy = [...list];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }
  function grade(items, answers, tally) {
    const results = items.map(item => {
      const answer = answers[item.id] || "";
      return { itemId: item.id, answer, seconds: Math.max(0, Math.round(tally[item.id] || 0)),
        status: !answer ? "blank" : answer === item.correct_option_id ? "correct" : "wrong" };
    });
    const correct = results.filter(result => result.status === "correct").length;
    const wrong = results.filter(result => result.status === "wrong").length;
    return { type: "test", max: 20, score: results.length ? correct * 20 / results.length : 0,
      correct, wrong, blank: results.length - correct - wrong, results };
  }
  const canReveal = (session, itemId) => session.mode === "study" && Boolean(session.checked[itemId]);
  function toCsv(rows) {
    const cell = value => {
      const input = String(value ?? "");
      const safe = /^[\s]*[=+@-]|^[\t\r\n]/.test(input) ? "'" + input : input;
      return '"' + safe.replaceAll('"', '""') + '"';
    };
    return "\uFEFF" + rows.map(row => row.map(cell).join(",")).join("\r\n");
  }
  return { types, difficulty, marks, topicLevels, id, now, fresh, checkBank, restore, load, save, shuffled, grade, canReveal, toCsv };
})();
