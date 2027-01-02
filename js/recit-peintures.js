// Planches peintes du récit : des cases de tailles variées, chacune faite de plans empilés
// qui glissent les uns sur les autres au défilement (style dans recit.css).
// Les images sortent de outils/peintures/. Dans une case, tous les plans couvrent la même toile.
import { sources } from './recit-outils.js';

/** Étiquette d'une case qui raconte une piste. */
export const PISTE = '<em class="ptt">Piste, non prouvée</em>';

/**
 * Un plan, du fond vers l'avant.
 * @typedef {{ img: string, p?: number, z?: number, style?: string }} Plan
 * p : glissement vertical en %, positif pour un plan lointain ; z : grossissement à la fin, comme une caméra qui avance
 */

/**
 * Un calque découpé d'une scène en profondeur, du plus loin au plus près.
 * @typedef {{ img: string, boite: number[], d: number, z: number }} Calque
 * boite : gauche, haut, largeur, hauteur, en % de la toile (écrite par outils/images/monter.py)
 * d : distance à la personne qu'on regarde, négative derrière elle, positive devant ; z : grossissement à la fin
 */

/**
 * @typedef {object} Case
 * @property {string} [taille] classes de taille : c2, c3, c4, c6 (colonnes sur 6), haute (deux rangées), basse ; `adroite` : texte à droite
 * @property {Plan[]} [plans] sans plan, la case est unie
 * @property {Calque[]} [calques] scène en profondeur : des calques découpés, placés sur une toile au format 4/3
 * @property {number} [format] largeur / hauteur de la toile des calques (4/3 si absent)
 * @property {string} [dit] ce que montre la peinture, pour les lecteurs d'écran
 * @property {string} [vrai] ce qui, dans la peinture, vient des documents, et ce qui est imaginé
 * @property {string} [cadre] partie gardée quand la case est recadrée, comme object-position
 * @property {boolean} [encre] bord en tache d'encre, pour les grandes peintures
 * @property {string} [haut] texte en haut de la case, en HTML
 * @property {string} [bas] texte en bas de la case, en HTML
 */

/** Plans habituels : fond, sujet net, premier plan flou qui avance plus vite. @type {Record<string, Omit<Plan, 'img'>>} */
const PLANS = { fond: { p: 3 }, sujet: { p: 1, z: 1.05 }, devant: { p: -3, z: 1.12 } };

/** Les plans d'une peinture, dans l'ordre. @param {string} nom @param {...string} plans */
export const scene = (nom, ...plans) => plans.map((un) => ({ img: `${nom}-${un}`, ...PLANS[un] }));

/** Une image d'un autre chapitre s'écrit avec son dossier. @param {string} dossier @param {string} img */
const adresse = (dossier, img) => `images/${img.includes('/') ? '' : `${dossier}/`}${img}.webp`;

/** @param {string} dossier @returns {(plan: Plan) => string} */
const plan =
  (dossier) =>
  ({ img, p = 0, z = 1, style = '' }) =>
    `<div class="pli ${style}" style="--p:${p}%;--z:${z}"><img src="${adresse(dossier, img)}" alt="" loading="lazy" decoding="async"></div>`;

/** @param {string} dossier @returns {(calque: Calque) => string} */
const calque =
  (dossier) =>
  ({ img, boite: [x, y, l, h], d, z }) =>
    `<img class="cal" src="${adresse(dossier, img)}" alt="" loading="lazy" decoding="async" style="left:${x}%;top:${y}%;width:${l}%;height:${h}%;--d:${d};--z:${z}">`;

/** Une toile et ses calques. @param {string} dossier @param {Calque[]} calques @param {number} [format] */
const profondeur = (dossier, calques, format) =>
  `<div class="scp"${format ? ` style="--f:${format}"` : ''}>${calques.map(calque(dossier)).join('')}</div>`;

/** Voix du récit, dans un cartouche. @param {string} html */
export const recitatif = (html) => `<div class="rct">${html}</div>`;

/** Mots lus dans un acte, et rien d'autre : jamais de dialogue inventé. @param {string} mots */
export const bulle = (mots) => `<p class="dit">« ${mots} »</p>`;

