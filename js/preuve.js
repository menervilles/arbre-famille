// Niveau de preuve et version allégée des données.
// Ce module sert à la page et à alleger.mjs (Node) : il ne doit jamais toucher au document.

/** @typedef {{ type: string, titre: string, url?: string }} Source */

/**
 * Niveau de preuve d'une fiche, d'après le type de ses sources.
 * @param {Source[]} [sources]
 * @returns {'' | 'acte' | 'releve' | 'arbre' | 'famille'}
 */
export function preuve(sources = []) {
  const types = new Set(sources.map((source) => source.type));
  if (!types.size) return '';
  if (types.has('acte') || types.has('registre')) return 'acte';
  if (types.has('releve') || types.has('etude') || types.has('fichier')) return 'releve';
  return types.has('arbre') ? 'arbre' : 'famille';
}

/** Mots qui disent de quel événement parle un acte. @type {Record<'n' | 'm' | 'd', RegExp>} */
const MOTS = {
  n: /naissance|baptême/i,
  m: /mariage/i,
  d: /décès|sépulture|inhumation/i,
};

const annee = (/** @type {string} */ date = '') => /\d{4}/.exec(date)?.[0];

/**
 * Événements de la fiche dont l'acte a été vu : « n » naissance, « m » mariage, « d » décès.
 * Un acte compte si son titre nomme l'événement et porte son année : celui d'un enfant ou d'un conjoint a une autre date.
 * Une mention en marge de son propre acte de naissance compte aussi.
 * @param {import('./donnees.js').Fiche} fiche
 * @returns {string}
 */
export function actesVus({ nom = '', naissance, deces, mariages = [], sources, ev }) {
  if (!sources) return ev ?? ''; // arbre.json : déjà calculé par alleger()
  const titres = sources
    .filter(({ type }) => type === 'acte' || type === 'registre')
    .map(({ titre }) => titre);
  const vu = (/** @type {'n' | 'm' | 'd'} */ quoi, /** @type {string} */ date) =>
    titres.filter((titre) => MOTS[quoi].test(titre) && titre.includes(annee(date) ?? '?'));
  const livret = titres.some(
    (titre) => titre.startsWith('Livret de famille') && titre.includes(nom.split(' ')[0]),
  );
  const actesNaissance = vu('n', naissance);
  const enMarge = (/** @type {'m' | 'd'} */ quoi) =>
    actesNaissance.some((titre) => {
      const mention = /(?:avec|mention).*$/.exec(titre)?.[0] ?? '';
      return /marge|mention/.test(titre) && MOTS[quoi].test(mention);
    });
  return [
    (actesNaissance.length || livret) && 'n',
    mariages.length && mariages.every(({ date }) => vu('m', date).length || enMarge('m')) && 'm',
    (vu('d', deces).length || (deces && enMarge('d'))) && 'd',
  ]
    .filter(Boolean)
    .join('');
}

/**
 * Retire les histoires et les sources d'une fiche et de ses ancêtres.
 * Il en reste le nombre d'histoires (`nh`), le niveau de preuve (`pv`) et les événements prouvés (`ev`).
 * @param {import('./donnees.js').Fiche} fiche
 * @returns {import('./donnees.js').Fiche}
 */
export function alleger(fiche) {
  const { histoire, sources, parents, ...reste } = fiche;
  if (histoire?.length) reste.nh = histoire.length;
  const niveau = preuve(sources);
  if (niveau) reste.pv = niveau;
  const vus = actesVus(fiche);
  if (vus) reste.ev = vus;
  // `parents` reste en dernier : l'ordre des champs compte pour comparer arbre.json à famille.json
  return parents ? { ...reste, parents: parents.map(alleger) } : reste;
}

/** Allège une famille entière. @param {import('./donnees.js').Famille} famille */
export const allegerFamille = (famille) => ({ ...famille, arbre: alleger(famille.arbre) });
