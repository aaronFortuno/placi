"use strict";

const PLACI_SPECIFIC_TEST = (mc, ref) => [
  mc("E13-01", [13, 14], "mitjana", "Per a què serveix la Cartera?",
    "Quin instrument cal consultar per saber si una prestació de la Xarxa de Serveis Socials d’Atenció Pública és garantida i quins requisits d’accés té?", 2, [
      ["El pla local d’actuació en serveis socials.", "El pla local orienta l’acció de l’ens, mentre que la Cartera determina les prestacions i les condicions aplicables."],
      ["El padró municipal.", "El padró acredita la residència en el municipi i no classifica prestacions."],
      ["La Cartera de serveis socials.", "La Cartera identifica les prestacions, en distingeix el caràcter i estableix requisits d’accés."],
      ["El catàleg intern d’indicadors del servei.", "Un catàleg d’indicadors serveix per al seguiment i no regula l’accés a prestacions."]
    ], [ref("socials", "Article 24", "#a24")]),
  mc("E14-01", [14], "mitjana_alta", "Informació en la primera atenció",
    "Una persona no entén les condicions per accedir a una prestació. Quina pràctica s’ajusta millor als seus drets?", 0, [
      ["Explicar en un format comprensible els recursos disponibles i els criteris per accedir-hi.", "La llei reconeix el dret a rebre informació suficient i entenedora sobre serveis i prestacions."],
      ["Enviar-li l’enllaç a la norma i donar la informació per completada.", "L’accés al text normatiu pot ajudar, però la informació ha de ser efectivament comprensible."],
      ["Explicar les condicions només quan ja s’hagi resolt la petició.", "La informació també ha de permetre a la persona orientar-se abans de presentar-la."],
      ["Donar per atès el dret si un acompanyant entén la informació, encara que la persona destinatària no l’entengui.", "La persona destinatària és titular del dret a la informació."]
    ], [ref("socials", "Article 10", "#a10")]),
  mc("E15-01", [15, 47], "mitjana_alta", "Bàsic i especialitzat",
    "Una persona arriba per primera vegada amb necessitats socials diverses. Quina organització distingeix millor els dos nivells del sistema?", 3, [
      ["Els serveis especialitzats són sempre la primera porta d’entrada i els bàsics tramiten derivacions.", "El primer nivell de proximitat i l’accés inicial corresponen als serveis bàsics."],
      ["Els serveis bàsics només atenen tràmits i els especialitzats assumeixen qualsevol necessitat.", "Els bàsics també detecten, orienten, valoren i intervenen."],
      ["Cada nivell atén necessitats separades i es pot prescindir de la coordinació.", "Els nivells s’articulen i l’atenció pot necessitar coordinació i continuïtat."],
      ["Els serveis bàsics acullen, valoren i orienten, i els especialitzats aporten resposta específica quan la necessitat ho requereix.", "La llei configura nivells complementaris segons la proximitat i l’especificitat de les necessitats."]
    ], [ref("socials", "Articles 16–19", "#a16")]),
  mc("E16-01", [16, 43, 47], "mitjana_alta", "Atenció individual amb mirada comunitària",
    "Els serveis socials bàsics detecten repetidament manca de vincles de suport en un barri. Quin pas incorpora una perspectiva comunitària a l’atenció?", 1, [
      ["Tramitar cada cas per separat i donar per completa la intervenció amb la derivació.", "Això dona resposta a la demanda individual, però no aborda la qüestió compartida."],
      ["Mantenir el seguiment individual i treballar amb agents locals per identificar actius i reforçar xarxes de suport.", "La detecció i la intervenció comunitàries es poden articular amb l’acompanyament individual."],
      ["Transferir les responsabilitats professionals a una entitat veïnal.", "La col·laboració amb les entitats no traspassa el deure d’atenció professional."],
      ["Publicar una llista detallada de casos perquè els agents s’organitzin.", "Un diagnòstic comunitari es pot compartir amb informació agregada i amb garanties de confidencialitat."]
    ], [ref("socials", "Articles 16–17", "#a17"), ref("pess", "Palanca 3 · Acció comunitària inclusiva", "#page=107")]),
  mc("E18-01", [18, 17], "mitjana_alta", "Distingir assistència, prevenció i comunitat",
    "Quina actuació és principalment preventiva i de base comunitària?", 0, [
      ["Detectar amb la comunitat senyals d’aïllament i activar vincles de suport abans que la situació s’agreugi.", "La detecció primerenca té orientació preventiva i la construcció de suport amb el territori té base comunitària."],
      ["Concedir un ajut puntual per cobrir una necessitat bàsica que ja és urgent.", "En aquest enunciat la funció principal és assistencial, encara que l’ajut pugui evitar altres danys."],
      ["Augmentar les cites individuals de resposta a emergències sense accions de detecció.", "La mesura millora la capacitat de resposta a necessitats presents."],
      ["Crear una llista d’entitats i arxivar-la sense cap acció compartida.", "Un mapa d’agents pot preparar la intervenció però encara no activa la prevenció comunitària."]
    ], [ref("pess", "Palanca 3 · enfocament preventiu i comunitari", "#page=107")]),
  mc("E19-01", [19, 20], "mitjana", "La igualtat de tracte en l’àmbit privat",
    "Un equipament cultural de gestió privada que actua a Catalunya sosté que la Llei 19/2020 només afecta l’Administració. Quina lectura és correcta?", 2, [
      ["Només l’afecta si rep una subvenció autonòmica.", "L’àmbit subjectiu de la llei no es limita a entitats subvencionades."],
      ["Només l’afecta si és una societat mercantil i no si té forma associativa.", "La llei abasta persones físiques i jurídiques del sector públic i privat."],
      ["La llei també comprèn persones i entitats del sector privat situades a Catalunya o que hi actuen.", "L’article 3 inclou el sector privat dins l’àmbit territorial d’aplicació."],
      ["Només l’afecta en relacions laborals internes.", "El dret es protegeix en una pluralitat d’àmbits d’actuació."]
    ], [ref("noDiscriminacio", "Articles 1–3", "#a3")]),
  mc("E20-01", [20, 33], "alta", "Discriminació indirecta",
    "Una activitat exigeix la mateixa acreditació a tothom. El criteri, aparentment neutre, perjudica particularment un grup protegit i no té justificació objectiva ni proporcionada. Quina qualificació descriu millor el supòsit?", 3, [
      ["Discriminació directa, perquè l’efecte és desigual.", "La directa és un tracte menys favorable vinculat al motiu protegit i la pregunta descriu un criteri aparentment neutre."],
      ["Acció positiva per facilitar la gestió.", "L’acció positiva corregeix un desavantatge, mentre que el criteri plantejat el causa."],
      ["Tracte jurídicament igual pel fet que la regla és idèntica.", "Una regla uniforme pot situar un grup en desavantatge particular."],
      ["Discriminació indirecta.", "Es caracteritza pel desavantatge d’un criteri aparentment neutre que no supera la justificació objectiva i proporcionada."]
    ], [ref("noDiscriminacio", "Article 4 · definicions", "#a4")]),
  mc("E21-01", [21, 19], "mitjana_alta", "Acció positiva i desavantatge acreditat",
    "Una diagnosi detecta una barrera d’accés que afecta especialment un grup. Quina proposta respon millor a la lògica de l’acció positiva?", 1, [
      ["Eliminar els indicadors de barreres perquè totes les persones són formalment iguals.", "Això impediria identificar i avaluar el desavantatge que cal corregir."],
      ["Adoptar un suport específic i proporcionat a la barrera, i revisar-lo segons els resultats.", "L’acció positiva cerca la igualtat efectiva corregint un desavantatge concret."],
      ["Reservar de manera indefinida un servei sense justificar-ne la necessitat.", "La mesura ha de respondre a una necessitat i respectar la proporcionalitat."],
      ["Aplicar una sanció al grup menys present perquè participi més.", "La sanció no corregeix la barrera d’accés diagnosticada."]
    ], [ref("noDiscriminacio", "Article 4 · acció positiva i títol II, capítol II", "#a4")]),
  mc("E22-01", [22], "mitjana_alta", "Formes i àmbits de violència masclista",
    "En la Llei 5/2008, modificada per la Llei 17/2020, quina distinció és correcta entre forma i àmbit de la violència masclista?", 2, [
      ["La forma identifica el lloc físic i l’àmbit sempre indica només el mitjà de comunicació.", "Els dos conceptes jurídics són més amplis."],
      ["La violència econòmica és un àmbit i la parella és una forma.", "La classificació és la inversa en els articles 4 i 5."],
      ["La violència econòmica és una forma i la parella és un àmbit en què es pot manifestar.", "La forma descriu la manera d’exercir la violència, mentre que l’àmbit descriu el context."],
      ["Cada forma només es pot manifestar en un únic àmbit.", "La mateixa forma pot aparèixer en contextos diferents."]
    ], [ref("violenciaMasclista", "Articles 4 i 5", "#a4")]),
  mc("E23-01", [23], "alta", "Deure d’intervenció segons la normativa LGBTI vigent",
    "Una professional inclosa a l’article 18.2 de la Llei 13/2025 té una sospita fonamentada de discriminació per expressió de gènere. Quina obligació descriu l’article 19?", 0, [
      ["Comunicar-ho als cossos i forces de seguretat i a l’òrgan competent, d’acord amb el deure d’intervenció.", "L’article 19 activa el deure davant una situació de risc o una sospita fonamentada i preveu un protocol específic."],
      ["Esperar la resolució judicial definitiva per comunicar els fets.", "L’article preveu l’actuació abans de tenir una confirmació judicial."],
      ["Registrar la sospita únicament en el seu arxiu de treball.", "Una anotació interna no compleix el deure de comunicació."],
      ["Traslladar només una estadística anonimitzada a final d’any.", "El seguiment estadístic no substitueix els canals que preveu el deure d’intervenció."]
    ], [ref("lgbtiVigent", "Articles 18.2 i 19. La Llei 13/2025 deroga la Llei 11/2014 del temari.", "#a1-11")]),
  mc("E24-01", [24, 12], "mitjana_alta", "Funcions locals d’igualtat efectiva",
    "Quina actuació s’ajusta a les funcions locals que recull la Llei 17/2015?", 3, [
      ["Fixar per a tot Catalunya el currículum obligatori d’igualtat per decret local.", "Aquesta tasca excedeix l’àmbit de les funcions locals del precepte."],
      ["Limitar l’acció local a informar de la normativa, sense planificar actuacions.", "La llei preveu el desplegament i l’avaluació de plans."],
      ["Traspassar la promoció de la participació de les dones a les entitats sense actuació institucional.", "La llei assigna als ens locals funcions pròpies de foment de la participació."],
      ["Dissenyar i avaluar polítiques locals d’igualtat i fomentar la presència de dones en els espais de participació.", "L’article 6.1 inclou aquestes funcions dins el seu àmbit territorial."]
    ], [ref("igualtatEfectiva", "Article 6.1.g i 6.1.i", "#a6")]),
  mc("E25-01", [25, 26], "mitjana", "Finalitat de l’acollida",
    "Quin propòsit respon a l’objecte de la Llei 10/2010 d’acollida?", 1, [
      ["Regular l’atorgament estatal d’autoritzacions de residència.", "El servei d’acollida no resol l’estatus administratiu de residència."],
      ["Crear i regular el servei de primera acollida per promoure l’autonomia i la igualtat d’oportunitats.", "La primera acollida és un objecte explícit de la llei. L’autonomia i la igualtat d’oportunitats en són finalitats."],
      ["Concentrar tota l’acollida en un únic curs de llengua.", "L’acollida inclou més continguts i un marc de serveis."],
      ["Regular exclusivament la promoció turística dels municipis receptors.", "El seu objecte se centra en l’acollida de persones immigrades i retornades."]
    ], [ref("acollida", "Articles 1 i 2", "#a1")]),
  mc("E26-01", [26, 27], "mitjana_alta", "Primera acollida i serveis especialitzats",
    "Una persona ja ha participat en un itinerari inicial d’acollida i necessita un suport sectorial més específic. Quina lectura encaixa amb l’estructura legal?", 3, [
      ["Tota necessitat posterior s’ha de resoldre repetint el mateix mòdul de llengua.", "L’estructura inclou serveis especialitzats per donar resposta sectorial."],
      ["La primera acollida elimina la necessitat de coordinació amb altres serveis.", "La coordinació és rellevant per donar continuïtat al procés."],
      ["L’acollida especialitzada autoritza per si mateixa el permís de residència.", "El servei sectorial no té per finalitat atorgar autoritzacions de residència."],
      ["La primera acollida facilita competències i orientació inicials. L’acollida especialitzada complementa aquest suport des de diferents àmbits.", "Els capítols II i III diferencien el servei de primera acollida i els serveis d’acollida especialitzada."]
    ], [ref("acollida", "Títol I, capítols II i III", "#a7")]),
  mc("E27-01", [27, 25], "mitjana_alta", "Accés a la primera acollida a Catalunya",
    "Segons la Llei 10/2010, quin fet activa l’accés a la primera acollida en territori català per a una persona que n’és titular?", 2, [
      ["L’obtenció prèvia del certificat final d’acollida.", "El certificat acredita competències o formació i no és un pas previ per accedir al servei."],
      ["La finalització prèvia dels tres mòduls amb una entitat acreditada.", "Els mòduls integren els continguts de l’itinerari."],
      ["L’empadronament o, si escau, la sol·licitud d’asil.", "Són els fets que l’article 7.4 estableix per a l’accés dins del territori de Catalunya."],
      ["La contractació laboral en el municipi.", "L’article no estableix un contracte de treball com a requisit general d’inici."]
    ], [ref("acollida", "Article 7.1 i 7.4", "#a7")]),
  mc("E28-01", [28, 27], "mitjana", "Correspondència dels mòduls d’acollida",
    "Quina associació dels mòduls del servei de primera acollida és correcta?", 0, [
      ["A: competències lingüístiques. B: coneixements laborals. C: societat catalana i marc jurídic.", "Els mòduls avancen de les competències lingüístiques als continguts laborals i de societat i marc jurídic."],
      ["A: coneixements laborals. B: competències lingüístiques. C: societat catalana i marc jurídic.", "Aquesta opció intercanvia els continguts dels mòduls A i B."],
      ["A: societat catalana i marc jurídic. B: coneixements laborals. C: competències lingüístiques.", "Els continguts de societat i marc jurídic formen part del mòdul C."],
      ["A: competències lingüístiques. B: societat catalana i marc jurídic. C: coneixements laborals.", "Aquesta opció intercanvia els mòduls B i C."]
    ], [ref("decretAcollida", "Articles 11–13", "#page=5"), ref("primeraAcollida", "Continguts formatius del servei")]),
  mc("E29-01", [29, 30], "mitjana_alta", "Governança en l’acollida de joves",
    "Quina proposta aplica la línia de governança compartida de l’Estratègia catalana d’acollida i inclusió d’infants i joves que migren sols?", 3, [
      ["Restringir la coordinació a l’entitat que gestiona l’allotjament.", "L’enfocament compartit implica més actors: administracions, serveis i comunitat."],
      ["Mesurar només el nombre de places ocupades.", "L’indicador dona informació sobre l’ús de places, però no crea governança."],
      ["Dissenyar itineraris iguals per a tot el jovent sense escoltar-lo.", "L’estratègia planteja participació i capacitat de decidir sobre el propi projecte vital."],
      ["Acordar espais de coordinació amb ens locals i entitats, donar veu al jovent i concretar responsabilitats.", "La governança compartida enllaça coordinació, participació i treball en xarxa."]
    ], [ref("estrategiaJove", "Línies estratègiques i suport als ens locals i comarcals")]),
  mc("E30-01", [30, 29], "mitjana_alta", "Acompanyar el pas a la vida adulta",
    "Quina proposta reflecteix millor un acompanyament a l’emancipació d’un jove extutelat?", 1, [
      ["Focalitzar tot l’itinerari en trobar una primera feina i tancar el seguiment aquell mateix dia.", "La feina és una dimensió i no resol necessàriament la resta de necessitats."],
      ["Construir amb el jove un itinerari progressiu que integri habitatge, formació o feina, gestions administratives i vincles de suport.", "Una mirada integral combina l’accés a recursos amb el desenvolupament de l’autonomia."],
      ["Assignar-li un itinerari complet sense donar-li cap marge de decisió.", "La participació del jove en el seu projecte és part de l’acompanyament."],
      ["Recomanar que sol·liciti només un ajut puntual i deixar tota la coordinació per a més endavant.", "La continuïtat i la connexió de recursos faciliten la transició."]
    ], [ref("estrategiaJove", "Línia d’emancipació i acompanyament a majors de 18 anys")]),
  mc("E32-01", [32, 31, 43], "mitjana_alta", "Inclusió i accés efectiu",
    "Un equipament ja permet la inscripció de tothom, però alguns veïns hi troben barreres d’idioma o mobilitat. Quina actuació té un enfocament inclusiu?", 2, [
      ["Mantenir les mateixes condicions perquè l’accés està formalment obert.", "Una regla uniforme no elimina les barreres d’accés efectiu."],
      ["Crear activitats permanentment separades per a cada grup i no revisar l’equipament.", "La separació no aborda les barreres del recurs compartit."],
      ["Revisar les barreres amb les persones afectades i adaptar els canals, l’espai o els horaris.", "La inclusió s’ocupa de la possibilitat real d’accés i participació."],
      ["Comprovar només si augmenta el total d’inscripcions.", "El recompte global pot créixer tot i mantenir-se les barreres per a grups concrets."]
    ], [ref("eina", "Criteris inclusius de participació i diversitat", "#page=10")]),
  mc("E33-01", [33, 31, 34], "alta", "Una lectura interseccional",
    "En una diagnosi s’observen dificultats d’accés que varien segons la combinació de gènere, origen i lloc de residència. Quina anàlisi és interseccional?", 0, [
      ["Explorar com les tres dimensions interactuen per produir barreres específiques i contrastar-ho amb les persones afectades.", "La interseccionalitat estudia les interaccions entre eixos de desigualtat i les experiències que en resulten."],
      ["Sumar mecànicament tres puntuacions individuals, sense examinar interaccions.", "Això és una lectura additiva que pot ocultar barreres específiques."],
      ["Triar sempre l’eix més freqüent a la comarca i descartar els altres.", "L’eix més freqüent no explica necessàriament l’experiència dels grups menys presents."],
      ["Fer servir la mitjana general per inferir com viu cadascun dels grups.", "Les dades agregades poden amagar efectes que varien quan coincideixen diferents dimensions."]
    ], [ref("eina", "Criteris d’inclusió, diversitat i perspectiva interseccional", "#page=21")]),
  mc("E34-01", [34, 35, 52], "alta", "Fer comparables les dades de diagnosi",
    "Dos municipis tenen el mateix nombre de persones usuàries d’un servei, però poblacions molt diferents. Quin pas millora la comparació d’ús?", 1, [
      ["Comparar els recomptes absoluts com si representessin la mateixa cobertura.", "Un recompte idèntic pot correspondre a proporcions molt diferents."],
      ["Calcular una taxa amb denominador pertinent i comprovar que les definicions i el període coincideixen.", "El denominador i la comparabilitat temporal i conceptual són condicions per interpretar la taxa."],
      ["Donar per fet que el municipi més poblat té menys necessitat.", "La població i l’ús observat no permeten inferir directament la necessitat."],
      ["Dividir els recomptes de tots dos municipis per una mateixa xifra comarcal.", "Cada taxa local requereix la seva població de referència pertinent."]
    ], [ref("diagnosi", "Comparació territorial d’ús de serveis socials, p. 7–8", "#page=7")]),
  mc("E37-01", [37, 35, 38], "mitjana_alta", "Barreres territorials i resposta comarcal",
    "Diversos nuclis petits comparteixen dificultats d’accés presencial a un servei. Quina resposta permet provar si la barrera disminueix?", 2, [
      ["Difondre el mateix cartell en tots els nuclis i comptar els exemplars repartits.", "Això mesura difusió, però no modifica la distància ni els temps de desplaçament."],
      ["Centralitzar totes les cites i considerar que la manca d’assistència és manca d’interès.", "Aquesta interpretació pot confondre demanda i barreres territorials."],
      ["Provar atenció itinerant o coordinada amb equipaments locals i observar l’accés per nucli.", "Ajustar l’oferta a la dispersió i observar-ne l’ús permet contrastar la hipòtesi territorial."],
      ["Traslladar la tramitació a internet sense valorar cobertura i habilitats digitals.", "El canal digital pot complementar l’accés, però també pot introduir noves barreres."]
    ], [ref("estrategia", "Eix 8 · Territori i accessibilitat", "#page=63")]),
  mc("E40-01", [40, 41, 42], "mitjana_alta", "Dimensions del PLACI",
    "En un PLACI, quina actuació posa l’èmfasi en la dimensió relacional?", 3, [
      ["Definir els objectius estratègics a quatre anys.", "Definir el rumb i les prioritats correspon principalment a la dimensió estratègica."],
      ["Aprovar un format comú per a les fitxes de seguiment.", "Estandarditzar instruments és sobretot una decisió metodològica."],
      ["Establir el calendari d’elaboració de l’informe final.", "Això ordena el procés de treball, però no construeix relacions entre els agents."],
      ["Crear espais estables d’intercanvi i cooperació entre serveis, entitats i ciutadania.", "La dimensió relacional es concreta en vincles i possibilitats de treball compartit."]
    ], [ref("estrategia", "El PLACI a la comarca i el paper de l’ETAC, p. 32–35 i 51–54", "#page=32")]),
  mc("E46-01", [46, 43, 45], "mitjana_alta", "Equipaments que generen vincles",
    "Quina decisió reforça el paper d’una biblioteca de proximitat com a espai de cohesió social?", 1, [
      ["Programar només activitats dissenyades pels grups amb més presència habitual.", "Això pot consolidar les xarxes existents sense obrir-les a altres veïns."],
      ["Codissenyar activitats accessibles que connectin grups que habitualment no es troben.", "El recurs esdevé un actiu comunitari en facilitar accés, participació i vincles nous."],
      ["Comptar únicament préstecs i visites totals.", "Són mesures d’ús, però no indiquen per si soles si es reforcen els vincles."],
      ["Cedir espais sense preguntar quines barreres afecten la participació.", "L’oferta d’espai pot ser necessària i insuficient si persisteixen barreres d’accés."]
    ], [ref("eina", "Criteris de participació i enfortiment relacional", "#page=10")]),
  mc("E48-01", [48, 49, 50], "alta", "D’una prioritat a una intervenció",
    "Un pla identifica l’aïllament no volgut com a prioritat, però encara dubta entre diverses actuacions. Què convé concretar abans de seleccionar-ne una?", 0, [
      ["Quin canvi es vol aconseguir, en qui, i per quin mecanisme podria contribuir-hi cada actuació.", "Explicitar el resultat i els mecanismes permet comparar les opcions amb criteris compartits."],
      ["El nom de la campanya que es presentarà al públic.", "El nom no resol quin canvi es vol obtenir ni com."],
      ["L’indicador més fàcil de comptar encara que no tingui relació amb l’aïllament.", "Un indicador s’ha de vincular a l’objectiu que es vol observar."],
      ["L’actuació que té més visibilitat, encara que no s’ajusti a les causes detectades.", "La visibilitat no substitueix un mecanisme de canvi coherent amb la diagnosi."]
    ], [ref("eina", "Apartat 2.3 · Teoria del canvi", "#page=9"), ref("avaluacio", "Avaluació del disseny")]),
  mc("E51-01", [51, 52], "alta", "Què pregunta cada tipus d’avaluació?",
    "Un equip vol entendre per què l’activitat prevista s’ha ofert amb intensitats diferents segons el municipi. Quin tipus d’avaluació hi respon més directament?", 2, [
      ["Avaluació de l’impacte sobre l’exclusió.", "L’impacte busca atribuir un canvi al programa. Aquí la pregunta és com s’ha desplegat."],
      ["Avaluació de necessitats abans de dissenyar el programa.", "Això hauria d’estudiar la problemàtica de partida, no l’execució observada."],
      ["Avaluació de la implementació.", "Estudia la posada en pràctica, les desviacions i els factors que les expliquen."],
      ["Avaluació del disseny centrada en la coherència de la teoria del canvi.", "La coherència teòrica és una pregunta diferent de la variabilitat observada en el desplegament."]
    ], [ref("avaluacio", "Tipus d’avaluació · implementació")]),
  mc("E56-01", [56, 55, 52], "mitjana_alta", "Una memòria que permet prendre decisions",
    "Una memòria de projecte ha d’ajudar a decidir si l’actuació es repeteix. Quina estructura hi contribueix millor?", 3, [
      ["Relació cronològica de tasques i annex amb fotografies.", "La cronologia acredita activitat, però no permet valorar l’assoliment d’objectius."],
      ["Resum de les despeses i omissió dels resultats no previstos.", "Això ofereix una visió parcial i elimina informació rellevant per decidir."],
      ["Només els testimonis més favorables, sense explicar com s’han recollit.", "La selecció pot ocultar desviacions, barreres o resultats desiguals."],
      ["Objectius, execució real, indicadors i fonts, desviacions, limitacions i propostes de millora.", "La memòria connecta les evidències d’execució i de resultat amb les decisions del cicle següent."]
    ], [ref("eina", "Sistema d’avaluació i previsions d’impacte, p. 20–22", "#page=20"), ref("subvencions", "Article 30 · justificació de condicions i d’objectius", "#a30")]),
  mc("E58-01", [58, 59], "mitjana_alta", "El paper de la persona mediadora",
    "Dues comunitats veïnals discrepen sobre l’ús d’un espai. Quina actuació és pròpia de la mediació ciutadana?", 1, [
      ["Emetre un laude obligatori quan les parts no es posen d’acord.", "L’arbitratge i la mediació tenen funcions diferents."],
      ["Facilitar un diàleg voluntari i ajudar les parts a construir el seu acord.", "La mediació facilita la comunicació. L’acord, si n’hi ha, pertany a les parts."],
      ["Adoptar la proposta de la part que va demanar la mediació primer.", "La persona mediadora ha d’evitar afavorir una de les parts."],
      ["Publicar les manifestacions de les parts perquè se’n coneguin les posicions.", "El procés es regeix per la confidencialitat en els termes aplicables."]
    ], [ref("guiaMediacio", "Procés i principis de la mediació ciutadana", "#page=7")]),
  mc("E59-01", [59, 58, 45], "alta", "Prevenció de conflictes d’ús de l’espai públic",
    "Hi ha malestar recurrent per horaris i usos d’una plaça, però encara és possible un diàleg segur. Quina resposta és més preventiva?", 0, [
      ["Escoltar els grups implicats, acordar usos o horaris i revisar com funcionen.", "L’escolta primerenca i els acords revisables permeten abordar la tensió abans que s’escali."],
      ["Esperar una queixa formal abans d’identificar què genera la tensió.", "Això ajorna una actuació amb potencial preventiu."],
      ["Considerar tots els membres d’un mateix col·lectiu responsables de les conductes observades.", "Generalitzar estigmatitza i impedeix identificar necessitats i comportaments concrets."],
      ["Obrir un espai de diàleg només per al grup que va presentar la primera queixa.", "Escoltar només un grup limita la comprensió del conflicte compartit."]
    ], [ref("mediacioAnoia", "Projectes i accions de prevenció i convivència"), ref("guiaMediacio", "Procés de mediació ciutadana", "#page=7")]),
  mc("E60-01", [60, 58, 59], "mitjana", "Recurs comarcal per a un conflicte veïnal",
    "Quin recurs del Consell Comarcal de l’Anoia és pertinent consultar per orientar un conflicte de convivència veïnal susceptible de mediació?", 2, [
      ["El servei de primera acollida com a via específica de mediació veïnal.", "La primera acollida proporciona orientació i formació d’acollida. La mediació veïnal té un recurs propi."],
      ["El servei de contractació, perquè la discrepància afecta un espai comú.", "El servei de contractació tramita expedients de contractes públics."],
      ["El Servei de Mediació Ciutadana.", "El recurs comarcal inclou la prevenció i el tractament de conflictes comunitaris, entre els quals hi ha els veïnals."],
      ["El Tribunal de Comptes per obrir una via de diàleg.", "La fiscalització del sector públic no és un recurs de mediació ciutadana."]
    ], [ref("mediacioAnoia", "Servei de Mediació Ciutadana · àmbits i accés")])
];
