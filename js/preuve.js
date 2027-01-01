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

/**
 * Retire les histoires et les sources d'une fiche et de ses ancêtres.
 * Il en reste le nombre d'histoires (`nh`) et le niveau de preuve (`pv`).
 * @param {import('./donnees.js').Fiche} fiche
 * @returns {import('./donnees.js').Fiche}
 */
export function alleger({ histoire, sources, parents, ...reste }) {
  if (histoire?.length) reste.nh = histoire.length;
  const niveau = preuve(sources);
  if (niveau) reste.pv = niveau;
  // `parents` reste en dernier : l'ordre des champs compte pour comparer arbre.json à famille.json
  return parents ? { ...reste, parents: parents.map(alleger) } : reste;
}

/** Allège une famille entière. @param {import('./donnees.js').Famille} famille */
export const allegerFamille = (famille) => ({ ...famille, arbre: alleger(famille.arbre) });
