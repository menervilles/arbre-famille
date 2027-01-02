// Adresse de la page : #famille, puis -vue, puis /personne. Exemples : #line, #stephane-liste, #stephane/reine-menerville.
// Dans le récit, le chapitre vient avant : #stephane-recit/1848, #stephane-recit/1848/reine-menerville.
// Chaque fiche, vue ou famille ouverte s'ajoute à l'historique : le bouton Retour repasse par elles.
import { regrouper } from './dom.js';
import { personnes, racines } from './donnees.js';
import { etat } from './etat.js';
import { anneeDe, simplifier } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./etat.js').Vue} Vue */
/** Ce que l'adresse ne dit pas : la branche, si la personne est dans plusieurs, et la fiche ouverte ou non. @typedef {{ id: number, feuille: boolean }} Trace */

/** Sans suite dans l'adresse, c'est l'éventail. @type {Vue[]} */
export const VUES = ['arbre', 'fan', 'carte', 'recit', 'liste'];

export const TITRE = 'Nos arbres généalogiques';

/** Noms d'adresse d'une famille, refaits si ses données changent. @type {WeakMap<Personne[], Map<string, Personne>>} */
const nomsConnus = new WeakMap();

/** @param {Personne} p */
const nomSimple = (p) => simplifier(p.nom).replaceAll(' ', '-');

/** Un nom par personne : « reine-menerville », et « michel-robin-1634 » pour des homonymes. @param {string} famille */
export function nomsDe(famille) {
  const liste = personnes[famille];
  const connus = nomsConnus.get(liste);
  if (connus) return connus;
  const uniques = liste.filter((p) => !p.doublon);
  const homonymes = regrouper(uniques, nomSimple);
  /** @type {Map<string, Personne>} */
  const noms = new Map();
  for (const p of uniques) {
    const simple = nomSimple(p);
    const annee = anneeDe(p.fiche.naissance) || anneeDe(p.fiche.deces);
    const seul = homonymes.get(simple).length === 1;
    const debut = seul || !annee ? simple : `${simple}-${annee}`;
    let nom = debut;
    for (let n = 2; noms.has(nom); n++) nom = `${debut}-${n}`;
    noms.set(nom, p);
  }
  nomsConnus.set(liste, noms);
  return noms;
}

/** La personne d'une adresse. Une date corrigée depuis ne casse pas un ancien lien. @param {string} famille @param {string} nom */
export function personneNommee(famille, nom) {
  const noms = nomsDe(famille);
  const simple = nom.replace(/-\d+$/, '');
  return noms.get(nom) ?? [...noms.values()].find((p) => nomSimple(p) === simple);
}

/** @param {string} famille @param {Vue} vue @param {Personne} p */
export function adresseDe(famille, vue, p) {
  const suite = vue === 'fan' ? '' : `-${vue}`;
  const nom = p.generation
    ? [...nomsDe(famille)].find(([, { fiche }]) => fiche === p.fiche)?.[0]
    : '';
  const chapitre = vue === 'recit' && etat.chapitre ? `/${etat.chapitre}` : '';
  return `#${famille}${suite}${chapitre}${nom ? `/${nom}` : ''}`;
}

/**
 * Page d'aperçu d'une fiche : WhatsApp ne lit pas la suite d'une adresse après « # ». Ces pages sont faites par apercus.mjs.
 * @param {string} famille @param {Personne} p
 */
export const pageDe = (famille, p) =>
  `p/${famille}/${[...nomsDe(famille)].find(([, { fiche }]) => fiche === p.fiche)[0]}.html`;

/** Page d'aperçu du lien entre deux ancêtres, qui mène à #stephane-lien/firmin-saint-auret/louise-saint-auret. @param {string} famille @param {Personne} a @param {Personne} b */
export function adresseDuLien(famille, a, b) {
  const nom = (/** @type {Personne} */ p) =>
    [...nomsDe(famille)].find(([, { fiche }]) => fiche === p.fiche)[0];
  return `p/${famille}/lien.html#${nom(a)}/${nom(b)}`;
}

/** Accorde l'adresse avec ce qui est affiché. @param {{ remplacer?: boolean }} [options] remplacer : sans étape de plus dans l'historique */
export function ecrireAdresse({ remplacer = false } = {}) {
  const adresse = adresseDe(etat.famille, etat.vue, etat.choisie);
  /** @type {Trace} */
  const trace = { id: etat.choisie.id, feuille: Boolean(etat.feuille) };
  try {
    if (remplacer || adresse === location.hash) history.replaceState(trace, '', adresse);
    else history.pushState(trace, '', adresse);
  } catch {
    // Trop de changements en quelques secondes : certains navigateurs refusent, la page marche quand même
  }
  nommerPage();
}

/** Le titre nomme la personne : il sert dans l'historique du navigateur et dans les favoris. */
export function nommerPage() {
  document.title = etat.choisie.generation ? `${etat.choisie.nom}, ${TITRE}` : TITRE;
}

/** Ce que l'adresse demande d'afficher. Une adresse inconnue mène au départ. @param {Trace | null} [trace] */
export function lireAdresse(trace) {
  const [debut, ...restes] = location.hash.slice(1).split('/');
  const chapitre = /^\d{4}$/.test(restes[0]) ? restes.shift() : '';
  const [nom] = restes;
  const [demandee, suite] = debut.split('-');
  const famille = racines[demandee] ? demandee : 'line';
  const vue = racines[demandee] && VUES.includes(/** @type {any} */ (suite)) ? suite : 'fan';
  const nommee = (racines[demandee] && nom && personneNommee(famille, nom)) || racines[famille];
  const retenue = personnes[famille][trace?.id];
  const personne = retenue?.fiche === nommee.fiche ? retenue : nommee;
  const autre = suite === 'lien' && restes[1] ? personneNommee(famille, restes[1]) : undefined;
  return { famille, vue: /** @type {Vue} */ (vue), personne, chapitre, autre };
}
