// Planches peintes du récit : des cases de tailles variées, chacune faite de plans empilés
// qui glissent les uns sur les autres au défilement (style dans recit.css).
// Les images sortent de outils/peintures/. Dans une case, tous les plans couvrent la même toile.
import { sources } from './recit-outils.js';

/**
 * Un plan, du fond vers l'avant.
 * @typedef {{ img: string, p?: number, z?: number, style?: string }} Plan
 * p : glissement vertical en %, positif pour un plan lointain ; z : grossissement à la fin, comme une caméra qui avance
 */

/**
 * @typedef {object} Case
 * @property {string} [taille] classes de taille : c2, c3, c4, c6 (colonnes sur 6), haute (deux rangées), basse
 * @property {Plan[]} [plans] sans plan, la case est unie
 * @property {string} [dit] ce que montre la peinture, pour les lecteurs d'écran
 * @property {string} [cadre] partie gardée quand la case est recadrée, comme object-position
 * @property {boolean} [encre] bord en tache d'encre, pour les grandes peintures
 * @property {string} [haut] texte en haut de la case, en HTML
 * @property {string} [bas] texte en bas de la case, en HTML
 */

/** @param {string} dossier @returns {(plan: Plan) => string} */
const plan =
  (dossier) =>
  ({ img, p = 0, z = 1, style = '' }) =>
    `<div class="pli ${style}" style="--p:${p}%;--z:${z}"><img src="images/${dossier}/${img}.webp" alt="" loading="lazy" decoding="async"></div>`;

/** Voix du récit, dans un cartouche. @param {string} html */
export const recitatif = (html) => `<div class="rct">${html}</div>`;

/** Mots lus dans un acte, et rien d'autre : jamais de dialogue inventé. @param {string} mots */
export const bulle = (mots) => `<p class="dit">« ${mots} »</p>`;

/** @param {string} dossier @param {Case} une */
function uneCase(
  dossier,
  { taille = 'c6', plans = [], dit = '', cadre, encre, haut = '', bas = '' },
) {
  const vue = plans.length
    ? `<div class="vue${encre ? ' encre' : ''}" role="img" aria-label="${dit}"${cadre ? ` style="--cadre:${cadre}"` : ''}>${plans.map(plan(dossier)).join('')}</div>`
    : '';
  return `<div class="cas ${taille}${plans.length ? '' : ' unie'}">${vue}<div class="mots">${haut}</div><div class="mots fin">${bas}</div></div>`;
}

/** Une planche, avec ses sources repliées. @param {string} dossier @param {Case[]} cases @param {...import('./recit-outils.js').Lien} liens */
export const planche = (dossier, cases, ...liens) => `
<section class="large pla">
  <div class="plc">${cases.map((une) => uneCase(dossier, une)).join('')}</div>
  <details class="srx"><summary>Sources</summary>${sources(...liens)}</details>
</section>`;

/** Plan de la grande scène d'ouverture, placé en % de la scène. h : hauteur de l'image pour une largeur de 1. */
/** @typedef {{ img: string, h: number, x?: number, y?: number, l?: number, p: number, z?: number, style?: string }} PlanPlace */

/** @param {string} dossier @returns {(plan: PlanPlace) => string} */
const planPlace =
  (dossier) =>
  ({ img, h, x = 0, y = 0, l = 100, p, z = 1, style = '' }) =>
    `<div class="plan" style="left:${x}%;top:${y}%;width:${l}%;--p:${p}%;--z:${z}"><img class="${style}" style="aspect-ratio:1/${h}" src="images/${dossier}/${img}.webp" alt="" loading="lazy" decoding="async"></div>`;

/** Grande scène d'ouverture, avec l'année glissée entre le ciel et la mer. @param {string} dossier @param {string} annee @param {PlanPlace[]} ciel @param {PlanPlace[]} devant */
export const ouverturePeinte = (dossier, annee, ciel, devant) => `
<div class="toile" aria-hidden="true"><div class="sce">
  ${ciel.map(planPlace(dossier)).join('')}
  <p class="an1">${annee}</p>
  ${devant.map(planPlace(dossier)).join('')}
</div></div>`;
