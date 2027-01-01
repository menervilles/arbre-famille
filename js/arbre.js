// Vue arbre : colonnes sur grand écran, arborescence dépliable sur téléphone.
import { etoile } from './composants.js';
import { teinte } from './couleurs.js';
import { $, esc } from './dom.js';
import { lignee, personnesAffichees, racine } from './donnees.js';
import { etat } from './etat.js';
import { pastille } from './fratrie.js';
import {
  de,
  estATrouver,
  lienAvecEnfant,
  majuscule,
  nomGeneration,
  prenom,
  separerNom,
} from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** En dessous de cette largeur, l'arbre se lit de haut en bas. */
export const LARGEUR_COLONNES = 760;
/** Au-delà de ce nombre de cases, l'arbre est replié au départ sur grand écran. */
const GRAND_ARBRE = 40;
const HAUT = 46; // place du nom des générations

/** Parents visibles d'une personne. @param {Personne} p */
const parentsDeplies = (p) => (etat.repliees.has(p) ? [] : p.parents);

/** Replie les générations lointaines, pour un premier coup d'œil. */
export function replierAuDepart() {
  const etroit = innerWidth < LARGEUR_COLONNES;
  const aReplier = (/** @type {Personne} */ p) =>
    etroit ? p.generation >= 3 : racine().largeur > GRAND_ARBRE && p.generation >= 4;
  etat.repliees = new Set(personnesAffichees().filter((p) => p.parents.length && aReplier(p)));
}

/** Bouton « Tout déplier » ou « Replier ». */
export function toutBasculer() {
  const lointains = personnesAffichees().filter((p) => p.generation >= 4 && p.parents.length);
  etat.repliees = new Set(etat.repliees.size ? [] : lointains);
  dessinerArbre();
}

/** Ouvre ou ferme les parents d'une personne. @param {Personne} p */
export function basculer(p) {
  if (!etat.repliees.delete(p)) etat.repliees.add(p);
  dessinerArbre();
  $('tree').querySelector(`[data-p="${p.id}"]`)?.focus();
}

export function dessinerArbre() {
  const etroit = document.documentElement.clientWidth < LARGEUR_COLONNES;
  $('fil').hidden = etroit || racine().largeur <= GRAND_ARBRE;
  $('fil').innerHTML =
    `<button data-tout>${etat.repliees.size ? 'Tout déplier' : 'Replier'}</button>`;
  if (etroit) dessinerArborescence();
  else dessinerColonnes();
}

/** @param {boolean} ouvert @param {Personne} p */
const nomBascule = (ouvert, p) =>
  `${ouvert ? 'Replier' : 'Déplier'} les parents ${esc(de(prenom(p)))}`;

// ---------- Téléphone

function dessinerArborescence() {
  const arbre = $('tree');
  const surLignee = lignee();

  /** @param {Personne} p @returns {string} */
  const branche = (p) => {
    const ouvert = !etat.repliees.has(p);
    const parents = parentsDeplies(p).map(
      (parent) =>
        `<div class="br${surLignee.has(parent) ? ' on' : ''}" style="--l:${teinte(parent)}">${branche(parent)}</div>`,
    );
    const classes = [
      'li',
      p.incertaine && 'u',
      surLignee.has(p) && 'on',
      p === etat.choisie && 'sel',
    ].filter(Boolean);
    const lien = p.generation ? `<em>${esc(majuscule(lienAvecEnfant(p)))}</em>` : '';
    const texte = estATrouver(p)
      ? '<b>À trouver</b>'
      : `<b>${esc(p.nom)}</b>${p.lignes.map(esc).join('<br>')}`;
    const bascule = p.parents.length
      ? `<button class="tg" data-p="${p.id}" aria-expanded="${ouvert}" aria-label="${nomBascule(ouvert, p)}">${ouvert ? '−' : '+'}</button>`
      : '';
    return `<div class="row"><button class="${classes.join(' ')}" style="--f:${teinte(p)}" data-id="${p.id}"><span>${lien}${texte}</span>${pastille(p)}${etoile(p)}</button>${bascule}</div>${parents.join('')}`;
  };

  arbre.style.cssText = '';
  arbre.className = '';
  arbre.innerHTML = branche(racine());
}

