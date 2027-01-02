// Morceaux de HTML utilisés par plusieurs vues.
import { esc, pluriel } from './dom.js';
import { initiales } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** Tracé de l'étoile, centré sur 0, dans un carré de 20. */
export const TRACE_ETOILE =
  'M0-10 2.9-3.7 9.500-3.1 4.500 1.4 5.900 8.100 0 4.600-5.900 8.100-4.500 1.4-9.500-3.1-2.9-3.7Z';

/** Étoile : pleine quand il y a plusieurs histoires à lire, vide quand il y en a une. @param {Personne} p */
export function etoile(p) {
  if (!p.histoires) return '';
  const nom = `${p.histoires} histoire${pluriel(p.histoires)}`;
  return `<svg class="eto${p.histoires > 1 ? ' pl' : ''}" viewBox="-13 -13 26 26" role="img" aria-label="${nom}"><title>${nom}</title><path d="${TRACE_ETOILE}"/></svg>`;
}

/** Portrait, avec sa légende et la mention exigée par les archives. @param {import('./donnees.js').Fiche} fiche */
export function figurePortrait({ nom, portrait }) {
  if (!portrait) return '';
  const { image, legende, credit, url } = portrait;
  const source = url
    ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(credit)}</a>`
    : esc(credit);
  return `<figure class="por"><img src="${esc(image)}" width="360" height="480" loading="lazy" alt="Portrait de ${esc(nom)}"><figcaption>${esc(legende)}<br>${source}</figcaption></figure>`;
}

/** Rond d'une personne : son portrait, ou ses initiales. @param {Personne} p */
const rond = (p) =>
  p.fiche.portrait
    ? `<i><img src="${esc(p.fiche.portrait.image)}" alt="" loading="lazy"></i>`
    : `<i>${initiales(p)}</i>`;

/** @param {Personne} p */
export const prenomUsage = (p) => (p.usage ? `Prénom d’usage : ${esc(p.usage)}<br>` : '');

/** Bouton qui ouvre la fiche d'une personne. @param {Personne} p @param {string} [classe] */
export const cartePersonne = (p, classe = 'p') =>
  `<button class="${classe}${p.incertaine ? ' u' : ''}" data-id="${p.id}">${rond(p)}<span><b>${esc(p.nom)}</b>${prenomUsage(p)}${p.lignes.map(esc).join('<br>')}</span>${etoile(p)}</button>`;

// Formes arrondies de Material 3 Expressive : nombre de lobes et profondeur, une forme par génération
const LOBES = [12, 4, 6, 8, 5, 9, 7, 10];
const CREUX = [0.05, 0.16, 0.1, 0.07, 0.12, 0.06, 0.09, 0.05];

/** Tracé d'une forme à lobes, dans un carré de 100. @param {number} numero */
export function forme(numero) {
  const lobes = LOBES[numero] || 8;
  const creux = CREUX[numero] || 0.08;
  const points = Array.from({ length: 120 }, (_, i) => {
    const angle = (i * Math.PI) / 60;
    const rayon = 46 * (1 - creux + creux * Math.cos(lobes * angle));
    return `${(50 + rayon * Math.sin(angle)).toFixed(2)} ${(50 - rayon * Math.cos(angle)).toFixed(2)}`;
  });
  return `M${points.join('L')}Z`;
}
