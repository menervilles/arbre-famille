// Graphique du chapitre « 1856 » : qui signe, mariage après mariage.
import { esc } from './dom.js';
import { nomDe, trouver } from './recit-outils.js';
import { separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** 1 : signe l'acte. 0 : ne signe pas. null : mort, ou absent ce jour-là. @typedef {0 | 1 | null} Signe */
/**
 * @typedef {object} Noce
 * @property {string} date
 * @property {string} enfant enfant du couple dans l'arbre : ses parents sont les mariés
 * @property {[Signe, Signe]} maries
 * @property {[Signe, Signe, Signe, Signe]} parents père et mère du marié, puis de la mariée
 */

/** Trois écritures, pour que les signatures ne se ressemblent pas toutes. */
const PLUMES = [
  'M3 20C8 4 14 4 12 16S18 24 22 14s6 2 9 4 6-10 9-3 9 2 14-4',
  'M4 8c6-4 10 2 6 9s-4 8 4 3 7-9 9-3 5 4 8-1 5 1 8 2 9-2 15-8',
  'M3 17c5-12 11-14 11-5s-7 14-1 9 8-10 11-4 6 3 8-2 6 5 10 2 7-3 12-2',
];

/** @param {Signe} signe @param {number} rang */
const trace = (signe, rang) =>
  signe === null
    ? '<i class="rien"></i>'
    : signe
      ? `<i class="oui"><svg viewBox="0 0 57 28" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="${PLUMES[rang % PLUMES.length]}"/></svg></i>`
      : '<i></i>';

/** @param {Signe[]} signes */
const compter = (signes) =>
  `${signes.filter(Boolean).length} sur ${signes.filter((s) => s !== null).length}`;

/** « Jean Page » : un seul prénom suffit ici. @param {Personne} p @param {string} [prenoms] */
function court(p, prenoms) {
  const [tous, famille] = separerNom(p);
  const nom = famille.toLowerCase().replace(/(^|[- ])\p{L}/gu, (lettre) => lettre.toUpperCase());
  return nomDe(p, `${prenoms ?? tous} ${nom}`);
}

/** @param {Noce[]} noces */
export function signatures(noces) {
  const rangees = noces.map(({ date, enfant, maries, parents }, rang) => {
    const [lui, elle] = trouver(enfant).parents;
    return `<li><b>${esc(date)}</b><span>${court(lui)} et ${court(elle)}</span><span class="pl" aria-hidden="true"><span>${maries.map((s, i) => trace(s, rang + i)).join('')}</span><span>${parents.map((s, i) => trace(s, rang + i + 1)).join('')}</span></span><span class="lu">Signent : ${compter(maries)} chez les mariés, ${compter(parents)} chez leurs parents.</span></li>`;
  });
  return `<figure class="sig"><ol><li class="tete" aria-hidden="true"><b></b><span></span><span class="pl"><span>Les mariés</span><span>Leurs parents</span></span></li>${rangees.join('')}</ol></figure>`;
}
