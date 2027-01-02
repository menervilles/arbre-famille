// Ce qui prouve une information : niveau de preuve, histoires et sources, en HTML.
import { esc } from './dom.js';
import { actesVus } from './preuve.js';

/** Titre et explication de chaque niveau de preuve. Pour un acte, voir detaillerActes(). @type {Record<string, [string, string]>} */
const PREUVES = {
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

/** « naissance, mariage et décès ». @param {string[]} mots */
const enumerer = (mots) => mots.join(', ').replace(/, ([^,]*)$/, ' et $1');

/** Ce que les actes prouvent, événement par événement. @param {import('./donnees.js').Fiche} fiche @returns {[string, string, string]} */
function detaillerActes(fiche) {
  const { naissance, deces, mariages } = fiche;
  const actes = actesVus(fiche);
  /** @type {[string, string, boolean][]} */
  const connus = [
    ['n', 'naissance', Boolean(naissance)],
    ['m', mariages?.length > 1 ? 'mariages' : 'mariage', Boolean(mariages?.length)],
    ['d', 'décès', Boolean(deces)],
  ];
  const noms = (/** @type {boolean} */ vus) =>
    connus
      .filter(([lettre, , connu]) => connu && actes.includes(lettre) === vus)
      .map(([, nom]) => nom);
  const vus = noms(true);
  const manquants = noms(false);
  if (!vus.length) {
    const suite = manquants.length ? ` Pas encore d’acte vu pour : ${enumerer(manquants)}.` : '';
    return ['cite', 'Cité dans un acte', `Un acte officiel cite cette personne.${suite}`];
  }
  const debut = `Acte${vus.length > 1 ? 's vus' : ' vu'} : ${enumerer(vus)}.`;
  if (!manquants.length) {
    return ['acte', vus.length > 1 ? 'Prouvé par des actes' : 'Prouvé par un acte', debut];
  }
  return ['acte', 'Prouvé en partie', `${debut} Pas encore vu : ${enumerer(manquants)}.`];
}

/** @param {string} niveau @param {import('./donnees.js').Fiche} fiche @param {string} [avertissement] déjà sûr pour du HTML */
export function etiquettePreuve(niveau, fiche, avertissement = '') {
  const [classe, titre, explication] =
    niveau === 'acte' ? detaillerActes(fiche) : [niveau, ...PREUVES[niveau]];
  return `<div class="pv ${classe}"><b>${titre}</b><span>${explication}${avertissement}</span></div>`;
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
