"use strict";

const PLACI_BANK = (() => {
  const sources = {
    bases: ["Bases específiques BSC-INC-06", "Bases de la convocatòria", "https://bop.diba.cat/anunci/descarrega-pdf/4008733"],
    dogc: ["Anunci de la convocatòria BSC-INC-06", "Diari Oficial de la Generalitat de Catalunya", "https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=1058415&type=01&language=ca_ES"],
    generals: ["Bases generals del Consell Comarcal de l’Anoia", "Bases de la convocatòria", "https://bop.diba.cat/anuncio/ver-pdf/3907655"],
    estrategia: ["Estratègia Anoia Inclusiva", "Document territorial", "https://www.anoia.cat/wp-content/uploads/2025/01/Estrategia-Anoia-Inclusiva-2024.pdf"],
    eina: ["Eina de criteris inclusius de l’Anoia", "Document metodològic", "https://www.anoia.cat/wp-content/uploads/2024/10/15102024-Eina-Criteris-Anoia.-WEB_1.pdf"],
    diagnosi: ["Diagnosi de l’exclusió social a l’Anoia · resum executiu (2020)", "Document territorial històric", "https://www.anoia.cat/wp-content/uploads/2025/01/ResumExecutiu_Anoia_15062020.pdf"],
    pess: ["Pla estratègic de serveis socials 2021–2024", "Pla institucional", "https://dretssocials.gencat.cat/web/.content/03ambits_tematics/15serveissocials/pla_estrategic_serveis_socials/Pla_estrategic_serveis_socials_catalunya_NOU/01_Plana_principal/1.-2020-12-29-Pla-estrategic-de-serveis-socials-2021-2024.pdf"],
    constitucio: ["Constitució espanyola", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229"],
    estatut: ["Estatut d’autonomia de Catalunya · Llei orgànica 6/2006", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-13087"],
    comarca: ["Decret legislatiu 4/2003 · Organització comarcal de Catalunya", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=DOGC-f-2003-90015"],
    hisenda: ["Reial decret legislatiu 2/2004 · Hisendes locals", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214"],
    trebep: ["Reial decret legislatiu 5/2015 · Estatut bàsic de l’empleat públic", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719"],
    incompatibilitats: ["Llei 53/1984 · Incompatibilitats del personal públic", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-1985-151"],
    transparencia: ["Llei 19/2014 · Transparència, accés a la informació pública i bon govern", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-470"],
    rgpd: ["Reglament (UE) 2016/679 · Reglament general de protecció de dades", "Text en català · APDCAT", "https://apdcat.gencat.cat/web/.content/03-documentacio/Reglament_general_de_proteccio_de_dades/documents/RGPD-Cat.pdf"],
    procediment: ["Llei 39/2015 · Procediment administratiu comú", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565"],
    socials: ["Llei 12/2007 · Serveis socials", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2007-19189"],
    igualtatEfectiva: ["Llei 17/2015 · Igualtat efectiva de dones i homes", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-9676"],
    politiquesGenere: ["La regidoria d’igualtat i polítiques de gènere", "Diputació de Barcelona", "https://formawiki.diba.cat/pub/electes/6a44f7cc_la_regidoria_d_igualtat_i_politiques_de_genere/print.html"],
    noDiscriminacio: ["Llei 19/2020 · Igualtat de tracte i no-discriminació", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2021-1663"],
    violenciaMasclista: ["Llei 5/2008 · Dret de les dones a erradicar la violència masclista", "Text consolidat amb la Llei 17/2020", "https://www.boe.es/buscar/act.php?id=BOE-A-2008-9294"],
    lgbtiVigent: ["Llei 13/2025 · Drets de les persones LGBTI i erradicació de l’LGBTI-fòbia", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2026-8073"],
    lgbtiDerogada: ["Llei 11/2014 · Drets de les persones LGBTI", "Norma derogada · fitxa del BOE", "https://www.boe.es/buscar/doc.php?id=BOE-A-2014-11990"],
    acollida: ["Llei 10/2010 · Acollida de les persones immigrades i retornades", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2010-9107"],
    decretAcollida: ["Decret 150/2014 · Serveis d’acollida", "Text del DOGC", "https://www.ccbages.cat/wp-content/uploads/2023/08/1.1.2-Decret-150-2014.pdf"],
    primeraAcollida: ["Servei de primera acollida", "Generalitat de Catalunya", "https://dretssocials.gencat.cat/ca/ambits_tematics/migracions-refugi/acollida/servei-primera-acollida/"],
    estrategiaJove: ["Estratègia catalana per a l’acollida i la inclusió dels infants i joves emigrats sols", "Generalitat de Catalunya", "https://dretssocials.gencat.cat/ca/ambits_tematics/infancia_i_adolescencia/estrategiacatalanaacollida/"],
    avaluacio: ["Què és avaluar?", "Ivàlua · Tipus d’avaluació", "https://www.ivalua.cat/en/node/51"],
    subvencions: ["Llei 38/2003 · General de subvencions", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2003-20977"],
    reglamentSubvencions: ["Reglament de la Llei general de subvencions", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2006-13371"],
    contractes: ["Llei 9/2017 · Contractes del sector públic", "Normativa consolidada", "https://www.boe.es/buscar/act.php?id=BOE-A-2017-12902"],
    guiaMediacio: ["Guia de mediació ciutadana", "Diputació de Barcelona", "https://www.diba.cat/c/document_library/get_file?groupId=7294824&uuid=b7972ed9-2fb0-4038-93ff-915af15efb86"],
    mediacioAnoia: ["Mediació i convivència", "Consell Comarcal de l’Anoia", "https://www.anoia.cat/departaments/ciutadania-i-convivencia/servei-de-mediacio-ciutadana/"],
    codi: ["Codi de serveis socials a Catalunya", "Índex normatiu", "https://portaljuridic.gencat.cat/ca/normativa/dret-a-catalunya/Codis-legislacio/codi-de-Serveis-socials-catalunya/"],
    igualtat: ["Codi d’igualtat de drets i feminisme de Catalunya", "Índex normatiu", "https://portaljuridic.gencat.cat/ca/normativa/dret-a-catalunya/Codis-legislacio/Codi-Igualtat-Drets-Feminime-Catalunya/"],
    consell: ["Anoia Inclusiva · Consell Comarcal de l’Anoia", "Recursos institucionals", "https://www.anoia.cat/departaments/ciutadania-i-convivencia/anoia-inclusiva/"],
    juridic: ["Portal Jurídic de Catalunya", "Índex normatiu", "https://portaljuridic.gencat.cat/"],
    boe: ["Codis electrònics del BOE", "Índex normatiu", "https://www.boe.es/biblioteca_juridica/codigos/"],
  };
  const ref = (id, location, anchor = "") => {
    const [document, kind, url] = sources[id];
    return { document, kind, location, url: url + anchor };
  };

  const domains = [
    { start: 1, end: 12, title: "Administració pública", icon: "building", tone: "green" },
    { start: 13, end: 18, title: "Serveis socials", icon: "heart", tone: "blue" },
    { start: 19, end: 24, title: "Igualtat i drets", icon: "scale", tone: "rose" },
    { start: 25, end: 30, title: "Migracions i acollida", icon: "users", tone: "peach" },
    { start: 31, end: 42, title: "Anoia Inclusiva i PLACI", icon: "map", tone: "green" },
    { start: 43, end: 54, title: "Acció comunitària i avaluació", icon: "network", tone: "blue" },
    { start: 55, end: 57, title: "Gestió tècnica i administrativa", icon: "file", tone: "peach" },
    { start: 58, end: 60, title: "Mediació i convivència", icon: "message", tone: "rose" }
  ];
  const domainFor = id => domains.find(domain => id >= domain.start && id <= domain.end);
  const review = { status: "reviewed", reviewed_at: "2026-12-01", review_scope: "Revisió editorial inicial de la mostra. Validació del nivell pendent." };
  const mc = (id, topic_ids, difficulty, title, prompt, correctIndex, choices, source_refs) => {
    const options = choices.map(([text], index) => ({ id: "ABCD"[index], text }));
    return {
      id, topic_ids, difficulty, title, prompt, type: "multiple_choice",
      domain: domainFor(topic_ids[0]).title, options, correct_option_id: options[correctIndex].id,
      explanation: choices[correctIndex][1],
      option_explanations: Object.fromEntries(choices.map(([, explanation], index) => [options[index].id, explanation])),
      source_refs, ...review
    };
  };
  const items = [
    mc("T001-01", [1], "mitjana", "Fiscalització dels comptes públics",
      "Qui exerceix la fiscalització suprema dels comptes i de la gestió econòmica del sector públic segons la Constitució?", 2, [
        ["El Defensor del Poble", "Supervisa l’actuació de l’Administració en defensa dels drets del títol I."],
        ["La Comissió Mixta Congrés-Senat", "La relació parlamentària amb el Tribunal no substitueix la fiscalització que li és pròpia."],
        ["El Tribunal de Comptes", "La Constitució li atribueix la fiscalització suprema. El Tribunal depèn directament de les Corts Generals."],
        ["La Intervenció General de l’Administració de l’Estat", "És un òrgan de control intern. La pregunta demana l’òrgan constitucional de fiscalització suprema."]
      ], [ref("constitucio", "Articles 54 i 136", "#a136")]),
    mc("T010-01", [10, 11], "mitjana_alta", "Motivació d’un acte administratiu",
      "En tramitar un expedient, l’òrgan rebutja una prova proposada per la persona interessada. Quin element ha de constar en l’acte de rebuig?", 1, [
        ["La identificació de la prova i la signatura, amb els motius reservats per a la resolució final.", "Identificar la prova no acredita les raons del rebuig en l’acte corresponent."],
        ["Una referència breu als fets i als fonaments jurídics que justifiquen el rebuig.", "L’article 35.1.f estableix la motivació dels actes que rebutgen proves proposades per les persones interessades."],
        ["Una remissió genèrica als criteris de tramitació que utilitza el servei.", "Una fórmula genèrica no explica per què es rebutja la prova concreta."],
        ["La motivació corresponent només si després es presenta un recurs.", "El deure de motivació deriva del tipus d’acte i s’aplica encara que no hi hagi recurs."]
      ], [ref("procediment", "Article 35.1.f", "#a35")]),
    mc("T014-01", [14, 15, 47], "mitjana_alta", "Detecció des dels serveis socials bàsics",
      "L’equip municipal detecta aïllament entre persones grans que encara no tenen un expedient obert. Quina actuació encaixa en les funcions dels serveis socials bàsics?", 3, [
        ["Esperar la derivació d’un servei especialitzat abans d’explorar la necessitat.", "La detecció de necessitats en l’àmbit territorial ja forma part de les seves funcions."],
        ["Tractar la situació només quan es demani una prestació individual.", "La detecció també abasta necessitats familiars i comunitàries."],
        ["Traslladar tota la detecció al servei de salut i limitar-se a rebre les seves conclusions.", "La coordinació és compatible amb la responsabilitat pròpia de detecció."],
        ["Detectar la necessitat comunitària amb els agents del territori i valorar una resposta preventiva.", "La llei atribueix als serveis socials bàsics la detecció de necessitats personals, familiars i comunitàries dins el seu àmbit territorial."]
      ], [ref("socials", "Articles 16 i 17", "#a17")]),
    mc("T017-01", [17, 18, 39], "mitjana", "Acció comunitària i prevenció al PESS",
      "Quina lectura situa correctament l’acció comunitària i la prevenció dins el Pla estratègic de serveis socials 2021–2024?", 0, [
        ["Formen la Palanca 3 i orienten el sistema cap a una resposta més proactiva.", "La Palanca 3 agrupa els eixos 5 a 8 del PESS i vincula la intervenció comunitària amb la prevenció."],
        ["Constitueixen la Palanca 3, limitada a actuacions de prevenció en infància i joventut.", "Infància i joventut és un dels eixos de la palanca, amb abast més ampli."],
        ["Són un únic eix vinculat a la transformació digital dels serveis socials.", "La transformació digital és una altra línia del pla."],
        ["Són els vuit eixos comarcals que després recull l’Estratègia Anoia Inclusiva.", "El PESS i l’Estratègia Anoia Inclusiva són instruments diferents i tenen estructures pròpies."]
      ], [ref("pess", "Palanca 3 · eixos 5–8"), ref("estrategia", "Síntesi dels objectius, p. 62", "#page=62")]),
    mc("T031-01", [31, 32, 33], "mitjana", "Una lectura multidimensional de l’exclusió",
      "Una família té ingressos regulars però pateix inestabilitat residencial, aïllament i barreres digitals. Quina hipòtesi de diagnosi és més coherent amb el marc d’Anoia Inclusiva?", 2, [
        ["La situació d’ingressos permet classificar el cas sense examinar altres dimensions.", "La dimensió econòmica és només una part de la trajectòria d’inclusió."],
        ["Cada barrera s’ha d’analitzar aïlladament fins que no estigui resolta l’anterior.", "L’acumulació i interacció de barreres són precisament aspectes que cal estudiar."],
        ["Cal estudiar com interactuen diverses dimensions i com evolucionen en el temps.", "El marc entén l’exclusió com un procés que pot afectar diferents dimensions i transformar-se amb el temps."],
        ["El diagnòstic es pot establir aplicant el perfil majoritari del municipi a la família.", "El context territorial orienta hipòtesis i no substitueix la realitat de les persones."]
      ], [ref("estrategia", "Marc conceptual de l’exclusió social", "#page=7")]),
    mc("T035-01", [35, 37, 34], "mitjana_alta", "Ús responsable de la diagnosi de 2020",
      "Un municipi vol prioritzar una actuació amb el resum executiu de la diagnosi de l’Anoia. Quin ús és metodològicament adequat?", 1, [
        ["Tractar les xifres com a estimació vigent mentre no hi hagi un nou informe complet.", "L’antiguitat i els canvis territorials limiten qualsevol estimació del present."],
        ["Recuperar els patrons com a antecedents datats i contrastar-los amb dades i escolta actuals.", "El resum aporta una base històrica útil per formular hipòtesis. Confirmar-les requereix evidència actual i comparable."],
        ["Aplicar el patró de l’Anoia Rural a tota la comarca per mantenir una mateixa comparació.", "El mateix document destaca que la realitat és desigual entre zones."],
        ["Donar el mateix valor probatori a les percepcions recollides i a una estimació de prevalença.", "Les percepcions tenen valor qualitatiu propi. La prevalença requereix un mètode i una població de referència explícits."]
      ], [ref("diagnosi", "Resum executiu, p. 3 i 7–8", "#page=3")]),
    mc("T036-01", [36, 38, 44], "mitjana_alta", "Transversalitzar la inclusió",
      "Quina decisió de disseny promou la transversalització de la inclusió social en un servei comarcal?", 3, [
        ["Fixar objectius propis per equip i contrastar-los només quan es publica la memòria anual.", "El contrast final arriba massa tard i manté el disseny en compartiments."],
        ["Encomanar totes les actuacions inclusives a la unitat tècnica especialitzada.", "Això concentra l’execució i dilueix la responsabilitat de la resta d’equips."],
        ["Fer una actuació inclusiva compartida cada any amb criteris diferents per a la resta d’activitats.", "L’acte puntual aporta coordinació limitada. La metodologia quotidiana continua fragmentada."],
        ["Acordar objectius, incorporar criteris comuns als projectes i revisar-los entre equips.", "Els criteris compartits permeten que l’acció inclusiva s’incorpori al treball habitual dels serveis, amb suport i aprenentatge comuns."]
      ], [ref("eina", "Introducció, p. 5–6, i apartat 2.2, p. 9", "#page=5")]),
    mc("T038-01", [38, 36, 37], "mitjana", "Accessibilitat territorial",
      "Una actuació busca reduir les barreres de mobilitat que dificulten l’accés d’alguns pobles als serveis comarcals. Amb quin eix d’Anoia Inclusiva s’alinea sobretot?", 0, [
        ["Territori i accessibilitat", "És l’eix que aborda directament l’equitat en l’accés territorial i les barreres de mobilitat."],
        ["Benestar emocional i salut mental", "La millora de l’accés pot afavorir el benestar, però aquí l’objectiu principal és l’accessibilitat territorial."],
        ["Participació, teixit comunitari i cicles de vida", "La participació pot créixer indirectament, però l’encàrrec se centra en el desplaçament cap als serveis."],
        ["Formació i inserció laboral", "Aquest eix seria el principal si l’objectiu fos l’accés a oportunitats formatives o laborals."]
      ], [ref("estrategia", "Síntesi dels objectius · eix 8, p. 63", "#page=63")]),
    mc("T042-01", [42, 41, 53], "alta", "Acompanyament metodològic dels equips",
      "Dues unitats volen revisar projectes amb criteris inclusius, però discrepen de qui ha d’assumir els canvis. Quina resposta s’ajusta millor al paper de l’ETAC?", 1, [
        ["Redactar i executar els canvis dins l’ETAC perquè totes les unitats quedin cobertes.", "L’acompanyament metodològic facilita el canvi i les unitats continuen implicades en la seva actuació."],
        ["Facilitar criteris compartits, acompanyar la revisió amb les unitats i acordar el seguiment.", "L’ETAC té un paper d’impuls, suport i articulació de la transversalitat. L’aplicació de l’eina es treballa conjuntament amb els equips."],
        ["Centralitzar l’avaluació final dels projectes i deixar la metodologia en mans de cada unitat.", "El suport abasta el disseny i la revisió de metodologies, no només una valoració al final."],
        ["Equiparar la funció de l’ETAC amb l’aprovació formal dels projectes comarcals.", "L’encàrrec metodològic i relacional no equival a assumir les competències administratives d’aprovació."]
      ], [ref("estrategia", "L’ETAC, p. 51–54", "#page=51"), ref("eina", "Implementació de l’eina, p. 12", "#page=12")]),
    mc("T043-01", [43, 45, 54], "mitjana_alta", "Participació amb capacitat d’incidència",
      "En redissenyar una activitat de barri, hi participen sobretot les entitats habituals. Quin canvi permet detectar barreres i ampliar la capacitat d’incidència de les persones menys presents?", 2, [
        ["Augmentar la capacitat de la sala i mantenir una única convocatòria oberta.", "Ampliar l’aforament no tracta les barreres d’horari, llengua, confiança o accessibilitat."],
        ["Demanar a les entitats habituals que votin quins perfils haurien de participar.", "La consulta a entitats no garanteix que les persones afectades puguin expressar la seva experiència."],
        ["Fer escolta en espais de confiança, oferir canals accessibles i explicar com s’incorporaran les propostes.", "L’escolta diversificada i el retorn afavoreixen una participació amb influència en el disseny."],
        ["Fer una enquesta de satisfacció quan acabi l’activitat mantenint el disseny inicial.", "La satisfacció pot informar un cicle posterior, però no dona incidència en aquest redisseny."]
      ], [ref("eina", "Criteris inclusius · participació i diversitat, p. 10–11", "#page=10")]),
    mc("T049-01", [49, 50, 48], "mitjana_alta", "Hipòtesis en la teoria del canvi",
      "Un projecte fa trobades veïnals per reduir l’aïllament. Quina afirmació fa explícit un supòsit de la teoria del canvi?", 0, [
        ["Si les trobades són accessibles i repetides, el contacte podrà donar lloc a vincles de suport.", "El supòsit explica sota quines condicions l’activitat pot conduir al resultat esperat."],
        ["El projecte organitzarà sis trobades en tres equipaments diferents.", "Això descriu un producte o volum d’activitat programat."],
        ["L’equip comunitari reservarà temps de dues persones dinamitzadores.", "El temps del personal és un recurs d’entrada."],
        ["La proporció de participants amb suport percebut serà la mesura del canvi.", "Això proposa un indicador, però no explica per què l’activitat hauria de produir el canvi."]
      ], [ref("eina", "Apartat 2.3 · Teoria del canvi, p. 9–10", "#page=9")]),
    mc("T052-01", [52, 51, 50], "alta", "Mesurar el resultat d’un pilot",
      "El pilot pretén que les persones participants ampliïn la seva xarxa de suport. Quin indicador s’ajusta al resultat més directament?", 3, [
        ["Nombre de sessions d’acompanyament fetes cada mes.", "Compta activitats executades i serveix per seguir el procés."],
        ["Percentatge de persones que valoren positivament l’espai de trobada.", "Mesura satisfacció amb l’experiència i no el canvi en la xarxa."],
        ["Percentatge de places ocupades durant el pilot.", "Descriu ús o abast de l’activitat. No acredita cap canvi relacional."],
        ["Canvi abans i després en la proporció que identifica una persona a qui demanar suport.", "L’indicador observa un canvi coherent amb el resultat. Cal informar de la base de resposta i de les pèrdues de seguiment."]
      ], [ref("eina", "Sistema d’avaluació i previsió d’impactes, p. 20–22", "#page=20")]),
    mc("T053-01", [53, 54, 41, 44], "alta", "Governança d’una taula intersectorial",
      "La taula comarcal acorda moltes accions, però no sap qui decideix ni qui n’ha de fer seguiment. Quin ajust és més adequat?", 2, [
        ["Augmentar la freqüència de reunions i deixar l’assignació de tasques implícita.", "Convocar més sovint no resol l’ambigüitat dels acords ni de les responsabilitats."],
        ["Traslladar tots els acords a l’espai polític per tractar-los en bloc.", "Cal distingir el compromís institucional de la feina tècnica i comunitària ordinària."],
        ["Concretar mandat i rols, assignar responsables i terminis i reservar un espai de seguiment.", "Aquesta proposta pedagògica trasllada la governança compartida a un sistema operatiu d’acords i seguiment."],
        ["Reduir la taula a un canal informatiu sense acordar espais per decidir.", "La informació és útil però resulta insuficient quan cal coordinar actuacions i compromisos."]
      ], [ref("estrategia", "Governança al Consell Comarcal i desplegament dels PLACI", "#page=56")]),
    mc("T055-01", [55, 56], "mitjana_alta", "Justificació tècnica i econòmica",
      "Quan la modalitat aplicable és el compte justificatiu amb justificants, quin plantejament permet acreditar l’activitat i l’ús de la subvenció?", 1, [
        ["Presentar només les factures ordenades cronològicament i l’import final.", "La documentació econòmica sola no acredita el compliment de les condicions ni els resultats de l’activitat."],
        ["Aportar la memòria d’actuació, la memòria econòmica i els justificants que exigeixin les bases.", "L’abast concret es determina per la normativa i les bases aplicables. La justificació ha d’acreditar condicions, objectiu i despeses."],
        ["Aportar la memòria tècnica i substituir les proves econòmiques per una declaració del tècnic.", "Una declaració no substitueix amb caràcter general els justificants exigibles en la modalitat indicada."],
        ["Usar el pressupost previst i comptar com a executades totes les partides inicials.", "La previsió pressupostària no acredita la despesa realment feta."]
      ], [ref("subvencions", "Article 30", "#a30"), { document: "Reglament de la Llei general de subvencions", kind: "Normativa consolidada", location: "Article 72", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-13371#a72" }]),
    mc("T057-01", [57], "mitjana_alta", "Necessitat del contracte menor",
      "Per encarregar un servei puntual de dinamització mitjançant un contracte menor ordinari, què ha de justificar l’informe de l’òrgan de contractació?", 0, [
        ["La necessitat del contracte i que no s’altera l’objecte per eludir els llindars aplicables.", "L’article 118.2 demana aquesta motivació. El suport tècnic pot documentar l’encàrrec i el seu abast."],
        ["La necessitat de pagar l’activitat abans d’iniciar la tramitació.", "La necessitat de la prestació s’ha de motivar a l’expedient i no s’identifica amb avançar el pagament."],
        ["La conveniència de dividir la mateixa prestació en factures de quantia inferior.", "L’objecte no s’ha d’alterar per evitar l’aplicació dels llindars."],
        ["La vinculació anual del proveïdor amb el calendari general d’activitats.", "Aquesta vinculació no acredita per si sola la necessitat concreta ni la integritat de l’objecte."]
      ], [ref("contractes", "Article 118.2–3", "#a118")])
  ];

  const outlineRubric = [
    ["Exactitud conceptual i normativa", 4], ["Resposta al que es pregunta", 4],
    ["Estructura i coherència", 3], ["Terminologia tècnica", 2],
    ["Relació entre conceptes", 2], ["Aplicació al lloc", 3], ["Claredat i síntesi", 2]
  ];
  const shortRubric = [
    ["Exactitud conceptual i normativa", 8], ["Resposta al que es pregunta", 6],
    ["Argumentació o aplicació", 4], ["Claredat i síntesi", 2]
  ];
  const caseRubric = [
    ["Anàlisi del problema i del context", 6], ["Diagnosi i evidències", 5],
    ["Objectius i coherència de la intervenció", 5], ["Metodologia, participació i inclusió", 7],
    ["Coordinació i governança", 5], ["Planificació, recursos i viabilitat", 4],
    ["Seguiment, indicadors i avaluació", 5], ["Ètica, drets i protecció de dades", 3]
  ];
  const written = (item, indicators, criteria = item.type === "practical_case" ? caseRubric : outlineRubric) => ({
    ...item, ...review, domain: domainFor(item.topic_ids[0]).title,
    rubric: criteria.map(
      ([criterion, max_points], index) => ({ criterion, max_points, indicator: indicators[index] }))
  });
  items.push(
    written({
      id: "R050-01", type: "written", title: "De l’activitat al canvi social", difficulty: "mitjana_alta",
      topic_ids: [50, 49, 51, 52], suggested_time_minutes: 15,
      prompt: "Un equip vol reduir l’aïllament de les persones que arriben al municipi. En una resposta breu, diferencia activitat, producte i resultat. Dissenya una cadena de canvi, fes explícit un supòsit i defineix un indicador de resultat.",
      answer_outline: ["Defineix la barrera i el canvi esperat.", "Connecta activitat, producte i resultat.", "Formula un supòsit i un indicador verificable."],
      model_answer: "L’equip organitza trobades periòdiques en equipaments de proximitat amb facilitació i suport lingüístic. El producte són les trobades realitzades i les persones que repeteixen. El resultat a curt termini és disposar d’algun contacte de suport fora de la llar. El supòsit és que hi ha prou continuïtat i condicions d’accés perquè les trobades generin confiança. En una enquesta breu a l’inici i al final mesuraria la proporció que identifica una persona a qui pot demanar suport, i declararia les pèrdues de seguiment.",
      common_errors: ["Anomenar «resultat» el recompte de trobades.", "Atribuir tot el canvi al projecte amb una simple comparació abans-després."],
      source_refs: [ref("eina", "Apartat 2.3 · Teoria del canvi, p. 9–10", "#page=9")]
    }, ["Distingeix els tres nivells de la cadena.", "Inclou una cadena, un supòsit i un indicador.", "Construeix una seqüència causal plausible.", "Fa servir la terminologia amb precisió.", "Relaciona el resultat amb l’indicador i el supòsit.", "Adapta l’actuació a barreres d’accés concretes.", "La resposta és breu i llegible."]),
    written({
      id: "R035-01", type: "written", title: "De la diagnosi històrica a l’evidència actual", difficulty: "alta",
      topic_ids: [35, 34, 37, 52], suggested_time_minutes: 18,
      prompt: "Tens el resum de diagnosi de 2020 i tres entrevistes recents amb professionals. Explica com prioritzaries una nova recollida d’informació sobre desigualtats territorials en l’accés als serveis.",
      answer_outline: ["Data i contextualitza les fonts.", "Formula una hipòtesi territorial que es pugui contrastar.", "Proposa dades comparables i recull veus absents."],
      model_answer: "La diagnosi 2019–2020 permet identificar diferències territorials en ús dels serveis, sense establir-ne la situació actual. Les entrevistes recents apunten factors possibles i no mesuren prevalença. Prioritzaria dades actuals d’ús i població de referència, amb dates i definicions comparables, i informació de temps i cost de desplaçament. Contrastaria les dades amb persones usuàries i no usuàries de municipis diferents. Retornaria les conclusions amb un mapa de barreres contrastades i preguntes encara obertes.",
      common_errors: ["Interpretar poc ús com poca necessitat.", "Donar valor representatiu a les tres entrevistes."],
      source_refs: [ref("diagnosi", "Resum executiu, p. 3 i 7–8", "#page=3"), ref("estrategia", "Necessitats identificades a la diagnosi, p. 31", "#page=31")]
    }, ["Diferencia les dades antigues i l’evidència actual.", "Fa una proposta prioritzada de recollida.", "Enllaça hipòtesi, fonts i contrast.", "Utilitza correctament la idea de comparabilitat.", "Relaciona accés, ús i necessitat.", "Inclou veus de persones que no utilitzen els serveis.", "Identifica els límits de l’evidència."]),
    written({
      id: "P-ACI-001", type: "practical_case", title: "Una diagnosi comunitària compartida", difficulty: "alta",
      topic_ids: [34, 35, 33, 36, 39, 43, 49, 52, 53], suggested_time_minutes: 60,
      context: "En un municipi fictici de l’Anoia, els equipaments detecten poca participació de joves i persones grans dels nuclis disseminats. Les entitats discrepen sobre si la barrera principal és el transport o la percepció que les activitats només s’adrecen a les persones de sempre.",
      assignment: "Proposa, com a tècnic/a PLACI, una diagnosi compartida i un pilot que es pugui decidir amb el municipi i els agents comunitaris.",
      available_information: ["Hi ha registres agregats de sis mesos i una llista d’entitats. No es recullen motius de no participació.", "La biblioteca, el casal jove i els serveis socials poden convocar. L’equip té vuit setmanes per elevar la proposta.", "Les dades del cas són fictícies."],
      tasks: ["Concreta què vols contrastar, amb quines fonts i instruments.", "Explica com arribar a persones poc representades i com faràs el retorn.", "Formula objectius verificables i descriu el pilot i els seus recursos.", "Distribueix responsabilitats i tria indicadors de procés i de resultat."],
      answer_outline: ["Separar senyals d’ús, barreres hipotètiques i dades que manquen.", "Combinar registres, mapa de mobilitat, mapa d’actius i escolta situada.", "Prioritzar un pilot amb criteris acordats, responsables i calendari.", "Definir seguiment, anonimització i retorn comunitari."],
      model_answer: "Primer contrastaria les dues hipòtesis amb registres agregats per nucli i una mostra d’horaris de transport, i faria converses curtes en punts de trobada i amb persones que no utilitzen els equipaments. En una sessió accessible, el municipi i la comunitat prioritzarien barreres per abast, gravetat i viabilitat. Si es confirma una combinació de mobilitat i manca de vincle, proposaria un pilot itinerant en dos nuclis amb acollida d’entitats locals. El Consell acompanya el disseny i l’avaluació, l’ajuntament gestiona espais i convocatòria, i les entitats dinamitzen amb l’equip. Mesuraria sessions, primera participació i repetició, i preguntaria si la participació és més accessible. Retornaria dades agregades, decisions i motius, i revisaria el pilot amb les persones participants.",
      common_errors: ["Confondre registres d’assistència amb prevalença de barreres.", "Convidar només les entitats que ja assisteixen.", "Triar el pilot abans de contrastar les hipòtesis."],
      alternatives: ["Provar ajustos d’horari abans de plantejar itinerància, si les dades assenyalen aquesta barrera.", "Delegar part de l’escolta a agents de confiança amb un guió compartit."],
      source_refs: [ref("estrategia", "Diagnosi i PLACI a la comarca, p. 31–35", "#page=31"), ref("eina", "Criteris inclusius, p. 10–11", "#page=10")]
    }, ["Diferencia símptomes i hipòtesis.", "Triangula registres, contrast territorial i escolta.", "Formula objectius observables i un pilot coherent.", "Inclou persones absents, accessibilitat i retorn.", "Defineix qui decideix, executa i acompanya.", "Ajusta fases i recursos a vuit setmanes.", "Tria mesures de procés i resultat amb base i termini.", "Limita dades, protegeix la confidencialitat i evita estigmes."]),
    written({
      id: "P-ACI-002", type: "practical_case", title: "Criteris inclusius en un projecte comarcal", difficulty: "alta",
      topic_ids: [36, 38, 42, 44, 49, 50, 51, 53, 54], suggested_time_minutes: 50,
      context: "Una activitat d’orientació formativa en dos municipis ficticis de l’Anoia arriba sobretot a persones derivades per un únic servei. Els agents volen ampliar l’accés mantenint els recursos essencials del projecte.",
      assignment: "Coordina amb els equips una revisió del projecte mitjançant l’Eina de criteris inclusius i presenta un pla de millora assumible.",
      available_information: ["Hi ha un formulari d’inscripció digital, dues sales accessibles i un equip tècnic compartit.", "Es pot fer un cicle addicional de sis sessions. Les derivacions es poden revisar amb joventut, serveis socials i entitats.", "Les dades i els actors del cas són ficticis."],
      tasks: ["Identifica amb l’equip quins criteris cal revisar i amb qui.", "Formula una teoria del canvi breu i dos ajustos d’accés o de participació.", "Defineix acords de coordinació, seguiment i retorn."],
      answer_outline: ["Recollir experiències de persones destinatàries i equips.", "Revisar barreres, diversitat, vincle i circuit de derivació.", "Pilotar ajustos acordats amb mesura d’accés i de continuïtat."],
      model_answer: "Organitzaria una sessió de revisió amb el servei responsable i l’ETAC. La diagnosi incorporaria persones que van deixar el procés d’inscripció i agents que no deriven. La hipòtesi és que oferir inscripció assistida i una captació coordinada amplia l’accés a persones que avui no hi arriben. Provaria un punt de suport en un equipament i mantindria el formulari com a via alternativa. Definiria les derivacions amb informació mínima, una persona responsable per agent i una revisió a la tercera sessió. Avaluaria la diversitat de vies d’accés, les primeres assistències, la continuïtat i les barreres expressades. Acordaria els canvis del cicle següent i en faria retorn als agents i participants.",
      common_errors: ["Convertir l’eina en un formulari de compliment sense generar accions.", "Augmentar la difusió sense revisar el canal d’inscripció.", "Compartir llistats nominatius amb tots els agents."],
      alternatives: ["Si preval la barrera horària, fer servir la segona sala en una franja diferent.", "Recollir la primera valoració en una sessió curta de revisió per parelles entre serveis."],
      source_refs: [ref("eina", "Introducció i implementació, p. 5–6 i 12–16", "#page=5"), ref("estrategia", "Pla d’acció i eix 1, p. 62–65", "#page=62")]
    }, ["Identifica barreres del projecte existent.", "Preveu l’evidència disponible i la que cal obtenir.", "Relaciona canvis amb el resultat esperat.", "Inclou diversitat de veu, accés i participació.", "Defineix el suport de l’ETAC i compromisos per agent.", "Proposa un pilot viable en sis sessions.", "Preveu base de comparació i seguiment en dos moments.", "Aplica minimització i evita excloure per canal."])
  );

  const short = (item, indicators) => written({ ...item, type: "written" }, indicators, shortRubric);
  const additions = [
    ...PLACI_GENERAL_TEST(mc, ref), ...PLACI_SPECIFIC_TEST(mc, ref), ...PLACI_SHORT_ANSWERS(short, ref)
  ];
  items.push(...additions.map(item => ({
    ...item, reviewed_at: "2026-12-08", review_scope: "Revisió editorial i contrast amb les fonts indicades."
  })));

  for (const item of items) {
    if (item.type === "written") item.writing = PLACI_WRITING_PROFILES[item.id];
  }
  for (const item of PLACI_WRITING_ADDITIONS(ref)) {
    const rubric = PLACI_WRITING.getRubric(item.writing.verb);
    items.push({ ...item, type: "written", domain: domainFor(item.topic_ids[0]).title, status: "reviewed",
      reviewed_at: "2026-12-09", review_scope: "Revisió editorial a partir de les fonts indicades.",
      rubric: rubric.map(row => ({ criterion: row.label, max_points: row.weight / 5, indicator: row.hint })) });
  }

  const studyTopics = PLACI_TOPICS.map(topic => {
    const available = items.filter(item => item.topic_ids.includes(topic.id));
    const direct = items.filter(item => item.topic_ids[0] === topic.id);
    const suggested = topic.id <= 12 ? [ref("boe", "Cerca per matèria i normativa consolidada"), ref("juridic", "Normativa de Catalunya")]
      : topic.id <= 30 ? [ref("codi", "Entrades per matèries"), ref("igualtat", "Entrades per matèries")]
      : topic.id <= 54 ? [ref("estrategia", "Índex i apartats temàtics", "#page=2"), ref("eina", "Índex i apartats temàtics", "#page=4")]
      : topic.id === 55 ? [ref("subvencions", "Article 30", "#a30")]
      : topic.id === 57 ? [ref("contractes", "Article 118", "#a118")]
      : [ref("consell", "Programes i recursos comarcals")];
    const references = [...new Map(available.flatMap(item => item.source_refs)
      .map(source => [source.url + source.location, source])).values()];
    return { ...topic, domain: domainFor(topic.id), exerciseIds: available.map(item => item.id),
      direct: direct.length, references: references.length ? references : suggested };
  });

  const alerts = [
    { topicId: 17, title: "Tema 17 · període del PESS", text: "L’especificació identifica un fitxer d’apunts amb el període 2021–2025. El document institucional consultat correspon a 2021–2024. Queda pendent contrastar el contingut dels apunts.", source: ref("pess", "Palanca 3") },
    { topicId: 23, title: "Tema 23 · canvi de normativa LGBTI", text: "L’enunciat del temari cita la Llei 11/2014. La Llei 13/2025 la va derogar amb efectes de 20 de gener de 2026. Els exercicis indiquen quan es refereixen a la normativa vigent.", source: ref("lgbtiVigent", "Disposició derogatòria i disposició final cinquena", "#dd") },
    { topicId: 35, title: "Diagnosi de l’Anoia · abast temporal", text: "La diagnosi es va elaborar entre juliol de 2019 i maig de 2020 amb dades d’anys previs. Les dades publicades i les percepcions recollides s’han de contextualitzar en aquell període.", source: ref("diagnosi", "Introducció, p. 3", "#page=3") },
    { title: "Eina de criteris inclusius · datació", text: "L’especificació l’identifica amb l’any 2023 i la versió pública enllaçada té un nom de fitxer datat el 15/10/2024. La mostra referencia la versió pública.", source: ref("eina", "Versió pública del Consell Comarcal") },
    { title: "Apunts de temari pendents d’incorporar", text: "La carpeta del projecte conté l’especificació. Per ampliar la mostra cal incorporar i indexar els nou fitxers d’apunts, i contrastar-los amb les fonts primàries.", source: ref("codi", "Fonts públiques de normativa social") }
  ];
  return { version: "0.3.0", reviewedAt: "2026-12-09", items, topics: studyTopics, domains, alerts, ref };
})();
