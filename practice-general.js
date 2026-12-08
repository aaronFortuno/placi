"use strict";

const PLACI_GENERAL_TEST = (mc, ref) => [
  mc("G01-01", [1], "mitjana_alta", "La confiança parlamentària",
    "Un candidat a la presidència del Govern presenta el seu programa. Quina cambra li pot atorgar la confiança en la investidura?", 1, [
      ["El Senat, perquè representa el territori.", "La representació territorial no li atribueix la investidura."],
      ["El Congrés dels Diputats, d’acord amb el procediment d’investidura.", "És el Congrés qui vota la confiança al candidat proposat."],
      ["Les Corts Generals en una votació conjunta de totes dues cambres.", "En aquest procediment la votació correspon al Congrés."],
      ["La Diputació Permanent del Congrés en substitució ordinària del Ple.", "La investidura és una atribució del Congrés i no una substitució ordinària per la Diputació Permanent."]
    ], [ref("constitucio", "Article 99", "#a99")]),
  mc("G01-02", [1], "mitjana", "El Senat en el procediment legislatiu",
    "El Senat aprova un veto a un projecte de llei que li ha remès el Congrés. Quin efecte té el veto?", 3, [
      ["Posa fi al projecte encara que el Congrés hi mantingui el suport.", "El veto es pot aixecar mitjançant una nova decisió del Congrés."],
      ["Obliga el Govern a convocar un referèndum.", "La Constitució resol aquesta discrepància per via parlamentària."],
      ["Fa que el text s’hagi d’aprovar en sessió conjunta.", "L’article 90 atribueix al Congrés la possibilitat d’aixecar el veto."],
      ["El Congrés el pot aixecar en els termes previstos per la Constitució.", "El veto és superable. L’article 90.2 en regula les majories i el moment."]
    ], [ref("constitucio", "Article 90.2", "#a90")]),
  mc("G01-03", [1], "mitjana_alta", "La funció del Defensor del Poble",
    "En quin supòsit encaixa la funció constitucional del Defensor del Poble?", 0, [
      ["Supervisar l’activitat administrativa en defensa dels drets del títol I i retre compte a les Corts.", "L’article 54 el configura com a alt comissionat de les Corts amb aquesta funció."],
      ["Aprovar o rebutjar els comptes de les entitats locals després d’una auditoria.", "La funció constitucional de fiscalització suprema correspon al Tribunal de Comptes."],
      ["Anul·lar per sentència un acte administratiu que vulneri un dret fonamental.", "La supervisió del Defensor es diferencia de la potestat jurisdiccional."],
      ["Atorgar la confiança parlamentària al Govern quan hi ha una queixa ciutadana.", "La confiança parlamentària és una funció del Congrés."]
    ], [ref("constitucio", "Article 54", "#a54")]),
  mc("G02-01", [2], "mitjana", "Abast d’una competència compartida",
    "En una matèria de competència compartida, quin paper correspon a la Generalitat segons l’Estatut?", 2, [
      ["Aplicar la regulació estatal amb potestat exclusivament executiva.", "Això omet les potestats legislativa i reglamentària que preveu l’article 111."],
      ["Legislar sense tenir en compte les bases estatals aplicables.", "La competència compartida s’exerceix en el marc de les bases que fixa l’Estat."],
      ["Exercir potestats legislativa i reglamentària i la funció executiva en el marc de les bases estatals.", "És la combinació de funcions que estableix l’article 111."],
      ["Fixar les bases amb eficàcia a tot l’Estat i delegar-ne el desplegament.", "L’Estatut no atribueix a la Generalitat la fixació de les bases estatals."]
    ], [ref("estatut", "Article 111", "#a111")]),
  mc("G02-02", [2], "mitjana_alta", "Execució de la normativa estatal",
    "En una matèria atribuïda a la Generalitat com a competència executiva, quina actuació encaixa en aquest títol competencial?", 1, [
      ["Aprovar una llei que substitueixi la normativa estatal.", "L’article 112 es refereix a la funció executiva i a disposicions per executar la normativa estatal."],
      ["Organitzar els serveis propis encarregats d’aplicar la normativa estatal.", "L’organització de l’administració pròpia forma part de la funció executiva."],
      ["Fixar noves bases estatals mitjançant un decret.", "Executar la normativa no atorga la competència per establir bases estatals."],
      ["Limitar-se a trametre expedients perquè l’Estat executi necessàriament la normativa.", "La Generalitat pot exercir les funcions executives que li corresponen."]
    ], [ref("estatut", "Article 112", "#a112")]),
  mc("G02-03", [2], "mitjana", "Potestats en una competència exclusiva",
    "Quines funcions atribueix l’article 110 de l’Estatut a la Generalitat en l’àmbit de les seves competències exclusives?", 0, [
      ["La potestat legislativa, la potestat reglamentària i la funció executiva.", "L’article 110 enumera les tres funcions."],
      ["La potestat legislativa, mentre que el desplegament i l’execució corresponen sempre a l’Estat.", "El desplegament reglamentari i l’execució també s’inclouen en l’article 110."],
      ["La potestat reglamentària i la funció executiva sense potestat legislativa.", "La potestat legislativa forma part de l’atribució estatutària."],
      ["La funció executiva i la facultat d’emetre propostes legislatives per a l’Estat.", "La potestat legislativa pròpia és diferent de proposar legislació estatal."]
    ], [ref("estatut", "Article 110.1", "#a110")]),
  mc("G03-01", [3], "mitjana_alta", "Informe sobre el programa comarcal",
    "Un consell comarcal prepara l’aprovació del programa d’actuació comarcal. Quin òrgan n’ha d’emetre informe previ segons la llei d’organització comarcal?", 2, [
      ["La gerència.", "Les funcions executives de gerència són diferents d’aquest informe preceptiu."],
      ["La comissió especial de comptes.", "La seva funció concerneix els comptes i no l’informe del programa d’actuació."],
      ["El consell d’alcaldes.", "El programa d’actuació comarcal figura explícitament entre els assumptes que ha d’informar."],
      ["La comissió permanent del ple.", "Tot i que es pugui crear una comissió permanent, la llei assigna l’informe al consell d’alcaldes."]
    ], [ref("comarca", "Article 19.2.a", "#a19")]),
  mc("G03-02", [3], "mitjana", "Presidència del consell comarcal",
    "A quin òrgan atribueix la llei d’organització comarcal la representació del consell comarcal i la convocatòria del ple?", 3, [
      ["Al consell d’alcaldes.", "Aquest òrgan informa i presenta propostes en els termes de la llei."],
      ["A la gerència en l’exercici ordinari de les seves funcions.", "Gerència exerceix funcions executives i no assumeix per això aquestes atribucions."],
      ["A la comissió especial de comptes.", "La comissió exerceix funcions relacionades amb els comptes."],
      ["A la presidència.", "Representar el consell i convocar i presidir les sessions són atribucions de la presidència."]
    ], [ref("comarca", "Article 13.1.a–b", "#a13")]),
  mc("G03-03", [3], "mitjana_alta", "Designació dels consellers comarcals",
    "Hi ha hagut eleccions municipals. Com es designen els consellers comarcals un cop repartits els llocs entre candidatures?", 1, [
      ["Per elecció directa en una segona votació de tota la comarca.", "La llei pren com a punt de partida les eleccions municipals i regula una designació posterior."],
      ["Les candidatures que han rebut llocs designen els seus representants entre els regidors i regidores dels municipis de la comarca, d’acord amb la llei.", "El repartiment de llocs es fa abans de la designació de les persones que els ocuparan."],
      ["El consell d’alcaldes designa tots els consellers entre els seus membres.", "La pertinença al consell d’alcaldes és diferent de la designació de consellers."],
      ["La presidència comarcal nomena els membres del ple a proposta de gerència.", "La designació està vinculada a les candidatures que han obtingut llocs."]
    ], [ref("comarca", "Articles 20 i 21", "#a21")]),
  mc("G04-01", [4], "mitjana", "Taxes, impostos i contribucions",
    "Un ajuntament exigeix un tribut per l’ús privatiu del domini públic municipal. De quin tipus de recurs es tracta?", 2, [
      ["D’un impost.", "L’impost no té com a fet imposable l’ús privatiu específic del bé públic."],
      ["D’una contribució especial.", "La contribució especial es vincula al benefici o a l’augment de valor per obres o serveis públics."],
      ["D’una taxa.", "L’ús privatiu o l’aprofitament especial del domini públic local és un supòsit de taxa."],
      ["D’un preu públic per serveis municipals.", "El preu públic es vincula a serveis o activitats en condicions diferents de la taxa per domini públic."]
    ], [ref("hisenda", "Articles 20.1.A, 28 i 41", "#a20")]),
  mc("G04-02", [4], "mitjana_alta", "Exposició pública del pressupost",
    "El ple ja ha aprovat inicialment el pressupost general d’un ens local. Què correspon fer a continuació segons la normativa d’hisendes locals?", 0, [
      ["Exposar-lo al públic amb anunci oficial perquè es pugui examinar i presentar-hi reclamacions.", "L’article 169 preveu l’exposició pública entre l’aprovació inicial i la definitiva."],
      ["Considerar-lo definitivament aprovat i començar l’execució sense exposició.", "L’aprovació inicial obre el tràmit d’exposició i reclamacions."],
      ["Demanar a cada comissió informativa que voti per separat l’aprovació definitiva.", "El procediment legal preveu exposició i, si escau, resolució de les reclamacions."],
      ["Enviar-lo al Tribunal de Comptes perquè faci l’aprovació definitiva.", "El Tribunal de Comptes no aprova el pressupost de l’ens local."]
    ], [ref("hisenda", "Article 169.1 i 169.3", "#a169")]),
  mc("G04-03", [4, 5], "mitjana_alta", "Diferència entre ingressos i crèdits",
    "Quina lectura és correcta quan es compara l’estat d’ingressos amb l’estat de despeses del pressupost d’una entitat local?", 3, [
      ["Tots dos expressen exclusivament cobraments i pagaments ja efectuats.", "El pressupost anticipa l’exercici. Els cobraments i pagaments efectius pertanyen a l’execució."],
      ["Els ingressos fixen un límit de drets que es poden liquidar i les despeses només orienten.", "En el pressupost local els drets són previsions i els crèdits de despesa tenen naturalesa limitativa."],
      ["Cada previsió d’ingrés queda vinculada a qualsevol crèdit sense cap excepció.", "L’article 165 regula l’afectació dels ingressos amb caràcter general i distingeix els específicament afectats."],
      ["Els ingressos expressen previsions de drets a liquidar i les despeses inclouen els crèdits necessaris per atendre obligacions.", "L’article 165 diferencia els drets estimats dels crèdits per a les obligacions."]
    ], [ref("hisenda", "Articles 162 i 165", "#a165")]),
  mc("G05-01", [5], "mitjana", "Fases de l’execució de la despesa",
    "Quina seqüència correspon a les fases legals de gestió d’una despesa local, quan es tramiten separadament?", 1, [
      ["Disposició, autorització, ordenació del pagament i reconeixement de l’obligació.", "L’autorització precedeix el compromís i l’obligació ha d’estar reconeguda abans d’ordenar el pagament."],
      ["Autorització, disposició o compromís, reconeixement de l’obligació i ordenació del pagament.", "És l’ordre establert a l’article 184. La llei permet acumular fases en un mateix acte."],
      ["Reconeixement de l’obligació, autorització, disposició i ordenació del pagament.", "El reconeixement de l’obligació se situa després del compromís de despesa."],
      ["Autorització, pagament material, disposició i reconeixement de l’obligació.", "L’ordenació del pagament pertany a l’última fase de la seqüència de l’article 184."]
    ], [ref("hisenda", "Article 184", "#a184")]),
  mc("G05-02", [5, 57], "alta", "Acreditació de la prestació abans del pagament",
    "L’ens local ha compromès vàlidament una despesa de dinamització, però encara no s’ha acreditat que el servei s’hagi prestat. Què exigeix la normativa abans d’expedir l’ordre de pagament?", 2, [
      ["Que el prestador hagi enviat el seu número de compte.", "Les dades bancàries no acrediten la prestació ni el dret del creditor."],
      ["Que el compromís consti en un registre de contractes, com a requisit suficient.", "El compromís i l’acreditació posterior compleixen funcions diferents."],
      ["Acreditar documentalment la realització de la prestació o el dret del creditor d’acord amb l’acord aplicable.", "L’article 189.1 exigeix aquesta acreditació abans d’expedir l’ordre de pagament."],
      ["Retenir crèdit de nou un cop fet el pagament.", "La disponibilitat pressupostària no substitueix l’acreditació prèvia."]
    ], [ref("hisenda", "Article 189.1", "#a189")]),
  mc("G05-03", [5, 4], "mitjana_alta", "Caràcter limitatiu dels crèdits",
    "Un servei vol adquirir un compromís ordinari superior al crèdit de despesa autoritzat. Quin criteri ha d’aplicar abans d’adquirir-lo?", 0, [
      ["Comprovar el crèdit disponible i, si cal, tramitar abans la modificació procedent.", "La regla general prohibeix adquirir compromisos de despesa per sobre dels crèdits autoritzats."],
      ["Comprometre tota la despesa si l’entitat preveu més ingressos dels pressupostats.", "La previsió de més ingressos no modifica per si sola el crèdit autoritzat."],
      ["Comprometre la despesa i regularitzar-la quan s’ordeni el pagament.", "El límit condiciona l’adquisició del compromís, amb independència del moment del pagament."],
      ["Repartir la factura en dues línies comptables sense canviar el crèdit disponible.", "Canviar la presentació comptable no amplia la disponibilitat de crèdit."]
    ], [ref("hisenda", "Article 173.5", "#a173")]),
  mc("G06-01", [6], "mitjana", "Classes de personal",
    "Quina opció recull les quatre classes bàsiques d’empleats públics de l’article 8 del TREBEP?", 3, [
      ["Personal funcionari de carrera, personal directiu, laboral i eventual.", "Aquesta llista omet el personal funcionari interí i hi incorpora el personal directiu."],
      ["Personal funcionari de carrera, contractistes, laboral i eventual.", "Els contractistes no formen una de les quatre classes del precepte."],
      ["Personal funcionari de carrera, interí, estatutari i laboral.", "Aquesta llista omet el personal eventual."],
      ["Personal funcionari de carrera, funcionari interí, laboral i eventual.", "Són les quatre classes enumerades pel TREBEP. El personal laboral pot tenir diferents modalitats."]
    ], [ref("trebep", "Article 8", "#a8")]),
  mc("G06-02", [6], "mitjana_alta", "Adquisició de la condició de funcionari",
    "Una persona ha superat la selecció i ja s’ha publicat el seu nomenament com a funcionària de carrera. Quina afirmació és correcta?", 1, [
      ["Ja ha completat tots els requisits des del dia de la publicació.", "La publicació del nomenament és només un dels requisits acumulatius."],
      ["També ha de fer l’acte d’acatament i prendre possessió dins del termini establert.", "Són els requisits que segueixen el nomenament en la seqüència de l’article 62."],
      ["Ha de formalitzar un contracte laboral després de qualsevol nomenament.", "La relació funcionarial de carrera no s’adquireix mitjançant un contracte laboral."],
      ["Pot ajornar indefinidament la presa de possessió.", "La presa de possessió s’ha de fer en el termini establert."]
    ], [ref("trebep", "Article 62.1", "#a62")]),
  mc("G06-03", [6], "mitjana", "Suspensió i pèrdua de la condició",
    "Quina mesura comporta la pèrdua de la condició de funcionari de carrera segons l’article 63 del TREBEP?", 2, [
      ["La suspensió provisional mentre es tramita un expedient.", "La suspensió provisional no extingeix per si sola la condició funcionarial."],
      ["El trasllat a un altre servei.", "El trasllat modifica el lloc de treball."],
      ["La sanció disciplinària ferma de separació del servei.", "La separació del servei és causa legal de pèrdua quan la sanció és ferma."],
      ["L’excedència voluntària concedida.", "L’excedència és una situació administrativa i no s’inclou entre les causes de pèrdua de l’article 63."]
    ], [ref("trebep", "Article 63.d", "#a63")]),
  mc("G07-01", [7], "mitjana_alta", "Segon lloc al sector públic",
    "Una empleada pública vol assumir un segon lloc retribuït en una altra administració. Quin és el punt de partida legal?", 1, [
      ["És suficient comprovar que els horaris no se superposen.", "La manca de solapament no determina si hi ha una excepció legal al règim general."],
      ["El segon lloc està subjecte a la regla general d’incompatibilitat i només és possible en els supòsits i amb les condicions previstos.", "L’article 1 estableix la dedicació a un sol lloc i la llei regula supòsits excepcionals de compatibilitat."],
      ["L’acceptació és automàtica perquè són administracions diferents.", "L’àmbit del sector públic compta amb independència que hi hagi un ocupador diferent."],
      ["La compatibilitat depèn únicament de si el segon lloc es retribueix menys que el primer.", "La retribució és només un dels possibles elements a apreciar en el règim aplicable."]
    ], [ref("incompatibilitats", "Articles 1 i 3", "#aprimero")]),
  mc("G07-02", [7], "mitjana_alta", "Autorització d’activitats privades",
    "Un empleat públic vol començar una activitat professional privada subjecta al règim general de compatibilitat i que no figura entre les activitats exceptuades. Què ha de fer?", 3, [
      ["Comunicar-ho un cop iniciada, sempre que l’activitat es faci fora de la jornada.", "L’article 14 exigeix reconeixement previ quan l’activitat hi està subjecta."],
      ["Sol·licitar només una reducció de jornada.", "La jornada i el reconeixement de compatibilitat són qüestions diferents."],
      ["Obtenir únicament el vistiplau informal del responsable immediat.", "Un vistiplau informal no equival al reconeixement de l’òrgan competent."],
      ["Sol·licitar el reconeixement previ de compatibilitat.", "Abans d’exercir l’activitat cal obtenir el reconeixement previst per l’article 14."]
    ], [ref("incompatibilitats", "Article 14", "#acatorce")]),
  mc("G07-03", [7], "alta", "Activitat privada i conflicte funcional",
    "Una tècnica municipal intervé en un expedient i una de les parts vol contractar-la privadament per assessorar-la sobre aquell mateix assumpte. Quin criteri és aplicable?", 0, [
      ["L’activitat privada en un assumpte en què intervé en el càrrec està prohibida.", "L’article 12.1.a estableix una incompatibilitat específica per a aquests assumptes."],
      ["Es pot reconèixer la compatibilitat si l’assessorament és fora de l’horari municipal.", "L’absència de solapament horari no elimina la prohibició vinculada a l’assumpte."],
      ["L’assessorament és possible si el pagament prové d’una entitat privada.", "Aquí la incompatibilitat deriva de la intervenció en el mateix assumpte."],
      ["La decisió depèn exclusivament del complement salarial que percebi la tècnica.", "L’article 12.1.a prohibeix aquest supòsit per la connexió amb la feina pública."]
    ], [ref("incompatibilitats", "Article 12.1.a", "#adoce")]),
  mc("G08-01", [8], "mitjana", "Motiu de la sol·licitud d’accés",
    "Una persona adulta demana un informe públic i no explica per què el vol. Es pot denegar l’accés només per manca de motivació de la sol·licitud?", 2, [
      ["Sí, si la persona no forma part d’una entitat inscrita.", "El dret es pot exercir a títol individual."],
      ["Sí, si el document no estava publicat al portal.", "La publicitat activa i el dret d’accés són vies diferenciades."],
      ["No. Exercir el dret d’accés no exigeix motivació ni interès personal.", "La Llei 19/2014 elimina aquest requisit. Es poden valorar els límits legals que concorrin."],
      ["Només si la persona ja era interessada en l’expedient.", "Aquesta no és una condició general del dret d’accés a la informació pública."]
    ], [ref("transparencia", "Article 18.1–2", "#a18")]),
  mc("G08-02", [8, 9], "mitjana_alta", "Accés parcial a un informe",
    "S’ha establert que un límit legal protegeix només un annex separable d’un informe. La part restant continua sent comprensible. Quina resolució encaixa millor amb la llei?", 0, [
      ["Donar accés a la resta i motivar la restricció en allò que queda protegit.", "L’article 25 preveu l’accés parcial quan el límit només afecta part de la informació."],
      ["Denegar tot l’informe perquè és un únic document administratiu.", "La unitat documental no impedeix donar accés parcial."],
      ["Lliurar també l’annex per preservar el caràcter íntegre de l’informe.", "La necessitat d’integritat no anul·la per si sola un límit aplicable."],
      ["Arxivar la petició i esperar que se’n presenti una de nova sense annex.", "Si el límit és parcial, l’Administració ha d’examinar la possibilitat d’accés a la resta."]
    ], [ref("transparencia", "Articles 20.3 i 25", "#a25")]),
  mc("G08-03", [8], "mitjana_alta", "Interpretació dels límits d’accés",
    "Un informe és delicat per a la imatge del servei. Què cal per aplicar un límit d’accés?", 1, [
      ["Una recomanació genèrica del servei que el va redactar.", "La recomanació no identifica cap límit legal ni justifica aplicar-lo."],
      ["Un límit previst legalment, aplicat de manera restrictiva i motivada segons les circumstàncies.", "Els articles 20 i 22 exigeixen base legal, motivació i proporcionalitat."],
      ["Que una instrucció interna inclogui tots els informes del mateix tipus.", "Una instrucció interna no pot ampliar els límits legals per analogia."],
      ["Que la informació encara no hagi aparegut al portal de transparència.", "L’absència al portal no és una causa general de denegació."]
    ], [ref("transparencia", "Articles 20 i 22", "#a20")]),
  mc("G09-01", [9], "mitjana_alta", "Dades necessàries per a la finalitat",
    "El formulari d’inscripció a una reunió veïnal demana dades de salut que no es necessiten per organitzar-la. Quin principi obliga primer a revisar aquesta recollida?", 3, [
      ["La portabilitat.", "La portabilitat és un dret amb requisits propis, no la regla que limita els camps a recollir."],
      ["L’exactitud de les dades.", "L’exactitud obliga a mantenir dades correctes, però la qüestió és si cal recollir-les."],
      ["La limitació del termini de conservació.", "El termini de conservació no resol si les dades eren necessàries des del principi."],
      ["La minimització de dades.", "Només s’han de recollir dades adequades, pertinents i limitades al necessari per a la finalitat."]
    ], [ref("rgpd", "Article 5.1.c")]),
  mc("G09-02", [9], "alta", "Base jurídica d’una missió pública",
    "Un ajuntament tracta dades estrictament necessàries per a una missió d’interès públic que li atribueix una llei. Quina base jurídica del RGPD correspon a aquest supòsit?", 0, [
      ["La necessitat de complir una missió d’interès públic o d’exercir poders públics.", "És la base de l’article 6.1.e i el seu fonament s’ha d’establir en el dret aplicable, segons l’article 6.3."],
      ["L’interès legítim de l’ajuntament en exercir les seves funcions.", "L’article 6.1.f exclou aquesta base en el tractament que fan les autoritats públiques en exercici de les seves funcions."],
      ["El consentiment implícit derivat de viure al municipi.", "La residència no constitueix una manifestació vàlida de consentiment."],
      ["L’execució d’un contracte amb totes les persones empadronades.", "L’empadronament no formalitza un contracte amb l’ajuntament."]
    ], [ref("rgpd", "Articles 6.1.e, 6.1.f i 6.3")]),
  mc("G09-03", [9, 57], "mitjana_alta", "Responsable i encarregat del tractament",
    "Un consell comarcal fixa les finalitats i els mitjans essencials d’un tractament. Un proveïdor s’encarrega de l’allotjament de les dades seguint les seves instruccions. Quins papers els corresponen?", 1, [
      ["El proveïdor és el responsable perquè allotja les dades i el consell n’és l’encarregat.", "L’allotjament físic no determina qui decideix la finalitat i els mitjans essencials."],
      ["El consell n’és el responsable i el proveïdor, l’encarregat si tracta les dades per compte seu.", "La distinció depèn de qui determina el tractament i de qui l’executa per compte del responsable."],
      ["Tots dos són necessàriament corresponsables perquè intervenen en el tractament.", "Per a la corresponsabilitat cal determinar conjuntament les finalitats i els mitjans."],
      ["El proveïdor actua com a simple destinatari i queda exclòs del contracte d’encàrrec.", "Quan tracta dades per compte del responsable, la relació s’ha de regular en els termes de l’article 28."]
    ], [ref("rgpd", "Articles 4.7–8, 26 i 28")]),
  mc("G10-01", [10], "mitjana_alta", "Publicació en processos selectius",
    "En un procés de selecció, la convocatòria ha indicat el mitjà de les publicacions successives. On s’ha de publicar la llista d’admesos perquè la publicació sigui vàlida?", 2, [
      ["En qualsevol mitjà de difusió si té més lectors.", "El volum d’audiència no substitueix el mitjà designat."],
      ["Al correu electrònic de les persones que el van facilitar.", "Els avisos personals no substitueixen la publicació que regula l’article 45.1.b."],
      ["Al mitjà que indica la convocatòria.", "La llei exigeix que la convocatòria designi el mitjà i priva de validesa les publicacions en altres llocs."],
      ["A l’espai que proposi el tribunal després d’aprovar la llista, sense atendre la convocatòria.", "L’article 45.1.b vincula les publicacions successives al mitjà anunciat."]
    ], [ref("procediment", "Article 45.1.b", "#a45")]),
  mc("G10-02", [10], "alta", "Omissió total del procediment",
    "Una administració dicta un acte prescindint totalment i absolutament del procediment legalment establert. Com qualifica la llei aquest vici?", 3, [
      ["Com una irregularitat sense efectes si l’acte es publica.", "Publicar l’acte no resol l’omissió total del procediment."],
      ["Com una causa ordinària d’anul·labilitat que es pot convalidar en qualsevol cas.", "L’omissió total és una causa específica de nul·litat de ple dret."],
      ["Com un error material que es pot rectificar amb una diligència.", "L’error material és de naturalesa diferent de la supressió del procediment."],
      ["Com a nul·litat de ple dret.", "L’article 47.1.e identifica expressament el supòsit."]
    ], [ref("procediment", "Articles 47.1.e i 52", "#a47")]),
  mc("G10-03", [10, 11], "mitjana_alta", "Resolució després d’un silenci estimatori",
    "En un procediment a sol·licitud de la persona interessada s’ha produït un silenci estimatori. Quin sentit pot tenir la resolució expressa posterior en el mateix procediment?", 1, [
      ["Desestimatori si es dicta abans que es presenti un recurs.", "L’absència de recurs no autoritza una resolució contrària al silenci positiu."],
      ["Només confirmatori del sentit estimatori.", "L’article 24.3.a limita la resolució expressa posterior en aquest sentit."],
      ["Qualsevol sentit, perquè el silenci només obre la via de recurs.", "Aquesta descripció es correspon amb l’efecte procedimental del silenci desestimatori, no de l’estimatori."],
      ["Desestimatori quan s’hagi publicat un avís de retard.", "Un avís de retard no modifica el sentit del silenci legalment produït."]
    ], [ref("procediment", "Article 24.2 i 24.3.a", "#a24")]),
  mc("G11-01", [11], "mitjana_alta", "Venciment en dia inhàbil",
    "Un termini administratiu venç en diumenge i l’endemà és hàbil en tots dos calendaris aplicables. Quin és l’últim dia per actuar?", 0, [
      ["El dilluns següent.", "Quan l’últim dia és inhàbil, el termini es prorroga fins al primer dia hàbil següent."],
      ["El divendres anterior.", "La regla prorroga el termini, en lloc d’avançar el venciment."],
      ["El diumenge, perquè el registre electrònic és permanent.", "La disponibilitat del registre no converteix en hàbil el dia de venciment."],
      ["El dimarts, perquè sempre calen dos dies hàbils després d’un diumenge.", "La pròrroga arriba al primer dia hàbil següent."]
    ], [ref("procediment", "Article 30.5", "#a30")]),
  mc("G11-02", [11], "mitjana_alta", "Recurs d’alçada o reposició",
    "Una resolució recurrible no posa fi a la via administrativa i l’òrgan que l’ha dictada té superior jeràrquic. Quin recurs ordinari correspon?", 3, [
      ["Reposició potestativa davant del mateix òrgan.", "La reposició ordinària correspon als actes que posen fi a la via administrativa."],
      ["Recurs extraordinari de revisió en qualsevol cas de discrepància.", "Aquest recurs exigeix unes causes extraordinàries taxades."],
      ["Recurs contenciós directe, sense tenir en compte la via administrativa.", "En aquest supòsit correspon l’alçada per continuar la via administrativa."],
      ["Recurs d’alçada que resol el superior jeràrquic.", "L’alçada es pot presentar davant l’òrgan que ha dictat l’acte o davant del competent per resoldre’l."]
    ], [ref("procediment", "Articles 121 i 123", "#a121")]),
  mc("G11-03", [11], "alta", "Reposició i via contenciosa",
    "Davant d’un acte ordinari que posa fi a la via administrativa, una persona opta per interposar reposició potestativa. Quan pot interposar el contenciós contra aquell acte?", 2, [
      ["Immediatament, amb tots dos recursos pendents alhora.", "La llei obliga a esperar la resolució expressa o la desestimació presumpta de la reposició."],
      ["Únicament després d’un recurs d’alçada addicional.", "L’acte ja posava fi a la via administrativa."],
      ["Un cop la reposició s’hagi resolt expressament o sigui presumptament desestimada.", "És la regla de l’article 123.2 quan s’ha optat per la reposició."],
      ["Només si l’Administració estima la reposició.", "La possibilitat d’acudir al contenciós no depèn d’una estimació prèvia."]
    ], [ref("procediment", "Article 123.1–2", "#a123")]),
  mc("G12-01", [12, 24], "mitjana_alta", "Pla local i pla intern d’igualtat",
    "Un ajuntament revisa, d’una banda, l’accés de la ciutadania als equipaments i, de l’altra, la promoció professional de la seva plantilla. Quin instrument correspon més directament a cada encàrrec?", 1, [
      ["El pla intern en tots dos casos.", "El pla intern se centra en el personal al servei de l’Administració."],
      ["El pla local per a les polítiques amb la ciutadania i el pla intern per a la plantilla.", "Són dos àmbits diferenciats, coherents amb les funcions que recull l’article 6."],
      ["El pla local en tots dos casos perquè la plantilla forma part del municipi.", "La relació laboral o funcionarial dona lloc a un instrument intern específic."],
      ["El pla intern per als equipaments i el pla local per a la promoció de la plantilla.", "Aquest plantejament intercanvia els destinataris principals dels instruments."]
    ], [ref("igualtatEfectiva", "Articles 6.1.f–g i 15", "#a6"), ref("politiquesGenere", "Plans locals i plans interns d’igualtat")]),
  mc("G12-02", [12, 24], "mitjana", "Transversalitat de gènere",
    "L’ajuntament vol aplicar la transversalitat de gènere a la política d’esports. Quina actuació exemplifica aquest principi?", 3, [
      ["Traslladar totes les decisions del servei d’esports a la regidoria d’igualtat.", "El servei que dissenya la política també ha d’incorporar-hi la perspectiva de gènere."],
      ["Organitzar una jornada anual sense revisar l’ús habitual dels equipaments.", "Una acció puntual té un abast més limitat que aplicar la perspectiva al conjunt de la política."],
      ["Mesurar només el total de persones inscrites després d’aprovar les activitats.", "L’indicador agregat no permet distingir barreres ni incorporar-les al disseny."],
      ["Analitzar les barreres d’accés i incorporar la perspectiva de gènere al disseny, l’execució i l’avaluació.", "El principi transversal s’aplica a totes les fases de la política pública."]
    ], [ref("igualtatEfectiva", "Article 3, principi primer", "#a3")]),
  mc("G12-03", [12, 24, 52], "alta", "Avaluació d’un pla local d’igualtat",
    "Un pla local vol reduir una bretxa de participació entre dones i homes en activitats esportives. Quina mesura observa millor el resultat?", 0, [
      ["Comparar la bretxa abans i després, amb el mateix indicador i denominadors explícits.", "L’indicador observa el canvi perseguit. Atribuir-lo al pla requereix una anàlisi addicional."],
      ["Comptar les reunions celebrades per redactar el pla.", "És un indicador de procés, no de la bretxa de participació."],
      ["Sumar totes les inscripcions sense distingir entre grups.", "El total pot créixer tot i mantenir-se o ampliar-se la bretxa."],
      ["Comparar el pressupost inicial amb la despesa final de la campanya.", "L’execució pressupostària aporta informació sobre recursos, no sobre l’evolució de la bretxa."]
    ], [ref("igualtatEfectiva", "Article 6.1.g", "#a6"), ref("politiquesGenere", "Diagnosi i avaluació de plans locals")])
];
