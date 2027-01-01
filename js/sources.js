// Ce qui prouve une information : niveau de preuve, histoires et sources, en HTML.
import { esc } from './dom.js';

/** Titre et explication de chaque niveau de preuve. @type {Record<string, [string, string]>} */
const PREUVES = {
  acte: [
    'Vu dans un acte',
    'Un acte officiel cite cette personne. Certaines dates peuvent venir d’une autre source.',
  ],
  releve: [
    'À confirmer',
    'Connu par un relevé, une étude ou un fichier. L’acte lui-même n’a pas encore été vu.',
  ],
  arbre: [
    'À confirmer',
    'Connu seulement par l’arbre d’une autre personne. Aucun acte vu pour l’instant.',
  ],
  famille: ['Su par la famille', 'Information donnée par la famille.'],
  piste: ['Piste', 'Cette personne ou son lien avec la famille n’est pas prouvé.'],
};

/** @type {Record<string, string>} */
const TYPES_SOURCE = {
  acte: 'Acte',
  arbre: 'Arbre',
  fichier: 'Fichier',
  memoire: 'Mémoire',
  avis: 'Avis',
  releve: 'Relevé',
  famille: 'Famille',
  registre: 'Registre',
  etude: 'Étude',
};

/** @param {string} niveau @param {string} [avertissement] déjà sûr pour du HTML */
export function etiquettePreuve(niveau, avertissement = '') {
  const [titre, explication] = PREUVES[niveau];
  return `<div class="pv ${niveau}"><b>${titre}</b><span>${explication}${avertissement}</span></div>`;
}

const estLienWeb = (/** @type {string} */ url = '') => /^https?:/.test(url);

/** @param {{ titre: string, url?: string }} lien */
export const lienWeb = ({ titre, url }) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(titre)}</a>`;

/** @param {import('./donnees.js').Fiche['histoire'][number]} histoire */
export function articleHistoire({ titre, texte, piste, liens }) {
  const sources = liens
    ? `<nav><span>${liens.length > 1 ? 'Sources' : 'Source'} :</span>${liens
        .filter(({ url }) => estLienWeb(url))
        .map(lienWeb)
        .join('')}</nav>`
    : '';
  return `<article class="${piste ? 'piste' : ''}">${piste ? '<em>Piste, non prouvée</em>' : ''}<h4>${esc(titre)}</h4><p>${esc(texte)}</p>${sources}</article>`;
}

/** @param {import('./preuve.js').Source[]} [sources] */
export function listeSources(sources = []) {
  const lignes = sources.map((source) => {
    const type = TYPES_SOURCE[source.type] || 'Source';
    const titre = estLienWeb(source.url) ? lienWeb(source) : `<span>${esc(source.titre)}</span>`;
    return `<li><em class="${esc(source.type)}">${type}</em>${titre}</li>`;
  });
  return lignes.length ? `<ul class="sources">${lignes.join('')}</ul>` : '';
}
