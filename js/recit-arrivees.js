// Carte du chapitre « 1898 » : d'où viennent les ancêtres de Line arrivés à Bordeaux.
// Fond réduit, pour ne pas charger carte.json : contours tirés de carte.json, Garonne de Natural Earth (domaine public).
import { projeter } from './carte-donnees.js';
import { nom } from './recit-outils.js';

/** Largeur et hauteur sont celles de la projection de carte-donnees.js : 100 unités par degré de longitude. */
const CADRE = '-485 -5629 747 946';
const FRANCE =
  'M-156-5628l-2 29 7 9 11 6-12 5-25 2-7-2-3-4 2-8-12 2-6 8 7 13-11-14-7 1 1 4-7 4-12-15-9 5-6-1-1 4-15 13-9 1 0-4-10-5 0-9-12-11 1-5-8-2 1-5-8-4-1-6-8 2-5-2-18 10-12-4-7 9 4 4-4 4 1 7-8 2 0-6-7-2-9 1-13 7-2-7-6-1-3 3-13 1-4 5-12-4-8 6-13 2-1 4-14 4-5 6-4 18 4 6-1 7 6 0 3-4 7 3 15-7 2 8 12-1 1 5-7 4-17-3-4 6 4 7 9-4 15 6 3 6-3 9-6-3-35 8 2 5 13 4 3-1 8 4 11 18-1 10 18-1 2-7 18-1 4-4 9 13 11-2 6 5 14 2 1-3 8 13 16-1 19 20 7-3 3 3 15-8 13 4-4 8-5-3-7 3 3 6 6 2 11-2 3-4 13 0 2 10 5 4-9 7 2 14 8 4 7-2 7 6 11-7 2 16-6 3 0 3 18 6 7 9-18 20 2 11 28 30 4 17 21 12 11 2 3 8 10-1 16 12 1-7 7 1 2 7-9 7-3 7 10 5 7 17-4 3 3 6-3 11-6 4 2 5-11 4 1 11 23 13 25 30 9 39 8 12-2 3-7-8-12-38-24-24-2-7-10 13-9 108 3 0 6-9 10 9 4 8-17-1-7 16-6 58-14 71-14 26-16 7 3 12 6-3 6 9 11-6 11 6-3 17-5 5 3 6 9 3 4-6 30 11 6 5 20-2 2 10 5 1 9 11 5 2 3-5 12 4 8-7 13 9 2-2 6 10 9 5 19-7 8 3 3 6 7-7 4 4 27 1-2-13 1-8 5-3 21 10 15 1 9 10 16-2 7 5 5 11 11-7 18 6-1 3 6 2-5 3 0 8 19 7 6 11 11 0 7-8 10-2 17 7 4 5 15 0 0-946zM-322-5394l-4 4 4 9 13 2 3-5zM-220-5330l-2-9-6-3-2 6zM-148-5223l-3-7-5 3 3 6 26 7-2-6zM-123-5164l4-4 0-8-6-15-6-1-6-5-2 11 9 8z';
const ESPAGNE =
  'M211-4686l1 3 32-2-21-7-7 1zM-452-4829l-33-6 1 152 681-2-27-19 3-11-17-6-14 11 3 15-10-35-19-1-5-7-40-13-4 11 2 8-1 4-35-1-4 3-3-3-32 0-24-19-9 5-21-1-19-20-16 0-28-14-8-1-4 5-10-3-3-8 6-7 1-13-12-4-8 4-6-8-7 2-6-17-54 11-53-17-17 11-57-20z';
const GARONNE =
  'M92-4724l-2-7-8-2-12-7 3-16-8-9-4-11-5-6 2-2 8-4 21 2 12-11 16-9 14-17 4-15 7-5 3-5-2-10-15-26-9-21-7-6-4-9-9-2-8 1-6-3-6-5-15-5-5-7-24-5-4-20-7-3-10-11-4-2-1-3-4 1-1-3-5-2-1-3-19 3-5-3-9-14-15-13-1-6-5-3 4-7';

/**
 * @typedef {object} Origine
 * @property {string} lieu
 * @property {number} lon
 * @property {number} lat
 * @property {number} dx place du nom, en largeur de lettre, depuis le point
 * @property {number} dy place du nom, en hauteur de lettre
 * @property {'start' | 'middle' | 'end'} cote
 * @property {boolean} [arbre] origine lue dans un arbre ou un index, pas dans un acte
 */

