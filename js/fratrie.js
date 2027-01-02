// Frères et sœurs, dans la fiche d'un ancêtre et dans celles de ses parents.
// Une fratrie est écrite une seule fois dans fratries.json, même si plusieurs de ses enfants sont des ancêtres.
import { figurePortrait } from './composants.js';
import { $, esc, pluriel, regrouper } from './dom.js';
import { fratries, personnesAffichees } from './donnees.js';
import { estATrouver, estFemme, majuscule, separerNom } from './personnes.js';
import { preuve } from './preuve.js';
import { articleHistoire, etiquettePreuve, listeSources } from './sources.js';
import { ageA, friseVie, ordreDate } from './vie.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {import('./donnees.js').EnfantFratrie} EnfantFratrie */
/** @typedef {{ enfant: EnfantFratrie, rang: number }} Ligne */

/** Fratrie d'une personne. Jamais pour une personne vivante. @param {Personne} p */
const fratrieDe = (p) => (p.fiche.masque ? undefined : fratries[p.fiche.fratrie]);

/** @param {Personne} p @param {EnfantFratrie} enfant */
const estLuiMeme = (p, enfant) => Boolean(enfant.voir) && enfant.voir === p.fiche.id;

/** Frères et sœurs d'une personne, sans elle. `rang` est la place dans fratries.json. @param {Personne} p @returns {Ligne[]} */
export const freres = (p) =>
  (fratrieDe(p)?.enfants ?? [])
    .map((enfant, rang) => ({ enfant, rang }))
    .filter(({ enfant }) => !estLuiMeme(p, enfant));

/** L'ancêtre affiché que désigne `voir`. @param {EnfantFratrie} enfant */
const ancetre = (enfant) =>
  enfant.voir && personnesAffichees().find((p) => p.fiche.id === enfant.voir && !p.doublon);

/** @param {EnfantFratrie} enfant */
const ficheDe = (enfant) => ancetre(enfant)?.fiche ?? enfant;

/** @param {EnfantFratrie} enfant */
const prenoms = (enfant) => {
  const { nom, usage = '' } = ficheDe(enfant);
  return separerNom(/** @type {Personne} */ ({ nom, usage }))[0] || nom;
};

/** Le plus parlant, en quelques mots : mort jeune, métier, mariage ou décès. @param {EnfantFratrie} enfant */
function enBref(enfant) {
  const { naissance, deces, metier, mariages, hypothese, sexe } = enfant;
  if (hypothese) return 'piste';
  const age = ageA(naissance, deces);
  const ans = Number(/\d+/.exec(age)?.[0] ?? 99);
  const annee = /\d{4}/.exec(deces || '')?.[0];
  if (ans < 15) return `† ${annee}, ${ans ? age : 'avant 1 an'}`;
  if (metier) return metier;
  const noces = /\d{4}/.exec(mariages?.[0]?.date || '')?.[0];
  if (noces) return `marié${sexe === 'F' ? 'e' : ''} en ${noces}`;
  return annee ? `† ${annee}${age && `, ${age}`}` : '';
}

/** Date courte devant un nom : « 1847 », « v. 1730 », « ? ». @param {EnfantFratrie} enfant */
function annee(enfant) {
  const { naissance = '' } = ficheDe(enfant);
  const trouvee = /\d{4}/.exec(naissance)?.[0];
  return trouvee ? (/^vers/.test(naissance) ? 'v. ' : '') + trouvee : '?';
}

/** « Frère de Jean Zéphir LEZEAU » : rappelle dans quelle fiche on se trouve. @param {EnfantFratrie} enfant @param {Personne} lui */
function parente(enfant, lui) {
  const elle = enfant.sexe === 'F';
  const lien = `${enfant.demi ? 'demi-' : ''}${elle ? 'sœur' : 'frère'}`;
  const [prenomLui] = separerNom(lui);
  return `<div class="de">${majuscule(lien)} ${/^[aeiouyéèêh]/i.test(prenomLui) ? 'd’' : 'de '}${esc(lui.nom)}</div>`;
}

/** @param {EnfantFratrie} enfant @param {Personne} [lui] */
function details(enfant, lui) {
  const niveau = enfant.hypothese ? 'piste' : preuve(enfant.sources);
  return [
    `<h4>${esc(enfant.nom)}</h4>`,
    lui && !estATrouver(lui) ? parente(enfant, lui) : '',
    figurePortrait(enfant),
    friseVie(enfant, enfant.sexe === 'F'),
    niveau && etiquettePreuve(niveau, enfant),
    ...(enfant.histoire ?? []).map(articleHistoire),
    listeSources(enfant.sources),
  ].join('');
}

/** @param {Ligne} ligne @param {Personne} [lui] */
function rangee({ enfant, rang }, lui) {
  const nom = `<span class="an">${annee(enfant)}</span><b>${esc(prenoms(enfant))}</b>`;
  if (lui && estLuiMeme(lui, enfant)) {
    return `<li class="moi">${nom}<small>${estFemme(lui) ? 'elle-même' : 'lui-même'}</small></li>`;
  }
  const aussi = ancetre(enfant);
  if (aussi) {
    return `<li><button data-id="${aussi.id}">${nom}<small>aussi ancêtre, voir sa fiche</small></button></li>`;
  }
  return `<li><details data-rang="${rang}"${enfant.hypothese ? ' class="u"' : ''}><summary>${nom}<small>${esc([enBref(enfant), enfant.portrait && 'portrait'].filter(Boolean).join(', '))}</small></summary><div>${details(enfant, lui)}</div></details></li>`;
}