// ---------- Grand écran

function dessinerColonnes() {
  const arbre = $('tree');
  const depart = racine();
  const colonnes = compterColonnes(depart);
  const pas = Math.max(168, Math.min(420, $('scr').clientWidth / colonnes));
  const espace = Math.max(22, pas * 0.14);
  const largeur = pas - espace;
  const hauteur = largeur < 215 ? 76 : 72;
  const lignes = placerCases(depart, pas, hauteur + 8);
  const hauteurTotale = lignes * (hauteur + 8) + HAUT;

  const surLignee = lignee();
  /** @type {string[]} */
  const traits = [];
  /** @type {string[]} */
  const traitsLignee = []; // dessinés en dernier, par-dessus les autres
  /** @type {string[]} */
  const cases = [];
  const dessiner = (/** @type {Personne} */ p) => {
    for (const parent of parentsDeplies(p)) {
      const trace = traceLien(p, parent, largeur, hauteur);
      if (surLignee.has(parent)) {
        traitsLignee.push(
          `<path d="${trace}" stroke="var(--pri)" stroke-width="7"/><path d="${trace}" stroke="var(--sun)" stroke-width="4"/>`,
        );
      } else traits.push(traitSimple(p, parent, trace));
      dessiner(parent);
    }
    cases.push(caseArbre(p, largeur, hauteur, surLignee.has(p)));
  };
  dessiner(depart);
  const titres = Array.from({ length: colonnes }, (_, n) => {
    const nom = n ? nomGeneration(n).replace('Arrière-grands', 'Arr.-grands') : 'Départ';
    return `<h3 style="left:${n * pas}px;max-width:${largeur}px;overflow:hidden;text-overflow:ellipsis">${nom}</h3>`;
  });

  arbre.className = etat.choisie.generation ? 'focus' : '';
  arbre.style.cssText = `width:${pas * colonnes - espace}px;height:${hauteurTotale}px`;
  arbre.innerHTML = `<svg width="${pas * colonnes}" height="${hauteurTotale}" aria-hidden="true">${traits.join('')}${traitsLignee.join('')}</svg><div class="ent" style="height:${HAUT}px">${titres.join('')}</div>${cases.join('')}`;
}

/** Nombre de générations visibles. @param {Personne} p @returns {number} */
const compterColonnes = (p) =>
  Math.max(p.generation + 1, ...parentsDeplies(p).map(compterColonnes));

/**
 * Donne sa place à chaque case : une ligne par bout de branche, les enfants au milieu de leurs parents.
 * @param {Personne} depart
 * @param {number} pasX
 * @param {number} pasY
 * @returns {number} nombre de lignes
 */
function placerCases(depart, pasX, pasY) {
  let lignes = 0;
  const placer = (/** @type {Personne} */ p) => {
    const parents = parentsDeplies(p);
    parents.forEach(placer);
    p.x = p.generation * pasX;
    p.y = parents.length ? (parents[0].y + parents.at(-1).y) / 2 : lignes++ * pasY + HAUT;
  };
  placer(depart);
  return lignes;
}

/** Trait d'une case à celle d'un parent, avec des coudes arrondis. @param {Personne} p @param {Personne} parent @param {number} largeur @param {number} hauteur */
function traceLien(p, parent, largeur, hauteur) {
  const x0 = p.x + largeur;
  const x1 = parent.x;
  const y0 = p.y + hauteur / 2;
  const y1 = parent.y + hauteur / 2;
  const ecart = Math.abs(y1 - y0);
  if (ecart < 1) return `M${x0} ${y0}H${x1}`;
  const milieu = (x0 + x1) / 2;
  const arrondi = Math.min(10, ecart / 2);
  const sens = arrondi * Math.sign(y1 - y0);
  return `M${x0} ${y0}H${milieu - arrondi}Q${milieu} ${y0} ${milieu} ${y0 + sens}V${y1 - sens}Q${milieu} ${y1} ${milieu + arrondi} ${y1}H${x1}`;
}

