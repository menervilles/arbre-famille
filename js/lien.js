// Fenêtre « Quel lien entre ces deux personnes ? » : on en choisit deux, elle montre le chemin qui les relie.
import { adresseDuLien } from './adresse.js';
import { $, esc, pluriel } from './dom.js';
import { fratries, personnesAffichees } from './donnees.js';
import { etat } from './etat.js';
import { ouvrirFrere } from './fratrie.js';
import { choisir } from './navigation.js';
import { ouvrirFeuille } from './panneau.js';
import {
  chemin,
  couplesCousins,
  cousinages,
  descendantCommun,
  enfantsCommuns,
  estPiste,
  relier,
} from './parente.js';
import {
  couple,
  enBref,
  enumerer,
  explication,
  finir,
  nomDe,
  pas,
  phrase,
} from './parente-mots.js';
import { envoyer } from './partager.js';
import { de } from './personnes.js';
import { carte, trouver } from './recherche.js';

/** @typedef {import('./parente.js').Noeud} Noeud */
/** @typedef {import('./parente.js').Cousinage} Cousinage */

const SUGGESTIONS = 5;

/** Les deux personnes, et celle qu'on est en train de choisir. */
const choix = {
  /** @type {(Noeud | null)[]} */
  personnes: [null, null],
  place: 0,
  /** Cousinage affiché, quand il y en a plusieurs. */
  rang: 0,
  tousLesCouples: false,
};

/** Famille reliée, refaite si les données changent. @type {{ cle: string, liste: object, noeuds: Map<object, Noeud>, couples: ReturnType<typeof couplesCousins> }} */
let famille = { cle: '', liste: null, noeuds: new Map(), couples: [] };
/** Personnes des boutons affichés, par leur numéro. @type {Noeud[]} */
let boutons = [];

function preparer() {
  const liste = personnesAffichees();
  const cle = `${etat.famille} ${Object.keys(fratries).length}`;
  if (famille.cle === cle && famille.liste === liste) return;
  const noeuds = relier(liste, fratries);
  // Jamais un couple dont l'un est vivant : sa vie ne se raconte pas ici
  const couples = couplesCousins(noeuds).filter(({ a, b }) => !a.fiche.masque && !b.fiche.masque);
  famille = { cle, liste, noeuds, couples };
}

// ---------- Morceaux de la fenêtre

/** Bouton d'une personne du schéma. @param {Noeud} noeud @param {string} [lien] par exemple : son fils */
function etape(noeud, lien = '') {
  const petit = lien ? `<small>${esc(lien)}</small>` : '';
  const nom = `${petit}<b>${esc(noeud.fiche.inconnu ? 'À trouver' : nomDe(noeud))}</b>`;
  if (!noeud.personne) return `<span class="et0">${nom}</span>`;
  const choisie = choix.personnes.includes(noeud) ? ' sel' : '';
  return `<button class="et0${choisie}" data-o="${boutons.push(noeud) - 1}">${nom}</button>`;
}

/** Les deux cases du haut. */
const cases = () =>
  choix.personnes
    .map((noeud, i) => {
      const actif = !choixFait() && choix.place === i;
      const nom = noeud ? esc(nomDe(noeud)) : 'Choisir une personne';
      return `<button data-place="${i}" aria-pressed="${actif}"><small>${i ? 'et' : 'Entre'}</small><b>${nom}</b></button>`;
    })
    .join('');

const choixFait = () => choix.place < 0;

/** Ancêtres communs en haut, puis une colonne par personne. @param {Cousinage} cousinage */
function schemaCousins({ communs, versA, versB }) {
  const colonne = (/** @type {Noeud[]} */ vers) =>
    `<ol>${[...vers]
      .reverse()
      .map((noeud) => `<li>${etape(noeud)}</li>`)
      .join('')}</ol>`;
  const haut = `<div class="communs">${communs.map((noeud) => etape(noeud)).join('')}</div>`;
  const colonnes = [versA, versB].filter((vers) => vers.length).map(colonne);
  return `<div class="sch">${haut}<div class="cols n${colonnes.length}">${colonnes.join('')}</div></div>`;
}

/** Chemin par les enfants et les parents, quand il n'y a pas d'ancêtre commun. @param {Noeud[]} etapes */
const schemaChemin = (etapes) =>
  `<div class="sch"><ol class="seul">${etapes
    .map((noeud, i) => `<li>${etape(noeud, i ? pas(etapes[i - 1], noeud) : '')}</li>`)
    .join('')}</ol></div>`;

