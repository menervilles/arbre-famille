// Chargement des données, et passage des fiches du JSON aux personnes affichées.
// famille.json est le seul fichier à modifier pour compléter l'arbre (voir README.md).
// arbre.json en est une version allégée, sans histoires ni sources, pour afficher l'arbre tout de suite.
import { etat } from './etat.js';
import { allegerFamille } from './preuve.js';

/**
 * Une fiche, telle qu'elle est écrite dans famille.json (champs décrits dans README.md).
 * @typedef {object} Fiche
 * @property {string} [nom]
 * @property {string} [usage]
 * @property {'M' | 'F' | '?'} [sexe]
 * @property {string} [naissance]
 * @property {string} [lieuNaissance]
 * @property {string} [deces]
 * @property {string} [lieuDeces]
 * @property {string} [metier]
 * @property {{ date: string, lieu: string, avec: string }[]} [mariages]
 * @property {string} [note]
 * @property {{ image: string, legende: string, credit: string, url?: string }} [portrait]
 * @property {import('./preuve.js').Source[]} [sources]
 * @property {{ titre: string, texte: string, piste?: boolean, liens?: { titre: string, url: string }[] }[]} [histoire]
 * @property {string} [id]
 * @property {string} [voir]
 * @property {string} [fratrie] sa fratrie dans fratries.json
 * @property {boolean} [suite]
 * @property {boolean} [masque]
 * @property {boolean} [inconnu]
 * @property {boolean | string} [hypothese]
 * @property {Fiche[]} [parents]
 * @property {number} [nh] nombre d'histoires (arbre.json seulement)
 * @property {string} [pv] niveau de preuve (arbre.json seulement)
 * @property {string} [ev] événements dont l'acte a été vu (arbre.json seulement)
 */

/** @typedef {{ arbre: Fiche, notes?: string }} Famille */

/**
 * Un enfant d'une fratrie : un ancêtre (`voir`), ou une fiche sans parents.
 * `demi` : l'enfant n'a qu'un parent commun avec les autres, et son autre parent est `avec`.
 * @typedef {Fiche & { demi?: { par: 'pere' | 'mere', avec: string } }} EnfantFratrie
 */

/** @typedef {{ pere?: string, mere?: string, recherche?: { complete: boolean, texte: string }, enfants: EnfantFratrie[] }} Fratrie */

/**
 * Une personne affichée. Un ancêtre présent dans deux branches donne deux personnes, avec la même fiche.
 * @typedef {object} Personne
 * @property {number} id rang dans la liste de la famille
 * @property {Fiche} fiche
 * @property {string} nom
 * @property {string} usage prénom d'usage, ou ''
 * @property {string[]} lignes résumé : naissance, décès, métier…
 * @property {boolean} incertaine case en pointillés : à trouver, ou non prouvée
 * @property {number} histoires nombre d'histoires à lire
 * @property {boolean} doublon déjà affichée dans une autre branche
 * @property {boolean} parentsAilleurs doublon dont les parents sont affichés dans l'autre branche
 * @property {Personne[]} parents
 * @property {Personne | null} enfant enfant dans la lignée, null au départ
 * @property {number} generation 0 au départ, 1 pour les parents…
 * @property {number} branche grand-parent dont elle descend, de 0 à 3 : donne sa couleur
 * @property {number} largeur nombre de cases tout en haut de sa branche
 * @property {number} [annee] année de naissance, parfois estimée (carte)
 * @property {number} [x] place dans la vue arbre
 * @property {number} [y] place dans la vue arbre
 * @property {Secteur} [secteur] place dans l'éventail
 * @property {SVGTextElement | null} [texte] nom dans l'éventail
 * @property {SVGPathElement | null} [etoile] étoile dans l'éventail
 */

/**
 * Case de l'éventail : deux rayons, et deux angles en degrés (180 à gauche, 0 à droite).
 * @typedef {{ r0: number, r1: number, t0: number, t1: number }} Secteur
 */

/** Personne de départ de chaque famille. @type {Record<string, Personne>} */
export const racines = {};
/** Toutes les personnes de chaque famille. @type {Record<string, Personne[]>} */
export const personnes = {};
/** Note générale de chaque famille. @type {Record<string, string>} */
export const notes = {};

/** Frères et sœurs, par couple de parents (fratries.json). @type {Record<string, Fratrie>} */
export const fratries = {};

/** Où en sont les histoires et les sources, qui arrivent après l'arbre. */
export const histoires = { enAttente: true, enPanne: false };

/** Chapitres du récit qui nomment une personne, connus une fois le récit chargé (recit.js). @type {{ chapitres: (p: Personne) => { annee: string, titre: string }[] }} */
export const recitDe = { chapitres: () => [] };

/** La grande histoire, qui arrive en dernier (epoque.js). @type {{ vecus: (p: Personne) => import('./vie.js').Evenement[] }} */
export const epoque = { vecus: () => [] };

/** @type {Record<string, Famille>} */
let familles;

export const racine = () => racines[etat.famille];
export const personnesAffichees = () => personnes[etat.famille];

/** Nombre de générations au-dessus du départ. */
export const profondeur = () => Math.max(...personnesAffichees().map((p) => p.generation));

/** La personne choisie et tous ses descendants, jusqu'au départ. */
export function lignee() {
  /** @type {Set<Personne>} */
  const suite = new Set();
  for (let p = etat.choisie; p; p = p.enfant) suite.add(p);
  return suite;
}

