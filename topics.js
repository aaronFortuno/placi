"use strict";

const PLACI_TOPICS = [
  {
    "id": 1,
    "title": "Les Corts Generals: composició, organització i atribucions del Congrés dels Diputats i del Senat. El Defensor del Poble. El Tribunal de Comptes."
  },
  {
    "id": 2,
    "title": "Competències de la Generalitat de Catalunya: exclusives, de desenvolupament legislatiu i executives."
  },
  {
    "id": 3,
    "title": "La comarca: òrgans de representació política i designació; òrgans necessaris i complementaris; organització i competències."
  },
  {
    "id": 4,
    "title": "Recursos de les hisendes locals. Pressupost dels ens locals: estructura i aprovació."
  },
  {
    "id": 5,
    "title": "Pressupost dels ens locals: execució."
  },
  {
    "id": 6,
    "title": "Classes de personal al servei dels ens locals. Adquisició i pèrdua de la condició de funcionari."
  },
  {
    "id": 7,
    "title": "Règim d'incompatibilitats del personal al servei de l'Administració pública."
  },
  {
    "id": 8,
    "title": "Llei 19/2014, de transparència i accés a la informació pública i bon govern: dret d'accés i límits (capítols II i III del títol III)."
  },
  {
    "id": 9,
    "title": "Tractament de dades personals al sector públic: obligacions del tractament."
  },
  {
    "id": 10,
    "title": "Acte administratiu: concepte, classes, elements, motivació i forma; silenci; eficàcia, executivitat, notificació i publicació; invalidesa, nul·litat, anul·labilitat i convalidació."
  },
  {
    "id": 11,
    "title": "Procediment administratiu comú: regulació, còmput de terminis, recursos administratius i via contenciosa."
  },
  {
    "id": 12,
    "title": "Implantació de polítiques d'igualtat de gènere a l'Administració: plans locals d'igualtat de gènere."
  },
  {
    "id": 13,
    "title": "Llei 12/2007, de serveis socials: objecte, estructura i sistema de serveis socials a Catalunya."
  },
  {
    "id": 14,
    "title": "Llei 12/2007: principis rectors i drets d'accés als serveis socials."
  },
  {
    "id": 15,
    "title": "Serveis socials bàsics i especialitzats: funcions, organització i paper dels ens locals."
  },
  {
    "id": 16,
    "title": "Sistema català de serveis socials i perspectiva comunitària."
  },
  {
    "id": 17,
    "title": "Planificació estratègica dels serveis socials a Catalunya 2021-2024: acció comunitària i prevenció."
  },
  {
    "id": 18,
    "title": "Models d'intervenció social: assistencial, preventiu i comunitari."
  },
  {
    "id": 19,
    "title": "Llei 19/2020, d'igualtat de tracte i no-discriminació: objecte i principis."
  },
  {
    "id": 20,
    "title": "Llei 19/2020: concepte de discriminació i àmbits d'aplicació."
  },
  {
    "id": 21,
    "title": "Llei 19/2020: acció positiva i promoció de la igualtat."
  },
  {
    "id": 22,
    "title": "Llei 5/2008 i Llei 17/2020: violència masclista i àmbits d'intervenció."
  },
  {
    "id": 23,
    "title": "Llei 11/2014 LGBTI: objecte, definicions i deure d'intervenció."
  },
  {
    "id": 24,
    "title": "Llei 17/2015 d'igualtat efectiva entre dones i homes: aplicació en l'àmbit local."
  },
  {
    "id": 25,
    "title": "Llei 10/2010, d'acollida de les persones immigrades i retornades a Catalunya: objecte i estructura."
  },
  {
    "id": 26,
    "title": "Principis i estructura del sistema d'acollida a Catalunya."
  },
  {
    "id": 27,
    "title": "Servei de primera acollida: continguts, estructura i accés."
  },
  {
    "id": 28,
    "title": "Decret 150/2014, dels serveis d'acollida: mòduls formatius A, B i C."
  },
  {
    "id": 29,
    "title": "Estratègia catalana d'acollida i inclusió dels infants i joves migrats sols."
  },
  {
    "id": 30,
    "title": "Emancipació i acompanyament a joves extutelats."
  },
  {
    "id": 31,
    "title": "Exclusió social: concepte, àmbits i principals factors."
  },
  {
    "id": 32,
    "title": "Inclusió social: eixos i enfocaments d'intervenció."
  },
  {
    "id": 33,
    "title": "Interseccionalitat i eixos de desigualtat social."
  },
  {
    "id": 34,
    "title": "Elaboració d'una diagnosi social: metodologia, fases i instruments."
  },
  {
    "id": 35,
    "title": "Diagnosi de l'exclusió i la desigualtat a la comarca de l'Anoia."
  },
  {
    "id": 36,
    "title": "Estratègia Anoia Inclusiva: objectius i marc conceptual."
  },
  {
    "id": 37,
    "title": "Reptes estructurals de la inclusió social a l'Anoia."
  },
  {
    "id": 38,
    "title": "Línies estratègiques i principis orientadors de l'Anoia Inclusiva."
  },
  {
    "id": 39,
    "title": "Plans Locals d'Acció Comunitària Inclusiva (PLACI): objecte i finalitat."
  },
  {
    "id": 40,
    "title": "Dimensions del PLACI: estratègica, metodològica i relacional."
  },
  {
    "id": 41,
    "title": "Governança del PLACI: espais institucionals, tècnics i comunitaris."
  },
  {
    "id": 42,
    "title": "Rol dels ETAC: funcions, competències i perfil professional."
  },
  {
    "id": 43,
    "title": "Acció comunitària: concepte, objectius i metodologies."
  },
  {
    "id": 44,
    "title": "Treball en xarxa i transversalitat en polítiques socials."
  },
  {
    "id": 45,
    "title": "Dinamització de grups, xarxes i espais comunitaris."
  },
  {
    "id": 46,
    "title": "Equipaments de proximitat com a espais de cohesió social."
  },
  {
    "id": 47,
    "title": "Rol dels serveis socials bàsics en l'acció comunitària."
  },
  {
    "id": 48,
    "title": "Planificació estratègica en polítiques socials locals."
  },
  {
    "id": 49,
    "title": "Cicle de projecte: diagnosi, disseny, execució i avaluació."
  },
  {
    "id": 50,
    "title": "Teoria del canvi aplicada a projectes socials i comunitaris."
  },
  {
    "id": 51,
    "title": "Avaluació de polítiques públiques: tipus, fases i utilitat."
  },
  {
    "id": 52,
    "title": "Indicadors socials i sistemes de seguiment."
  },
  {
    "id": 53,
    "title": "Coordinació tècnica i treball transversal entre serveis, administracions i agents comunitaris en el marc del PLACI."
  },
  {
    "id": 54,
    "title": "Gestió d'espais tècnics i comunitaris: taules tècniques, xarxes i grups de treball."
  },
  {
    "id": 55,
    "title": "Gestió de subvencions públiques: gestió i justificació tècnica i econòmica."
  },
  {
    "id": 56,
    "title": "Elaboració d'informes tècnics, memòries i avaluació de projectes comunitaris."
  },
  {
    "id": 57,
    "title": "Suport a la contractació pública en projectes comunitaris: contractes menors i documentació tècnica bàsica."
  },
  {
    "id": 58,
    "title": "Mediació comunitària: conceptes bàsics, fases i tipologia de conflictes."
  },
  {
    "id": 59,
    "title": "Estratègies de prevenció i abordatge de conflictes comunitaris en contextos de diversitat i convivència."
  },
  {
    "id": 60,
    "title": "Recursos i circuits de mediació i convivència a la comarca de l'Anoia."
  }
];