/** @type {Origine[]} */
export const ORIGINES = [
  { lieu: 'Brest', lon: -4.5026, lat: 48.4003, dx: 0.2, dy: -0.8, cote: 'start', arbre: true },
  { lieu: 'La Rochelle', lon: -1.175, lat: 46.1619, dx: 0.7, dy: -0.3, cote: 'start' },
  { lieu: 'Libourne', lon: -0.2348, lat: 44.9129, dx: 0.5, dy: -1.6, cote: 'middle' },
  { lieu: 'Laroquebrou', lon: 2.1932, lat: 44.9741, dx: 1, dy: -0.9, cote: 'end' },
  { lieu: 'Gagnac', lon: 1.8844, lat: 44.939, dx: 0.4, dy: 1.5, cote: 'middle' },
  { lieu: 'Langon', lon: -0.2489, lat: 44.5533, dx: -0.7, dy: 0.7, cote: 'end' },
  { lieu: 'Hure', lon: 0, lat: 44.549, dx: 0.6, dy: 0.8, cote: 'start', arbre: true },
  { lieu: 'Montégut', lon: 1.9269, lat: 43.4767, dx: 0, dy: 1.6, cote: 'middle', arbre: true },
  { lieu: 'Garos', lon: 0.823, lat: 42.699, dx: 0.7, dy: 0.5, cote: 'start' },
  { lieu: 'Benasque', lon: 0.5226, lat: 42.6053, dx: -0.7, dy: 0.5, cote: 'end', arbre: true },
];
const BORDEAUX = { lon: -0.5734, lat: 44.8576 };

/** Première trace à Bordeaux : l'arrivée elle-même n'est jamais datée. */
const arrivees = () => [
  [
    '1780',
    `${nom('Jean Pierre TREMOULET', 'Jean Pierre Trémoulet')}, tourneur, de Montégut-Lauragais, et ${nom('antoinette-noel-1756', 'Antoinette Noël')}, de Hure`,
  ],
  ['1812', `${nom('Jeanne LABARBE', 'Jeanne Labarbe')}, de Langon`],
  [
    '1840',
    `${nom('francois-audubert-1812', 'François Audubert')}, tailleur de pierres, et ses parents ${nom('jean-pierre-audubert-1778')} et ${nom('Jeanne MARTIN', 'Jeanne')}, de Gagnac-sur-Cère`,
  ],
  [
    '1851',
    `${nom('Jean Baptiste Louis LESOUPLE', 'Jean Baptiste Lesouple')}, peintre, de La Rochelle, et ${nom('marie-dausset-1831', 'Marie Dausset')}, lingère, de Laroquebrou`,
  ],
  [
    '1862',
    `${nom('pierre-esteyries-1836', 'Pierre Esteyries')}, cordonnier, de Laroquebrou, et ${nom('Jeanne THIBAUD', 'Jeanne Thibaud')}, blanchisseuse, de Libourne`,
  ],
  [
    '1870',
    `${nom('François Joseph RIMONT', 'François Joseph Rimont')}, maçon, et ${nom('Marie BALLARIN', 'Marie Ballarin')}, d’Espagne, sans doute de Benasque pour elle`,
  ],
  ['1892', `${nom('julien-guillaume-bocheron-1852', 'Julien Bocheron')}, cordonnier, de Brest`],
  [
    '1898',
    `${nom('pilar-castaneta-1873', 'Pilar Castañeta')}, tailleuse, de Garos, et sa mère ${nom('Francisca BOYA')}`,
  ],
];

export function carteDesArrivees() {
  const b = projeter(BORDEAUX.lon, BORDEAUX.lat);
  const traits = ORIGINES.map(({ lieu, lon, lat, dx, dy, cote, arbre }) => {
    const { x, y } = projeter(lon, lat);
    // Courbe légère : le milieu est décalé sur le côté du trajet
    const mx = (x + b.x) / 2 - (b.y - y) * 0.14;
    const my = (y + b.y) / 2 + (b.x - x) * 0.14;
    return {
      trajet: `<path class="tr${arbre ? ' ar' : ''}" d="M${x.toFixed()} ${y.toFixed()}Q${mx.toFixed()} ${my.toFixed()} ${b.x.toFixed()} ${b.y.toFixed()}"/>`,
      point: `<circle cx="${x.toFixed()}" cy="${y.toFixed()}" r="7"/><text x="${x.toFixed()}" y="${y.toFixed()}" dx="${dx}em" dy="${dy}em" text-anchor="${cote}">${lieu}</text>`,
    };
  });
  const liste = arrivees()
    .map(([an, qui]) => `<li><b>${an}</b><span>${qui}</span></li>`)
    .join('');
  return `<figure class="arr">
  <svg viewBox="${CADRE}" role="img" aria-label="Carte : trajets vers Bordeaux depuis ${ORIGINES.map((o) => o.lieu).join(', ')}">
    <path class="es" d="${ESPAGNE}"/><path class="fr" d="${FRANCE}"/><path class="ga" d="${GARONNE}"/>
    ${traits.map((t) => t.trajet).join('')}${traits.map((t) => t.point).join('')}
    <circle class="bx" cx="${b.x.toFixed()}" cy="${b.y.toFixed()}" r="15"/>
    <text class="bx" x="${b.x.toFixed()}" y="${b.y.toFixed()}" dx="-.8em" dy=".3em" text-anchor="end">Bordeaux</text>
  </svg>
  <ol>${liste}</ol>
</figure>`;
}
