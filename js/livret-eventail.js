// Éventail du livret à imprimer : une page en largeur, en traits et en gris, sans zoom ni animation.
import { esc } from './dom.js';
import { personnesAffichees, racine } from './donnees.js';
import { partDe } from './eventail.js';
import { anneeDe, estATrouver, prenom, separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */

// Tout est en millimètres, sur une page A4 en largeur
const RAYON = 136;
const CENTRE = { x: 138, y: 138 };
/** Hauteur d'une ligne, et largeur moyenne d'une lettre, pour un texte de taille 1. */
const LIGNE = 1.12;
const LETTRE = 0.58;

/** @param {number} rayon @param {number} angle en degrés, 180 à gauche */
function point(rayon, angle) {
  const a = (angle * Math.PI) / 180;
  return `${(CENTRE.x + rayon * Math.cos(a)).toFixed(2)} ${(CENTRE.y - rayon * Math.sin(a)).toFixed(2)}`;
}

/** Prénom, nom et année de naissance. Le prénom seul pour une personne vivante. @param {Personne} p */
function lignesDe(p) {
  if (estATrouver(p)) return ['?'];
  if (p.fiche.masque) return [prenom(p)];
  const annee = anneeDe(p.fiche.naissance);
  return [prenom(p), separerNom(p)[1], annee ? String(annee) : ''].filter(Boolean);
}

/** @param {Personne} p @param {number} r0 @param {number} r1 @param {number} t0 @param {number} t1 */
function texte(p, r0, r1, t0, t1) {
  const lignes = lignesDe(p);
  const milieu = (t0 + t1) / 2;
  const arc = (((t0 - t1) * Math.PI) / 180) * (r0 ? (r0 + r1) / 2 : r1);
  const anneau = r1 - r0;
  const lettres = Math.max(...lignes.map((ligne) => ligne.length));
  const taille = (/** @type {number} */ long, /** @type {number} */ haut) =>
    Math.min(4.2, (long * 0.9) / (lettres * LETTRE), (haut * 0.88) / (lignes.length * LIGNE));
  // Le long de l'anneau, ou du centre vers le bord : le sens qui donne les plus grandes lettres
  const couche = taille(arc, anneau);
  const debout = taille(anneau, arc);
  const enLong = !p.generation || couche >= debout;
  const corps = Math.max(couche, debout);
  const tour = enLong ? 90 - milieu : milieu > 90 ? 180 - milieu : -milieu;
  const place = point(r0 ? (r0 + r1) / 2 : r1 * 0.42, milieu);
  const contenu = lignes
    .map((ligne, i) => {
      const y = (i - (lignes.length - 1) / 2) * LIGNE * corps + corps * 0.35;
      return `<tspan x="0" y="${y.toFixed(2)}">${esc(ligne)}</tspan>`;
    })
    .join('');
  return `<text transform="translate(${place}) rotate(${tour.toFixed(2)})" font-size="${corps.toFixed(2)}">${contenu}</text>`;
}

/** @param {number} r0 @param {number} r1 @param {number} t0 @param {number} t1 */
const contour = (r0, r1, t0, t1) =>
  `M${point(r1, t0)}A${r1} ${r1} 0 0 1 ${point(r1, t1)}L${point(r0, t1)}A${r0} ${r0} 0 0 0 ${point(r0, t0)}Z`;

/** Toute la famille, en SVG. */
export function eventailImprime() {
  const generations = Math.max(...personnesAffichees().map((p) => p.generation));
  const centre = (RAYON / (generations + 1)) * 1.3;
  const anneau = (RAYON - centre) / generations;
  /** @type {string[]} */
  const cases = [];
  const dessiner = (
    /** @type {Personne} */ p,
    /** @type {number} */ t0,
    /** @type {number} */ t1,
  ) => {
    const r0 = p.generation && centre + (p.generation - 1) * anneau;
    const r1 = centre + p.generation * anneau;
    const classe = p.incertaine
      ? 'u'
      : `b${p.generation === 1 ? p.branche * 2 : p.generation ? p.branche : ''}`;
    cases.push(
      `<path class="${classe}" d="${contour(r0, r1, t0, t1)}"/>${texte(p, r0, r1, t0, t1)}`,
    );
    let debut = t0;
    for (const parent of p.parents) {
      const fin = debut - (t0 - t1) * partDe(parent, p);
      dessiner(parent, debut, fin);
      debut = fin;
    }
  };
  dessiner(racine(), 180, 0);
  return `<svg viewBox="0 0 276 140" role="img" aria-label="Éventail des ancêtres">${cases.join('')}</svg>`;
}