/** Prévient si un lien du chemin n'est pas prouvé. @param {[Noeud, Noeud][]} liens */
function avertir(liens) {
  const douteux = liens.filter(([x, y]) => estPiste(x, y)).flat();
  if (!douteux.length) return '';
  const cause = douteux.some(({ fiche }) => fiche.inconnu)
    ? 'Ce chemin passe par une personne qui reste à trouver'
    : `${nomDe(douteux.find(({ fiche }) => fiche.hypothese))} est une piste dans l’arbre`;
  return `<p class="doute"><b>Piste</b> ${esc(cause)} : ce lien reste à confirmer.</p>`;
}

/** Couples de voisins d'une suite. @param {Noeud[]} suite @returns {[Noeud, Noeud][]} */
const voisins = (suite) => suite.slice(1).map((noeud, i) => [suite[i], noeud]);

/** Les autres cousinages, à toucher pour les voir. @param {Noeud} a @param {Noeud} b @param {Cousinage[]} tous */
function autres(a, b, tous) {
  if (tous.length < 2) return '';
  const lignes = tous.map(
    (cousinage, i) =>
      `<button data-rang="${i}" aria-pressed="${i === choix.rang}"><b>${esc(enBref(a, b, cousinage))}</b>par ${esc(enumerer(cousinage.communs))}</button>`,
  );
  return `<h3>Ils ont ${tous.length} liens de parenté</h3><div class="aut">${lignes.join('')}</div>`;
}

/** @param {Noeud} a @param {Noeud} b */
function reponse(a, b) {
  const tous = cousinages(a, b);
  const enfants = enfantsCommuns(a, b);
  const ensemble = enfants.length ? couple(a, b) : '';
  const cousinage = tous[choix.rang];
  if (cousinage) {
    const { communs, versA, versB } = cousinage;
    const suites = communs.flatMap((commun) => [
      [...versA, commun],
      [...versB, commun],
    ]);
    const naissances = enfants.length > 1 ? 'des enfants' : 'un enfant';
    const aussi =
      ensemble === 'mari et femme' ? 'sont aussi mari et femme' : `ont eu ${naissances} ensemble`;
    const union = ensemble ? `<p>Ils ${aussi}.</p>` : '';
    return [
      `<p class="ph" role="status">${esc(finir(phrase(a, b, cousinage)))}</p>`,
      `${union}<p>${esc(explication(a, b, cousinage))}</p>`,
      avertir(suites.flatMap(voisins)),
      schemaCousins(cousinage),
      autres(a, b, tous),
    ].join('');
  }
  const etapes = chemin(a, b);
  if (!etapes.length) return '<p class="ph" role="status">Aucun lien connu entre eux.</p>';
  const commun = descendantCommun(a, b);
  const titre = ensemble
    ? `${nomDe(a)} et ${nomDe(b)} sont ${ensemble}`
    : `${nomDe(a)} et ${nomDe(b)} n’ont pas d’ancêtre commun connu`;
  const suite = ensemble
    ? 'Ils n’ont pas d’ancêtre commun connu.'
    : commun
      ? finir(`Mais ils sont tous les deux ancêtres ${de(nomDe(commun))}`)
      : `Il faut ${etapes.length - 1} étape${pluriel(etapes.length - 1)} pour aller de l’un à l’autre.`;
  return `<p class="ph" role="status">${esc(finir(titre))}</p><p>${esc(suite)}</p>${avertir(voisins(etapes))}${schemaChemin(etapes)}`;
}

/** Couples de cousins de la famille, à essayer. */
function suggestions() {
  const { couples } = famille;
  if (!couples.length || choix.personnes.some(Boolean)) return '';
  const montres = choix.tousLesCouples ? couples : couples.slice(0, SUGGESTIONS);
  const lignes = montres.map(
    ({ a, b, cousinage }, i) =>
      `<button data-couple="${i}"><b>${esc(nomDe(a))} et ${esc(nomDe(b))}</b>${couple(a, b)}, et ${esc(enBref(a, b, cousinage))}</button>`,
  );
  const reste = couples.length - montres.length;
  const suite = reste ? `<button class="plus" data-plus>Voir les ${reste} autres</button>` : '';
  return `<h3>${couples.length} couples de cousins dans cette famille</h3><div class="aut">${lignes.join('')}</div>${suite}`;
}

