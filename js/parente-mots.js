// Lien entre deux personnes, en français. Aucune écriture dans la page ici.
import { de, estFemme } from './personnes.js';

/** @typedef {import('./parente.js').Noeud} Noeud */
/** @typedef {import('./parente.js').Cousinage} Cousinage */

/** Les personnes vivantes n'ont pas de sexe écrit : on le déduit de leur place, père ou mère. @param {Noeud} n */
const estElle = ({ fiche, personne, rang }) =>
  personne && rang === undefined ? Boolean(estFemme(personne)) : fiche.sexe === 'F';
const accorder = (/** @type {Noeud} */ n, /** @type {string} */ lui, /** @type {string} */ elle) =>
  estElle(n) ? elle : lui;
/** « cousins », ou « cousines » pour deux femmes. @param {Noeud} a @param {Noeud} b @param {string} eux @param {string} elles */
const accorderDeux = (a, b, eux, elles) => (estElle(a) && estElle(b) ? elles : eux);

export const nomDe = (/** @type {Noeud} */ { fiche }) => (fiche.inconnu ? '?' : fiche.nom);

/** « X et Y ». @param {Noeud[]} noeuds */
export const enumerer = (noeuds) => noeuds.map(nomDe).join(' et ');

const generations = (/** @type {number} */ n) => `${n} génération${n > 1 ? 's' : ''}`;

/** « le grand-père », pour un ancêtre à `n` générations. @param {Noeud} ancetre @param {number} n */
function termeAncetre(ancetre, n) {
  const base = accorder(ancetre, 'père', 'mère');
  const article = accorder(ancetre, 'le', 'la');
  if (n === 1) return `${article} ${base}`;
  if (n === 2) return `${article} grand-${base}`;
  if (n <= 4) return `l’${'arrière-'.repeat(n - 2)}grand-${base}`;
  return accorder(ancetre, 'un ancêtre', 'une ancêtre');
}

/** Frère ou sœur d'un ancêtre : « l’oncle », « la grand-tante ». @param {Noeud} oncle @param {number} n */
function termeOncle(oncle, n) {
  if (n === 2) return accorder(oncle, 'l’oncle', 'la tante');
  if (n === 3) return accorder(oncle, 'le grand-oncle', 'la grand-tante');
  if (n === 4) return accorder(oncle, 'l’arrière-grand-oncle', 'l’arrière-grand-tante');
  return accorder(oncle, 'le frère d’un ancêtre', 'la sœur d’un ancêtre');
}

/** Ce que sont deux personnes qui ont un ancêtre commun. @param {Noeud} a @param {Noeud} b @param {Cousinage} cousinage */
function etre(a, b, { communs, versA, versB }) {
  const [da, db] = [versA.length, versB.length];
  if (da === 1 && db === 1) {
    const demi = communs.length === 1 && Math.max(a.parents.length, b.parents.length) > 1;
    const mots =
      estElle(a) === estElle(b)
        ? accorder(a, 'frères', 'sœurs')
        : `frère et ${demi ? 'demi-' : ''}sœur`;
    return `${demi ? 'demi-' : ''}${mots}`;
  }
  const cousins = accorderDeux(a, b, 'cousins', 'cousines');
  if (da === db) {
    if (da === 2) return `${cousins} ${accorderDeux(a, b, 'germains', 'germaines')}`;
    if (da === 3) return `${cousins} issu${accorderDeux(a, b, 's', 'es')} de germains`;
    return `${cousins} éloigné${accorderDeux(a, b, 's', 'es')}`;
  }
  return `${cousins}, à ${generations(Math.abs(da - db))} d’écart`;
}

/** Une phrase : « Firmin et Louise sont cousins germains ». @param {Noeud} a @param {Noeud} b @param {Cousinage} cousinage */
export function phrase(a, b, cousinage) {
  const [da, db] = [cousinage.versA.length, cousinage.versB.length];
  const [proche, loin, n] = da <= db ? [a, b, db] : [b, a, da];
  if (!da || !db) return `${nomDe(proche)} est ${termeAncetre(proche, n)} ${de(nomDe(loin))}`;
  if (Math.min(da, db) === 1 && n > 1) {
    return `${nomDe(proche)} est ${termeOncle(proche, n)} ${de(nomDe(loin))}`;
  }
  return `${nomDe(a)} et ${nomDe(b)} sont ${etre(a, b, cousinage)}`;
}

/** Ce que l'un est pour l'autre, sans les nommer : « cousins germains ». Pour un couple. @param {Noeud} a @param {Noeud} b @param {Cousinage} cousinage */
export const enBref = (a, b, cousinage) => {
  const [da, db] = [cousinage.versA.length, cousinage.versB.length];
  if (Math.min(da, db) > 1 || da === db) return etre(a, b, cousinage);
  return accorder(da < db ? a : b, 'oncle et nièce', 'tante et neveu');
};

/** D'où vient le lien : les ancêtres communs, et à quelle distance. @param {Noeud} a @param {Noeud} b @param {Cousinage} cousinage */
export function explication(a, b, { communs, versA, versB }) {
  const [da, db] = [versA.length, versB.length];
  const [proche, suite] = da <= db ? [a, versB] : [b, versA];
  if (Math.min(da, db) === 1 && suite.length > 1 && !suite.at(-1).fiche.inconnu) {
    const frere = suite.at(-1);
    const lien = `${nomDe(proche)} est ${accorder(proche, 'le frère', 'la sœur')} ${de(nomDe(frere))}`;
    const distance = suite.length - 1;
    const loin = suite[0];
    return `${lien}, ${termeAncetre(frere, distance)} ${finir(de(nomDe(loin)))}`;
  }
  if (!da || !db)
    return Math.max(da, db) > 1 ? `Il y a ${generations(Math.max(da, db))} entre eux.` : '';
  const debut =
    communs.length > 1
      ? `Leurs ancêtres communs sont ${enumerer(communs)}`
      : `Leur ancêtre commun est ${enumerer(communs)}`;
  if (communs[0].fiche.inconnu) return 'Leurs parents ne sont pas encore connus.';
  if (da === 1 && db === 1) {
    return communs.length > 1
      ? finir(`Leurs parents sont ${enumerer(communs)}`)
      : finir(`Leur parent commun est ${enumerer(communs)}`);
  }
  return da === db
    ? `${debut}, ${generations(da)} plus haut.`
    : `${debut} : ${generations(da)} au-dessus ${de(nomDe(a))}, ${generations(db)} au-dessus ${de(nomDe(b))}.`;
}

/** « son fils », « sa mère » : ce qu'est `suivant` pour `noeud`. @param {Noeud} noeud @param {Noeud} suivant */
export const pas = (noeud, suivant) =>
  noeud.parents.includes(suivant)
    ? accorder(suivant, 'son père', 'sa mère')
    : suivant.personne?.generation === 0
      ? 'son enfant' // la personne de départ n'a pas de sexe écrit
      : accorder(suivant, 'son fils', 'sa fille');

/** Termine une phrase, sans doubler le point d'une initiale. @param {string} texte */
export const finir = (texte) => (texte.endsWith('.') ? texte : `${texte}.`);

/** Mari et femme, ou seulement parents du même enfant. @param {Noeud} a @param {Noeud} b */
export function couple(a, b) {
  const maries = [
    [a, b],
    [b, a],
  ].some(([x, y]) => x.fiche.mariages?.some(({ avec }) => avec === y.fiche.nom));
  return maries ? 'mari et femme' : 'parents du même enfant';
}
