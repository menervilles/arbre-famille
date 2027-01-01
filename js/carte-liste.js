// Liste des lieux, à côté de la carte sur grand écran, en dessous ailleurs.
import { $, esc, pluriel } from './dom.js';
import { etat } from './etat.js';
import { prenom, separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./carte-donnees.js').Region} Region */

/** @type {Record<Region | 'tout', string>} */
export const NOMS_REGIONS = {
  tout: 'Tout',
  guadeloupe: 'Guadeloupe',
  france: 'France',
  martinique: 'Martinique',
  monde: 'Ailleurs dans le monde',
};

/** Ordre des régions, selon la famille. @type {Record<string, Region[]>} */
const ORDRE = {
  line: ['monde', 'martinique', 'guadeloupe', 'france'],
  stephane: ['monde', 'france', 'martinique', 'guadeloupe'],
};

/** Prénom et nom, pour un bouton. @param {Personne} p */
export const nomComplet = (p) => esc(`${prenom(p)} ${separerNom(p)[1]}`);

/** @param {string} bouton @param {string} nom @param {Personne[]} personnes */
const blocLieu = (bouton, nom, personnes) =>
  `<div class="lp"><button ${bouton}>${esc(nom)}<span>${personnes.length}</span></button><div>${personnes
    .map(
      (p) =>
        `<button class="${p === etat.choisie ? 'on' : ''}" data-id="${p.id}">${nomComplet(p)}</button>`,
    )
    .join('')}</div></div>`;

/** @param {import('./carte-donnees.js').DonneesCarte} donnees */
export function ecrireListeLieux({ naissances, points, sansPoint, lieuxInconnus, cachees }) {
  const regions = ORDRE[etat.famille].map((region) => {
    const blocs = points
      .map((point, i) => ({ ...point, i }))
      .filter((point) => point.region === region);
    const autres = region === 'monde' ? [...sansPoint] : [];
    const nombre = [...blocs.map((b) => b.personnes), ...autres.map(([, liste]) => liste)].flat()
      .length;
    if (!nombre) return '';
    const titre = region === 'france' ? 'France métropolitaine' : NOMS_REGIONS[region];
    return [
      `<h3>${titre}<span>${nombre} personne${pluriel(nombre)}</span></h3>`,
      ...blocs.map(({ i, nom, personnes }) => blocLieu(`data-l="${i}"`, nom, personnes)),
      ...autres.map(([nom, personnes]) => blocLieu('disabled', nom, personnes)),
    ].join('');
  });
  const titre = naissances ? 'Où sont-ils nés ?' : 'Où sont-ils morts ?';
  const lignes = naissances
    ? 'Chaque ligne va du lieu de naissance d’un parent à celui de son enfant.'
    : 'Chaque ligne va du lieu de naissance au lieu de décès d’une personne.';
  const inconnus = lieuxInconnus
    ? `Lieu inconnu pour ${lieuxInconnus} personne${pluriel(lieuxInconnus)}. `
    : '';
  const vivantes = cachees
    ? `Lieux non affichés pour ${cachees} personne${pluriel(cachees)} (vivantes, ou décès non confirmé). `
    : '';
  $('cl').innerHTML =
    `<h2>${titre}</h2><p>${lignes} Touchez une ligne ou un point pour voir qui c’est.</p>${regions.join('')}<p class="src">${inconnus}${vivantes}Point placé au centre de la commune actuelle. Les lignes relient des lieux, elles ne montrent pas la route suivie. Quand une date manque, le curseur utilise une estimation. Contours : IGN, Admin Express 2018, Licence ouverte, et Natural Earth.</p>`;
}
