// Morceaux communs aux chapitres du récit : noms cliquables, sources, pistes.
import { esc } from './dom.js';
import { fratries, personnesAffichees } from './donnees.js';
import { separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {{ titre: string, url: string }} Lien */

/** Un ancêtre affiché, par son `id` ou par son nom complet. @param {string} cle @returns {Personne} */
export function trouver(cle) {
  const p = personnesAffichees().find((a) => !a.doublon && (a.fiche.id === cle || a.nom === cle));
  if (!p) throw new Error(`Récit : personne introuvable, ${cle}`);
  return p;
}

/** Prénom qui ouvre la fiche. Souligné en pointillés si l'ancêtre est une piste. @param {string} cle @param {string} [texte] */
export const nom = (cle, texte) => nomDe(trouver(cle), texte);

/** Même lien, pour une personne déjà trouvée. @param {Personne} p @param {string} [texte] */
export function nomDe(p, texte) {
  const ecrit = texte ?? separerNom(p)[0];
  return `<a class="nm${p.incertaine ? ' u' : ''}" href="#" data-id="${p.id}">${esc(ecrit)}</a>`;
}

/**
 * Prénom d'un frère ou d'une sœur : ouvre la fiche de l'ancêtre, à sa ligne.
 * Simple texte tant qu'il n'est pas dans fratries.json.
 * @param {string} cle ancêtre dont c'est le frère ou la sœur
 * @param {string} prenom début de son nom dans fratries.json
 * @param {string} [texte] texte du lien, le prénom par défaut
 */
export function frere(cle, prenom, texte = prenom) {
  const p = trouver(cle);
  const rang = (fratries[p.fiche.fratrie]?.enfants ?? []).findIndex((e) =>
    e.nom?.startsWith(`${prenom} `),
  );
  if (rang < 0) return esc(texte);
  return `<a class="nm" href="#" data-id="${p.id}" data-frere="${rang}">${esc(texte)}</a>`;
}

/** Évite un guillemet, un deux-points ou « 1er » seul en bout de ligne. @param {string} html */
export const insecables = (html) =>
  html.replace(/« | (?=[»:;?!])|(?<=\b1er|n°) /g, (signe) => signe.replace(' ', '\u00a0'));

/** @param {Lien[]} liens */
export const sources = (...liens) =>
  `<p class="so">${liens.length > 1 ? 'Sources' : 'Source'} : ${liens
    .map(
      ({ titre, url }) =>
        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(titre)}</a>`,
    )
    .join(', ')}</p>`;

/** Encadré pour ce qui n'est pas prouvé. @param {string} contenu en HTML */
export const piste = (contenu) => `<div class="pi"><em>Piste, non prouvée</em>${contenu}</div>`;
