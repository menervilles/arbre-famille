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
 * Actes qui prouvent chaque événement. Un acte compte si son titre nomme l'événement et porte son année :
 * celui d'un enfant ou d'un conjoint a une autre date. Une mention en marge de son propre acte de naissance compte aussi.
 * @param {import('./donnees.js').Fiche} fiche
 * @returns {{ n: Source[], m: Source[][], d: Source[] }} `m` : une liste par mariage
 */
export function actesDe({ nom = '', naissance, deces, mariages = [], sources = [] }) {
  const actes = sources.filter(({ type }) => type === 'acte' || type === 'registre');
  const dates = (/** @type {'n' | 'm' | 'd'} */ quoi, /** @type {string} */ date) =>
    actes.filter(({ titre }) => MOTS[quoi].test(titre) && titre.includes(annee(date) ?? '?'));
  const n = dates('n', naissance);
  const enMarge = (/** @type {'m' | 'd'} */ quoi) =>
    n.filter(({ titre }) => {
      const mention = /(?:avec|mention).*$/.exec(titre)?.[0] ?? '';
      return /marge|mention/.test(titre) && MOTS[quoi].test(mention);
    });
  const livret = actes.filter(
    ({ titre }) => titre.startsWith('Livret de famille') && titre.includes(nom.split(' ')[0]),
  );
  return {
    n: [...new Set([...n, ...livret])],
    m: mariages.map(({ date }) => [...new Set([...dates('m', date), ...enMarge('m')])]),
    d: deces ? [...new Set([...dates('d', deces), ...enMarge('d')])] : [],
  };
}

/**
 * Événements de la fiche dont l'acte a été vu : « n » naissance, « m » mariage, « d » décès.
 * @param {import('./donnees.js').Fiche} fiche
 * @returns {string}
 */
export function actesVus(fiche) {
  if (!fiche.sources) return fiche.ev ?? ''; // arbre.json : déjà calculé par alleger()
  const { n, m, d } = actesDe(fiche);
  const vus = {
    n: n.length > 0,
    m: m.length > 0 && m.every((actes) => actes.length),
    d: d.length > 0,
  };
  return Object.entries(vus)
    .map(([lettre, vu]) => (vu ? lettre : ''))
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
