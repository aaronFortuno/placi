"use strict";

const PLACI_WRITING = (() => {
  const verbs = {
    defineix: ["Defineix", "Dona una definició precisa, els trets essencials i la finalitat."],
    explica: ["Explica", "Formula la idea central, ordena els elements i explica com es relacionen."],
    descriu: ["Descriu", "Presenta les característiques, les funcions o les fases en un ordre clar."],
    identifica: ["Identifica", "Anomena exactament els elements demanats i explica’ls breument si escau."],
    desenvolupa: ["Desenvolupa", "Contextualitza la pregunta i articula els fonaments i els elements principals."],
    analitza: ["Analitza", "Distingeix factors, relacions i conseqüències i interpreta què impliquen."],
    compara: ["Compara", "Fixa un criteri comú, explica semblances i diferències i tanca amb la distinció decisiva."],
    justifica: ["Justifica", "Dona la resposta directa, argumenta-la amb evidències i indica què implica."],
    aplica: ["Aplica", "Llegeix la situació, tria un criteri d’intervenció i justifica una actuació."],
    proposa: ["Proposa o dissenya", "Concreta l’objectiu, els destinataris, la metodologia, els agents i l’avaluació que demana l’enunciat."],
    enumera: ["Enumera", "Inclou tots els elements demanats en un ordre clar i dedica una frase a cadascun si cal."],
    valora: ["Valora", "Explicita el criteri, considera fortaleses i límits i adopta un posicionament raonat."],
    sintetitza: ["Sintetitza", "Conserva la idea central i les condicions imprescindibles en una formulació breu."]
  };
  const blocks = [
    ["Introducció i contextualització", "Situa el concepte o el procediment i respon la pregunta en una o dues frases."],
    ["Marc conceptual i normatiu", "Aporta les definicions, els principis o la norma pertinent quan fonamentin la resposta."],
    ["Elements principals", "Tria les funcions, les fases, els agents o els instruments que demana l’enunciat."],
    ["Aplicació tècnica i professional", "Concreta una decisió, un procediment, una actuació o un criteri de seguiment quan es demani."],
    ["Vinculació territorial i comunitària", "Relaciona-ho amb el PLACI, l’Anoia o els agents del territori quan la connexió ajudi a concretar la resposta."],
    ["Conclusió tècnica", "Recull la idea decisiva o la seva implicació amb una frase que aporti valor."]
  ];
  const planner = {
    resposta: ["Resposta directa", "Quina és la idea que respon l’enunciat?"],
    fonament: ["Fonament", "Quin concepte, principi o norma et cal?"],
    desenvolupament: ["Desenvolupament", "Quins elements demana la pregunta i en quin ordre els explicaràs?"],
    aplicacio: ["Aplicació", "Quin criteri o exemple concret hi aporta valor?"],
    tancament: ["Tancament", "Amb quina idea decisiva vols acabar?"]
  };
  const criteria = [
    ["adequacio", "Adequació a l’enunciat", 20, "Respon totes les consignes amb l’operació que demana el verb."],
    ["precisio", "Precisió conceptual", 20, "Defineix els conceptes amb precisió i distingeix els que es poden confondre."],
    ["contingut", "Contingut i priorització", 20, "Desenvolupa primer les idees imprescindibles de l’esquema."],
    ["fonament", "Fonamentació conceptual i normativa", 15, "Relaciona cada afirmació clau amb el principi o la font pertinent."],
    ["estructura", "Estructura i coherència", 10, "Ordena les idees i explica la relació entre elles."],
    ["aplicacio", "Aplicació tècnica", 10, "Concreta l’exemple o la decisió que demana l’enunciat."],
    ["sintesi", "Síntesi i expressió", 5, "Treu repeticions i mantén una extensió proporcionada."]
  ];
  const weights = {
    defineix: [20, 25, 20, 15, 10, 5, 5],
    identifica: [20, 20, 25, 15, 10, 5, 5],
    enumera: [20, 20, 25, 15, 10, 5, 5],
    proposa: [20, 15, 15, 15, 10, 20, 5],
    aplica: [20, 15, 15, 15, 10, 20, 5]
  };
  const modes = {
    guided: ["Estudi guiat", "Consulta l’esquema, els tres models i les fonts mentre redactes."],
    outline: ["Pràctica amb esquema", "Orienta’t amb el verb i un pla editable. Consulta els models després de lliurar."],
    autonomous: ["Pràctica autònoma", "Redacta a partir de l’enunciat i revisa-la en lliurar."],
    exam: ["Simulacre d’examen", "Configura el temps i combina preguntes curtes amb altres exercicis."]
  };
  const ratings = {
    "3": "Assolit", "2": "Parcialment assolit", "1": "Cal reforçar", "0": "No assolit"
  };
  const ratingDescriptions = [
    "Assolit · Resposta correcta, completa i ben estructurada.",
    "Parcialment assolit · Resposta adequada amb omissions, poc desenvolupament o alguna imprecisió.",
    "Cal reforçar · Resposta incompleta, poc ajustada o amb confusions rellevants.",
    "No assolit · La resposta s’allunya de l’enunciat o conté errors conceptuals greus."
  ];
  const findings = { correct: "Encerts", missing: "Omissions", error: "Errors o imprecisions", improve: "Millores" };
  const identifyVerb = prompt => {
    const match = prompt?.match(/[\p{L}]+/gu)?.find(word => {
      const verb = word.toLowerCase();
      return Object.hasOwn(verbs, verb) || ["diferencia", "dissenya", "indica", "distingeix"].includes(verb);
    })?.toLowerCase();
    return ({ diferencia: "compara", distingeix: "compara", dissenya: "proposa", indica: "identifica" })[match] || match || "explica";
  };
  function getRubric(verb, focuses = {}) {
    return criteria.map(([id, label, defaultWeight, hint], index) => ({
      id, label, weight: weights[verb]?.[index] ?? defaultWeight, hint: focuses[id] || hint
    }));
  }
  function assessedScore(rubric, selection) {
    return rubric.reduce((total, row) => total + row.weight * Number(selection[row.id]), 0) / 15;
  }
  function resultTotals(parts) {
    const tests = parts.find(part => part.type === "test");
    const written = parts.filter(part => part.type === "written");
    const practical = parts.filter(part => part.type === "practical_case");
    const testCount = tests?.results.length || 0;
    const theoryCount = testCount + written.length;
    const theory = theoryCount ? ((tests?.score || 0) * testCount + written.reduce((sum, part) => sum + part.score, 0)) / theoryCount : 0;
    const practice = practical.reduce((sum, part) => sum + part.score, 0);
    return { score: theory + practice, max: (theoryCount ? 20 : 0) + practical.reduce((sum, part) => sum + part.max, 0),
      theory, practice, theoryCount };
  }
  const wordCount = text => (text.match(/[\p{L}\p{N}]+(?:[’'·-][\p{L}\p{N}]+)*/gu) || []).length;
  return { verbs, blocks, planner, modes, ratings, ratingDescriptions, findings, identifyVerb, getRubric, assessedScore, resultTotals, wordCount };
})();