/** @param {Personne} p @param {Personne} parent @param {string} trace */
function traitSimple(p, parent, trace) {
  const unChoix = etat.choisie.generation > 0;
  const versParents = p === etat.choisie;
  const pointilles = parent.incertaine ? 'stroke-dasharray="4 6"' : '';
  return `<path d="${trace}" stroke="${teinte(parent)}" stroke-width="${versParents && unChoix ? 4 : 2.5}" ${pointilles} opacity="${unChoix && !versParents ? 0.45 : 1}"/>`;
}

/** @param {Personne} p @param {number} largeur @param {number} hauteur @param {boolean} allumee */
function caseArbre(p, largeur, hauteur, allumee) {
  const classes = [
    'c',
    p.incertaine && 'u',
    allumee && 'on',
    p === etat.choisie && p.generation && 'sel',
    p.enfant === etat.choisie && etat.choisie.generation && 'par',
  ].filter(Boolean);
  const titre = esc(p.nom + (p.generation ? ` : ${lienAvecEnfant(p)}` : ''));
  const nom = esc(largeur < 200 && !estATrouver(p) ? nomCourt(p) : p.nom);
  const details = detailsCourts(p, largeur).map((ligne) => `<span>${esc(ligne)}</span>`);
  const bouton = `<button class="${classes.join(' ')}" style="--f:${teinte(p)};left:${p.x}px;top:${p.y}px;width:${largeur}px;height:${hauteur}px" data-id="${p.id}" title="${titre}"><b>${nom}</b>${details.join('')}${pastille(p)}${etoile(p)}</button>`;
  if (!p.generation || !p.parents.length) return bouton;
  const ouvert = !etat.repliees.has(p);
  return `${bouton}<button class="pl2" style="left:${p.x + largeur - 13}px;top:${p.y + hauteur / 2 - 13}px" data-p="${p.id}" aria-expanded="${ouvert}" aria-label="${nomBascule(ouvert, p)}">${ouvert ? '−' : '+'}</button>`;
}

/** Prénom et nom, ou prénom et initiale pour une personne vivante. @param {Personne} p */
function nomCourt(p) {
  const initiale = p.nom.endsWith('.') ? p.nom.split(' ').at(-1) : '';
  return [prenom(p), separerNom(p)[1] || initiale].filter(Boolean).join(' ');
}

/** Année d'une date, avec « v. » si elle est approximative. @param {string} [date] */
function anneeCourte(date) {
  if (!date) return '';
  return (/^vers/.test(date) ? 'v. ' : '') + (/\d{4}/.exec(date)?.[0] ?? date);
}

/** Une ou deux lignes sous le nom, selon la place. @param {Personne} p @param {number} largeur */
function detailsCourts(p, largeur) {
  const { masque, sexe, naissance, deces, lieuNaissance, lieuDeces } = p.fiche;
  if (masque) return [];
  if (estATrouver(p)) return ['à trouver'];
  if (largeur >= 215) return p.lignes.slice(0, 2);
  const debut = anneeCourte(naissance);
  const fin = anneeCourte(deces);
  let annees = fin && `† ${fin}`;
  if (debut) annees = fin ? `${debut} – ${fin}` : (sexe === 'F' ? 'née ' : 'né ') + debut;
  const lieu = lieuNaissance || (lieuDeces ? `† ${lieuDeces}` : 'lieu ?');
  return [annees, lieu].filter(Boolean);
}
