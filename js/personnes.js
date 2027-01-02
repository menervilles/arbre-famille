// Façons de nommer et de décrire une personne. Aucune écriture dans la page ici.
import { racine } from './donnees.js';
import { preuve } from './preuve.js';

/** @typedef {import('./donnees.js').Personne} Personne */

const GENERATIONS = ['', 'Parents', 'Grands-parents', 'Arrière-grands-parents'];
export const nomGeneration = (/** @type {number} */ n) => GENERATIONS[n] || `${n}e génération`;

/** Enlève accents, majuscules et ponctuation. @param {string} texte */
export const simplifier = (texte) =>
  texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** @param {string} texte */
export const majuscule = (texte) => texte[0].toUpperCase() + texte.slice(1);

/** « de » ou « d’ » devant un prénom. @param {string} nom */
export const de = (nom) => (/^[AEIOUYÉÈÊH]/i.test(nom) ? 'd’' : 'de ') + nom;

/** Première année citée dans une date, ou 0. @param {string} [date] */
export const anneeDe = (date) => Number(/\d{4}/.exec(date || '')?.[0] ?? 0);

/** Personne dont on ne sait rien encore. @param {Personne} p */
export const estATrouver = (p) => p.lignes[0] === 'à trouver';

/** Sépare les prénoms et le nom, grâce aux majuscules. @param {Personne} p @returns {[string, string]} */
export function separerNom(p) {
  const mots = p.nom.replace(' ?', '').split(' ');
  const nom = mots.filter((mot) => mot.length > 2 && mot === mot.toUpperCase());
  const prenoms = mots.filter((mot) => !nom.includes(mot));
  return [p.usage || prenoms.join(' '), nom.join(' ')];
}

/** Premier prénom d'une liste, sans s'arrêter à « Saint ». @param {string} prenoms */
export const premierPrenom = (prenoms) => prenoms.split(/[ -]/).find((mot) => mot !== 'Saint');

/** Prénom d'usage, ou premier prénom. @param {Personne} p */
export const prenom = (p) => (estATrouver(p) ? '?' : (p.usage || separerNom(p)[0]).split(' ')[0]);

/** @param {Personne} p */
export const initiales = (p) =>
  (!estATrouver(p) &&
    separerNom(p)
      .map((mot) => mot[0] || '')
      .join('')) ||
  '?';

/** D'après le sexe, sinon d'après l'ordre des parents : le père, puis la mère. @param {Personne} p */
export const estFemme = (p) =>
  p.fiche.sexe ? p.fiche.sexe === 'F' : p.enfant?.parents.indexOf(p) === 1;

/** « père », « mère », ou « parent » si on l'ignore. @param {Personne} p */
export const role = (p) => (p.fiche.sexe === '?' ? 'parent' : estFemme(p) ? 'mère' : 'père');

/** « mère de Jeanne ». @param {Personne} p */
export const lienAvecEnfant = (p) => `${role(p)} ${de(prenom(p.enfant))}`;

/** « arrière-grand-père de Line ». @param {Personne} p */
export function lienAvecDepart(p) {
  const debut =
    p.generation === 2
      ? `grand-${role(p)}`
      : p.generation === 3
        ? `arrière-grand-${role(p)}`
        : `ancêtre à la ${nomGeneration(p.generation)}`;
  return `${debut} ${de(prenom(racine()))}`;
}

/** Niveau de preuve, ou '' pour les personnes vivantes, à trouver, ou de départ. @param {Personne} p */
export function niveauDePreuve(p) {
  if (p.fiche.masque || !p.generation || estATrouver(p)) return '';
  return p.fiche.hypothese ? 'piste' : p.fiche.pv || preuve(p.fiche.sources);
}