/** @param {Response} reponse */
async function lireJson(reponse) {
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  return reponse.json();
}

/** famille.json, avec les histoires et les sources. @returns {Promise<Record<string, Famille>>} */
export const chargerComplet = async () =>
  lireJson(await fetch('famille.json', { cache: 'no-cache' }));

/** Charge l'arbre : arbre.json, demandé dès l'en-tête de la page, ou famille.json s'il manque. */
export async function chargerArbre() {
  try {
    familles = await lireJson(await /** @type {any} */ (window).arbreDemande);
  } catch {
    histoires.enAttente = false;
    familles = await chargerComplet();
  }
  construire();
}

/** Charge les frères et sœurs, utiles seulement une fois l'arbre affiché. Sans eux, le reste marche. */
export async function chargerFratries() {
  try {
    Object.assign(fratries, await lireJson(await fetch('fratries.json', { cache: 'no-cache' })));
  } catch {
    // Connexion coupée : la fiche s'affiche sans les frères et sœurs
  }
}

/** Repart de famille.json, quand arbre.json n'est plus à jour. @param {Record<string, Famille>} completes */
export function remplacer(completes) {
  familles = completes;
  construire();
}

/**
 * Ajoute les histoires et les sources à l'arbre déjà affiché.
 * @param {Record<string, Famille>} completes
 * @returns {boolean} false si arbre.json n'est pas à jour : rien n'est alors ajouté
 */
export function joindreHistoires(completes) {
  const aJour = Object.keys(completes).every(
    (f) => JSON.stringify(allegerFamille(completes[f])) === JSON.stringify(familles[f]),
  );
  if (!aJour) return false;
  const joindre = (/** @type {Fiche} */ legere, /** @type {Fiche} */ complete) => {
    if (complete.histoire) legere.histoire = complete.histoire;
    if (complete.sources) legere.sources = complete.sources;
    legere.parents?.forEach((parent, i) => joindre(parent, complete.parents[i]));
  };
  for (const f in completes) joindre(familles[f].arbre, completes[f].arbre);
  return true;
}

function construire() {
  /** Fiches citées ailleurs par `voir`. @type {Record<string, Fiche>} */
  const parId = {};
  const indexer = (/** @type {Fiche} */ fiche) => {
    if (fiche.id) parId[fiche.id] = fiche;
    fiche.parents?.forEach(indexer);
  };
  for (const [f, { arbre, notes: note }] of Object.entries(familles)) {
    indexer(arbre);
    racines[f] = creerPersonne(arbre, parId);
    notes[f] = note || '';
    personnes[f] = [];
    placer(racines[f], personnes[f]);
  }
}

/**
 * @param {Fiche} fiche
 * @param {Record<string, Fiche>} parId
 * @param {boolean} [doublon]
 * @returns {Personne}
 */
function creerPersonne(fiche, parId, doublon = false) {
  if (fiche.voir) return creerPersonne(parId[fiche.voir], parId, true);
  const parents = fiche.parents ?? [];
  return {
    fiche,
    nom: fiche.nom,
    usage: fiche.usage || '',
    lignes: resumer(fiche),
    incertaine: Boolean(fiche.inconnu || fiche.hypothese),
    histoires: fiche.masque ? 0 : (fiche.histoire?.length ?? fiche.nh ?? 0),
    doublon,
    parentsAilleurs: doublon && parents.length > 0,
    parents: doublon ? [] : parents.map((parent) => creerPersonne(parent, parId)),
    // Complétés par placer()
    id: 0,
    enfant: null,
    generation: 0,
    branche: 0,
    largeur: 1,
  };
}

/** Résumé d'une fiche, ligne par ligne. Rien pour une personne vivante. @param {Fiche} fiche */
function resumer(fiche) {
  if (fiche.inconnu) return ['à trouver'];
  if (fiche.masque) return [];
  const { naissance, lieuNaissance, deces, lieuDeces, hypothese, metier, note } = fiche;
  const ne = fiche.sexe === 'F' ? 'Née' : 'Né';
  const lignes = [];
  if (naissance) lignes.push(`${ne} ${naissance}, ${lieuNaissance || 'lieu ?'}`);
  else lignes.push(lieuNaissance ? `${ne}, ${lieuNaissance}` : `${ne} : lieu ?`);
  if (deces || lieuDeces) lignes.push(`† ${[deces, lieuDeces].filter(Boolean).join(', ')}`);
  if (hypothese) lignes.push(hypothese === true ? 'hypothèse non prouvée' : hypothese);
  if (metier) lignes.push(metier);
  if (note) lignes.push(note);
  return lignes;
}

/**
 * Numérote une personne et ses ancêtres, et donne à chacun sa génération, son enfant et sa branche.
 * @param {Personne} personne
 * @param {Personne[]} liste
 * @param {number} [generation]
 * @param {Personne | null} [enfant]
 * @param {number} [branche]
 */
function placer(personne, liste, generation = 0, enfant = null, branche = 0) {
  Object.assign(personne, { id: liste.length, generation, enfant, branche });
  liste.push(personne);
  personne.parents.forEach((parent, i) => {
    const suite = generation === 1 ? branche * 2 + i : generation === 0 ? i : branche;
    placer(parent, liste, generation + 1, personne, suite);
  });
  personne.largeur = personne.parents.reduce((somme, p) => somme + p.largeur, 0) || 1;
}
