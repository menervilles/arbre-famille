// Scènes peintes du récit : des plans empilés, qui glissent les uns sur les autres au défilement (style dans recit.css).
// Les images sortent de outils/peintures/scenes.py.

/**
 * Un plan, du fond vers l'avant. Positions et largeur en % de la scène.
 * @typedef {{ img: string, h: number, x?: number, y?: number, l?: number, p: number, z?: number, style?: string }} Plan
 * h : hauteur de l'image pour une largeur de 1, sans quoi une image pas encore chargée n'a pas de taille
 * p : glissement vertical en %, positif pour un plan lointain ; z : grossissement à la fin, comme une caméra qui avance
 */

/** @param {string} dossier @returns {(plan: Plan) => string} */
const plan =
  (dossier) =>
  ({ img, h, x = 0, y = 0, l = 100, p, z = 1, style = '' }) =>
    `<div class="plan" style="left:${x}%;top:${y}%;width:${l}%;--p:${p}%;--z:${z}"><img class="${style}" style="aspect-ratio:1/${h}" src="images/${dossier}/${img}.webp" alt="" loading="lazy" decoding="async"></div>`;

/** Grande scène d'ouverture, avec l'année glissée entre le ciel et la mer. @param {string} dossier @param {string} annee @param {Plan[]} ciel @param {Plan[]} devant */
export const ouverturePeinte = (dossier, annee, ciel, devant) => `
<div class="toile" aria-hidden="true"><div class="sce">
  ${ciel.map(plan(dossier)).join('')}
  <p class="an1">${annee}</p>
  ${devant.map(plan(dossier)).join('')}
</div></div>`;

/**
 * Texte et peinture côte à côte sur un grand écran, l'un sous l'autre sur téléphone.
 * @param {{ dossier: string, plans: Plan[], dit: string, legende: string, gauche?: boolean }} scene
 * @param {string} texte sections en HTML
 */
export const avecPeinture = ({ dossier, plans, dit, legende, gauche }, texte) => `
<div class="volet${gauche ? ' inv' : ''}">
  <figure class="ill">
    <div class="tache" role="img" aria-label="${dit}"><div class="sce">${plans.map(plan(dossier)).join('')}</div></div>
    <figcaption>${legende}</figcaption>
  </figure>
  <div class="txt">${texte}</div>
</div>`;