/** @param {string} dossier @param {Case} une */
function uneCase(
  dossier,
  { taille = 'c6', plans = [], calques = [], format, dit = '', cadre, encre, haut = '', bas = '' },
) {
  const peinte = plans.length || calques.length;
  const classes = `vue${encre ? ' encre' : ''}${calques.length ? ' prof' : ''}`;
  const toile = calques.length
    ? profondeur(dossier, calques, format)
    : plans.map(plan(dossier)).join('');
  const vue = peinte
    ? `<div class="${classes}" role="img" aria-label="${dit}"${cadre ? ` style="--cadre:${cadre}"` : ''}>${toile}</div>`
    : '';
  return `<div class="cas ${taille}${peinte ? '' : ' unie'}">${vue}<div class="mots">${haut}</div><div class="mots fin">${bas}</div></div>`;
}

/** Une planche, avec ses sources repliées. @param {string} dossier @param {Case[]} cases @param {...import('./recit-outils.js').Lien} liens */
export const planche = (dossier, cases, ...liens) => `
<section class="large pla">
  <div class="plc">${cases.map((une) => uneCase(dossier, une)).join('')}</div>
  <details class="srx"><summary>Sources</summary>${cases
    .map(({ vrai }) => (vrai ? `<p class="so"><b>La peinture.</b> ${vrai}</p>` : ''))
    .join('')}${sources(...liens)}</details>
</section>`;

/** Plan de la grande scène d'ouverture, placé en % de la scène. h : hauteur de l'image pour une largeur de 1. */
/** @typedef {{ img: string, h: number, x?: number, y?: number, l?: number, p: number, z?: number, style?: string }} PlanPlace */

/** @param {string} dossier @returns {(plan: PlanPlace) => string} */
const planPlace =
  (dossier) =>
  ({ img, h, x = 0, y = 0, l = 100, p, z = 1, style = '' }) =>
    `<div class="plan" style="left:${x}%;top:${y}%;width:${l}%;--p:${p}%;--z:${z}"><img class="${style}" style="aspect-ratio:1/${h}" src="${adresse(dossier, img)}" alt="" loading="lazy" decoding="async"></div>`;

/** Grande scène d'ouverture, avec l'année glissée entre le ciel et la mer. @param {string} dossier @param {string} annee @param {PlanPlace[]} ciel @param {PlanPlace[]} devant */
export const ouverturePeinte = (dossier, annee, ciel, devant) => `
<div class="toile" aria-hidden="true"><div class="sce">
  ${ciel.map(planPlace(dossier)).join('')}
  <p class="an1">${annee}</p>
  ${devant.map(planPlace(dossier)).join('')}
</div></div>`;

/**
 * Ouverture en profondeur : l'année se glisse derrière le premier calque posé devant elle.
 * @typedef {{ calques: Calque[], format: number, derriere: number }} Ouverture
 * derriere : nombre de calques placés derrière l'année
 */

/** @param {string} dossier @param {string} annee @param {Ouverture} ouverture */
const ouvertureProfonde = (dossier, annee, { calques, format, derriere }) => `
<div class="toile prof" aria-hidden="true">
  ${profondeur(dossier, calques.slice(0, derriere), format)}
  <p class="an1">${annee}</p>
  ${profondeur(dossier, calques.slice(derriere), format)}
</div>`;

/**
 * Début d'un chapitre : la scène peinte `ouv`, l'année dans le ciel, le titre et une courte introduction.
 * @param {string} annee @param {string} titre @param {string} texte en HTML
 * @param {Ouverture} [ouverture] sans elle, l'ancienne scène en trois plans
 */
export const debutPeint = (annee, titre, texte, ouverture) => `
<div class="ouv peinte">
  ${
    ouverture
      ? ouvertureProfonde(annee, annee, ouverture)
      : ouverturePeinte(
          annee,
          annee,
          [{ img: 'ouv-fond', h: 0.621, x: -4, y: -4, l: 108, p: 4 }],
          [
            { img: 'ouv-sujet', h: 0.621, x: -2, y: -2, l: 104, p: 1.5, z: 1.03 },
            { img: 'ouv-devant', h: 0.621, x: -3, y: -3, l: 106, p: -3, z: 1.06, style: 'sol' },
          ],
        )
  }
  <h2><span class="lu">${annee} : </span>${titre}</h2>
  <p>${texte}</p>
  <p class="ima">${
    ouverture
      ? 'Les visages et les scènes sont imaginés, d’après les documents. Sous chaque peinture, « Sources » dit ce qui est vrai.'
      : 'Les scènes sont imaginées, et on voit les personnes de dos.'
  } Les mots entre guillemets viennent des documents.</p>
</div>`;
