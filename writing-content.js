"use strict";

const PLACI_WRITING_PROFILES = {
  "RC13-01": {
    verb: "explica", subtopic: "Cartera i caràcter de les prestacions",
    evaluates: "Comprensió del dret d’accés i aplicació a la informació que rep una persona usuària.",
    keywords: ["Cartera", "dret subjectiu", "requisits d’accés", "disponibilitat pressupostària"],
    essential: "La Cartera determina què ofereix la xarxa pública de serveis socials i en concreta les condicions d’accés. Una prestació garantida és exigible si se’n compleixen els requisits. L’accés a una no garantida depèn de la disponibilitat pressupostària i dels criteris aplicables. Aquesta distinció condiciona com s’orienta la persona.",
    excellent: "La Cartera permet comprovar si la necessitat de la persona es pot atendre amb una prestació de la xarxa pública i sota quines condicions. Segons l’article 24 de la Llei 12/2007, si la prestació és garantida i la persona reuneix els requisits, l’accés té caràcter de dret subjectiu. Si no és garantida, l’accés queda condicionat al crèdit disponible i als criteris de prelació i concurrència. En l’acollida, explicaria el règim de la prestació concreta, els documents imprescindibles i les opcions si l’accés no es pot fer efectiu. El caràcter garantit no significa que la prestació sigui gratuïta ni que s’atorgui sense valorar els requisits.",
    application: "En una derivació, comunica el règim i els requisits verificats abans de generar expectatives sobre la prestació."
  },
  "RC18-01": {
    verb: "compara", subtopic: "Orientacions assistencial, preventiva i comunitària",
    evaluates: "Precisió en la comparació i capacitat d’aplicar tres enfocaments a un mateix problema.",
    keywords: ["necessitat present", "detecció primerenca", "xarxa comunitària"],
    essential: "L’assistència respon a una necessitat present, com facilitar suport domiciliari. La prevenció actua sobre el risc abans que empitjori, com detectar aïllament després d’un canvi vital. L’acció comunitària modifica l’entorn amb el veïnat, per exemple enfortint una xarxa de suport de proximitat.",
    excellent: "Davant l’aïllament, diferenciaria els tres enfocaments segons què volen canviar. L’assistencial cobreix necessitats immediates, per exemple garantir suport en activitats quotidianes quan una persona es queda sense ajuda. El preventiu redueix el risc o la progressió, com acordar amb els serveis de proximitat una detecció primerenca després d’una pèrdua. El comunitari modifica condicions de l’entorn i construeix capacitat col·lectiva: equipaments, veïnat i entitats acorden formes accessibles d’acollida i suport mutu. Una activitat en grup només és comunitària si la comunitat té un paper real. Els tres enfocaments es poden combinar sense deixar de protegir l’atenció individual."
  },
  "RC20-01": {
    verb: "defineix", subtopic: "Discriminació directa i indirecta en l’accés",
    evaluates: "Precisió conceptual i capacitat de formular dos exemples diferenciats.",
    keywords: ["tracte menys favorable", "criteri aparentment neutre", "desavantatge", "proporcionalitat"],
    essential: "La discriminació directa és un tracte menys favorable motivat per una característica protegida, com excloure algú d’una activitat per la seva orientació sexual. La indirecta pot provenir d’un requisit aparentment neutre que perjudica especialment un grup protegit, com demanar una acreditació innecessària que li dificulta participar.",
    excellent: "La discriminació directa es reconeix perquè el motiu protegit explica un tracte menys favorable en una situació comparable. Si una activitat s’obre a la ciutadania i es rebutja una sol·licitud per l’origen de la persona, el tracte és directament discriminatori. En la indirecta, l’atenció passa de la literalitat de la regla als seus efectes: una acreditació exigida a tothom, aliena a l’objectiu de l’activitat, pot deixar un grup protegit en desavantatge. Cal preguntar quin fi legítim es persegueix i si la mesura és necessària i proporcionada. La manca d’intenció de discriminar no resol l’anàlisi de l’efecte.",
    application: "En revisar un formulari d’alta, comprova la relació entre cada requisit, la finalitat del servei i les barreres que pot crear."
  },
  "RC22-01": {
    verb: "explica", subtopic: "Tipificació de formes i àmbits",
    evaluates: "Comprensió de la classificació legal i capacitat de relacionar-ne les dues dimensions.",
    keywords: ["forma", "àmbit", "violència econòmica", "àmbit laboral"],
    essential: "La forma indica com s’exerceix la violència, per exemple de manera psicològica. L’àmbit n’indica el context, com la parella o el treball. Una mateixa forma es pot manifestar en més d’un àmbit.",
    excellent: "Els articles 4 i 5 de la Llei 5/2008, modificada per la Llei 17/2020, descriuen dues dimensions que cal llegir conjuntament. La forma identifica la manera com es produeix la violència, com la psicològica o l’econòmica. L’àmbit identifica el context en què es manifesta, com la parella o el laboral. Així, la violència psicològica pot aparèixer en la parella i també en altres contextos. Distingir les dues dimensions evita reduir la violència masclista a un sol entorn i ajuda a orientar la detecció i la valoració segons el cas."
  },
  "RC23-01": {
    verb: "sintetitza", subtopic: "Deure d’intervenció i successió de normes",
    evaluates: "Precisió normativa, identificació del llindar d’actuació i síntesi del canvi legislatiu.",
    keywords: ["situació de risc", "sospita fonamentada", "comunicació", "protocol", "derogació"],
    essential: "Les persones professionals a qui s’aplica la Llei 13/2025 han de comunicar una situació de risc o una sospita fonamentada de discriminació o violència als cossos i forces de seguretat i a l’òrgan competent. La Llei 13/2025 és la vigent i ha derogat la Llei 11/2014 citada al temari.",
    excellent: "Segons l’article 19 de la Llei 13/2025, el deure afecta els professionals a què remet l’article 18.2. S’activa quan coneixen una situació de risc o tenen una sospita fonamentada de discriminació o violència per orientació sexual, identitat o expressió de gènere, o característiques sexuals. Cal comunicar-ho als cossos i forces de seguretat i a l’òrgan competent seguint el protocol aplicable, sense esperar una resolució judicial. La Llei 11/2014 és la referència històrica del temari i queda derogada per la Llei 13/2025.",
    application: "Davant un supòsit de pràctica, diferencia el deure legal de comunicació del seguiment intern del cas."
  },
  "RC28-01": {
    verb: "identifica", subtopic: "Continguts formatius del servei de primera acollida",
    evaluates: "Coneixement dels tres mòduls i comprensió de la seva finalitat comuna.",
    keywords: ["competències lingüístiques", "coneixements laborals", "societat catalana", "autonomia"],
    essential: "El mòdul A és de llengües, per exemple conversa bàsica. El B tracta coneixements laborals, com la recerca de feina. El C aborda la societat catalana i el marc jurídic, com l’accés a serveis. L’itinerari en conjunt reforça l’autonomia.",
    excellent: "El Decret 150/2014 concreta tres blocs complementaris. El mòdul A dona competències lingüístiques per resoldre situacions habituals, com demanar informació. El B facilita coneixements laborals, per exemple identificar vies de recerca de feina o entendre drets bàsics. El C orienta sobre la societat catalana i el seu marc jurídic, com saber a quin servei públic adreçar-se per una gestió. L’objectiu compartit és que la persona pugui interpretar situacions i actuar amb més autonomia en la societat d’acollida. Cada exemple respon a un contingut formatiu diferent."
  },
  "RC30-01": {
    verb: "explica", subtopic: "Transició a la vida adulta i projecte personal",
    evaluates: "Comprensió de l’autonomia progressiva i de la participació real del jovent.",
    keywords: ["emancipació", "habitatge", "itinerari", "vincles de suport"],
    essential: "L’emancipació demana combinar habitatge, formació o feina i vincles de suport. Aquests factors es condicionen entre ells. El jove participa decidint objectius i acordant com i quan es revisaran amb l’equip que l’acompanya.",
    excellent: "L’emancipació és una transició progressiva en què l’estabilitat residencial, la formació o ocupació i les xarxes de suport es reforcen o es debiliten mútuament. Una feina de curta durada no garanteix per si sola estabilitat si l’allotjament és incert i no hi ha persones de referència. L’acompanyament ha d’integrar aquestes dimensions en un itinerari assumible. El jove defineix prioritats, acorda els passos i intervé en les revisions. La feina professional és connectar els recursos i ajustar el suport al moment vital, mantenint la capacitat de decisió del jove.",
    application: "Acorda un únic itinerari amb el jove i els recursos implicats, amb responsabilitats i moments de revisió clars."
  },
  "RC33-01": {
    verb: "defineix", subtopic: "Interacció entre eixos i diagnosi social",
    evaluates: "Precisió conceptual i ús prudent de dades desagregades i escolta qualitativa.",
    keywords: ["interacció", "eixos de desigualtat", "barrera específica", "confidencialitat"],
    essential: "La mirada interseccional estudia com diversos eixos interactuen i produeixen barreres específiques. Les càrregues de cura i viure en un nucli dispers poden dificultar juntes l’accés a una activitat. La diagnosi ha d’escoltar les persones que troben totes dues barreres.",
    excellent: "La interseccionalitat demana observar què canvia quan els eixos de desigualtat coincideixen. Una persona amb responsabilitats de cura pot tenir marge d’assistir a una activitat si disposa de transport i opcions horàries. La mateixa càrrega, combinada amb residència dispersa i escassetat de desplaçaments, pot convertir l’horari en una barrera específica. Per contrastar-ho, recolliria horaris i accessibilitat per nucli i faria escolta amb persones que no utilitzen el recurs. Triaria un nivell d’agrupació que permeti entendre els patrons sense identificar persones de grups petits.",
    application: "Planifica una via d’escolta que arribi a persones absents dels registres d’assistència."
  },
  "RC39-01": {
    verb: "explica", subtopic: "Planificació territorial i funcions de l’ETAC",
    evaluates: "Distinció entre instrument de planificació i paper de suport i impuls tècnic.",
    keywords: ["PLACI", "ETAC", "transversalitat", "prevenció", "seguiment"],
    essential: "El PLACI ordena l’acció comunitària i inclusiva d’un territori partint d’una diagnosi. L’equip tècnic impulsa el pla i ajuda serveis i agents a coordinar-se. Per exemple, els pot facilitar un criteri comú per revisar barreres de participació.",
    excellent: "El PLACI connecta diagnosi, objectius compartits, actuacions i seguiment perquè la prevenció i la inclusió orientin l’acció de diferents serveis i agents. L’ETAC facilita el procés: dinamitza espais de treball, dona suport metodològic i fa visible què s’ha assumit i què encara cal coordinar. A l’Anoia, una manera d’aplicar aquesta funció és treballar amb diverses unitats perquè revisin projectes amb els mateixos criteris inclusius i es comprometin amb una millora observable. Cada servei conserva la responsabilitat de les seves actuacions, mentre que l’equip tècnic ajuda a convertir els aprenentatges en canvis compartits.",
    application: "Utilitza els espais de treball de l’ETAC per connectar diagnosi, compromisos de cada agent i seguiment comú."
  },
  "RC41-01": {
    verb: "explica", subtopic: "Espais institucionals, tècnics i comunitaris",
    evaluates: "Relació entre mandat, execució i participació amb retorn.",
    keywords: ["mandat institucional", "coordinació tècnica", "participació", "retorn"],
    essential: "L’espai institucional aporta mandat i compromisos, el tècnic concreta accions i seguiment, i el comunitari incorpora necessitats i propostes. Una proposta veïnal d’ajust d’horari pot passar a l’equip tècnic i rebre després un retorn de la decisió.",
    excellent: "Els tres espais són complementaris. L’institucional garanteix direcció política i compromisos amb recursos. El tècnic tradueix les prioritats en responsables, terminis i indicadors. El comunitari contraposa la mirada dels serveis amb l’experiència del territori i participa en les propostes. Si la ciutadania demana canviar l’horari d’un equipament, l’espai tècnic estudia barreres i viabilitat, proposa un pilot i l’eleva a qui tingui la competència de decidir. La taula comunitària ha de rebre una resposta motivada i, si es prova, els resultats. Aquest retorn fa possible una participació amb incidència.",
    application: "Registra en cada acord qui ha de decidir, qui l’executa i quan es farà el retorn."
  },
  "RC51-01": {
    verb: "compara", subtopic: "Disseny, implementació i impacte",
    evaluates: "Precisió metodològica i correspondència entre preguntes i tipus d’avaluació.",
    keywords: ["teoria del canvi", "desplegament", "atribució causal", "contrafactual"],
    essential: "El disseny examina si l’actuació és coherent amb el problema. La implementació examina com s’ha dut a terme. L’impacte examina quin canvi és atribuïble al programa. Per exemple: pot funcionar?, què s’ha fet realment? i què hauria passat sense el programa?",
    excellent: "Compararia els tres tipus segons la pregunta decisiva. L’avaluació de disseny interroga la coherència de la teoria del canvi: oferir trobades repetides permetria construir xarxes de suport? La d’implementació reconstrueix el desplegament efectiu: quines persones hi han tingut accés i què explica les diferències entre nuclis? La d’impacte tracta d’atribuir el canvi: quin nivell de suport hauria tingut la població sense la intervenció? Aquesta darrera pregunta requereix una estratègia per aproximar el contrafactual i considerar factors aliens al programa. Mesurar un canvi abans i després és informació de resultat i, per si sola, no n’estableix la causa."
  },
  "RC52-01": {
    verb: "compara", subtopic: "Indicadors verificables de procés i resultat",
    evaluates: "Capacitat de formular mesures vinculades al canvi esperat, amb font i denominador.",
    keywords: ["procés", "resultat", "denominador", "font", "període"],
    essential: "Un indicador de procés mesura què s’ha fet, com les sessions mensuals d’inscripció assistida segons el registre del servei. Un de resultat mesura un canvi d’accés, com el percentatge de persones que completen la inscripció entre les que la comencen.",
    excellent: "Per saber si el programa desplega el suport que havia previst, registraria cada mes les sessions assistides que s’han fet. Per valorar si canvia l’accés, seguiria la proporció mensual d’inscripcions completades entre totes les iniciades, a partir d’un registre amb la mateixa definició de cas i períodes comparables. L’indicador de procés informa de l’activitat i el de resultat, de l’èxit de la tramitació. Revisaria els motius d’abandonament quan sigui factible. Una taxa alta encara pot ocultar les persones que no arriben a iniciar el tràmit, de manera que cal escoltar-les abans de donar per resolta la barrera.",
    application: "Pacta amb l’equip la definició, la font i la periodicitat de cada indicador abans de començar l’actuació."
  },
  "RC55-01": {
    verb: "compara", subtopic: "Memòries del compte justificatiu amb justificants",
    evaluates: "Distinció entre acreditació de l’actuació i acreditació del cost i el finançament.",
    keywords: ["memòria d’actuació", "memòria econòmica", "despesa", "resultats", "bases"],
    essential: "La memòria d’actuació acredita activitats, resultats i compliment de les condicions, per exemple amb un registre de participació. L’econòmica acredita el cost i el finançament, per exemple amb una relació de despeses i les factures aplicables.",
    excellent: "En el compte justificatiu amb justificants, la memòria d’actuació documenta el compliment de les condicions, què s’ha executat i quins resultats s’han obtingut. Per exemple, hi puc incorporar un registre agregat de les sessions i de la participació. La memòria econòmica reconstrueix el cost de l’activitat amb la relació de despeses, els justificants procedents i la informació de finançament exigible. Les dues han de poder relacionar-se: una despesa identificada ha de correspondre a una activitat que es pugui acreditar. La documentació concreta es comprova en les bases i la resolució aplicables, d’acord amb el règim de justificació.",
    application: "Classifica les evidències d’execució i enllaça-les amb les despeses quan tanquis un projecte subvencionat."
  },
  "RC58-01": {
    verb: "descriu", subtopic: "Funció facilitadora, principis i fases de mediació",
    evaluates: "Descripció ordenada del procés i precisió en els límits del rol mediador.",
    keywords: ["voluntarietat", "imparcialitat", "confidencialitat", "acord de les parts"],
    essential: "La persona mediadora facilita el diàleg perquè les parts construeixin el seu acord. Hi ha voluntarietat i imparcialitat. Primer es valora si el procés és adequat, després s’exploren necessitats i opcions i finalment es tanca amb els acords, si n’hi ha.",
    excellent: "La mediadora facilita que les parts escoltin les necessitats respectives i elaborin opcions. Les decisions sobre l’acord corresponen a les parts. La voluntarietat permet acceptar o deixar el procés i la imparcialitat exigeix facilitar espai i consideració a totes dues parts. En el primer contacte s’examina l’adequació de la mediació i s’expliquen les regles. En el desenvolupament es clarifiquen interessos i es negocien opcions practicables. Al tancament es concreten els acords i, si és útil, el seguiment. També es pot tancar sense acord.",
    application: "Quan orientes un conflicte veïnal, valora si les parts poden participar de manera voluntària i segura."
  },
  "R050-01": {
    verb: "proposa", subtopic: "Cadena causal i mesura de resultat",
    evaluates: "Aplicació de la teoria del canvi amb coherència entre activitat, producte, resultat i indicador.",
    keywords: ["activitat", "producte", "resultat", "supòsit", "indicador"],
    essential: "L’activitat són unes trobades regulars, el producte són les trobades realitzades i el resultat és disposar de més suport. La cadena pressuposa que les persones poden participar amb continuïtat. Mesuraria quina proporció identifica algú a qui pot demanar ajuda.",
    excellent: "La barrera és la dificultat de construir vincles després d’arribar al municipi. Com a activitat organitzaria trobades accessibles amb dinamització. El producte seria quantes trobades s’han fet i quantes persones hi han tornat. El resultat a curt termini seria disposar de nous contactes útils de suport. El supòsit és que la continuïtat i la confiança permeten mantenir vincles més enllà de la trobada. Mesuraria, amb la mateixa pregunta a l’inici i al final, la proporció de participants que poden identificar un contacte de suport, indicant el nombre de respostes i les pèrdues de seguiment. Això observa el canvi esperat, però no n’aïlla la causa.",
    application: "Fes explícit el supòsit abans de triar què recolliràs i què hauràs d’interpretar amb cautela."
  },
  "R035-01": {
    verb: "analitza", subtopic: "Ús de dades històriques i comprovació territorial",
    evaluates: "Lectura crítica de les fonts i priorització de dades adequades per contrastar hipòtesis.",
    keywords: ["diagnosi 2019–2020", "comparabilitat", "accessibilitat", "triangulació"],
    essential: "El resum de 2020 aporta antecedents i les tres entrevistes orienten hipòtesis. Prioritzaria dades recents comparables d’accés i ús i les contrastaria amb persones que utilitzen els serveis i amb persones que no hi arriben.",
    excellent: "Separaria l’evidència de partida en dos nivells. La diagnosi 2019–2020 serveix per orientar una hipòtesi territorial, i les tres entrevistes indiquen possibles mecanismes, però la mostra no estima la prevalença. Primer compararia dades actuals d’ús i població de referència amb definicions i períodes homogenis. En paral·lel, recolliria distàncies, temps de desplaçament i disponibilitat real de cites. Si un territori combina un ús baix i barreres de mobilitat, contrastaria la interpretació amb persones que no utilitzen el servei abans de prioritzar una resposta. Documentaria els patrons que se sostenen i les dades que encara falten.",
    application: "Quan facis retorn al territori, diferencia hipòtesis, dades de contrast i decisions justificades."
  }
};