/** @param {Ligne[]} lignes @param {Personne} [lui] */
function liste(lignes, lui) {
  const ordre = (/** @type {Ligne} */ { enfant }) =>
    ordreDate(ficheDe(enfant).naissance) || Infinity;
  const rangees = [...lignes].sort((a, b) => ordre(a) - ordre(b) || a.rang - b.rang);
  return `<ol class="fra">${rangees.map((ligne) => rangee(ligne, lui)).join('')}</ol>`;
}

/** « Son frère », « Ses sœurs », « Ses frères et sœurs ». @param {Ligne[]} lignes @param {string} [debut] */
function titre(lignes, debut = '') {
  const garcons = lignes.some(({ enfant }) => ficheDe(enfant).sexe !== 'F');
  const filles = lignes.some(({ enfant }) => ficheDe(enfant).sexe !== 'M');
  const s = pluriel(lignes.length);
  const noms = [garcons && `${debut}frère${s}`, filles && `${debut}sœur${s}`].filter(Boolean);
  return `${s ? 'Ses' : noms[0] === 'sœur' ? 'Sa' : 'Son'} ${noms.join(' et ')}`.replace(
    /^Son demi-sœur/,
    'Sa demi-sœur',
  );
}

/** Ce qui a été lu, et ce qui manque. @param {import('./donnees.js').Fratrie} fratrie */
function etatRecherche({ recherche }) {
  const debut = recherche?.complete ? 'Recherche complète.' : 'Liste sans doute incomplète.';
  const suite = recherche?.texte ?? 'Les registres n’ont pas encore été lus pour cette famille.';
  return `<p class="etatr"><b>${debut}</b> ${esc(suite)}</p>`;
}

/** Demi-frères et demi-sœurs, regroupés par autre parent. @param {Ligne[]} lignes @param {(lignes: Ligne[], avec: string) => string} nommer @param {Personne} [lui] */
function groupesDemi(lignes, nommer, lui) {
  const parParent = regrouper(lignes, ({ enfant }) => enfant.demi.avec);
  return [...parParent]
    .map(([avec, groupe]) => `<h3>${esc(nommer(groupe, avec))}</h3>${liste(groupe, lui)}`)
    .join('');
}

/** Partie de la fiche d'un ancêtre : ses frères et sœurs, avec lui à sa place. @param {Personne} p */
export function freresEtSoeurs(p) {
  const fratrie = fratrieDe(p);
  const autres = freres(p);
  if (!fratrie || !autres.length) return '';
  const memeCouple = autres.filter(({ enfant }) => !enfant.demi);
  const lui = fratrie.enfants.findIndex((enfant) => estLuiMeme(p, enfant));
  const complets =
    lui < 0 ? memeCouple : [...memeCouple, { enfant: fratrie.enfants[lui], rang: lui }];
  const entete = estATrouver(p) ? 'Les enfants connus de ses parents' : titre(memeCouple);
  return [
    memeCouple.length ? `<h3>${entete}</h3>${liste(complets, p)}` : '',
    groupesDemi(
      autres.filter(({ enfant }) => enfant.demi),
      (groupe, avec) => `${titre(groupe, 'demi-')}, avec ${avec}`,
      p,
    ),
    etatRecherche(fratrie),
  ].join('');
}

/** Partie de la fiche d'un parent : ses enfants qui ne sont pas dans cette lignée. @param {Personne} p */
export function autresEnfants(p) {
  const fratrie = p.enfant && fratrieDe(p.enfant);
  if (!fratrie) return '';
  const cote = estFemme(p) ? 'mere' : 'pere';
  const autres = freres(p.enfant).filter(({ enfant }) => !enfant.demi || enfant.demi.par === cote);
  if (!autres.length) return '';
  const memeCouple = autres.filter(({ enfant }) => !enfant.demi);
  const pluriels = pluriel(memeCouple.length);
  const entete = estATrouver(p.enfant)
    ? 'Ses enfants connus'
    : pluriels
      ? 'Ses autres enfants'
      : 'Son autre enfant';
  return [
    memeCouple.length ? `<h3>${entete}</h3>${liste(memeCouple)}` : '',
    groupesDemi(
      autres.filter(({ enfant }) => enfant.demi),
      (groupe, avec) => `${groupe.length > 1 ? 'Ses enfants' : 'Son enfant'} avec ${avec}`,
    ),
    etatRecherche(fratrie),
  ].join('');
}

/** Pastille « +4 » de la vue arbre. @param {Personne} p */
export function pastille(p) {
  const nombre = estATrouver(p) ? 0 : freres(p).length;
  if (!nombre) return '';
  const titreComplet = majuscule(`${nombre} ${nombre > 1 ? 'frères et sœurs' : 'frère ou sœur'}`);
  return `<span class="nf" title="${titreComplet}"><span aria-hidden="true">+${nombre}</span><span class="lu">, ${titreComplet}</span></span>`;
}

/** Déplie un frère ou une sœur dans la fiche ouverte. @param {number} rang */
export function ouvrirFrere(rang) {
  const bloc = $('lien').querySelector(`details[data-rang="${rang}"]`);
  if (!bloc) return;
  bloc.open = true;
  bloc.scrollIntoView({ block: 'center' });
  bloc.querySelector('summary').focus({ preventScroll: true });
}
