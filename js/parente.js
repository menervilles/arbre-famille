// Lien entre deux personnes : ancêtres communs, couple, ou chemin le plus court. Calcul seul, sans toucher à la page.
// Les frères et sœurs de fratries.json comptent aussi.

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./donnees.js').Fiche} Fiche */

/**
 * Une personne dans le calcul. Un ancêtre présent dans deux branches n'y est qu'une fois.
 * `rang` : elle vient de fratries.json, et se lit dans la fiche de `personne`, à ce rang.
 * Sans `personne` : un parent connu seulement par fratries.json, qui n'a pas de fiche.
 * `piste` : son lien avec ses parents n'est pas prouvé. Pour un ancêtre, `pisteEnfant` dit la même chose vers son enfant.
 * @typedef {object} Noeud
 * @property {Fiche} fiche
 * @property {Personne} [personne]
 * @property {number} [rang]
 * @property {boolean} piste
 * @property {boolean} pisteEnfant
 * @property {Noeud[]} parents
 * @property {Noeud[]} enfants
 */

/** Ancêtres communs, et le chemin de chacun jusqu'à eux, sans eux. @typedef {{ communs: Noeud[], versA: Noeud[], versB: Noeud[] }} Cousinage */

/** @param {string} nom @param {'M' | 'F' | '?'} sexe @returns {Noeud} */
const sansFiche = (nom, sexe) => ({
  fiche: { nom, sexe, inconnu: nom === '?' },
  piste: false,
  pisteEnfant: false,
  parents: [],
  enfants: [],
});

/** Même nom et même naissance. @param {Fiche} a @param {Fiche} b */
const estLeMeme = (a, b) => Boolean(a.naissance) && a.nom === b.nom && a.naissance === b.naissance;

/**
 * Relie les personnes d'une famille entre elles.
 * @param {Personne[]} personnes
 * @param {Record<string, import('./donnees.js').Fratrie>} fratries
 * @returns {Map<Fiche, Noeud>}
 */
export function relier(personnes, fratries) {
  /** @type {Map<Fiche, Noeud>} */
  const noeuds = new Map();
  const uniques = personnes.filter((p) => !p.doublon);
  for (const personne of uniques) {
    const { fiche } = personne;
    const pisteEnfant = Boolean(fiche.hypothese || fiche.inconnu);
    noeuds.set(fiche, { fiche, personne, piste: false, pisteEnfant, parents: [], enfants: [] });
  }
  const attacher = (/** @type {Noeud} */ enfant, /** @type {Noeud} */ parent) => {
    enfant.parents.push(parent);
    parent.enfants.push(enfant);
  };
  const faites = new Set();
  for (const personne of uniques) {
    const noeud = noeuds.get(personne.fiche);
    for (const parent of personne.parents) attacher(noeud, noeuds.get(parent.fiche));
    const cle = personne.fiche.fratrie;
    if (personne.fiche.masque || !fratries[cle] || faites.has(cle)) continue;
    faites.add(cle);
    const { pere, mere, enfants } = fratries[cle];
    if (!noeud.parents.length) {
      if (pere) attacher(noeud, sansFiche(pere, 'M'));
      if (mere) attacher(noeud, sansFiche(mere, 'F'));
      // Des sœurs dont aucun parent n'est connu restent des sœurs
      if (!pere && !mere) attacher(noeud, sansFiche('?', '?'));
    }
    enfants.forEach((fiche, rang) => {
      if (fiche.voir) return;
      const siens = noeud.parents.filter(
        ({ fiche: { sexe } }) => !fiche.demi || fiche.demi.par === (sexe === 'F' ? 'mere' : 'pere'),
      );
      // L'enfant d'un premier mariage est écrit deux fois : avec ses frères, puis avec ses demi-frères
      const deja = siens
        .flatMap(({ enfants: connus }) => connus)
        .find((n) => n.rang !== undefined && estLeMeme(n.fiche, fiche));
      const frere = deja ?? {
        fiche,
        personne,
        rang,
        piste: Boolean(fiche.hypothese),
        pisteEnfant: false,
        parents: [],
        enfants: [],
      };
      noeuds.set(fiche, frere);
      for (const parent of siens) if (!frere.parents.includes(parent)) attacher(frere, parent);
    });
  }
  return noeuds;
}

/**
 * Parcourt de proche en proche, et retient d'où l'on vient.
 * @param {Noeud} depart
 * @param {(noeud: Noeud) => Noeud[]} suivants
 * @returns {Map<Noeud, Noeud | null>}
 */
