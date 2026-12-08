"use strict";

const PLACI_SHORT_ANSWERS = (short, ref) => [
  short({
    id: "RC13-01", topic_ids: [13, 14, 15], difficulty: "mitjana", suggested_time_minutes: 7,
    title: "Què garanteix la Cartera de serveis socials?",
    prompt: "Explica en 6–8 línies què és la Cartera de serveis socials i diferencia les prestacions garantides de les no garantides. Indica per què aquesta distinció importa en l’atenció a una persona.",
    answer_outline: ["Defineix la Cartera i què concreta.", "Distingeix els dos tipus de prestació i l’efecte de la disponibilitat pressupostària.", "Aplica la distinció a la informació que rep una persona usuària."],
    model_answer: "La Cartera determina les prestacions de la Xarxa de Serveis Socials d’Atenció Pública i en concreta les característiques i les condicions d’accés. Una prestació garantida és exigible com a dret subjectiu si es compleixen els requisits. L’accés a una prestació no garantida depèn de la disponibilitat pressupostària i s’ajusta als criteris de prelació i concurrència aplicables. En orientar la persona, cal explicar quin és el règim de la prestació concreta i quins requisits i passos ha de seguir.",
    common_errors: ["Identificar prestació garantida amb prestació necessàriament gratuïta.", "Presentar totes les prestacions com a automàticament exigibles."],
    source_refs: [ref("socials", "Article 24", "#a24")]
  }, ["Defineix la Cartera i diferencia correctament els dos règims.", "Respon què és, què diferencia les prestacions i per què importa.", "Trasllada la distinció a l’orientació a la persona usuària.", "Sintetitza amb terminologia precisa."]),
  short({
    id: "RC18-01", topic_ids: [18, 16, 43, 47], difficulty: "mitjana", suggested_time_minutes: 8,
    title: "Tres enfocaments d’intervenció social",
    prompt: "Diferencia en 6–8 línies els enfocaments assistencial, preventiu i comunitari. Posa un exemple breu de cada enfocament al voltant de l’aïllament no volgut.",
    answer_outline: ["Descriu la finalitat principal de cada enfocament.", "Dona un exemple breu i diferent per a cadascun.", "Mostra com es poden complementar."],
    model_answer: "L’enfocament assistencial respon a una necessitat present, com facilitar un suport domiciliari immediat a una persona sense ajuda. El preventiu identifica factors de risc i actua abans que la situació empitjori, per exemple amb detecció primerenca després d’una pèrdua significativa. El comunitari treballa amb agents i veïnat per transformar les condicions de l’entorn, per exemple connectant equipaments i xarxes de suport. Es poden combinar perquè operen sobre necessitats, riscos i condicions diferents.",
    common_errors: ["Confondre qualsevol atenció individual amb prevenció.", "Descriure el model comunitari com una activitat col·lectiva sense participació ni treball sobre l’entorn."],
    source_refs: [ref("pess", "Palanca 3 · orientació preventiva i comunitària", "#page=107"), ref("socials", "Article 17", "#a17")]
  }, ["Explica la finalitat dels tres enfocaments.", "Inclou un exemple diferenciat de cadascun.", "Mostra que es poden complementar en un mateix problema.", "Manté la resposta breu i clara."]),
  short({
    id: "RC20-01", topic_ids: [20, 19, 21, 33], difficulty: "mitjana_alta", suggested_time_minutes: 8,
    title: "Discriminació directa i indirecta",
    prompt: "Defineix la discriminació directa i la indirecta en 6–8 línies. Posa un exemple de cada tipus relacionat amb l’accés a una activitat oberta a la ciutadania.",
    answer_outline: ["Defineix la directa a partir del tracte menys favorable vinculat a un motiu protegit.", "Explica l’efecte desigual del criteri aparentment neutre i la possible justificació.", "Inclou dos exemples que permetin distingir-les."],
    model_answer: "Hi ha discriminació directa quan una persona rep un tracte menys favorable per un motiu protegit en una situació comparable. Per exemple, negar l’accés a algú per la seva orientació sexual. En la indirecta, una regla aparentment neutra genera un desavantatge particular sense justificació objectiva i proporcionada. Per exemple, exigir un certificat sense relació amb una activitat de lleure, quan el requisit exclou especialment un grup protegit i hi ha alternatives més accessibles.",
    common_errors: ["Exigir que la discriminació indirecta sigui intencionada.", "Descriure només la intenció i oblidar l’efecte i la justificació de la regla."],
    source_refs: [ref("noDiscriminacio", "Article 4 · definicions", "#a4")]
  }, ["Distingeix el tracte directe del criteri aparentment neutre.", "Formula dos exemples coherents amb la distinció.", "Explicita el paper de la justificació en la discriminació indirecta.", "Respecta l’extensió orientativa i usa els termes precisos."]),
  short({
    id: "RC22-01", topic_ids: [22], difficulty: "mitjana", suggested_time_minutes: 7,
    title: "Formes i àmbits de violència masclista",
    prompt: "Explica en 5–7 línies què és una forma de violència masclista i què és un àmbit de manifestació segons la Llei 5/2008, modificada per la Llei 17/2020. Dona un exemple de cada concepte i relaciona’ls.",
    answer_outline: ["Distingeix la manera d’exercir la violència del context en què es manifesta.", "Identifica una forma i un àmbit previstos per la llei.", "Mostra que una mateixa forma es pot manifestar en àmbits diferents."],
    model_answer: "La forma descriu com s’exerceix la violència. En són exemples la violència psicològica i l’econòmica. L’àmbit n’identifica el context de manifestació, com el de la parella o el laboral. Així, la violència psicològica es pot manifestar en l’àmbit de la parella i també en altres contextos. La distinció ajuda a identificar què s’està produint i on cal detectar-ho i abordar-ho.",
    common_errors: ["Classificar la parella com una forma de violència.", "Suposar que cada forma té assignat un sol àmbit."],
    source_refs: [ref("violenciaMasclista", "Articles 4 i 5", "#a4")]
  }, ["Defineix correctament forma i àmbit.", "Inclou exemples jurídicament pertinents.", "Explica com es combinen forma i àmbit.", "Empra vocabulari precís i evita repeticions."]),
  short({
    id: "RC23-01", topic_ids: [23], difficulty: "mitjana_alta", suggested_time_minutes: 8,
    title: "Deure d’intervenció i vigència normativa",
    prompt: "Sintetitza en 6–8 línies què desencadena el deure d’intervenció i a qui s’ha de comunicar. Indica també la relació entre la Llei 11/2014 citada al temari i la Llei 13/2025 vigent.",
    answer_outline: ["Identifica el llindar que activa el deure per a les persones professionals incloses.", "Anomena els destinataris de la comunicació.", "Distingeix la referència històrica del temari de la norma vigent."],
    model_answer: "En la normativa vigent, les persones professionals incloses a l’article 18.2 han d’intervenir quan coneixen una situació de risc o tenen una sospita fonamentada de discriminació o violència per algun dels motius que recull l’article 19, com l’orientació sexual o l’expressió de gènere. Ho han de comunicar als cossos i forces de seguretat i a l’òrgan competent, d’acord amb el protocol aplicable. La Llei 13/2025 ha derogat la Llei 11/2014 que cita el temari.",
    common_errors: ["Donar per imprescindible una resolució judicial prèvia.", "Presentar la Llei 11/2014 com a norma vigent."],
    source_refs: [ref("lgbtiVigent", "Articles 18.2, 19 i disposició derogatòria", "#a1-11"), ref("lgbtiDerogada", "Fitxa d’anàlisi · derogació amb efectes de 20/01/2026")]
  }, ["Defineix el supòsit que activa el deure.", "Identifica els dos destinataris de la comunicació.", "Vincula la referència del temari amb la norma vigent.", "Formula una resposta sintètica i precisa."]),
  short({
    id: "RC28-01", topic_ids: [28, 27, 25], difficulty: "mitjana", suggested_time_minutes: 6,
    title: "Mòduls de la primera acollida",
    prompt: "Identifica els mòduls A, B i C en 5–7 línies. Dona un exemple de contingut de cada mòdul i explica en una frase la finalitat comuna de l’itinerari.",
    answer_outline: ["Associa la lletra amb el contingut principal.", "Dona un exemple breu de cada bloc.", "Connecta els tres blocs amb l’autonomia de la persona."],
    model_answer: "El mòdul A treballa les competències lingüístiques bàsiques, com comunicar-se en una gestió quotidiana. El B tracta coneixements laborals, com orientar-se en la recerca de feina o entendre drets laborals bàsics. El C aborda la societat catalana i el seu marc jurídic, per exemple l’accés als serveis públics. El conjunt facilita que la persona es pugui orientar i actuar amb més autonomia en la societat d’acollida.",
    common_errors: ["Intercanviar el mòdul B amb el C.", "Reduir la finalitat de l’itinerari a l’obtenció d’un document administratiu."],
    source_refs: [ref("decretAcollida", "Articles 11–13", "#page=5"), ref("primeraAcollida", "Continguts formatius del servei")]
  }, ["Identifica i assigna correctament els tres mòduls.", "Proposa exemples pertinents i diferenciats.", "Explica la finalitat comuna d’autonomia.", "Organitza la resposta de manera llegible."]),
  short({
    id: "RC30-01", topic_ids: [30, 29], difficulty: "mitjana", suggested_time_minutes: 7,
    title: "Autonomia en la transició a la vida adulta",
    prompt: "Explica en 6–8 línies per què un itinerari d’emancipació per a jovent extutelat ha de ser integral. Indica tres dimensions i com es concreta la participació del jove.",
    answer_outline: ["Relaciona l’emancipació amb l’autonomia progressiva.", "Identifica tres dimensions que es condicionen entre elles.", "Explica com comparteix decisions i revisa l’itinerari la persona jove."],
    model_answer: "L’emancipació comporta assumir decisions i consolidar suports de manera progressiva. L’habitatge estable facilita completar la formació o sostenir una feina, i els vincles personals i comunitaris poden donar continuïtat en moments de canvi. L’itinerari integra aquestes dimensions amb orientació professional i recursos adequats. El jove participa en l’elecció dels seus objectius, en l’acord de passos assumibles i en les revisions que permeten adaptar-los.",
    common_errors: ["Reduir l’emancipació a trobar feina.", "Confondre l’acompanyament amb decidir l’itinerari per la persona jove."],
    source_refs: [ref("estrategiaJove", "Projecte vital, emancipació i acompanyament a majors de 18 anys")]
  }, ["Explica autonomia progressiva i acompanyament integral.", "Inclou almenys tres dimensions i la participació del jove.", "Relaciona les dimensions amb decisions de l’itinerari.", "Redacta amb claredat i síntesi."]),
  short({
    id: "RC33-01", topic_ids: [33, 31, 32, 34], difficulty: "mitjana_alta", suggested_time_minutes: 8,
    title: "La interseccionalitat com a eina de diagnosi",
    prompt: "Defineix la mirada interseccional en 6–8 línies. Dona un exemple de dos eixos que interactuen i indica una implicació concreta per a la recollida d’informació.",
    answer_outline: ["Defineix la interacció entre eixos i els seus efectes.", "Dona un exemple amb una barrera resultant concreta.", "Indica com es podria contrastar amb dades o escolta sense exposar persones."],
    model_answer: "La mirada interseccional analitza com interactuen els eixos de desigualtat i quines barreres específiques apareixen en combinar-se. Per exemple, la residència en un nucli dispers i la responsabilitat intensiva de cures poden dificultar conjuntament l’accés a una activitat amb horari rígid. Contrastaria la hipòtesi amb dades d’accés per zona quan siguin suficients i amb escolta en canals accessibles, evitant divulgar grups tan petits que permetin identificar les persones.",
    common_errors: ["Enumerar dos eixos sense explicar com interactuen.", "Publicar dades molt desagregades de grups petits sense valorar el risc d’identificació."],
    source_refs: [ref("eina", "Criteris d’inclusió, diversitat i perspectiva interseccional", "#page=21")]
  }, ["Defineix la interacció sense reduir-la a una suma.", "Inclou dos eixos i una conseqüència per a la diagnosi.", "Proposa un contrast proporcional i concret.", "Manté una redacció breu i comprensible."]),
  short({
    id: "RC39-01", topic_ids: [39, 36, 40, 42], difficulty: "mitjana", suggested_time_minutes: 8,
    title: "Finalitat d’un PLACI i paper de l’equip tècnic",
    prompt: "Explica en 6–8 línies per a què serveix un PLACI i quin paper hi té l’equip tècnic d’acció comunitària. Inclou un exemple de suport al treball transversal.",
    answer_outline: ["Defineix el PLACI com un instrument de planificació territorial.", "Identifica funcions tècniques d’impuls, suport i seguiment.", "Dona un exemple de criteri o pràctica compartits entre equips."],
    model_answer: "Un PLACI orienta i dona coherència a la prevenció i la inclusió social amb actuacions comunitàries al territori. Parteix de la diagnosi i articula objectius, agents i seguiment. L’equip tècnic dinamitza el procés, connecta els serveis i dona suport metodològic perquè els agents incorporin la perspectiva comunitària. Per exemple, pot facilitar que diverses unitats revisin les barreres de participació dels seus projectes amb criteris compartits i acordin com mesurar-ne la millora.",
    common_errors: ["Equiparar el PLACI a un catàleg d’activitats.", "Atribuir a l’equip tècnic totes les decisions o l’execució de tots els projectes."],
    source_refs: [ref("estrategia", "El PLACI i l’ETAC, p. 32–35 i 51–54", "#page=32"), ref("pess", "Palanca 3 · Plans locals d’acció comunitària inclusiva", "#page=107")]
  }, ["Defineix l’instrument de planificació i les funcions tècniques.", "Respon les dues parts i aporta un exemple.", "Mostra la responsabilitat compartida entre unitats.", "Respecta l’extensió orientativa."]),
  short({
    id: "RC41-01", topic_ids: [41, 42, 44, 53, 54], difficulty: "mitjana_alta", suggested_time_minutes: 8,
    title: "Governança institucional, tècnica i comunitària",
    prompt: "Explica en 6–8 línies què aporta cadascun dels tres espais de governança del PLACI. Dona un exemple concret de com es pot fer arribar una aportació comunitària al seguiment tècnic.",
    answer_outline: ["Distingeix l’impuls i el compromís institucional.", "Identifica la coordinació i el seguiment tècnics.", "Explica la participació comunitària i el retorn dels acords."],
    model_answer: "L’espai institucional dona mandat polític i facilita compromisos i recursos. L’espai tècnic concreta accions, responsabilitats i seguiment amb els serveis implicats. L’espai comunitari aporta experiència del territori, necessitats i propostes, i ha de poder conèixer què se’n fa. Per exemple, una taula oberta proposa ajustar l’horari d’un equipament. L’equip tècnic n’estudia la viabilitat, acorda qui prova el canvi i retorna la decisió i els resultats a la taula.",
    common_errors: ["Convertir la participació comunitària en informació unidireccional.", "Donar per fet que els equips tècnics aproven allò que correspon als òrgans competents."],
    source_refs: [ref("estrategia", "Governança al Consell Comarcal i desplegament dels PLACI", "#page=56")]
  }, ["Diferencia les aportacions dels tres espais.", "Inclou un exemple complet de traspàs i retorn.", "Assigna rols realistes a cada nivell.", "Sintetitza amb una seqüència clara."]),
  short({
    id: "RC51-01", topic_ids: [51, 49, 50, 52], difficulty: "alta", suggested_time_minutes: 9,
    title: "Disseny, implementació i impacte",
    prompt: "Compara en 7–9 línies l’avaluació de disseny, d’implementació i d’impacte. Formula una pregunta breu que podria respondre cadascuna.",
    answer_outline: ["Relaciona el disseny amb la coherència de la teoria del canvi.", "Relaciona la implementació amb el desplegament i les desviacions.", "Defineix l’impacte com a pregunta d’atribució causal."],
    model_answer: "L’avaluació de disseny pregunta si el mecanisme previst és coherent amb el problema: les activitats proposades poden generar els vincles que es busquen? La d’implementació estudia el desplegament: a quins nuclis s’ha arribat i per què ha estat diferent? La d’impacte pregunta quin canvi és atribuïble a la intervenció: quina hauria estat la situació de suport relacional sense el programa? Comparar assistències o resultats abans i després pot ser informatiu, però per si sol no resol aquesta darrera pregunta.",
    common_errors: ["Equiparar impacte a qualsevol canvi observat.", "Confondre anàlisi del desplegament amb anàlisi de la coherència del disseny."],
    source_refs: [ref("avaluacio", "Tipus d’avaluació · disseny, implementació i impacte")]
  }, ["Distingeix coherència, desplegament i atribució.", "Formula tres preguntes ben assignades.", "Explica la limitació de la comparació simple abans-després.", "Presenta els tres tipus amb la mateixa estructura i concisió."]),
  short({
    id: "RC52-01", topic_ids: [52, 51, 56], difficulty: "mitjana_alta", suggested_time_minutes: 9,
    title: "Del recompte a l’indicador de resultat",
    prompt: "En 6–8 línies, diferencia un indicador de procés d’un de resultat. Proposa’n un de cada per a un programa que vol reduir les barreres d’accés a un equipament. Concreta com els mesuraries.",
    answer_outline: ["Distingeix l’execució de l’activitat del canvi en l’accés.", "Dona dos indicadors vinculats al mateix programa.", "Defineix font, període i denominador quan sigui necessari."],
    model_answer: "Un indicador de procés informa de com es desplega la intervenció, com el nombre mensual de sessions d’inscripció assistida realitzades, segons el registre del servei. Un indicador de resultat observa un canvi coherent amb l’objectiu: percentatge de persones que inicien la inscripció i la completen cada mes, amb les persones que l’inicien com a denominador. Compararia períodes equivalents i, si es pot fer amb garanties, contrastaria els canals d’accés per veure a qui ha ajudat el canvi.",
    common_errors: ["Presentar dues mesures d’activitat com si una fos de resultat.", "Proposar un percentatge sense identificar la població de referència."],
    source_refs: [ref("eina", "Apartat 2.3 i sistema d’avaluació, p. 9–10 i 20–22", "#page=9"), ref("avaluacio", "Avaluació de la implementació i dels resultats")]
  }, ["Diferencia amb precisió procés i resultat.", "Proposa dues mesures verificables del mateix programa.", "Identifica font, període i població de referència.", "Manté una formulació breu i operativa."]),
  short({
    id: "RC55-01", topic_ids: [55, 56], difficulty: "mitjana", suggested_time_minutes: 7,
    title: "Acreditar actuació i despesa d’una subvenció",
    prompt: "Diferencia en 6–8 línies la memòria d’actuació i la memòria econòmica d’un compte justificatiu amb justificants. Inclou un exemple d’evidència per a cadascuna.",
    answer_outline: ["Explica com la memòria d’actuació acredita condicions, activitats i resultats.", "Explica com la memòria econòmica documenta la despesa i el finançament.", "Assenyala que els justificants concrets depenen de la modalitat i les bases."],
    model_answer: "La memòria d’actuació explica quines activitats s’han fet, quins resultats s’han obtingut i com es compleixen les condicions, per exemple amb un registre agregat de participació. La memòria econòmica acredita el cost i el finançament amb una relació de despeses i els justificants que corresponguin, com factures identificades per activitat. Les dues han de ser coherents amb la concessió i amb la modalitat i documentació que exigeixen les bases.",
    common_errors: ["Presentar factures com a prova suficient dels resultats.", "Confondre el pressupost previst amb la despesa efectivament acreditada."],
    source_refs: [ref("subvencions", "Article 30", "#a30"), ref("reglamentSubvencions", "Article 72", "#a72")]
  }, ["Descriu les finalitats de totes dues memòries.", "Aporta un exemple de prova tècnica i un d’econòmica.", "Vincula la documentació amb la modalitat i les bases.", "Manté la resposta breu i concreta."]),
  short({
    id: "RC58-01", topic_ids: [58, 59, 60], difficulty: "mitjana_alta", suggested_time_minutes: 8,
    title: "Principis i seqüència de la mediació ciutadana",
    prompt: "Descriu en 6–8 línies la funció de la persona mediadora, dos principis del procés i les fases generals des del primer contacte fins al tancament.",
    answer_outline: ["Defineix la funció de facilitar el diàleg i fer possible que les parts decideixin.", "Explica almenys dos principis, com voluntarietat, imparcialitat o confidencialitat.", "Ordena primer contacte, desenvolupament i tancament."],
    model_answer: "La persona mediadora facilita la comunicació i acompanya les parts en la cerca d’una solució pròpia. La voluntarietat implica que les parts decideixen si hi participen, i la imparcialitat evita que la mediadora afavoreixi cap posició. En un primer contacte es valora si el procés és adequat i s’expliquen les condicions. Després s’escolten les necessitats i es treballen opcions. Es tanca amb els acords, si n’hi ha, i el seguiment que es consideri pertinent.",
    common_errors: ["Presentar l’acord com una decisió obligatòria de la persona mediadora.", "Descriure les fases com un tràmit rígid o considerar que sempre hi ha acord."],
    source_refs: [ref("guiaMediacio", "Procés i principis de la mediació ciutadana", "#page=7"), ref("mediacioAnoia", "Mediació Ciutadana a l’Anoia")]
  }, ["Descriu la funció facilitadora i dos principis correctes.", "Explica i ordena les fases bàsiques.", "Distingeix el tancament del procés de l’existència necessària d’un acord.", "Redacta de manera sintètica i estructurada."])
];