/** Résultats de la recherche, sans la personne déjà choisie. */
function resultats() {
  const demande = $('pq').value.trim();
  if (!demande) return suggestions();
  const trouves = trouver(demande)
    .filter((r) => r.famille === etat.famille && r.histoire === undefined)
    .filter((r) => !choix.personnes.includes(noeudDe(r.personne.id, r.frere?.rang)))
    .slice(0, 30);
  return trouves.length
    ? `<div class="grp">${trouves.map(carte).join('')}</div>`
    : '<p>Personne ne correspond. Essayez un autre nom.</p>';
}

function afficher() {
  preparer();
  boutons = [];
  const [a, b] = choix.personnes;
  const fait = choixFait();
  $('pc').innerHTML = cases();
  $('pq').hidden = fait;
  $('pr').innerHTML = fait ? reponse(a, b) : resultats();
  // Un frère ou une sœur n'a pas sa propre adresse
  $('pp').hidden = !fait || [a, b].some(({ rang }) => rang !== undefined);
}

// ---------- Choix des personnes

/** @param {number} id @param {number} [rang] rang dans la fratrie, pour un frère ou une sœur */
function noeudDe(id, rang) {
  const { fiche } = personnesAffichees()[id];
  return famille.noeuds.get(rang === undefined ? fiche : fratries[fiche.fratrie].enfants[rang]);
}

/** Passe à la personne qui manque, ou au résultat. */
function avancer() {
  choix.place = choix.personnes.indexOf(null);
  choix.rang = 0;
  $('pq').value = '';
  afficher();
  $('pr').scrollTop = 0;
  if (!choixFait() && matchMedia('(pointer:fine)').matches) $('pq').focus();
}

/** Ouvre la fiche d'une personne du schéma. @param {Noeud} noeud */
function ouvrirFiche({ personne, rang }) {
  $('par').close();
  choisir(personne.id, { montrer: true });
  if (rang === undefined) return;
  if (etat.feuille) ouvrirFeuille('plein');
  ouvrirFrere(rang);
}

/** @param {MouseEvent} e */
function cliquer(e) {
  const cible = /** @type {Element} */ (e.target);
  const bouton = (/** @type {string} */ selecteur) =>
    /** @type {HTMLElement | null} */ (cible.closest(selecteur));
  if (cible === $('par') || bouton('#px')) {
    $('par').close();
    return;
  }
  const place = bouton('[data-place]');
  const trouve = bouton('[data-q]');
  const proposition = bouton('[data-couple]');
  const rang = bouton('[data-rang]');
  const personne = bouton('[data-o]');
  if (place) {
    choix.place = Number(place.dataset.place);
    choix.personnes[choix.place] = null;
    $('pq').value = '';
    afficher();
    $('pq').focus();
  } else if (trouve) {
    const [, id, frere] = trouve.dataset.q.split(':');
    choix.personnes[choix.place] = noeudDe(Number(id), frere ? Number(frere) : undefined);
    avancer();
  } else if (proposition) {
    const { a, b } = famille.couples[Number(proposition.dataset.couple)];
    choix.personnes = [a, b];
    avancer();
  } else if (bouton('[data-plus]')) {
    choix.tousLesCouples = true;
    afficher();
  } else if (rang) {
    choix.rang = Number(rang.dataset.rang);
    afficher();
    $('pr').scrollTop = 0;
  } else if (personne) ouvrirFiche(boutons[Number(personne.dataset.o)]);
  else if (bouton('#pp')) partager();
}

function partager() {
  const [a, b] = choix.personnes;
  const adresse = adresseDuLien(etat.famille, a.personne, b.personne);
  envoyer(`Quel lien entre ${nomDe(a)} et ${nomDe(b)} ?`, adresse, $('pm'));
}

/** Ouvre la fenêtre, avec une ou deux personnes déjà choisies. @param {import('./donnees.js').Personne[]} [deja] */
export function ouvrir(deja = []) {
  preparer();
  choix.personnes = [0, 1].map((i) => famille.noeuds.get(deja[i]?.fiche) ?? null);
  choix.tousLesCouples = false;
  $('par').showModal();
  avancer();
}

export function initialiserLien() {
  $('par').addEventListener('click', cliquer);
  $('pq').addEventListener('input', afficher);
  $('par')
    .querySelector('form')
    .addEventListener('submit', (/** @type {SubmitEvent} */ e) => {
      e.preventDefault();
      $('pr').querySelector('[data-q]')?.click();
    });
}
