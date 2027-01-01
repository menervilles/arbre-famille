// Repère de l'éventail : dimensions du dessin, zoom, et passage d'un angle à un point.
import { $ } from './dom.js';
import { profondeur } from './donnees.js';

/** @typedef {import('./donnees.js').Secteur} Secteur */
/** @typedef {{ k: number, x: number, y: number }} Zoom échelle k et décalage x, y */

/** Dimensions du dessin, sans zoom. Calculées à chaque dessin. */
export const dessin = {
  rayon: 0,
  cx: 0,
  cy: 0,
  /** Rayon du demi-cercle central. */
  centre: 0,
  /** Épaisseur d'une génération. */
  anneau: 0,
  /** Longueur de la case la plus étroite. */
  caseMini: 0,
};

/** Zoom en cours. k vaut 0 tant que rien n'est cadré. @type {Zoom} */
export const zoom = { k: 0, x: 0, y: 0 };

/** Téléphone : les noms y sont écrits autrement. */
export const estTelephone = () => innerWidth < 600;

export const radians = (/** @type {number} */ degres) => (degres * Math.PI) / 180;
export const degres = (/** @type {number} */ angle) => (angle * 180) / Math.PI;

/** Point du dessin à cette distance du centre et à cet angle (en radians). @param {number} rayon @param {number} angle */
export const point = (rayon, angle) => ({
  x: dessin.cx + rayon * Math.cos(angle),
  y: dessin.cy - rayon * Math.sin(angle),
});

/** Le même point, une fois le zoom appliqué. @param {number} rayon @param {number} angle @param {Zoom} [z] */
export const pointZoome = (rayon, angle, z = zoom) => ({
  x: z.x + z.k * (dessin.cx + rayon * Math.cos(angle)),
  y: z.y + z.k * (dessin.cy - rayon * Math.sin(angle)),
});

/** Partie visible de la scène, dans le repère du dessin. */
export function cadreVisible() {
  const scene = $('fan').parentElement.getBoundingClientRect();
  const eventail = $('fan').getBoundingClientRect();
  return {
    gauche: scene.left - eventail.left,
    droite: scene.right - eventail.left,
    haut: scene.top - eventail.top + 10,
  };
}

/** Zoom maximal : assez pour lire le nom de la case la plus étroite. */
export const zoomMaxi = () => Math.min(16, Math.max(3, 150 / dessin.anneau, 30 / dessin.caseMini));

const limiter = (/** @type {number} */ k) => Math.min(zoomMaxi(), Math.max(1, k));

/** Empêche l'éventail de sortir de la scène. @param {Zoom} demande @returns {Zoom} */
export function borner(demande) {
  const { rayon, cx, cy } = dessin;
  const k = limiter(demande.k);
  const { gauche, droite, haut } = cadreVisible();
  const bord = k * (cx - rayon);
  const tientEnLargeur = 2 * rayon * k <= droite - gauche - 24;
  const tientEnHauteur = rayon * k <= cy - haut;
  return {
    k,
    x: tientEnLargeur
      ? cx - k * cx
      : Math.min(
          gauche + 12 - bord,
          Math.max(droite - 12 - k * (cx - rayon + 2 * rayon), demande.x),
        ),
    y: tientEnHauteur
      ? cy - k * cy
      : Math.min(haut - k * (cy - rayon), Math.max(cy - k * cy, demande.y)),
  };
}

/** Zoome en gardant un point à sa place. @param {number} facteur @param {number} px @param {number} py @param {Zoom} [base] @returns {Zoom} */
export function zoomerAutour(facteur, px, py, base = zoom) {
  const k = limiter(base.k * facteur);
  const rapport = k / base.k;
  return { k, x: px - (px - base.x) * rapport, y: py - (py - base.y) * rapport };
}

/** Départ : tout l'éventail, ou les premières générations si les noms seraient illisibles. @returns {Zoom} */
export function zoomDeDepart() {
  const { rayon, cx, cy, centre, anneau } = dessin;
  const huitGenerations = profondeur() > 8 ? rayon / (centre + 8 * anneau) : 1;
  const k = Math.max(1, 50 / anneau, huitGenerations);
  return k < 1.15 ? { k: 1, x: 0, y: 0 } : { k, x: cx - k * cx, y: cy - k * cy };
}

/**
 * Partie visible d'un secteur, en degrés : le nom s'y place quand la case dépasse du cadre.
 * @param {Secteur} secteur
 * @param {number} rayon
 * @param {ReturnType<typeof cadreVisible>} cadre
 * @returns {[number, number]}
 */
export function angleVisible({ t0, t1 }, rayon, cadre) {
  const PAS = 40;
  const angle = (/** @type {number} */ i) => t0 + ((t1 - t0) * i) / PAS;
  /** @type {number | null} */
  let debut = null;
  /** @type {[number, number] | null} */
  let meilleur = null;
  for (let i = 0; i <= PAS + 1; i++) {
    const { x, y } = pointZoome(rayon, radians(angle(i)));
    const vu =
      i <= PAS &&
      x > cadre.gauche + 6 &&
      x < cadre.droite - 6 &&
      y > cadre.haut - 4 &&
      y < dessin.cy + 1;
    if (vu) debut ??= angle(i);
    else if (debut !== null) {
      const fin = angle(i - 1);
      if (!meilleur || debut - fin > meilleur[0] - meilleur[1]) meilleur = [debut, fin];
      debut = null;
    }
  }
  return meilleur && meilleur[0] - meilleur[1] > (t0 - t1) * 0.12 ? meilleur : [t0, t1];
}
