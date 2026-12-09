"use strict";

(() => {
  const B = PLACI_BANK;
  const S = PLACI_STUDY;
  const W = PLACI_WRITING;
  const main = document.querySelector("#main");
  const sidebar = document.querySelector("#sidebar");
  const topbar = document.querySelector("#topbar");
  const dialog = document.querySelector("#dialog");
  const toast = document.querySelector("#toast");
  const loaded = S.load();
  let data = loaded.data;
  const transient = { bankFilters: { order: "tema" }, topicQuery: "", notebook: "notes", flipped: new Set(), menu: false, extraTopics: new Set() };
  let saveWarning = false;
  let toastTimer;
  let activeStamp = null;
  let persistTimer;
  let selectedResult = "";
  const allItems = () => [...B.items, ...data.bank];
  const itemById = id => allItems().find(item => item.id === id);
  const topicById = id => B.topics.find(topic => topic.id === Number(id));
  const styles = { multiple_choice: ["list", "green"], written: ["pen", "blue"], practical_case: ["briefcase", "peach"] };
  const icons = {
    logo: '<path d="M12 5.2C8.7 2.8 5.3 3.2 3 4v14c3-1 6-.8 9 1.5 3-2.3 6-2.5 9-1.5V4c-2.3-.8-5.7-1.2-9 1.2Z"/><path d="M12 5v14M6 8.5c1-.1 2.1 0 3 .5m6 0c.9-.5 2-.6 3-.5"/>',
    home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
    list: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 3h6v4H9zM8 11h8m-8 4h8"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6m4 4 1-1"/>',
    pen: '<path d="m4 15 11-11a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-5 1zM14 5l5 5"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12c6 3 12 3 18 0m-9 1v3"/>',
    book: '<path d="M5 19a2 2 0 0 1 2-2h13M7 3h13v18H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 5h7m-7 4h5"/>',
    note: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h3m-3 5h3m-3 5h3m6-9h4m-4 4h4"/>',
    chart: '<path d="M4 3v17h17M8 15v2m4-6v6m4-9v9m4-13v13"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    "study-empty": '<circle cx="12" cy="12" r="8"/>',
    "study-half": '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".7"/>',
    bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.2c-1.5 1-2 1.3-2 2.8m0 3h.01"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    building: '<path d="M3 21h18M5 18V9h14v9M3 9l9-6 9 6m-12 3v6m6-6v6"/>',
    heart: '<path d="M20 5c-2-2-5-1.7-8 1.1C9 3.3 6 3 4 5c-2.5 2.5-2 6 0 8l8 7 8-7c2-2 2.5-5.5 0-8z"/>',
    scale: '<path d="M12 3v18m-5 0h10M4 7h16M6 7l-4 7h8zM18 7l-4 7h8z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m0-15a3 3 0 0 1 0 6m3 3a4 4 0 0 1 3 4v2"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="17" r="2.5"/><circle cx="19" cy="17" r="2.5"/><path d="m10.5 7-4 7.5m7-7.5 4 7.5M7.5 17h9"/>',
    file: '<path d="M5 3h9l5 5v13H5zm9 0v6h5M8 13h8m-8 4h6"/>',
    message: '<path d="M4 5h16v12H9l-5 4zm4 4h8m-8 4h6"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    flag: '<path d="M5 21V4c4-3 6 2 11 0l3-1v11l-3 1c-5 2-7-3-11 0"/>',
    download: '<path d="M12 3v11m-4-4 4 4 4-4M4 15v5h16v-5"/>',
    upload: '<path d="M12 15V4m-4 4 4-4 4 4M4 15v5h16v-5"/>',
    cards: '<rect x="6" y="6" width="14" height="14" rx="2"/><path d="M16 3H4a1 1 0 0 0-1 1v12m7-5h6m-6 4h4"/>',
    circle: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>'
  };
  const icon = (name, size = 20) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.circle) + '</svg>';
  const h = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const attr = (name, value) => " " + name + '="' + h(value) + '"';
  const option = (value, label, active) => "<option" + attr("value", value) + (String(value) === String(active) ? " selected" : "") + ">" + h(label) + "</option>";
  const targetTitle = id => id.startsWith("tema-") ? "Tema " + id.slice(5) + " · " + (topicById(id.slice(5))?.title || "") : itemById(id)?.title || id;
  const fmt = number => new Intl.NumberFormat("ca", { maximumFractionDigits: 2 }).format(number);
  const date = value => Number.isFinite(Date.parse(value)) ? new Intl.DateTimeFormat("ca", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value)) : "Data desconeguda";
  const countText = (count, singular, plural) => count + " " + (count === 1 ? singular : plural);
  const duration = seconds => {
    const time = Math.round(seconds);
    return Math.floor(time / 60) + " min " + (time % 60) + " s";
  };
  const list = (items, tag = "ul") => "<" + tag + ">" + items.map(item => "<li>" + h(item) + "</li>").join("") + "</" + tag + ">";
  const link = (label, href, kind = "button primary", image = "") => '<a class="' + kind + '"' + attr("href", href) + ">" + (image ? icon(image, 18) : "") + h(label) + "</a>";
  const btn = (label, action, kind = "button secondary", target = "", image = "", extra = "") => '<button type="button" class="' + kind + '"' + attr("data-action", action) + (target ? attr("data-id", target) : "") + extra + ">" + (image ? icon(image, 17) : "") + h(label) + "</button>";
  const badge = (text, tone = "neutral") => '<span class="badge ' + tone + '">' + h(text) + "</span>";
  const square = (name, tone = "green") => '<span class="square ' + tone + '">' + icon(name, 22) + "</span>";
  const external = source => '<a class="source" href="' + h(source.url) + '" target="_blank" rel="noopener noreferrer">' + icon("file", 17) + '<span><strong>' + h(source.document) + "</strong><small>" + h([source.kind, source.location].filter(Boolean).join(" · ")) + "</small></span></a>";
  const sources = refs => '<div class="sources">' + refs.map(external).join("") + "</div>";
  const nav = [
    ["inici", "Tauler d’estudi", "home"], ["mapa", "Mapa d’estudi", "map"],
    ["banc", "Banc d’exercicis", "list"], ["simulacres", "Simulacres", "timer"],
    ["desenvolupament", "Desenvolupament breu", "pen"], ["practics", "Supòsits pràctics", "briefcase"],
    ["temari", "Temari i recursos", "book"], ["quadern", "Quadern personal", "note"],
    ["progres", "Estadístiques", "chart"]
  ];
  const modeNames = { study: "Mode estudi", ...Object.fromEntries(Object.entries(W.modes).map(([id, [label]]) => [id, label])) };
  const resultStatus = { correct: "Encert", wrong: "Error", blank: "En blanc" };
  const studyStatus = {
    0: { name: "Pendent", plural: "pendents", glyph: "study-empty" },
    50: { name: "En estudi", plural: "en estudi", glyph: "study-half" },
    100: { name: "Treballat", plural: "treballats", glyph: "check" }
  };
  const topicLevel = topic => data.topicProgress[topic.id] || 0;
  const nextLevel = level => S.topicLevels[(S.topicLevels.indexOf(level) + 1) % S.topicLevels.length];
  const view = () => {
    const [page, detail = "", item = ""] = location.hash.slice(1).split("/");
    return [page || "inici", detail, item];
  };
  const go = path => location.hash === "#" + path ? render() : (location.hash = path);
  const norm = string => String(string || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  function notice(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
  }
  function persist() {
    clearTimeout(persistTimer);
    if (!S.save(data) && !saveWarning) {
      saveWarning = true;
      notice("El navegador no permet desar les dades. Exporta una còpia abans de tancar.");
    }
  }
  function deferSave() {
    clearTimeout(persistTimer);
    persistTimer = setTimeout(persist, 220);
  }
  function showDialog(title, body) {
    dialog.innerHTML = '<div class="dialog-inner"><div class="split dialog-heading"><h2 id="dialog-title">' + h(title) + '</h2>' + btn("Tanca", "close", "button quiet compact", "", "close") + "</div>" + body + "</div>";
    if (!dialog.open) dialog.showModal();
  }
  function confirm(title, detail, action, label, target = "") {
    showDialog(title, "<p>" + h(detail) + '</p><div class="actions dialog-actions">' +
      btn("Cancel·la", "close") + btn(label, action, "button primary", target) + "</div>");
  }
  function shell(page) {
    const active = page === "sessio" ? (data.session?.origin || "simulacres") : page === "correccio" ? "progres" : page;
    document.documentElement.style.fontSize = data.font * 100 + "%";
    sidebar.classList.toggle("is-open", transient.menu);
    sidebar.innerHTML = '<a class="brand" href="#inici">' + square("logo") + '<span><strong>Preparació PLACI</strong><small>Oposicions Anoia</small></span></a>' +
      '<nav><p class="nav-label">ESPAI D’ESTUDI</p>' + nav.map(([path, label, glyph]) =>
        '<a href="#' + path + '"' + (path === active ? ' class="current" aria-current="page"' : "") + ">" + icon(glyph, 19) + h(label) + "</a>").join("") + '</nav>' +
      '<div class="sidebar-bottom"><a class="bases-link" href="#temari/fonts">' + icon("file", 19) + '<span><strong>Bases de la convocatòria</strong><small>Grup A2 · BSC-INC-06</small></span>' + icon("chevron", 15) + '</a><p>' + icon("lock", 14) + " Progrés desat al navegador</p></div>";
    const breadcrumb = nav.find(([path]) => path === active)?.[1] || "Tauler d’estudi";
    topbar.innerHTML = '<div class="topbar-title">' + btn("", "menu", "icon-btn menu-button", "", "menu", ' aria-label="Menú principal" aria-controls="sidebar" aria-expanded="' + transient.menu + '"') +
      '<a class="crumb-root" href="#inici">Espai d’estudi</a><span class="crumb-divider" aria-hidden="true">/</span><strong>' + h(breadcrumb) + '</strong></div>' +
      '<div class="topbar-right">' + (data.session ? link("Continua la sessió", "#sessio", "button quiet compact", "timer") : "") +
      btn("Aa", "font", "icon-btn font-button", "", "", ' aria-label="Canvia la mida del text" title="Canvia la mida del text"') + '</div>';
  }
  function header(title, content, action = "") {
    return '<header class="page-head split"><div><h1>' + h(title) + "</h1><p>" + h(content) + "</p></div>" + action + "</header>";
  }
  function cardEmpty(glyph, title, copy, action = "") {
    return '<div class="empty">' + square(glyph) + "<div><strong>" + h(title) + "</strong><p>" + h(copy) + "</p>" + action + "</div></div>";
  }
  function overview() {
    const perItem = new Map(), perTopic = new Map();
    const attempts = data.history.flatMap(result => result.parts).flatMap(part => part.type === "test" ? part.results : []);
    for (const attempt of attempts) {
      const current = perItem.get(attempt.itemId) || { wrong: 0, latest: "" };
      if (attempt.status === "wrong") current.wrong++;
      current.latest = attempt.status;
      perItem.set(attempt.itemId, current);
      for (const topic of itemById(attempt.itemId)?.topic_ids || []) {
        const stats = perTopic.get(topic) || { correct: 0, total: 0 };
        stats.total++;
        if (attempt.status === "correct") stats.correct++;
        perTopic.set(topic, stats);
      }
    }
    const practiced = new Set(attempts.map(attempt => attempt.itemId));
    for (const entry of data.history) for (const part of entry.parts) if (part.type !== "test") practiced.add(part.itemId);
    return { perItem, perTopic, attempts, practiced };
  }
  function recent(entries) {
    if (!entries.length) return cardEmpty("timer", "Encara no hi ha intents", "Quan lliuris una sessió, la trobaràs aquí.");
    return '<div class="recent">' + entries.map(entry => '<a href="#correccio/' + h(entry.id) + '">' + square(entry.max === 40 ? "briefcase" : "timer", "green") +
      '<span><strong>' + h(entry.title) + '</strong><small>' + h(date(entry.completedAt)) + ' · ' + h(modeNames[entry.mode] || "Mode estudi") + '</small></span><b>' +
      (entry.parts.some(part => part.type !== "test" && !part.evaluated) ? "Pendent" : fmt(entry.score) + " / " + h(entry.max)) + "</b></a>").join("") + "</div>";
  }
  function studySummary() {
    const levels = B.topics.map(topicLevel);
    const percent = Math.round(levels.reduce((sum, level) => sum + level, 0) * 10 / levels.length) / 10;
    return '<div class="study-summary"><div class="study-summary-meter"><div class="split"><span>Progrés del temari</span><strong>' +
      fmt(percent) + '%</strong></div><progress max="100" value="' + percent + '" aria-label="Progrés del temari"></progress></div>' +
      '<ul class="study-legend" aria-label="Estats d’estudi">' + S.topicLevels.map(level => {
        const status = studyStatus[level];
        const count = levels.filter(value => value === level).length;
        return '<li data-level="' + level + '" title="' + status.name + ' · ' + level + '%">' +
          icon(status.glyph, 16) + '<span>' + count + ' ' + h(count === 1 ? status.name.toLocaleLowerCase("ca") : status.plural) + '</span></li>';
      }).join("") + "</ul></div>";
  }
  function studyCellLabel(topic, level) {
    const next = nextLevel(level);
    return "Tema " + topic.id + " · " + topic.title + " " + studyStatus[level].name + ", " + level + "%. El següent estat és " + studyStatus[next].name + ".";
  }
  const studyLevelMarkup = level => icon(studyStatus[level].glyph, 16) + "<span>" + level + "%</span>";
  function studyGroupCount(domain) {
    let done = 0;
    for (let topicId = domain.start; topicId <= domain.end; topicId++) {
      if (data.topicProgress[topicId] === 100) done++;
    }
    return done + " de " + (domain.end - domain.start + 1) + " treballats";
  }
  function studyMap() {
    const groups = B.domains.map(domain => {
      const tiles = B.topics.filter(topic => topic.domain === domain).map(topic => {
        const level = topicLevel(topic);
        return '<button class="study-tile" type="button" data-action="study-topic" data-id="' + topic.id + '" data-level="' + level + '"' +
          attr("title", topic.title) + attr("aria-label", studyCellLabel(topic, level)) + '><span class="study-tile-top"><strong>' + topic.id +
          '</strong><span class="study-tile-level" aria-hidden="true">' + studyLevelMarkup(level) + '</span></span><span class="study-tile-name">' +
          h(topic.shortTitle) + '</span></button>';
      }).join("");
      return '<section class="study-group panel"><div class="study-group-head">' + square(domain.icon, domain.tone) +
        '<div><h3>' + h(domain.title) + '</h3><span class="study-group-count">' + studyGroupCount(domain) +
        '</span></div></div><div class="study-tiles">' + tiles + "</div></section>";
    });
    return header("Mapa d’estudi", "Cada toc avança l’estat. Si tornes a tocar un tema treballat, el marques com a pendent.") +
      '<div class="study-map-status panel panel-pad"><p class="study-cycle"><span>Pendent <b>0%</b></span><i aria-hidden="true">→</i>' +
      '<span>En estudi <b>50%</b></span><i aria-hidden="true">→</i><span>Treballat <b>100%</b></span></p>' +
      '<div data-study-summary>' + studySummary() + '</div></div><span class="screen-reader-only" id="study-announcement" role="status"></span>' +
      '<section class="section study-map-general"><div class="section-head"><h2>Temari general</h2></div>' + groups[0] + "</section>" +
      '<section class="section"><div class="section-head"><h2>Temari específic</h2></div><div class="study-map-groups">' +
      groups.slice(1).join("") + "</div></section>";
  }
  function cycleStudyTopic(button) {
    const topic = topicById(button.dataset.id);
    if (!topic) return;
    const level = nextLevel(topicLevel(topic));
    if (level) data.topicProgress[topic.id] = level;
    else delete data.topicProgress[topic.id];
    persist();
    button.dataset.level = level;
    button.setAttribute("aria-label", studyCellLabel(topic, level));
    button.querySelector(".study-tile-level").innerHTML = studyLevelMarkup(level);
    button.closest(".study-group").querySelector(".study-group-count").textContent = studyGroupCount(topic.domain);
    main.querySelector("[data-study-summary]").innerHTML = studySummary();
    main.querySelector("#study-announcement").textContent = "Tema " + topic.id + ". " + studyStatus[level].name + ", " + level + "%.";
  }
  function dashboard() {
    const stats = overview();
    const successful = stats.attempts.filter(attempt => attempt.status === "correct").length;
    const reviewed = new Set([...stats.practiced].flatMap(id => itemById(id)?.topic_ids || []));
    const review = [...stats.perItem.values()].filter(item => item.latest === "wrong" || item.latest === "blank").length;
    const metrics = [
      ["book", "green", reviewed.size + " / 60", "Temes practicats"],
      ["check", "blue", stats.attempts.length ? Math.round(successful * 100 / stats.attempts.length) + "%" : "—", "Encerts al test"],
      ["timer", "peach", data.history.length, "Sessions lliurades"],
      ["bookmark", "rose", Object.keys(data.favorites).length, "Exercicis desats"]
    ];
    const testCount = allItems().filter(item => item.type === "multiple_choice").length;
    const writtenCount = allItems().filter(item => item.type === "written").length;
    const caseCount = allItems().filter(item => item.type === "practical_case").length;
    const cards = [
      ["list", "green", "Banc d’exercicis", testCount + " preguntes de test del temari general i específic.", "Obre el banc", "#banc"],
      ["timer", "blue", "Simulacre teòric", "Tria les preguntes i el temps. En mode examen veuràs la correcció en lliurar.", "Configura el simulacre", "#simulacres"],
      ["pen", "blue", "Desenvolupament breu", writtenCount + " preguntes curtes del temari específic amb resposta model i rúbrica.", "Practica el desenvolupament", "#desenvolupament"],
      ["briefcase", "peach", "Supòsits pràctics", caseCount + " casos per aplicar els coneixements amb editor, rúbrica i resposta model.", "Explora els supòsits", "#practics"]
    ];
    return '<section class="hero"><div class="hero-picture" aria-hidden="true"></div><div class="hero-content">' +
      '<p class="hero-context">' + icon("pin", 15) + " CONSELL COMARCAL DE L’ANOIA</p>" +
      '<h1>Prepara l’oposició<br>amb criteri.</h1><p class="hero-description">Tècnic/a d’Acció Comunitària Inclusiva (PLACI)<br>Subgrup A2 · BSC-INC-06</p><div class="actions">' +
      (data.session ? link("Continua la sessió", "#sessio", "button hero-primary", "timer") : link("Comença a practicar", "#simulacres", "button hero-primary", "timer")) +
      link("Consulta el temari", "#temari", "button hero-secondary") + "</div></div></section>" +
      '<section class="section"><div class="section-head split"><h2>El teu progrés</h2>' + link("Veure estadístiques", "#progres", "text-link") + '</div><div class="metrics">' +
      metrics.map(([glyph, tone, number, name]) => '<div class="metric">' + square(glyph, tone) + '<div><strong>' + h(number) + '</strong><span>' + h(name) + "</span></div></div>").join("") +
      '</div><div class="panel panel-pad study-dashboard"><div class="split study-dashboard-header"><h3>Mapa d’estudi</h3>' +
      link("Obre el mapa", "#mapa", "text-link", "map") + '</div>' + studySummary() + '</div></section>' +
      '<section class="section"><div class="section-head"><h2>Tria com vols practicar</h2></div><div class="study-cards">' +
      cards.map(([glyph, tone, title, copy, label, href]) => '<article class="study-card">' + square(glyph, tone) + "<h3>" + h(title) + "</h3><p>" + h(copy) + "</p>" + link(label, href, "text-link") + "</article>").join("") +
      '</div></section><div class="dashboard-lower section"><section><div class="section-head"><h2>Activitat recent</h2></div><div class="panel panel-pad">' + recent(data.history.slice(-3).reverse()) +
      '</div></section><section><div class="section-head"><h2>Proper repàs</h2></div><div class="panel panel-pad">' +
      (review ? cardEmpty("target", review + " per revisar", "Torna a practicar els errors o les preguntes en blanc.", btn("Inicia un repàs", "review", "text-link"))
        : cardEmpty("target", "Comença amb el temari", "Fes una primera pràctica per identificar quins temes vols reforçar.", link("Explora els 60 temes", "#temari", "text-link"))) + "</div></section></div>";
  }

  function topicInScope(id, scope) {
    if (scope === "general") return id <= 12;
    if (scope === "especific") return id >= 13;
    return true;
  }
  function scopeOptions(active = "") {
    return option("", "Tot el temari", active) + option("general", "General · temes 1–12", active) +
      option("especific", "Específic · temes 13–60", active);
  }
  function topicsOptions(active, scope, placeholder = "Tots els temes") {
    return option("", placeholder, active) + B.topics.filter(topic => topicInScope(topic.id, scope))
      .map(topic => option(topic.id, topic.id + " · " + topic.title, active)).join("");
  }
  function labelSelect(name, label, options) {
    return '<label class="field"><span>' + h(label) + '</span><select name="' + name + '">' + options + "</select></label>";
  }
  function itemCard(item) {
    const [glyph, tone] = styles[item.type];
    return '<article class="exercise-card panel">' + square(glyph, tone) + '<div class="exercise-copy"><div class="badges">' +
      badge(S.types[item.type], tone) + badge(S.difficulty[item.difficulty]) +
      (item.status === "reviewed" ? "" : badge(item.status === "draft" ? "Esborrany" : "Pendent de revisió", "peach")) +
      '</div><h3>' + h(item.title) + '</h3><p>' + h(item.prompt || item.context) + '</p><small>' +
      h(item.domain) + " · " + (item.topic_ids.length === 1 ? "Tema " : "Temes ") + h(item.topic_ids.join(", ")) +
      (item.suggested_time_minutes ? " · " + h(item.suggested_time_minutes) + " min orientatius" : "") +
      '</small></div><div class="exercise-actions">' +
      btn("", "favorite", "icon-btn favorite", item.id, "bookmark", ' aria-label="Desa com a favorit" aria-pressed="' + Boolean(data.favorites[item.id]) + '"') +
      btn(item.type === "practical_case" ? "Obre el cas" : item.type === "written" ? "Tria un mode" : "Practica",
        "open-item", "button secondary compact", item.id) + '</div></article>';
  }
  function bankResults() {
    const f = transient.bankFilters;
    const { perItem } = overview();
    const query = norm(f.q);
    const items = allItems().filter(item => topicInScope(item.topic_ids[0], f.scope) &&
      (!f.type || item.type === f.type) && (!f.topic || item.topic_ids.includes(Number(f.topic))) &&
      (!f.domain || item.domain === f.domain) && (!f.difficulty || item.difficulty === f.difficulty) &&
      (!f.source || item.source_refs.some(source => source.document === f.source)) &&
      (!query || norm([item.title, item.prompt, item.context, item.domain, ...item.topic_ids.map(id => topicById(id)?.title)].join(" ")).includes(query)) &&
      (!f.status || (f.status === "favorite" ? data.favorites[item.id] : f.status === "marked" ? data.marks[item.id]
        : f.status === "pending" ? !perItem.has(item.id) && !data.history.some(entry => entry.parts.some(part => part.itemId === item.id))
        : perItem.get(item.id)?.latest === f.status)));
    if (f.order === "aleatori") {
      items.sort((a, b) => (transient.randomOrder.get(a.id) ?? 9999) - (transient.randomOrder.get(b.id) ?? 9999));
    } else {
      items.sort((a, b) => a.topic_ids[0] - b.topic_ids[0]);
    }
    return '<div class="split results-line"><p role="status">' + items.length + (items.length === 1 ? " exercici" : " exercicis") + "</p>" +
      (items.length && items.every(item => item.type === "multiple_choice") ? btn("Practica aquesta selecció", "filtered-test", "button secondary compact") : "") +
      '</div><div class="exercise-stack">' + (items.length ? items.map(itemCard).join("") : cardEmpty("search", "Cap exercici amb aquests filtres", "Canvia la cerca o restableix els filtres.")) + "</div>";
  }
  function bank() {
    const f = transient.bankFilters;
    const options = (entries, active, empty) => option("", empty, active) + Object.entries(entries).map(([id, title]) => option(id, title, active)).join("");
    const documents = [...new Set(allItems().flatMap(item => item.source_refs.map(source => source.document)))].sort((a, b) => a.localeCompare(b, "ca"));
    return header("Banc d’exercicis", "Cerca per tema, tipus o dificultat i practica al teu ritme.") +
      '<form id="bank-filters" class="panel panel-pad filters"><div class="filter-grid bank-main-filters">' +
      '<label class="field search-field"><span>Cerca</span><span class="search-input">' + icon("search", 18) +
      '<input type="search" name="q" placeholder="Cerca un exercici…"' + attr("value", f.q) + "></span></label>" +
      labelSelect("scope", "Part del temari", scopeOptions(f.scope)) +
      labelSelect("topic", "Tema", topicsOptions(f.topic || "", f.scope)) +
      labelSelect("type", "Tipus", options(S.types, f.type, "Tots els tipus")) +
      labelSelect("difficulty", "Dificultat", options(S.difficulty, f.difficulty, "Tots els nivells")) + '</div>' +
      '<details class="filter-extra"' + (f.domain || f.source || f.status || f.order === "aleatori" ? " open" : "") + '><summary>Més filtres i ordenació</summary><div class="filter-grid">' +
      labelSelect("domain", "Àmbit", option("", "Tots els àmbits", f.domain) + B.domains.map(domain => option(domain.title, domain.title, f.domain)).join("")) +
      labelSelect("source", "Font", option("", "Totes les fonts", f.source) + documents.map(title => option(title, title, f.source)).join("")) +
      labelSelect("status", "Estat personal", options({ pending: "Pendent", correct: "Encertat", wrong: "Fallat", blank: "En blanc", favorite: "Favorit", marked: "Marcat" }, f.status, "Tots els estats")) +
      labelSelect("order", "Ordre", option("tema", "Per tema", f.order) + option("aleatori", "Aleatori", f.order)) + "</div></details>" +
      btn("Restableix filtres", "reset-filters", "text-link") + '</form><div id="bank-results">' + bankResults() + "</div>";
  }
  const writingCandidates = (topic = "") => allItems().filter(item => item.type === "written" &&
    (!topic || item.topic_ids.includes(Number(topic)))).sort((a, b) => a.topic_ids[0] - b.topic_ids[0]);
  const verbFor = item => item.writing?.verb || W.identifyVerb(item.prompt);
  const confidential = mode => ["outline", "autonomous", "exam"].includes(mode);
  function writingModeDialog(item) {
    showDialog("Com vols practicar?", '<form id="written-mode-form"' + attr("data-id", item.id) +
      '><p>' + h(item.prompt) + '</p><label class="field"><span>Temps (minuts, opcional)</span>' +
      '<input type="number" name="minutes" min="1" max="240" placeholder="Sense límit"></label><div class="writing-modes">' +
      Object.entries(W.modes).map(([id, [title, description]]) => '<button class="writing-mode" type="submit" name="mode"' +
        attr("value", id) + '><strong>' + h(title) + '</strong><span>' + h(description) + '</span></button>').join("") + "</div></form>");
  }
  function writingGuide() {
    const definitions = rows => '<dl class="writing-definitions">' + rows.map(([title, detail]) =>
      "<div><dt>" + h(title) + "</dt><dd>" + h(detail) + "</dd></div>").join("") + "</dl>";
    return '<details class="panel panel-pad section"><summary>Guia per estructurar la resposta</summary>' +
      '<p>Comença amb la resposta directa. Tria els blocs que t’ajudin a justificar-la i cita les fonts quan siguin pertinents. Com a exercici, pots provar un format de 120–180 paraules o un de 180–250 si et cal més desenvolupament.</p>' +
      '<p>L’estructura, l’extensió i la rúbrica són orientacions d’entrenament.</p>' +
      definitions(W.blocks) + '<h3>Què demana cada verb</h3>' + definitions(Object.values(W.verbs)) + "</details>";
  }
  function development(detail) {
    if (detail === "progres") return writingProgress();
    const topic = topicById(detail);
    const items = writingCandidates(topic?.id);
    return header("Desenvolupament breu", topic ? "Tema " + topic.id + " · " + topic.title : "Entrena la resposta escrita de la part teòrica.",
        link("Progrés d’escriptura", "#desenvolupament/progres", "button secondary", "chart")) +
      '<div class="panel panel-pad"><div class="actions writing-toolbar">' +
      labelSelect("writing-topic", "Tema", topicsOptions(topic?.id || "", "")) +
      btn("Tria una pregunta a l’atzar", "random-written", "button primary", topic?.id, "pen", items.length ? "" : " disabled") +
      '</div></div>' + writingGuide() +
      '<div class="exercise-stack section">' + (items.length ? items.map(itemCard).join("") :
        cardEmpty("pen", "Cap pregunta escrita vinculada", "Tria un altre tema o consulta els exercicis del banc.")) + "</div>";
  }
  function practical() {
    return header("Supòsits pràctics", "Practica decisions tècniques d’acció comunitària a partir de casos situats a l’Anoia.") +
      '<div class="callout">' + square("briefcase", "peach") + '<div><strong>Prova pràctica · 40 punts</strong><p>Mínim oficial de 20 punts. En cada cas, la rúbrica i el temps suggerit són orientatius.</p></div></div>' +
      '<div class="exercise-stack section">' + allItems().filter(item => item.type === "practical_case").map(itemCard).join("") + "</div>";
  }
  function simulation(detail) {
    const written = itemById(detail);
    const selected = written?.type === "written" ? written : null;
    const kind = selected ? "written" : "test";
    const minutes = selected ? transient.simMinutes || "" : "";
    delete transient.simMinutes;
    return header("Simulacres", "Prepara una sessió amb el nombre de preguntes, els temes i el temps que necessites.") +
      '<div class="sim-grid"><form id="sim-form" class="panel panel-pad"><h2>Configura el simulacre</h2><div class="form-grid">' +
      labelSelect("kind", "Tipus de prova", option("test", "Teòrica · tipus test", kind) + option("written", "Teòrica · desenvolupament breu", kind) +
        option("mixed", "Teòrica · test i desenvolupament") + option("practical_case", "Pràctica · supòsit") +
        option("combined", "Combinada · test, supòsit i desenvolupament opcional")) +
      labelSelect("mode", "Mode", option("exam", "Mode examen", "exam") + option("study", "Mode estudi")) +
      '<div id="sim-test-controls" class="form-grid wide">' + labelSelect("scope", "Part del temari", scopeOptions()) +
      labelSelect("topic", "Tema del test", topicsOptions("")) +
      labelSelect("difficulty", "Dificultat del test", option("", "Tots els nivells", "") + Object.entries(S.difficulty).map(([id, name]) => option(id, name)).join("")) +
      '<details class="wide"><summary>Combina diversos temes</summary><div class="actions">' +
      labelSelect("extraTopic", "Tema addicional", topicsOptions("", "", "Tria un tema")) +
      btn("Afegeix el tema", "add-topic", "button secondary compact", "", "plus") + '</div><div class="actions" id="extra-topics"></div></details>' +
      '<label class="field"><span>Nombre de preguntes de test</span><input type="number" name="count" min="1" value="10" required><small id="sim-availability"></small></label></div>' +
      '<div id="sim-written-controls" class="form-grid wide" hidden>' +
      labelSelect("writtenTopic", "Tema del desenvolupament", topicsOptions(selected?.topic_ids[0], "")) +
      '<label class="field"><span>Nombre de preguntes de desenvolupament</span><input type="number" name="writtenCount" min="1" value="1" required><small id="sim-written-availability"></small></label>' +
      '<label class="field wide" id="sim-written-pick"><span>Pregunta de desenvolupament</span><select name="writtenItem">' +
      (selected ? option(selected.id, selected.title, selected.id) : "") + '</select></label></div>' +
      '<label class="field" id="sim-item-control" hidden><span>Supòsit pràctic</span><select name="item"></select></label>' +
      '<label class="field"><span>Temps (minuts, opcional)</span><input type="number" name="minutes" min="1" max="240" placeholder="Sense límit"' +
      attr("value", minutes) + '><small>Durada de pràctica configurable.</small></label>' +
      '</div><div class="actions"><button type="submit" class="button primary">' + icon("timer", 18) + ' Inicia el simulacre</button>' +
      (data.session ? link("Reprèn la sessió", "#sessio", "text-link") : "") + '</div></form>' +
      '<section class="panel panel-pad sim-rules"><h2>Puntuació de l’oposició</h2><div><strong>Teòrica</strong><b>20 punts</b><p>Mínim de 10. Les respostes errònies i en blanc puntuen 0.</p></div>' +
      '<div><strong>Pràctica</strong><b>40 punts</b><p>Mínim de 20. El tribunal pot plantejar un o diversos supòsits.</p></div>' +
      '<p>En una prova combinada cal assolir cada mínim. La fase posterior de concurs té un màxim propi de 30 punts.</p>' +
      '<p>En aquest simulador, els 20 punts de teoria es reparteixen a parts iguals entre les preguntes de test i de desenvolupament seleccionades. Cada resposta escrita es revisa per separat amb la seva rúbrica.</p>' +
      '<p>La longitud, el temps i les quatre opcions del banc formen part del format de pràctica.</p>' + external(B.ref("generals", "Apartats 6–8, p. 9–11", "#page=9")) + "</section></div>";
  }
  function updateSimulation({ clamp = true } = {}) {
    const form = document.querySelector("#sim-form");
    if (!form) return;
    const scope = form.elements.scope.value;
    if (scope !== (form.dataset.scope || "")) {
      form.dataset.scope = scope;
      form.elements.topic.innerHTML = topicsOptions(form.elements.topic.value, scope);
      form.elements.extraTopic.innerHTML = topicsOptions("", scope, "Tria un tema");
      for (const id of transient.extraTopics) if (!topicInScope(id, scope)) transient.extraTopics.delete(id);
    }
    const config = new FormData(form);
    const kind = config.get("kind");
    const hasTest = ["test", "mixed", "combined"].includes(kind);
    const hasWritten = ["written", "mixed", "combined"].includes(kind);
    const hasPractical = ["practical_case", "combined"].includes(kind);
    const countField = form.elements.count;
    const count = hasTest ? testCandidates(config).length : 0;
    form.querySelector("#sim-test-controls").hidden = !hasTest;
    countField.disabled = !hasTest || count === 0;
    countField.max = count || 1;
    if (count && Number(countField.value) > count) countField.value = count;
    form.querySelector("#sim-availability").textContent = count + (count === 1 ? " pregunta disponible" : " preguntes disponibles");
    form.querySelector("#extra-topics").innerHTML = [...transient.extraTopics].map(id => btn("Tema " + id + " · Treu", "remove-topic", "button quiet compact",
      String(id), "close", attr("aria-label", "Treu el tema " + id + " · " + topicById(id).title))).join("");
    const itemControl = form.querySelector("#sim-item-control");
    itemControl.hidden = !hasPractical;
    const options = allItems().filter(item => item.type === "practical_case").sort((a, b) => a.topic_ids[0] - b.topic_ids[0]);
    const itemSelect = form.elements.namedItem("item");
    const pick = itemSelect.value;
    itemSelect.innerHTML = options.map(item => option(item.id, "Tema " + item.topic_ids[0] + " · " + item.title, pick)).join("");
    itemSelect.disabled = !hasPractical;
    const writtenList = writingCandidates(form.elements.writtenTopic.value);
    const writtenField = form.elements.writtenCount;
    const minimum = kind === "combined" ? 0 : 1;
    if (form.dataset.kind !== kind && hasWritten) writtenField.value = minimum;
    form.dataset.kind = kind;
    writtenField.min = minimum;
    writtenField.max = writtenList.length || minimum;
    if (clamp && writtenList.length && writtenField.value !== "") {
      writtenField.value = Math.max(minimum, Math.min(Number(writtenField.value), writtenList.length));
    } else if (!writtenList.length && kind === "combined") {
      writtenField.value = 0;
    }
    writtenField.disabled = !hasWritten || !writtenList.length;
    form.querySelector("#sim-written-controls").hidden = !hasWritten;
    form.querySelector("#sim-written-availability").textContent = countText(writtenList.length, "pregunta disponible", "preguntes disponibles");
    const writtenSelect = form.elements.writtenItem;
    const writtenPick = writtenSelect.value;
    const canPick = hasWritten && Number(writtenField.value) === 1 && writtenList.length > 0;
    writtenSelect.innerHTML = option("", "A l’atzar", writtenPick) +
      writtenList.map(item => option(item.id, "Tema " + item.topic_ids[0] + " · " + item.title, writtenPick)).join("");
    writtenSelect.disabled = !canPick;
    form.querySelector("#sim-written-pick").hidden = !canPick;
    form.elements.mode.disabled = hasWritten && (kind !== "combined" || Number(writtenField.value) > 0);
    if (form.elements.mode.disabled) form.elements.mode.value = "exam";
    form.querySelector('[type="submit"]').disabled = (hasTest && !count) || (hasPractical && !options.length) ||
      (hasWritten && minimum > 0 && !writtenList.length);
  }
  function testCandidates(config) {
    const topics = new Set(transient.extraTopics);
    if (config.get("topic")) topics.add(Number(config.get("topic")));
    return allItems().filter(item => item.type === "multiple_choice" && topicInScope(item.topic_ids[0], config.get("scope")) &&
      (!topics.size || item.topic_ids.some(id => topics.has(id))) &&
      (!config.get("difficulty") || item.difficulty === config.get("difficulty")));
  }

  function topicPage(detail) {
    if (detail === "fonts") {
      return header("Fonts i criteris editorials", "Consulta les bases, la documentació territorial i les notes de revisió.") +
        '<section class="panel panel-pad"><h2>Documents de referència</h2>' + sources([
          B.ref("bases", "Base segona · funcions. Base cinquena · temari"),
          B.ref("dogc", "DOGC núm. 9787, de 4 de novembre de 2026"),
          B.ref("generals", "Apartats 6–8, p. 9–11", "#page=9"),
          B.ref("estrategia", "Marc, diagnosi, objectius i Pla d’acció 2024–2027"),
          B.ref("diagnosi", "Resum executiu del 2020"),
          B.ref("eina", "Criteris, teoria del canvi i avaluació"),
          B.ref("pess", "Palanca 3 · acció comunitària i prevenció")
        ]) + '</section><section class="section"><div class="section-head"><h2>Notes de revisió</h2></div><div class="exercise-stack">' +
        B.alerts.map(alert => '<article class="panel panel-pad"><h3>' + h(alert.title) + "</h3><p>" + h(alert.text) + "</p>" + external(alert.source) + "</article>").join("") +
        '</div><p class="muted small">Banc d’exercicis · versió ' + h(B.version) + ' · revisió editorial del ' + h(date(B.reviewedAt)) + '.</p></section>';
    }
    const topic = topicById(detail);
    if (topic) {
      const exercises = allItems().filter(item => item.topic_ids.includes(topic.id));
      const related = exercises.filter(item => item.topic_ids[0] !== topic.id);
      const alert = B.alerts.find(alert => alert.topicId === topic.id);
      return link("Torna al temari", "#temari", "text-link back-link") + header("Tema " + topic.id, topic.title, btn("Afegeix una nota", "note", "button secondary", "tema-" + topic.id, "note")) +
        '<div class="badges">' + badge(topic.id <= 12 ? "Temari general" : "Temari específic", "green") + badge(topic.domain.title) + '</div>' +
        (alert ? '<div class="callout section">' + square("circle", "peach") + '<div><strong>' + h(alert.title) + '</strong><p>' + h(alert.text) + "</p></div></div>" : "") +
        '<section class="section panel panel-pad"><h2>' + (exercises.length ? "Fonts per estudiar aquest tema" : "Fonts inicials per preparar aquest tema") + "</h2>" +
        sources([B.ref("bases", "Base cinquena · temari"), ...topic.references]) + '</section><section class="section"><div class="section-head"><h2>Exercicis vinculats</h2>' +
        '<p>' + (exercises.length ? countText(exercises.length, "exercici", "exercicis") + " · " + countText(related.length, "transversal", "transversals") : "Tema pendent de cobertura al banc.") + '</p>' +
        link("Practica el desenvolupament d’aquest tema", "#desenvolupament/" + topic.id, "text-link", "pen") + '</div>' +
        '<div class="exercise-stack">' + exercises.map(itemCard).join("") + "</div></section>";
    }
    return header("Temari i recursos", "Els 12 temes generals i els 48 temes específics de la plaça PLACI.", link("Fonts i criteris", "#temari/fonts", "button secondary", "file")) +
      '<div class="callout topic-index-callout">' + square("book") + '<div><strong>Índex complet · 60 temes</strong><p>Cada tema indica els exercicis vinculats i les fonts disponibles.</p></div>' +
      link("Obre el mapa d’estudi", "#mapa", "text-link", "map") + '</div>' +
      '<label class="field topic-search section"><span>Cerca al temari</span><span class="search-input">' + icon("search", 18) +
      '<input type="search" id="topic-query" placeholder="Número o paraula clau…"' + attr("value", transient.topicQuery) + '></span></label>' +
      '<div class="topic-blocks" id="topic-results">' + topicResults() + "</div>";
  }
  function topicResults() {
    const q = norm(transient.topicQuery);
    const cards = B.domains.map(domain => {
      const topics = B.topics.filter(topic => topic.domain === domain && (!q || norm(topic.id + " " + topic.title).includes(q)));
      if (!topics.length) return "";
      return '<section class="panel topic-group"><div class="topic-group-head">' + square(domain.icon, domain.tone) +
        '<div><h2>' + h(domain.title) + '</h2><p>' + (domain.start <= 12 ? "Temari general" : "Temari específic") + " · " + domain.start + "–" + domain.end + "</p></div></div>" +
        topics.map(topic => {
          const count = allItems().filter(item => item.topic_ids.includes(topic.id)).length;
          return '<a class="topic-row" href="#temari/' + topic.id + '"><span class="topic-num">' + topic.id + "</span><span>" + h(topic.title) +
            '<small>' + (count ? count + (count === 1 ? " exercici vinculat" : " exercicis vinculats") : "Exercicis pendents") + '</small></span>' + icon("chevron", 16) + "</a>";
        }).join("") + "</section>";
    });
    return cards.some(Boolean) ? cards.join("") : cardEmpty("search", "Cap tema amb aquesta cerca", "Prova un número o una altra paraula.");
  }

  function notebook() {
    const labels = { notes: "Anotacions", saved: "Favorits i etiquetes", cards: "Targetes", data: "Importa i exporta" };
    const tabs = Object.entries(labels).map(([id, title]) =>
      btn(title, "notebook", "tab" + (id === transient.notebook ? " active" : ""), id, "", ' aria-pressed="' + (id === transient.notebook) + '"')).join("");
    let panel;
    if (transient.notebook === "notes") {
      const notes = Object.entries(data.notes).sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt));
      panel = '<div class="split section-head"><h2>Anotacions</h2>' + btn("Nova nota", "note", "button primary compact", "", "plus") + '</div>' +
        (notes.length ? notes.map(([id, note]) => '<article class="panel panel-pad notebook-entry"><div class="split"><h3>' + h(targetTitle(id)) +
          "</h3>" + btn("Edita", "note", "text-link", id) + '</div><p class="preline">' + h(note.text) + "</p><small>" +
          h([note.tags, date(note.updatedAt)].filter(Boolean).join(" · ")) + "</small>" +
          (Array.isArray(note.previous) && note.previous.length ? '<details><summary>Historial de canvis</summary>' + note.previous.map(change =>
            '<p class="preline">' + h(date(change.updatedAt) + " · " + change.text) + "</p>").join("") + "</details>" : "") + "</article>").join("")
          : cardEmpty("note", "El quadern és buit", "Desa idees, dubtes i explicacions pròpies per tema o exercici."));
    } else if (transient.notebook === "saved") {
      const saved = allItems().filter(item => data.favorites[item.id] || data.marks[item.id]);
      panel = '<div class="section-head"><h2>Favorits i etiquetes</h2></div><div class="exercise-stack">' +
        (saved.length ? saved.map(item => '<div>' + (data.marks[item.id] ? badge(S.marks[data.marks[item.id]], "blue") : "") +
          itemCard(item) + "</div>").join("") : cardEmpty("bookmark", "Cap exercici desat", "Desa favorits al banc i etiqueta preguntes durant una pràctica.")) + "</div>";
    } else if (transient.notebook === "cards") {
      panel = '<div class="split section-head"><h2>Targetes de repàs</h2>' + btn("Nova targeta", "new-card", "button primary compact", "", "plus") + '</div><div class="exercise-stack">' +
        (data.cards.length ? data.cards.map(card => '<article class="panel panel-pad notebook-entry"><h3>' + h(card.front) + "</h3>" +
          (transient.flipped.has(card.id) ? '<p class="preline">' + h(card.back) + "</p>" : "") + '<div class="actions">' +
          btn(transient.flipped.has(card.id) ? "Amaga la resposta" : "Mostra la resposta", "flip", "button secondary compact", card.id) +
          btn("Suprimeix", "remove-card-ask", "text-link", card.id) + "</div></article>").join("")
          : cardEmpty("cards", "Cap targeta", "Crea preguntes curtes per practicar la recuperació de memòria.")) + "</div>";
    } else {
      panel = '<div class="panel panel-pad"><h2>Dades personals</h2><p>El progrés es desa en aquest navegador. La còpia JSON inclou el mapa d’estudi, el quadern, els resultats, els esborranys, la sessió activa i el banc importat.</p><div class="actions">' +
        btn("Exporta la còpia JSON", "export-user", "button primary", "", "download") + btn("Importa una còpia", "import-user", "button secondary", "", "upload") +
        btn("Exporta resultats i notes en CSV", "export-csv", "button secondary", "", "download") + '</div></div><div class="panel panel-pad section"><h2>Banc d’exercicis</h2>' +
        '<p>La importació afegeix exercicis pel seu identificador. Els exercicis de la mostra es mantenen com a referència de la versió ' + B.version + '.</p><div class="actions">' +
        btn("Exporta el banc JSON", "export-bank", "button secondary", "", "download") + btn("Importa un banc", "import-bank", "button secondary", "", "upload") + "</div></div>";
    }
    return header("Quadern personal", "Organitza el repàs i fes còpies de les teves dades.") + '<div class="tabs" aria-label="Seccions del quadern">' + tabs +
      '</div><section class="section">' + panel + "</section>";
  }

  function statistics() {
    const { perItem, perTopic, attempts } = overview();
    const difficultyRows = Object.entries(S.difficulty).map(([id, label]) => {
      const rows = attempts.filter(attempt => itemById(attempt.itemId)?.difficulty === id);
      return rows.length ? ["<strong>" + h(label) + "</strong>", rows.filter(attempt => attempt.status === "correct").length, rows.length] : null;
    }).filter(Boolean);
    const percent = (part, total) => Math.round(part * 100 / total);
    const barRows = rows => '<div class="bars">' + rows.map(([label, correct, total]) => '<div><div class="split">' + label +
      "<span>" + percent(correct, total) + "% · " + fmt(correct) + "/" + total + '</span></div><progress value="' + correct + '" max="' + total + '" aria-label="Percentatge del màxim"></progress></div>').join("") + "</div>";
    const topicRows = [...perTopic].sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total).map(([id, row]) =>
      ['<a href="#temari/' + id + '">Tema ' + id + ' · ' + h(topicById(id).title) + "</a>", row.correct, row.total]);
    const failed = [...perItem].filter(([, value]) => value.wrong > 1).sort((a, b) => b[1].wrong - a[1].wrong);
    const answered = attempts.filter(attempt => attempt.status !== "blank");
    const mean = answered.length ? Math.round(answered.reduce((sum, attempt) => sum + attempt.seconds, 0) / answered.length) : null;
    const evaluated = data.history.flatMap(entry => entry.parts.map(part => ({ entry, part })))
      .filter(({ part }) => part.type === "test" || part.evaluated);
    const trend = evaluated.slice(-8);
    const practicalRatings = new Map();
    for (const { part } of evaluated.filter(({ part }) => part.type === "practical_case")) {
      const item = itemById(part.itemId);
      item?.rubric.forEach((row, index) => {
        const total = practicalRatings.get(row.criterion) || [0, 0];
        practicalRatings.set(row.criterion, [total[0] + (part.ratings[index] || 0), total[1] + row.max_points]);
      });
    }
    return header("Estadístiques", "Revisa l’evolució de les sessions i detecta quins temes vols reforçar.",
      btn("Repàs d’errors i blancs", "review", "button secondary", "", "target")) +
      '<section class="panel panel-pad"><div class="split section-head"><h2>Historial de resultats</h2>' +
      link("Progrés d’escriptura", "#desenvolupament/progres", "text-link", "pen") +
      (data.history.length ? '<span class="muted">Temps mitjà per resposta de test · ' + (mean === null ? "—" : mean + " s") + "</span>" : "") + "</div>" +
      recent([...data.history].reverse()) + '</section>' + (trend.length ? '<section class="panel panel-pad section"><h2>Evolució dels últims resultats</h2>' +
        barRows(trend.map(({ entry, part }) => ['<a href="#correccio/' + h(entry.id) + '">' + h(date(entry.completedAt) + " · " +
          (part.type === "test" ? "Test teòric" : S.types[part.type])) + "</a>", part.score, part.max])) + "</section>" : "") +
      '<div class="dashboard-lower section"><section class="panel panel-pad"><h2>Encerts per tema</h2>' +
      (topicRows.length ? barRows(topicRows) : '<p class="muted">Quan lliuris un test, veuràs els encerts per tema.</p>') + '</section><div><section class="panel panel-pad"><h2>Per dificultat</h2>' +
      (difficultyRows.length ? barRows(difficultyRows) : '<p class="muted">Encara no hi ha dades per dificultat.</p>') +
      '</section><section class="panel panel-pad section"><h2>Errors repetits</h2>' + (failed.length ? list(failed.map(([id, row]) => targetTitle(id) + " · " + row.wrong + " errors")) :
        '<p class="muted">Aquí es mostren les preguntes fallades més d’una vegada.</p>') + "</section></div></div>" +
      '<section class="panel panel-pad section"><h2>Supòsits pràctics per criteri</h2>' +
      (practicalRatings.size ? barRows([...practicalRatings].map(([label, [score, max]]) => ["<strong>" + h(label) + "</strong>", score, max]))
        : '<p class="muted">Quan desis una autoavaluació pràctica, podràs comparar les puntuacions per criteri.</p>') + "</section>";
  }

  function writingProgress() {
    const items = writingCandidates();
    const byItem = new Map(items.map(item => [item.id, []]));
    const attempts = [];
    for (const entry of data.history) {
      for (const part of entry.parts) {
        if (part.type !== "written" || !part.answer.trim() || !byItem.has(part.itemId)) continue;
        const row = { entry, part };
        byItem.get(part.itemId).push(row);
        attempts.push(row);
      }
    }
    const questions = items.filter(item => byItem.get(item.id).length).length;
    const timed = attempts.filter(({ part }) => part.seconds !== undefined);
    const average = timed.length ? duration(timed.reduce((sum, { part }) => sum + part.seconds, 0) / timed.length) : "—";
    const rewrites = new Set(attempts.filter(({ entry }) => entry.parent).map(({ part }) => part.itemId)).size;
    const trend = attempts.filter(({ part }) => part.evaluated).slice(-8);
    const weakCriteria = rows => {
      const counts = new Map();
      for (const { part } of rows) {
        if (!part.evaluated || !part.writingRubric) continue;
        for (const criterion of part.writingRubric) {
          if (Number(part.assessment.criteria[criterion.id]) > 1) continue;
          counts.set(criterion.id, { ...criterion, count: (counts.get(criterion.id)?.count || 0) + 1 });
        }
      }
      return [...counts.values()].sort((a, b) => b.count - a.count);
    };
    const recurring = weakCriteria(attempts).filter(row => row.count > 1);
    const topics = B.topics.map(topic => ({ ...topic, questions: items.filter(item => item.topic_ids.includes(topic.id)) }))
      .filter(topic => topic.questions.length);
    const metrics = [["Preguntes practicades", questions], ["Pendents", items.length - questions],
      ["Temps mitjà de resposta", average], ["Preguntes reescrites", rewrites]];
    const attemptLink = ({ entry, part }, index, all) =>
      '<li>' + link((index === all.length - 1 ? "Última resposta" : "Versió " + (index + 1)) + " · " +
        date(entry.completedAt) + " · " + (part.evaluated ? fmt(part.score) + "/20" : "Pendent de valorar"),
        "#correccio/" + entry.id + "/" + part.itemId, "text-link") + '</li>';
    return link("Torna a desenvolupament breu", "#desenvolupament", "text-link back-link") +
      header("Progrés d’escriptura", "Consulta els intents i decideix quines respostes o criteris vols tornar a treballar.") +
      '<div class="writing-metrics">' + metrics.map(([label, amount]) =>
        '<div class="panel panel-pad"><strong>' + h(amount) + '</strong><span>' + h(label) + '</span></div>').join("") + '</div>' +
      '<div class="form-grid writing-progress section"><section class="panel panel-pad"><h2>Evolució de les valoracions</h2>' +
      (trend.length ? '<div class="bars">' + trend.map(({ entry, part }) => '<div><div class="split">' +
        link(itemById(part.itemId).title + " · " + date(entry.completedAt), "#correccio/" + entry.id + "/" + part.itemId, "text-link") +
        '<span>' + fmt(part.score) + '/20</span></div><progress value="' + part.score + '" max="20" aria-label="Puntuació orientativa"></progress></div>').join("") +
        "</div>" : '<p class="muted">Les respostes que valoris apareixeran aquí.</p>') +
      '</section><section class="panel panel-pad"><h2>Criteris que es repeteixen com a punts febles</h2>' +
      (recurring.length ? list(recurring.map(row => row.label + " · " + countText(row.count, "resposta", "respostes") + ". " + row.hint)) :
        '<p class="muted">Aquí apareixen els criteris marcats com a «Cal reforçar» o «No assolit» en dues respostes o més.</p>') +
      '</section></div><section class="section"><h2>Preguntes per tema</h2><div class="exercise-stack">' +
      topics.map(topic => {
        const rows = topic.questions.flatMap(item => byItem.get(item.id));
        const coverage = topic.questions.filter(item => byItem.get(item.id).length).length;
        const targets = weakCriteria(rows).filter(row => ["precisio", "fonament", "sintesi", "aplicacio"].includes(row.id));
        return '<details class="panel panel-pad writing-topic"><summary><span>' + h("Tema " + topic.id + " · " + topic.title) +
          '</span>' + badge(coverage + "/" + topic.questions.length + " practicades", coverage ? "blue" : "neutral") + '</summary>' +
          (targets.length ? '<p><strong>Criteris per reforçar</strong> · ' + h(targets.map(row => row.label).join(" · ")) + '</p>' : "") +
          '<ul class="writing-attempts">' + topic.questions.map(item => {
            const versions = byItem.get(item.id);
            return '<li><div class="split"><strong>' + h(item.title) + '</strong>' +
              badge(versions.length ? "Practicada" : "Pendent", versions.length ? "green" : "neutral") +
              '</div>' + (versions.length ? '<ul>' + versions.map(attemptLink).join("") + '</ul>' :
                btn("Tria un mode", "open-item", "text-link", item.id)) + '</li>';
          }).join("") + '</ul></details>';
      }).join("") + "</div></section>";
  }

  function start(items, { mode = "study", minutes = 0, title, origin, parent = "" } = {}) {
    if (!items.length) return notice("No hi ha preguntes disponibles per a aquesta selecció.");
    if (data.session) {
      showDialog("Tens una sessió oberta", '<p>Pots continuar-la o tancar-la per poder-ne començar una altra.</p><div class="actions">' +
        btn("Tanca", "close") + btn("Continua la sessió", "resume", "button primary") + '</div>');
      return;
    }
    const [page, detail] = view();
    data.session = { id: S.id(), ids: items.map(item => item.id), index: 0, title: title || items[0].title,
      origin: origin || page, ...(detail && (!origin || origin === page) ? { originDetail: detail } : {}),
      mode, parent, answers: {}, checked: {}, flags: {}, tally: {}, noteDrafts: {}, plans: {},
      openedAt: S.now(), deadline: minutes ? Date.now() + minutes * 60000 : null };
    const itemId = items[0].id;
    const draft = data.drafts[itemId];
    if (["study", "guided", "outline"].includes(mode) && items.length === 1 && draft) {
      data.session.answers[itemId] = draft.answer;
      data.session.noteDrafts[itemId] = draft.notes;
      if (draft.plan) data.session.plans[itemId] = { ...draft.plan };
    }
    persist();
    activeStamp = null;
    go("sessio");
  }
  function accrue() {
    const session = data.session;
    if (activeStamp !== null && session) {
      const itemId = session.ids[session.index];
      session.tally[itemId] = (session.tally[itemId] || 0) + Math.max(0, (Date.now() - activeStamp) / 1000);
    }
    activeStamp = null;
  }
  function showQuestion(item, session) {
    const revealed = S.canReveal(session, item.id);
    const answer = session.answers[item.id];
    return '<fieldset class="question"><legend>' + h(item.prompt) + '</legend><div class="choices">' + item.options.map(choice => {
      const chosen = choice.id === answer;
      const result = revealed && choice.id === item.correct_option_id ? " correct" : revealed && chosen ? " wrong" : "";
      return '<label class="choice' + (chosen ? " chosen" : "") + result + '"><input type="radio" name="choice"' + attr("value", choice.id) +
        (chosen ? " checked" : "") + (revealed ? " disabled" : "") + '><span class="choice-letter">' + h(choice.id) +
        "</span><span>" + h(choice.text) + "</span>" + (result ? '<strong class="choice-status">' + (result === " correct" ? "Correcta" : "Escollida") + "</strong>" : "") + "</label>";
    }).join("") + '</div></fieldset><div class="actions">' +
      (!revealed && answer ? btn("Deixa-la en blanc", "clear-answer", "text-link") : "") +
      (session.mode === "study" && !revealed ? btn("Comprova la resposta", "check-answer", "button secondary", "", "check", answer ? "" : " disabled") : "") +
      "</div>" + (revealed ? correctionTest(item, { status: answer === item.correct_option_id ? "correct" : answer ? "wrong" : "blank", answer }) : "");
  }
  function writingDetails(item, rubric = W.getRubric(verbFor(item)), guided = false) {
    const profile = item.writing;
    const [verb, instruction] = W.verbs[verbFor(item)];
    const topic = topicById(item.topic_ids[0]);
    const related = item.topic_ids.slice(1).map(topicById);
    const models = profile
      ? [["Essencial", profile.essential], ["Complet", item.model_answer], ["Alt nivell A2", profile.excellent]]
      : [["Resposta model", item.model_answer]];
    return '<div class="guides writing-sheet"><details open><summary>Fitxa de la pregunta</summary><p>' +
      link("Tema " + topic.id + " · " + topic.title, "#temari/" + topic.id, "text-link") + '</p>' +
      (profile ? '<p><strong>Subtema</strong> · ' + h(profile.subtopic) + '</p>' : "") +
      '<p><strong>Què demana la pregunta</strong> · ' + h(verb) + '. ' + h(instruction) + '</p>' +
      (profile ? '<p><strong>Competències avaluades</strong> · ' + h(profile.evaluates) + '</p>' : "") +
      (profile ? '<p><strong>Paraules clau</strong> · ' + h(profile.keywords.join(" · ")) + '</p>' : "") +
      (profile?.application ? '<p><strong>Aplicació</strong> · ' + h(profile.application) + '</p>' : "") +
      (related.length ? '<p><strong>Temes connectats</strong></p><ul>' + related.map(topic =>
        "<li>" + link("Tema " + topic.id + " · " + topic.title, "#temari/" + topic.id, "text-link") + "</li>").join("") + "</ul>" : "") +
      '</details><details' + (guided ? " open" : "") + '><summary>Esquema de resposta</summary>' + list(item.answer_outline, "ol") + "</details>" +
      models.map(([label, answer]) => '<details><summary>' + h(label) + '</summary><p class="preline">' + h(answer) + '</p></details>').join("") +
      '<details><summary>Criteris de revisió</summary>' + list(rubric.map(row => row.label + " (" + row.weight + " %) · " + row.hint)) +
      '</details><details><summary>Errors habituals</summary>' + list(item.common_errors) + '</details>' + sources(item.source_refs) + "</div>";
  }
  function writingPlanner(item, session) {
    return '<details class="section writing-planner"><summary>Pla de resposta opcional</summary><div class="writing-plan-fields">' +
      Object.entries(W.planner).map(([id, [label, placeholder]]) => '<label class="field"><span>' + h(label) +
        '</span><textarea rows="2"' + attr("data-plan", id) + attr("placeholder", placeholder) + ">" +
        h(session.plans?.[item.id]?.[id]) + "</textarea></label>").join("") + '</div>' +
      btn("Afegeix les idees a la resposta", "apply-plan", "button secondary compact", item.id) + "</details>";
  }
  function showWritten(item, session) {
    const practical = item.type === "practical_case";
    const prompt = practical ? "<h3>Context</h3><p>" + h(item.context) + "</p><h3>Encàrrec</h3><p>" + h(item.assignment) +
      "</p><h3>Informació disponible</h3>" + list(item.available_information) + "<h3>Tasques</h3>" + list(item.tasks, "ol") : '<p class="question-prompt">' + h(item.prompt) + "</p>";
    const hasPlan = !practical && ["guided", "outline", "study"].includes(session.mode);
    const showGuide = !practical && session.mode === "guided";
    return '<div class="written-prompt">' + prompt + '</div>' +
      (hasPlan ? '<p class="writing-instruction"><strong>' + h(W.verbs[verbFor(item)][0]) + '</strong> · ' +
        h(W.verbs[verbFor(item)][1]) + '</p>' + writingPlanner(item, session) : "") +
      (showGuide ? writingDetails(item, undefined, true) : "") + '<label class="field editor"><span>La teva resposta</span>' +
      '<textarea id="written-answer" rows="12" placeholder="Escriu aquí la resposta…">' + h(session.answers[item.id]) + '</textarea></label>' +
      (!practical && !["exam", "autonomous"].includes(session.mode) ? '<p id="word-count" class="muted small">' +
        countText(W.wordCount(session.answers[item.id] || ""), "paraula", "paraules") + '</p>' : "") +
      '<details class="section"><summary>Notes de treball</summary><label class="field"><span>Notes de l’esborrany</span><textarea rows="4" id="draft-notes">' +
      h(session.noteDrafts?.[item.id]) + '</textarea></label></details><div class="actions">' +
      btn("Desa l’esborrany", "save-draft", "button secondary compact", item.id) + '<span class="muted small">Els canvis de la sessió es desen automàticament.</span></div>';
  }
  function sessionPage() {
    const session = data.session;
    if (!session) return header("Sessió d’estudi", "Inicia una pràctica o configura un simulacre.") + link("Ves a simulacres", "#simulacres");
    const item = itemById(session.ids[session.index]);
    const promptOnly = ["exam", "autonomous"].includes(session.mode);
    const answered = session.ids.filter(id => Boolean(session.answers[id]?.trim())).length;
    const questionGrid = session.ids.map((id, index) => {
      const state = session.flags[id] ? "marked" : session.answers[id]?.trim() ? "answered" : "";
      const name = "Pregunta " + (index + 1) + (session.answers[id]?.trim() ? ", resposta" : ", en blanc") + (session.flags[id] ? ", marcada" : "");
      return btn(String(index + 1), "question", "jump " + state + (index === session.index ? " here" : ""), String(index), "",
        attr("aria-label", name) + (index === session.index ? ' aria-current="step"' : ""));
    }).join("");
    return '<div class="split session-top"><div class="badges">' + badge(modeNames[session.mode], session.mode === "exam" ? "peach" : "green") +
      badge(S.types[item.type]) + '</div>' + (session.deadline ? '<div class="clock">' + icon("timer", 18) + '<span id="session-clock" aria-label="Temps restant"></span></div>' : "") + '</div>' +
      header(session.title, "Pregunta " + (session.index + 1) + " de " + session.ids.length) +
      '<div class="session-layout"><section class="panel panel-pad question-panel"><div class="split question-heading"><div class="badges">' +
      (promptOnly ? "" : badge(S.difficulty[item.difficulty]) +
        (item.suggested_time_minutes ? badge(item.suggested_time_minutes + " min orientatius") : "")) + '</div>' +
      btn("", "favorite", "icon-btn favorite", item.id, "bookmark", ' aria-label="Desa com a favorit" aria-pressed="' + Boolean(data.favorites[item.id]) + '"') +
      '</div><h2>' + h(promptOnly ? "Enunciat" : item.title) + "</h2>" +
      (item.type === "multiple_choice" ? showQuestion(item, session) : showWritten(item, session)) +
      '<div class="actions session-marks">' + btn(session.flags[item.id] ? "Treu la marca" : "Marca per revisar", "flag", "button secondary compact", item.id, "flag") +
      btn("Anotació i etiqueta", "note", "button quiet compact", item.id, "note") + '</div><div class="split session-footer">' +
      btn("Anterior", "question", "button secondary", String(session.index - 1), "", session.index === 0 ? " disabled" : "") +
      (session.index + 1 < session.ids.length ? btn("Següent", "question", "button primary", String(session.index + 1)) :
        btn("Revisa el lliurament", "review-submit", "button primary")) + '</div></section>' +
      '<aside class="panel panel-pad controls"><h2>Preguntes</h2><p>' + answered + " de " + session.ids.length + ' amb resposta</p><div class="jumps">' + questionGrid + '</div>' +
      '<p class="small muted">Pots deixar preguntes en blanc i tornar-hi abans del lliurament.</p>' +
      (session.deadline ? '<p class="small muted">En acabar-se el temps, la sessió es lliura automàticament.</p>' : "") +
      btn("Revisa el lliurament", "review-submit", "button primary compact") + btn("Tanca la sessió", "discard-ask", "text-link") + "</aside></div>";
  }

  function correctionTest(item, result) {
    return '<div class="correction"><div class="badges">' + badge(resultStatus[result.status], result.status === "correct" ? "green" : result.status === "wrong" ? "rose" : "neutral") +
      '</div><p><strong>La teva resposta</strong> · ' + h(result.answer ? item.options.find(choice => choice.id === result.answer)?.text : "En blanc") + '</p><p><strong>Resposta correcta</strong> · ' +
      h(item.options.find(choice => choice.id === item.correct_option_id).text) + "</p><p>" + h(item.explanation) + '</p><div class="explanations">' +
      item.options.map(choice => '<div><b>' + h(choice.id) + '</b><span><strong>' + h(choice.text) + '</strong> ' + h(item.option_explanations[choice.id]) + "</span></div>").join("") +
      "</div>" + sources(item.source_refs) + "</div>";
  }
  function finish(timed = false) {
    const session = data.session;
    if (!session) return;
    accrue();
    const items = session.ids.map(itemById);
    const tests = items.filter(item => item.type === "multiple_choice");
    const parts = tests.length ? [S.grade(tests, session.answers, session.tally)] : [];
    for (const item of items.filter(item => item.type !== "multiple_choice")) {
      const written = item.type === "written";
      const answer = session.answers[item.id] || "";
      const blank = written && !answer.trim();
      const plan = session.plans?.[item.id];
      const writingRubric = written ? W.getRubric(verbFor(item)) : null;
      const criteria = blank ? Object.fromEntries(writingRubric.map(row => [row.id, "0"])) : {};
      parts.push({ type: item.type, itemId: item.id, answer, notes: session.noteDrafts?.[item.id] || "",
        seconds: session.tally[item.id] || 0, ...(plan ? { plan } : {}),
        ...(written ? { writingRubric, assessment: { criteria, points: {}, note: "" } } : {}),
        ratings: {}, max: written ? 20 : 40, score: 0, evaluated: blank });
    }
    const { score, max } = W.resultTotals(parts);
    data.history.push({ id: session.id, title: session.title, mode: session.mode, parent: session.parent, timed, completedAt: S.now(), parts,
      score, max });
    data.session = null;
    persist();
    if (dialog.open) dialog.close();
    go("correccio/" + session.id);
    if (timed) notice("Temps esgotat. S’ha lliurat la sessió.");
  }
  function writingAssessment(item, part) {
    if (!part.answer.trim() && part.evaluated) return '<p class="rubric-feedback"><strong>Resposta en blanc · 0 / 20 punts</strong></p>';
    const { criteria, points, note } = part.assessment;
    const empty = option("", "Tria un nivell", "");
    const form = '<form class="rubric writing-rubric" data-rubric="a2"' + attr("data-id", item.id) +
      '><fieldset><legend>Rúbrica orientativa A2</legend><p class="muted">Compara la resposta amb la fitxa. Tria un nivell per a cada criteri i, si escau, anota evidències.</p>' +
      '<div class="rating-key">' + list(W.ratingDescriptions) + '</div>' +
      part.writingRubric.map(row => '<label><span><strong>' + h(row.label) + ' · ' + row.weight + ' %</strong><small>' +
        h(row.hint) + '</small></span><select required name="criterion-' + row.id + '">' + empty +
        ["3", "2", "1", "0"].map(level => option(level, W.ratings[level], criteria[row.id])).join("") + '</select></label>').join("") +
      '</fieldset><details class="section"><summary>Marca encerts, omissions, errors i millores</summary><div class="writing-plan-fields">' +
      item.answer_outline.map((point, index) => labelSelect("point-" + index, point, option("", "Sense marcar", points[index]) +
        Object.entries(W.findings).map(([id, label]) => option(id, label, points[index])).join(""))).join("") +
      '<label class="field"><span>Què canviaries i per què?</span><textarea rows="3" name="assessmentNote">' + h(note) +
      '</textarea></label></div></details><div class="actions"><button type="submit" class="button primary">Desa l’autoavaluació</button>' +
      (part.evaluated ? '<strong>' + fmt(part.score) + ' / 20 punts</strong>' : "") + "</div></form>";
    if (!part.evaluated) return form;
    const feedback = Object.fromEntries(Object.keys(W.findings).map(id => [id, []]));
    for (const [index, status] of Object.entries(points)) {
      const point = item.answer_outline[index];
      if (point) feedback[status].push(point);
    }
    for (const row of part.writingRubric) {
      const level = Number(criteria[row.id]);
      if (level === 3) feedback.correct.push(row.label + " · " + W.ratings[level]);
      if (level < 3) feedback.improve.push(row.label + " · " + W.ratings[level] + ". " + row.hint);
    }
    const level = part.score >= 18 ? "3" : part.score >= 13 ? "2" : part.score >= 7 ? "1" : "0";
    return form + '<div class="rubric-feedback"><h3>Retorn de la teva revisió</h3><p><strong>Valoració global orientativa</strong> · ' +
      h(W.ratings[level]) + '</p><div class="form-grid">' +
      Object.entries(W.findings).map(([id, label]) => '<div><h4>' + h(label) + '</h4>' +
        (feedback[id].length ? list(feedback[id]) : '<p class="muted">Cap marca desada.</p>') + '</div>').join("") +
      '</div>' + (note ? '<p class="preline"><strong>Què canviaries i per què?</strong><br>' + h(note) + '</p>' : "") +
      '<p><strong>Pas de repàs</strong> · ' + (feedback.improve.length
        ? 'Tria un criteri a reforçar, busca el punt corresponent a la fitxa i reescriu aquest fragment. Després, compara les dues versions.'
        : 'Prova de respondre la mateixa pregunta en pràctica autònoma i comprova si mantens la mateixa precisió.') + '</p></div>';
  }
  function legacyAssessment(item, part) {
    const met = item.rubric.filter((criterion, index) => (part.ratings[index] || 0) > 0 && part.ratings[index] >= Math.ceil(criterion.max_points * .65));
    const toImprove = item.rubric.filter(criterion => !met.includes(criterion));
    const form = '<form class="rubric" data-rubric="legacy"' + attr("data-id", item.id) +
      '><fieldset><legend>Rúbrica orientativa</legend><p class="muted">Valora cada criteri amb evidències de la resposta.</p>' +
      item.rubric.map((criterion, index) => '<label><span><strong>' + h(criterion.criterion) + '</strong><small>' + h(criterion.indicator) + '</small></span><span class="rubric-value">' +
        '<input type="number" min="0" max="' + criterion.max_points + '" name="r' + index + '" value="' + h(part.ratings[index] ?? 0) + '" required> / ' + criterion.max_points + '</span></label>').join("") +
      '</fieldset><div class="actions"><button type="submit" class="button primary">Desa l’autoavaluació</button>' +
      (part.evaluated ? '<strong>' + fmt(part.score) + " / " + h(part.max) + " punts</strong>" : "") + "</div></form>";
    return form + (part.evaluated ? '<div class="form-grid rubric-feedback"><div><h3>Elements ben resolts</h3>' +
      (met.length ? list(met.map(row => row.criterion)) : "<p>Marca evidències a la rúbrica quan revisis la resposta.</p>") +
      '</div><div><h3>Aspectes per reforçar</h3>' + (toImprove.length ? list(toImprove.map(row => row.indicator)) : "<p>Has puntuat tots els criteris per sobre del llindar orientatiu.</p>") +
      "</div></div>" : "");
  }
  function correctionWritten(entry, part) {
    const item = itemById(part.itemId);
    if (!item) return cardEmpty("file", "Exercici no disponible", "L’intent es manté a l’historial.");
    const earlier = data.history.find(result => result.id === entry.parent)?.parts.find(previous => previous.itemId === part.itemId);
    const written = part.type === "written";
    const plan = Object.entries(part.plan || {}).filter(([, value]) => value.trim());
    const details = written ? writingDetails(item, part.writingRubric) :
      '<div class="guides"><details open><summary>Esquema de resposta</summary>' + list(item.answer_outline, "ol") +
      '</details><details><summary>Resposta model</summary><p class="preline">' + h(item.model_answer) +
      '</p></details><details><summary>Errors habituals i alternatives</summary>' + list(item.common_errors) +
      (item.alternatives?.length ? "<h3>Altres opcions raonables</h3>" + list(item.alternatives) : "") + "</details></div>" + sources(item.source_refs);
    return '<section class="section panel panel-pad"><div class="split section-head"><div><h2>' + h(item.title) + '</h2><p>Autoavaluació orientativa · ' +
      h(part.max) + ' punts' + (part.seconds === undefined ? "" : " · " + duration(part.seconds)) +
      '</p></div>' + btn("Reescriu la resposta", "rewrite", "button secondary", item.id, "pen") +
      '</div>' + (written ? '<p class="question-prompt">' + h(item.prompt) + '</p>' : "") +
      '<details open><summary>La teva resposta</summary><p class="preline">' + h(part.answer || "En blanc") + '</p></details>' +
      (plan.length ? '<details><summary>El teu pla de resposta</summary>' + list(plan.map(([id, value]) => W.planner[id][0] + " · " + value)) + '</details>' : "") +
      (earlier ? '<details><summary>Compara amb la resposta anterior' + (earlier.evaluated ? " · " + fmt(earlier.score) + "/" + earlier.max : "") +
        '</summary><div class="form-grid"><div><h3>Versió anterior</h3><p class="preline">' + h(earlier.answer || "En blanc") +
        '</p></div><div><h3>Versió actual</h3><p class="preline">' + h(part.answer || "En blanc") + "</p></div></div></details>" : "") +
      details + (part.writingRubric ? writingAssessment(item, part) : legacyAssessment(item, part)) + "</section>";
  }
  function resultPage(id, focusItem) {
    if (confidential(data.session?.mode)) {
      return header("Correccions", "Les correccions es poden consultar quan acabis la sessió.") + link("Continua la sessió", "#sessio");
    }
    const entry = data.history.find(item => item.id === id);
    if (!entry) return header("Correcció", "Aquest intent no és a l’historial local.") + link("Ves a estadístiques", "#progres");
    selectedResult = id;
    const pending = entry.parts.some(part => part.type !== "test" && !part.evaluated);
    const totals = W.resultTotals(entry.parts);
    const practical = entry.parts.find(part => part.type === "practical_case");
    const pendingTheory = entry.parts.some(part => part.type === "written" && !part.evaluated);
    const passed = (!totals.theoryCount || totals.theory >= 10) && (!practical || totals.practice >= 20);
    const tests = entry.parts.find(part => part.type === "test");
    const testPanel = tests ? '<section class="section"><div class="split section-head"><h2>Correcció del test</h2>' +
      '<div class="badges">' + badge(countText(tests.correct, "encert", "encerts"), "green") + badge(countText(tests.wrong, "error", "errors"), "rose") + badge(tests.blank + " en blanc") + '</div></div>' +
      '<div class="exercise-stack">' + tests.results.map((result, index) => {
        const item = itemById(result.itemId);
        if (!item) return "";
        return '<details class="panel result-detail"><summary><span>' + (index + 1) + '. ' + h(item.title) + '</span>' +
          badge(resultStatus[result.status], result.status === "correct" ? "green" : result.status === "wrong" ? "rose" : "neutral") +
          '</summary><div class="result-inside"><p>' + h(item.prompt) + '</p>' + correctionTest(item, result) + '<div class="actions">' +
          btn("Anotació i etiqueta", "note", "button secondary compact", item.id, "note") +
          btn(data.favorites[item.id] ? "Treu dels favorits" : "Desa com a favorit", "favorite", "button secondary compact", item.id, "bookmark",
            ' aria-pressed="' + Boolean(data.favorites[item.id]) + '"') + "</div></div></details>";
      }).join("") + "</div></section>" : "";
    return link("Torna a estadístiques", "#progres", "text-link back-link") + header("Correcció", entry.title) + '<section class="panel panel-pad result-overview"><div>' +
      '<p class="muted">' + h(modeNames[entry.mode]) + ' · ' + h(date(entry.completedAt)) + '</p><h2>' + (pending ? "Autoavaluació pendent" : fmt(entry.score) + " / " + entry.max + " punts") + '</h2>' +
      (pending ? "<p>Puntua amb la rúbrica per completar el resultat orientatiu.</p>" : "<p>" + (passed ? "Has assolit el mínim de pràctica." : "Encara no has assolit el mínim de pràctica.") + "</p>") +
      (entry.parts.length > 1 ? '<div class="badges">' +
        (totals.theoryCount ? badge("Teòrica · " + (pendingTheory ? "pendent" : fmt(totals.theory) + "/20")) : "") +
        (practical ? badge("Pràctica · " + (practical.evaluated ? fmt(totals.practice) + "/40" : "pendent")) : "") +
        "</div>" : "") + "</div>" + square("target") + "</section>" +
      (!focusItem ? testPanel : "") + entry.parts.filter(part => part.type !== "test" && (!focusItem || part.itemId === focusItem))
        .map(part => correctionWritten(entry, part)).join("") +
      (focusItem ? link("Mostra tota la correcció", "#correccio/" + id, "text-link") : "") +
      (tests?.wrong || tests?.blank ? '<div class="section">' + btn("Practica errors i blancs", "review", "button secondary", "", "target") + "</div>" : "");
  }

  function render(focus = false) {
    accrue();
    const [page, detail, item] = view();
    shell(page);
    const pages = { inici: dashboard, mapa: studyMap, banc: bank, simulacres: simulation, desenvolupament: development, practics: practical,
      temari: topicPage, quadern: notebook, progres: statistics, sessio: sessionPage, correccio: resultPage };
    main.innerHTML = (Object.hasOwn(pages, page) ? pages[page] : dashboard)(detail, item);
    document.title = (nav.find(([route]) => route === page)?.[1] || "Preparació PLACI") + " · Oposicions Anoia";
    if (page === "simulacres") updateSimulation();
    if (page === "sessio" && data.session && !document.hidden) activeStamp = Date.now();
    if (focus) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    updateClock();
  }
  function updateClock() {
    if (!data.session?.deadline) return;
    const remaining = Math.ceil((data.session.deadline - Date.now()) / 1000);
    if (remaining <= 0) return finish(true);
    const clock = document.querySelector("#session-clock");
    if (!clock) return;
    const value = String(Math.floor(remaining / 60)).padStart(2, "0") + ":" + String(remaining % 60).padStart(2, "0");
    if (clock.textContent !== value) clock.textContent = value;
  }
  function openNote(target) {
    const note = data.notes[target];
    showDialog(target ? "Anotació i etiqueta" : "Nova nota", '<form id="note-form">' +
      (target ? '<p class="muted">' + h(targetTitle(target)) + '</p><input type="hidden" name="target"' + attr("value", target) + ">" :
        labelSelect("target", "Vincula la nota a", B.topics.map(topic => option("tema-" + topic.id, "Tema " + topic.id + " · " + topic.title)).join("") +
          allItems().map(item => option(item.id, item.title)).join(""))) +
      '<label class="field"><span>Nota</span><textarea rows="5" name="text" maxlength="16000">' + h(note?.text) +
      '</textarea></label><label class="field"><span>Etiquetes personals</span><input name="tags" maxlength="160" placeholder="Ex. repàs, confusió"' + attr("value", note?.tags) + "></label>" +
      (target && itemById(target) ? labelSelect("mark", "Marca de repàs", option("", "Sense marca", data.marks[target]) +
        Object.entries(S.marks).map(([id, label]) => option(id, label, data.marks[target])).join("")) : "") +
      '<div class="actions dialog-actions">' + (note ? btn("Suprimeix la nota", "remove-note-ask", "text-link", target) : "") +
      '<button class="button primary" type="submit">Desa</button></div></form>');
  }
  function download(name, text, mime) {
    const url = URL.createObjectURL(new Blob([text], { type: mime }));
    const anchor = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function restoreBank(value) {
    if (!value || value.schema !== 1 || !Array.isArray(value.items)) throw new Error("Tria un fitxer JSON de banc amb schema: 1 i una llista items.");
    const existing = new Map(allItems().map(item => [item.id, item]));
    const incoming = value.items.filter(item => {
      const current = item && existing.get(item.id);
      if (!current) return true;
      if (current.writing && item.writing === undefined) {
        const { writing, ...legacy } = current;
        return JSON.stringify(item) !== JSON.stringify(legacy);
      }
      return JSON.stringify(item) !== JSON.stringify(current);
    });
    if (incoming.some(item => item && existing.has(item.id))) throw new Error("Ja hi ha un exercici amb un d’aquests identificadors i contingut diferent.");
    const valid = S.checkBank([...data.bank, ...incoming]);
    data.bank = valid;
    persist();
    render();
    notice(incoming.length ? "Exercicis importats · " + incoming.length : "El banc ja conté aquests exercicis.");
  }
  function importFile(type) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.addEventListener("change", async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        if (file.size > 12_000_000) throw new Error("El fitxer supera la mida màxima de 12 MB.");
        const parsed = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
        if (type === "bank") return restoreBank(parsed);
        const validated = S.restore(parsed);
        transient.pendingImport = validated;
        confirm("Importa les dades personals", "La còpia substituirà les dades actuals d’aquest navegador, inclosa la sessió en curs.", "do-import-user", "Substitueix les dades");
      } catch (error) {
        notice(error instanceof SyntaxError ? "No s’ha pogut llegir el fitxer JSON." : error.message);
      }
    }, { once: true });
    input.click();
  }
  function userCsv() {
    const rows = [["Tipus", "Data", "Títol", "Punts", "Màxim", "Text", "Etiquetes"]];
    for (const entry of data.history) rows.push(["Resultat", entry.completedAt, entry.title, entry.score, entry.max, "", ""]);
    for (const [id, note] of Object.entries(data.notes)) rows.push(["Nota", note.updatedAt, targetTitle(id), "", "", note.text, note.tags]);
    download("placi-resultats-i-notes.csv", S.toCsv(rows), "text/csv;charset=utf-8");
  }
  function refreshFavorite(target) {
    const active = Boolean(data.favorites[target]);
    for (const button of document.querySelectorAll('[data-action="favorite"]')) {
      if (button.dataset.id !== target) continue;
      button.setAttribute("aria-pressed", active);
      if (button.textContent.trim()) button.innerHTML = icon("bookmark", 17) + (active ? "Treu dels favorits" : "Desa com a favorit");
    }
    if (view()[0] === "quadern") render();
    if (view()[0] === "banc" && transient.bankFilters.status === "favorite") document.querySelector("#bank-results").innerHTML = bankResults();
  }
  function changeQuestion(index) {
    if (!data.session || !data.session.ids[index] || index === data.session.index) return;
    accrue();
    data.session.index = index;
    persist();
    render(true);
  }
  function runReview() {
    const stats = overview();
    const candidates = allItems().filter(item => item.type === "multiple_choice" && ["wrong", "blank"].includes(stats.perItem.get(item.id)?.latest));
    if (!candidates.length) return notice("Encara no tens errors ni blancs pendents de repàs.");
    start(S.shuffled(candidates), { title: "Repàs d’errors i blancs", origin: "banc" });
  }
  function askSubmit() {
    const session = data.session;
    const answered = session.ids.filter(id => Boolean(session.answers[id]?.trim())).length;
    showDialog("Revisa el lliurament", '<p>' + answered + ' de ' + session.ids.length + ' amb resposta.</p><div class="jumps review-jumps">' +
      session.ids.map((id, index) => btn(String(index + 1), "review-jump", "jump " + (session.answers[id]?.trim() ? "answered" : "") +
        (session.flags[id] ? " marked" : ""), String(index), "", attr("aria-label", "Pregunta " + (index + 1) +
          (session.answers[id]?.trim() ? ", resposta" : ", en blanc") + (session.flags[id] ? ", marcada" : "")))).join("") +
      '</div><p class="muted">Si confirmes el lliurament, podràs consultar la correcció.</p><div class="actions dialog-actions">' +
      btn("Continua responent", "close") + btn("Lliura la sessió", "submit-session", "button primary") + "</div>");
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    if (button.dataset.action === "study-topic") return cycleStudyTopic(button);
    const target = button.dataset.id;
    const item = itemById(target);
    const session = data.session;
    const current = session?.ids[session.index];
    switch (button.dataset.action) {
      case "close": dialog.close(); break;
      case "menu": transient.menu = !transient.menu; shell(view()[0]); topbar.querySelector(".menu-button")?.focus(); break;
      case "font": {
        data.font = data.font === 1 ? 1.1 : data.font === 1.1 ? 1.2 : 1;
        document.documentElement.style.fontSize = data.font * 100 + "%";
        persist();
        notice("Mida del text · " + Math.round(data.font * 100) + "%");
        break;
      }
      case "favorite":
        if (data.favorites[target]) delete data.favorites[target]; else data.favorites[target] = true;
        persist(); refreshFavorite(target); break;
      case "open-item":
        if (item?.type === "written") writingModeDialog(item);
        else if (item) start([item]);
        break;
      case "random-written": {
        const [picked] = S.shuffled(writingCandidates(target));
        if (picked) writingModeDialog(picked);
        break;
      }
      case "resume": dialog.close(); go("sessio"); break;
      case "review": runReview(); break;
      case "notebook": transient.notebook = target; render(); document.querySelector(".tab.active")?.focus(); break;
      case "reset-filters": transient.bankFilters = { order: "tema" }; render(); document.querySelector('#bank-filters [name="q"]')?.focus(); break;
      case "add-topic": {
        const field = document.querySelector("#sim-form")?.elements.extraTopic;
        if (field?.value) {
          transient.extraTopics.add(Number(field.value));
          field.value = "";
          updateSimulation();
          field.focus();
        }
        break;
      }
      case "remove-topic":
        transient.extraTopics.delete(Number(target));
        updateSimulation();
        document.querySelector("#sim-form")?.elements.extraTopic.focus();
        break;
      case "filtered-test": {
        const ids = [...document.querySelectorAll('#bank-results [data-action="open-item"]')].map(button => button.dataset.id);
        start(ids.map(itemById), { title: "Pràctica de la selecció", origin: "banc" }); break;
      }
      case "question": changeQuestion(Number(target)); break;
      case "review-jump": dialog.close(); changeQuestion(Number(target)); break;
      case "review-submit": if (session) askSubmit(); break;
      case "submit-session": finish(); break;
      case "discard-ask":
        confirm("Tanca la sessió", "Les respostes de la sessió en curs es perdran. Els esborranys que hagis desat es conservaran.", "discard", "Tanca la sessió"); break;
      case "discard":
        accrue(); data.session = null; persist(); dialog.close();
        go((session?.origin || "inici") + (session?.originDetail ? "/" + session.originDetail : "")); break;
      case "flag":
        if (!session) break;
        if (session.flags[target]) delete session.flags[target]; else session.flags[target] = true;
        persist(); render(); document.querySelector('[data-action="flag"]')?.focus(); break;
      case "clear-answer":
        if (!session || S.canReveal(session, current)) break;
        delete session.answers[current]; persist(); render(); document.querySelector('[name="choice"]')?.focus(); break;
      case "check-answer":
        if (!session || session.mode !== "study" || !session.answers[current]) break;
        session.checked[current] = true; persist(); render();
        document.querySelector(".correction")?.setAttribute("tabindex", "-1"); document.querySelector(".correction")?.focus(); break;
      case "save-draft":
        if (!session) break;
        data.drafts[target] = { answer: session.answers[target] || "", notes: session.noteDrafts?.[target] || "",
          ...(session.plans?.[target] ? { plan: { ...session.plans[target] } } : {}) };
        persist(); notice("Esborrany desat."); break;
      case "apply-plan": {
        const editor = document.querySelector("#written-answer");
        const ideas = Object.keys(W.planner).map(id => session?.plans?.[target]?.[id]?.trim()).filter(Boolean);
        if (!editor || !ideas.length) break;
        editor.value = [editor.value.trimEnd(), ...ideas].filter(Boolean).join("\n\n");
        editor.dispatchEvent(new Event("input", { bubbles: true }));
        editor.focus();
        break;
      }
      case "rewrite": {
        const parent = data.history.find(entry => entry.id === selectedResult);
        const part = parent?.parts.find(row => row.itemId === target);
        if (part && item && !session) {
          start([item], { mode: item.type === "written" ? "outline" : "study", parent: parent.id,
            origin: item.type === "written" ? "desenvolupament" : "progres" });
          data.session.answers[target] = part.answer;
          data.session.noteDrafts[target] = part.notes;
          if (part.plan) data.session.plans[target] = { ...part.plan };
          else delete data.session.plans[target];
          persist();
        } else if (item) start([item]);
        break;
      }
      case "note": openNote(target); break;
      case "remove-note-ask": confirm("Suprimeix la nota", "La nota i les versions anteriors s’eliminaran del quadern.", "remove-note", "Suprimeix la nota", target); break;
      case "remove-note": delete data.notes[target]; persist(); dialog.close(); if (view()[0] === "quadern") render(); notice("Nota suprimida."); break;
      case "new-card":
        showDialog("Nova targeta", '<form id="card-form"><label class="field"><span>Pregunta</span><textarea rows="3" name="front" required maxlength="2000"></textarea></label>' +
          '<label class="field"><span>Resposta</span><textarea rows="4" name="back" required maxlength="4000"></textarea></label><div class="actions dialog-actions">' +
          '<button type="submit" class="button primary">Desa la targeta</button></div></form>'); break;
      case "flip":
        if (transient.flipped.has(target)) transient.flipped.delete(target); else transient.flipped.add(target);
        render(); [...document.querySelectorAll('[data-action="flip"]')].find(button => button.dataset.id === target)?.focus(); break;
      case "remove-card-ask": confirm("Suprimeix la targeta", "La targeta s’eliminarà del quadern.", "remove-card", "Suprimeix la targeta", target); break;
      case "remove-card": data.cards = data.cards.filter(card => card.id !== target); persist(); dialog.close(); render(); break;
      case "export-user": accrue(); persist(); download("placi-copia-personal.json", JSON.stringify(data, null, 2), "application/json"); if (view()[0] === "sessio" && session && !document.hidden) activeStamp = Date.now(); break;
      case "import-user": importFile("user"); break;
      case "do-import-user":
        if (!transient.pendingImport) break;
        activeStamp = null; data = transient.pendingImport; transient.pendingImport = null; persist(); dialog.close(); render(); notice("Còpia importada."); break;
      case "export-bank":
        download("placi-banc.json", JSON.stringify({ schema: 1, version: B.version, items: allItems() }, null, 2), "application/json"); break;
      case "import-bank": importFile("bank"); break;
      case "export-csv": userCsv(); break;
    }
  });

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!["sim-form", "bank-filters", "note-form", "card-form", "written-mode-form"].includes(form.id) && !form.dataset.rubric) return;
    event.preventDefault();
    const config = new FormData(form);
    if (form.id === "bank-filters") return;
    if (form.id === "written-mode-form") {
      const item = itemById(form.dataset.id);
      const mode = event.submitter?.value;
      if (!item || !Object.hasOwn(W.modes, mode)) return;
      const minutes = Number(config.get("minutes"));
      dialog.close();
      if (mode === "exam") {
        transient.simMinutes = minutes;
        return go("simulacres/" + item.id);
      }
      return start([item], { mode, minutes, title: mode === "autonomous" ? "Pràctica autònoma" : item.title, origin: view()[0] });
    }
    if (form.id === "sim-form") {
      const kind = config.get("kind");
      const count = Number(config.get("count"));
      const candidates = ["test", "mixed", "combined"].includes(kind) ? S.shuffled(testCandidates(config)).slice(0, count) : [];
      const writtenCount = Number(config.get("writtenCount"));
      if (["written", "mixed", "combined"].includes(kind) && writtenCount > 0) {
        const pick = config.get("writtenItem");
        const items = writingCandidates(config.get("writtenTopic"));
        candidates.push(...(pick && writtenCount === 1 ? items.filter(item => item.id === pick) : S.shuffled(items).slice(0, writtenCount)));
      }
      const item = itemById(config.get("item"));
      if (item) candidates.push(item);
      const names = { test: "Simulacre teòric", written: "Simulacre de desenvolupament breu", mixed: "Simulacre teòric mixt",
        practical_case: "Simulacre pràctic", combined: "Simulacre combinat" };
      return start(candidates, { mode: writtenCount > 0 ? "exam" : config.get("mode") || "exam",
        minutes: Number(config.get("minutes")), title: names[kind], origin: "simulacres" });
    }
    if (form.id === "note-form") {
      const target = config.get("target");
      const previous = data.notes[target];
      const text = config.get("text").trim();
      const tags = config.get("tags").trim();
      if (config.has("mark")) {
        const mark = config.get("mark");
        if (mark) data.marks[target] = mark; else delete data.marks[target];
      }
      if (text) {
        const changes = previous && (previous.text !== text || previous.tags !== tags) ?
          [{ text: previous.text, tags: previous.tags, updatedAt: previous.updatedAt }, ...(Array.isArray(previous.previous) ? previous.previous : [])] : previous?.previous || [];
        data.notes[target] = { text, tags, updatedAt: S.now(), previous: changes.slice(0, 20) };
      }
      persist(); dialog.close(); if (view()[0] === "quadern") render(); notice("Quadern actualitzat."); return;
    }
    if (form.id === "card-form") {
      const front = config.get("front").trim(), back = config.get("back").trim();
      if (!front || !back) return notice("Completa la pregunta i la resposta.");
      data.cards.push({ id: S.id(), front, back, createdAt: S.now() });
      persist(); dialog.close(); render(); return;
    }
    const entry = data.history.find(candidate => candidate.id === selectedResult);
    const item = itemById(form.dataset.id);
    const part = entry?.parts.find(candidate => candidate.itemId === item?.id);
    if (!part || !item) return;
    if (part.writingRubric) {
      const criteria = Object.fromEntries(part.writingRubric.map(row => [row.id, config.get("criterion-" + row.id)]));
      if (!Object.values(criteria).every(level => Object.hasOwn(W.ratings, level))) return notice("Tria un nivell per a cada criteri.");
      const points = {};
      item.answer_outline.forEach((point, index) => {
        const status = config.get("point-" + index);
        if (Object.hasOwn(W.findings, status)) points[index] = status;
      });
      part.assessment = { criteria, points, note: config.get("assessmentNote").trim() };
      part.score = W.assessedScore(part.writingRubric, criteria);
    } else {
      part.ratings = Object.fromEntries(item.rubric.map((row, index) => [index, Number(config.get("r" + index))]));
      part.score = Object.values(part.ratings).reduce((sum, score) => sum + score, 0);
    }
    part.evaluated = true;
    entry.score = W.resultTotals(entry.parts).score;
    persist(); render();
    const updated = [...document.querySelectorAll("form[data-rubric]")].find(candidate => candidate.dataset.id === item.id);
    updated?.querySelector("button[type=submit]")?.focus({ preventScroll: true });
    notice("Autoavaluació desada.");
  });

  document.addEventListener("change", event => {
    const input = event.target;
    if (input.name === "writing-topic") go("desenvolupament" + (input.value ? "/" + input.value : ""));
    if (input.form?.id === "sim-form") updateSimulation();
    if (input.form?.id === "bank-filters" && input.name !== "q") {
      if (input.name === "scope") {
        const topic = input.form.elements.topic;
        topic.innerHTML = topicsOptions(topic.value, input.value);
      }
      transient.bankFilters = Object.fromEntries(new FormData(input.form));
      if (input.name === "order" && input.value === "aleatori") transient.randomOrder = new Map(S.shuffled(allItems()).map((item, index) => [item.id, index]));
      document.querySelector("#bank-results").innerHTML = bankResults();
    }
    if (input.name === "choice" && data.session && !S.canReveal(data.session, data.session.ids[data.session.index])) {
      data.session.answers[data.session.ids[data.session.index]] = input.value;
      persist();
      render();
      const current = [...document.querySelectorAll('[name="choice"]')].find(radio => radio.checked);
      current?.focus({ preventScroll: true });
    }
  });
  document.addEventListener("input", event => {
    const input = event.target;
    if (input.form?.id === "sim-form" && input.name === "writtenCount") updateSimulation({ clamp: false });
    if (input.id === "topic-query") {
      transient.topicQuery = input.value;
      document.querySelector("#topic-results").innerHTML = topicResults();
    }
    if (input.form?.id === "bank-filters" && input.name === "q") {
      transient.bankFilters.q = input.value;
      document.querySelector("#bank-results").innerHTML = bankResults();
    }
    const session = data.session;
    if (session && input.dataset.plan) {
      const itemId = session.ids[session.index];
      session.plans ||= {};
      session.plans[itemId] ||= {};
      session.plans[itemId][input.dataset.plan] = input.value;
      deferSave();
      return;
    }
    if (!session || !["written-answer", "draft-notes"].includes(input.id)) return;
    const itemId = session.ids[session.index];
    if (input.id === "written-answer") {
      session.answers[itemId] = input.value;
      const words = document.querySelector("#word-count");
      if (words) words.textContent = countText(W.wordCount(input.value), "paraula", "paraules");
      const answered = document.querySelector(".controls > p");
      if (answered) answered.textContent = session.ids.filter(id => session.answers[id]?.trim()).length + " de " + session.ids.length + " amb resposta";
      const jump = document.querySelector(".jump.here");
      const hasAnswer = Boolean(input.value.trim());
      jump?.classList.toggle("answered", hasAnswer);
      jump?.setAttribute("aria-label", "Pregunta " + (session.index + 1) + (hasAnswer ? ", resposta" : ", en blanc") + (session.flags[itemId] ? ", marcada" : ""));
    } else {
      session.noteDrafts ||= {};
      session.noteDrafts[itemId] = input.value;
    }
    deferSave();
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });
  window.addEventListener("hashchange", () => { transient.menu = false; render(true); S.save(data); });
  window.addEventListener("pagehide", () => { accrue(); persist(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { accrue(); persist(); }
    else if (view()[0] === "sessio" && data.session) activeStamp = Date.now();
    updateClock();
  });
  setInterval(updateClock, 500);
  render();
  if (loaded.error) notice(loaded.error);
})();