function parcourir(depart, suivants) {
  /** @type {Map<Noeud, Noeud | null>} */
  const venus = new Map([[depart, null]]);
  for (const noeud of venus.keys()) {
    for (const suivant of suivants(noeud)) if (!venus.has(suivant)) venus.set(suivant, noeud);
  }
  return venus;
}

/** Du départ jusqu'à l'arrivée, comprise. @param {Map<Noeud, Noeud | null>} venus @param {Noeud} arrivee */
function remonter(venus, arrivee) {
  const chemin = [];
  for (let n = arrivee; n; n = venus.get(n)) chemin.unshift(n);
  return chemin;
}

const versParents = (/** @type {Noeud} */ { parents }) => parents;
const versEnfants = (/** @type {Noeud} */ { enfants }) => enfants;

/**
 * Tous les cousinages de deux personnes, du plus proche au plus lointain. Un couple d'ancêtres communs compte une fois.
 * @param {Noeud} a
 * @param {Noeud} b
 * @returns {Cousinage[]}
 */
export function cousinages(a, b) {
  const deA = parcourir(a, versParents);
  const deB = parcourir(b, versParents);
  /** @type {Cousinage[]} */
  const trouves = [];
  for (const commun of deA.keys()) {
    if (!deB.has(commun) || (commun.personne && commun.fiche.inconnu)) continue;
    const versA = remonter(deA, commun).slice(0, -1);
    const versB = remonter(deB, commun).slice(0, -1);
    // Un ancêtre d'un ancêtre commun n'apprend rien de plus
    if (versA.some((n) => deB.has(n)) || versB.some((n) => deA.has(n))) continue;
    const couple = trouves.find(
      (t) => t.versA.at(-1) === versA.at(-1) && t.versB.at(-1) === versB.at(-1),
    );
    if (couple && versA.length && versB.length) couple.communs.push(commun);
    else trouves.push({ communs: [commun], versA, versB });
  }
  // À distance égale, le cousinage de même génération d'abord, puis l'ordre des noms : la réponse est la même dans les deux sens
  const total = (/** @type {Cousinage} */ c) => c.versA.length + c.versB.length;
  const ecart = (/** @type {Cousinage} */ c) => Math.abs(c.versA.length - c.versB.length);
  const nom = (/** @type {Cousinage} */ c) => c.communs[0].fiche.nom;
  return trouves.sort(
    (x, y) => total(x) - total(y) || ecart(x) - ecart(y) || nom(x).localeCompare(nom(y)),
  );
}

/** Enfants que deux personnes ont eus ensemble. @param {Noeud} a @param {Noeud} b */
export const enfantsCommuns = (a, b) =>
  a === b ? [] : a.enfants.filter((enfant) => enfant.parents.includes(b));

/** Descendant commun le plus proche, ou undefined. @param {Noeud} a @param {Noeud} b */
export function descendantCommun(a, b) {
  const deB = parcourir(b, versEnfants);
  return [...parcourir(a, versEnfants).keys()].find((n) => deB.has(n));
}

/** Chemin le plus court, par les parents et les enfants. @param {Noeud} a @param {Noeud} b */
export function chemin(a, b) {
  const venus = parcourir(a, (n) => [...n.enfants, ...n.parents]);
  return venus.has(b) ? remonter(venus, b) : [];
}

/** Le lien entre ces deux voisins est-il une piste ? @param {Noeud} a @param {Noeud} b */
export function estPiste(a, b) {
  const [enfant, parent] = a.parents.includes(b) ? [a, b] : [b, a];
  return enfant.piste || parent.pisteEnfant;
}

/** Couples de l'arbre dont les deux époux sont cousins, du plus proche au plus lointain. @param {Map<Fiche, Noeud>} noeuds */
export function couplesCousins(noeuds) {
  /** @type {{ a: Noeud, b: Noeud, cousinage: Cousinage }[]} */
  const couples = [];
  for (const { parents } of new Set(noeuds.values())) {
    const [a, b] = parents;
    if (!b || couples.some((c) => c.a === a && c.b === b)) continue;
    const [cousinage] = cousinages(a, b);
    if (cousinage) couples.push({ a, b, cousinage });
  }
  const distance = (/** @type {Cousinage} */ c) => c.versA.length + c.versB.length;
  return couples.sort((x, y) => distance(x.cousinage) - distance(y.cousinage));
}