const PLACI_WRITING_ADDITIONS = ref => [
  {
    id: "RC17-01", topic_ids: [17, 48, 39], title: "Planificar l’acció comunitària i preventiva", difficulty: "mitjana_alta", suggested_time_minutes: 9,
    prompt: "Justifica com una prioritat preventiva es pot traduir en una línia d’un pla local. Explica com l’enquadraries en el Pla estratègic de serveis socials 2021–2024 i com en seguiries l’execució.",
    answer_outline: ["Situa l’enfocament preventiu i comunitari de la palanca 3.", "Connecta la necessitat amb un objectiu i una actuació amb responsables.", "Tria un indicador d’execució i un de resultat."],
    model_answer: "La palanca 3 del Pla estratègic 2021–2024 proposa un sistema més proactiu mitjançant la prevenció i l’acció comunitària. En un pla local, una necessitat contrastada com l’aïllament pot donar lloc a un objectiu de suport relacional. Cal pactar amb serveis i equipaments una actuació d’acollida i assignar responsabilitats i termini. El seguiment pot comptar les accions desplegades i comprovar si els participants han ampliat els seus vincles de suport.",
    common_errors: ["Citar el pla 2021–2024 com si fos necessàriament el marc vigent.", "Convertir la prioritat en un catàleg d’activitats sense objectiu ni seguiment."],
    source_refs: [ref("pess", "Palanca 3 · orientació preventiva i comunitària", "#page=107"), ref("eina", "Apartat 2.3 · Teoria del canvi", "#page=9")],
    writing: {
      verb: "justifica", subtopic: "Planificació local i prevenció comunitària",
      evaluates: "Capacitat de convertir una prioritat preventiva en objectius i seguiment local.",
      keywords: ["palanca 3", "prevenció", "objectiu", "indicador"],
      essential: "El Pla 2021–2024 associa acció comunitària i prevenció. Localment cal definir una necessitat, un canvi esperat i una actuació compartida, i diferenciar l’activitat feta del resultat aconseguit.",
      excellent: "La palanca 3 del Pla 2021–2024 és una referència per articular actuacions proactives i comunitàries. Si la diagnosi confirma que algunes persones grans perden xarxa de suport, el pla pot prioritzar l’accés a vincles significatius en lloc de limitar-se a ampliar el nombre d’activitats. Acordaria la detecció amb serveis socials i la connexió amb equipaments i entitats. Concretaria qui fa cada pas i en quin termini. Seguiria l’execució amb el nombre d’accions de proximitat i el resultat preguntant, en períodes comparables, si les persones disposen de nous contactes de suport. La coordinació permet ajustar el pla quan l’actuació arriba a menys persones de les previstes."
    }
  },
  {
    id: "RC24-01", topic_ids: [24, 12], title: "Igualtat efectiva en una actuació local", difficulty: "mitjana_alta", suggested_time_minutes: 8,
    prompt: "Aplica la transversalitat de gènere al disseny d’un equipament municipal. Indica una barrera que cal comprovar, un canvi possible i un indicador per valorar-lo.",
    answer_outline: ["Explica què vol dir incorporar gènere en el disseny i l’avaluació.", "Formula una barrera verificable i un canvi coherent.", "Defineix un indicador que permeti comprovar el canvi."],
    model_answer: "La transversalitat incorpora la perspectiva de gènere al conjunt del disseny i del seguiment. Abans d’aprovar la programació d’un equipament, contrastaria si els horaris restringeixen més l’accés de les persones amb responsabilitats de cura. Si es confirma, provaria franges alternatives. Mesuraria el canvi en la participació de la població destinatària per franja, amb dades proporcionades, i contrastaria els motius de no assistència.",
    common_errors: ["Limitar la perspectiva de gènere a una activitat anual.", "Donar la barrera per provada sense analitzar-la."],
    source_refs: [ref("igualtatEfectiva", "Articles 3 i 6", "#a3"), ref("politiquesGenere", "Diagnosi i avaluació de plans locals")],
    writing: {
      verb: "aplica", subtopic: "Transversalitat de gènere i accés als equipaments",
      evaluates: "Aplicació del principi a una barrera i a un canvi que es pugui seguir.",
      keywords: ["transversalitat", "cures", "accés", "participació"],
      essential: "Revisaria qui pot accedir als horaris de l’equipament i si les càrregues de cura hi creen barreres. Provaria una franja alternativa i observaria la participació de les persones afectades.",
      excellent: "Aplicaria la transversalitat des de la diagnosi fins al seguiment. Abans de decidir horaris, combinaria registres d’ús i escolta de persones que no hi assisteixen. Una hipòtesi és que l’horari coincideix amb tasques de cura i limita la participació en determinats perfils. Si es confirma, pilotaria una franja alternativa sense retirar de cop l’oferta actual. Compararia la proporció de persones de la població a què s’adreça el canvi que hi participa abans i durant el pilot, amb el mateix criteri de registre. Preguntaria també per les barreres que es mantenen. Així es valora un efecte d’accés i no només un augment del total d’activitats.",
      application: "Incorpora l’equip d’igualtat i el servei gestor en la revisió dels horaris i del seguiment."
    }
  },
  {
    id: "RC26-01", topic_ids: [26, 25, 27], title: "Organitzar el sistema d’acollida", difficulty: "mitjana", suggested_time_minutes: 8,
    prompt: "Descriu la relació entre la primera acollida i els programes d’acollida especialitzada. Dona un exemple de continuïtat entre tots dos.",
    answer_outline: ["Descriu la funció inicial d’informació i formació.", "Explica com l’acollida especialitzada adapta recursos a necessitats sectorials.", "Descriu una continuïtat concreta amb un agent o servei."],
    model_answer: "La primera acollida facilita informació i competències bàsiques per desenvolupar-se amb autonomia. Els programes especialitzats adapten recursos de sectors concrets a les necessitats de les persones usuàries. Per exemple, els coneixements laborals adquirits en la primera acollida poden preparar una derivació a un recurs d’orientació ajustat a la trajectòria professional i a la situació de la persona.",
    common_errors: ["Considerar la primera acollida un servei d’autoritzacions administratives.", "Presentar els recursos especialitzats com una repetició del mateix itinerari."],
    source_refs: [ref("acollida", "Article 2 i títol I", "#a2"), ref("primeraAcollida", "Continguts i orientació de la primera acollida")],
    writing: {
      verb: "descriu", subtopic: "Primera acollida i programes especialitzats",
      evaluates: "Comprensió de la complementarietat entre els dos nivells d’acollida.",
      keywords: ["primera acollida", "orientació", "adaptació sectorial", "autonomia"],
      essential: "La primera acollida ofereix informació i formació inicials. L’acollida especialitzada adapta recursos d’un sector segons necessitats concretes. Per exemple, després del mòdul laboral es pot orientar una persona a un servei adequat a la seva trajectòria.",
      excellent: "La Llei 10/2010 distingeix un primer servei que garanteix informació i formació essencials dels programes que adapten els recursos sectorials. La continuïtat depèn de la necessitat, no del nombre de mòduls repetits. Si la primera acollida detecta que una persona necessita orientació laboral adaptada, li explicaria l’objectiu del servei de destí, com accedir-hi i quin serà el següent pas. La coordinació evita una derivació sense retorn i facilita que la persona prengui decisions informades. L’itinerari dona instruments d’autonomia, mentre que les decisions sobre autoritzacions de residència pertanyen a altres procediments."
    }
  },
  {
    id: "RC38-01", topic_ids: [38, 36, 37, 39], title: "De l’eix territorial a una actuació de proximitat", difficulty: "alta", suggested_time_minutes: 9,
    prompt: "Proposa com aplicar l’eix de territori i accessibilitat d’Anoia Inclusiva a una barrera de desplaçament. Explica com confirmaries la barrera i com valoraries la intervenció.",
    answer_outline: ["Connecta l’eix d’accessibilitat amb la dispersió i l’accés efectiu.", "Recull evidències d’ús i dificultats de desplaçament.", "Proposa un ajust viable i un indicador de resultat."],
    model_answer: "L’eix de territori i accessibilitat orienta la reducció de barreres territorials. Contrastaria l’ús del servei per nucli amb els temps de desplaçament i amb l’experiència de persones que hi accedeixen i que en queden fora. Si es confirma la barrera, provaria l’atenció itinerant en un equipament de proximitat. Compararia l’accés de la població destinatària al llarg del pilot i registraria quines dificultats persisteixen.",
    common_errors: ["Estendre dades històriques de la diagnosi a la situació actual.", "Mesurar només el nombre de visites itinerants sense valorar l’accés."],
    source_refs: [ref("estrategia", "Eix 8 · Territori i accessibilitat", "#page=63"), ref("diagnosi", "Resum executiu de la diagnosi de 2020", "#page=3")],
    writing: {
      verb: "proposa", subtopic: "Eix de territori i accessibilitat a l’Anoia",
      evaluates: "Aplicació territorial, contrast de la barrera i selecció d’un indicador útil.",
      keywords: ["eix 8", "accessibilitat", "proximitat", "pilot"],
      essential: "Contrastaria els temps de desplaçament i l’ús del servei per nucli. Si apareix una barrera territorial, provaria un punt itinerant i observaria si hi accedeixen persones que abans no hi arribaven.",
      excellent: "L’eix de territori i accessibilitat demana mirar quines condicions dificulten l’accés efectiu. La diagnosi de 2020 és un antecedent que cal contrastar amb dades recents d’ús, població de referència i temps de desplaçament. Escoltaria també persones que no han arribat al servei. Si es confirma que la distància n’explica una part rellevant, pactaria amb un municipi i un equipament local un pilot d’atenció itinerant, mantenint una via alternativa. Faria seguiment de les primeres visites de la població destinatària i dels motius pels quals altres persones continuen sense accedir-hi. El retorn als agents serviria per ajustar ubicació i horaris."
    }
  },
  {
    id: "RC46-01", topic_ids: [46, 45, 43], title: "Dinamitzar un equipament com a actiu comunitari", difficulty: "mitjana_alta", suggested_time_minutes: 8,
    prompt: "Explica dues decisions de dinamització que poden convertir un equipament de proximitat en un espai de cohesió. Indica com comprovaries si s’han creat vincles nous.",
    answer_outline: ["Defineix què aporta un equipament de proximitat a la cohesió.", "Proposa dues decisions concretes i accessibles.", "Indica com observaràs nous vincles més enllà de l’assistència."],
    model_answer: "L’equipament facilita cohesió quan genera relacions entre persones que habitualment no es troben. Una decisió és incloure grups diversos en el disseny de l’activitat. Una altra és facilitar trobades repetides amb horaris i canals d’inscripció accessibles. A més de comptar assistències, recolliria si les persones han iniciat contactes que continuen fora de l’activitat.",
    common_errors: ["Assimilar cohesió a una sala plena.", "Demanar només l’opinió dels grups que ja hi participen habitualment."],
    source_refs: [ref("eina", "Criteris de participació i enfortiment relacional", "#page=10")],
    writing: {
      verb: "explica", subtopic: "Dinamització de grups i equipaments de proximitat",
      evaluates: "Capacitat d’explicar com el disseny crea oportunitats de relació i de verificar-ne el resultat.",
      keywords: ["actiu comunitari", "codisseny", "accessibilitat", "vincles"],
      essential: "Faria participar grups diversos en el disseny i programaria trobades accessibles i repetides. La cohesió es pot observar preguntant si s’han establert contactes nous que es mantenen.",
      excellent: "Un equipament esdevé un actiu de cohesió si ajuda a establir relacions que superen els grups habituals. Primer, incorporaria al disseny persones que ja hi participen i persones que encara no el fan servir, amb canals i horaris que els ho permetin. Segon, proposaria activitats recurrents que exigeixin cooperació en grups diversos i una acollida facilitada. Comprovaria la continuïtat i preguntaria si s’han establert relacions que es mantenen més enllà de la sessió. Revisaria els registres d’assistència per saber a qui hem arribat i els contrastaria amb les respostes sobre els vincles."
    }
  },
  {
    id: "RC57-01", topic_ids: [57, 55, 56], title: "Justificar una necessitat de contractació", difficulty: "mitjana_alta", suggested_time_minutes: 9,
    prompt: "Justifica què ha de documentar l’ens en tramitar un contracte menor ordinari per a un suport comunitari i quina aportació correspon al perfil tècnic.",
    answer_outline: ["Explica la necessitat i la integritat de l’objecte en l’informe.", "Esmenta l’aprovació de la despesa i la factura.", "Diferencia definir la prestació i verificar-la d’adoptar la decisió de contractació."],
    model_answer: "L’article 118 de la Llei 9/2017 exigeix que, en el supòsit ordinari, l’òrgan de contractació motivi la necessitat i justifiqui que l’objecte no s’ha alterat per eludir els llindars. L’expedient incorpora l’aprovació de la despesa i la factura. El perfil tècnic concreta què cal obtenir i com verificarà l’execució. Aquesta tasca dona suport a l’expedient i no trasllada la decisió d’adjudicar a la persona tècnica.",
    common_errors: ["Usar la factura com a única motivació de la necessitat.", "Dividir una mateixa necessitat per encaixar en el contracte menor."],
    source_refs: [ref("contractes", "Article 118.2–3", "#a118")],
    writing: {
      verb: "justifica", subtopic: "Preparació i traçabilitat d’un contracte menor",
      evaluates: "Precisió normativa i delimitació entre l’aportació tècnica i el paper de l’òrgan competent.",
      keywords: ["necessitat", "objecte", "despesa", "factura", "òrgan de contractació"],
      essential: "L’informe de l’òrgan de contractació ha de motivar la necessitat i justificar la integritat de l’objecte. Cal l’aprovació de la despesa i la factura. El perfil tècnic concreta i comprova la prestació.",
      excellent: "Per a un contracte menor ordinari, l’article 118 exigeix un informe de l’òrgan de contractació que expliqui què necessita l’ens i per què l’objecte no s’ha alterat per evitar els llindars. Cal aprovar la despesa i incorporar-hi la factura corresponent. Com a tècnic, descriuria la necessitat detectada, l’abast del suport i el producte que permetrà comprovar-ne l’execució. Si la mateixa necessitat apareix en actuacions successives, la comunicaria perquè es valori de manera conjunta. Deixaria constància de la prestació rebuda, respectant les competències de l’òrgan que adopta les decisions de contractació."
    }
  }
];
