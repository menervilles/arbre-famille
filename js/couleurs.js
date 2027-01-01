// Couleurs des personnes : par branche, ou par lieu de naissance.
import { etat } from './etat.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** Couleur de la branche, un peu plus sombre une génération sur deux. @param {Personne} p */
export function couleurBranche(p) {
  const variable = p.generation < 2 ? (p.branche ? 'c' : 'a') : 'abcd'[p.branche];
  return `color-mix(in oklab,var(--${variable}),#000 ${(p.generation % 2) * 13}%)`;
}

/** Couleur dans l'arbre : celle de la branche, jaune pour la personne de départ. @param {Personne} p */
export const teinte = (p) => (p.generation < 1 ? 'var(--sun)' : couleurBranche(p));

/**
 * Légende par lieu de naissance. Le premier lieu qui convient l'emporte.
 * @typedef {{ couleur: string, nom: string, convient: (lieu: string) => boolean }} Repere
 * @type {Record<string, Repere[]>}
 */
const REPERES = {
  line: [
    {
      couleur: 'var(--c)',
      nom: 'Savigny-en-Véron',
      convient: (lieu) => lieu.startsWith('Savigny'),
    },
    {
      couleur: '#a8432c',
      nom: 'Ailleurs en Touraine',
      convient: (lieu) => /^(Cravant|Avoine|Beaumont|Braye|Vallères)/.test(lieu),
    },
    { couleur: '#2f6b63', nom: 'Plus loin', convient: (lieu) => lieu !== '?' },
    { couleur: '#8b7480', nom: 'Lieu inconnu', convient: () => true },
  ],
  stephane: [
    {
      couleur: 'var(--c)',
      nom: 'La Désirade',
      convient: (lieu) => lieu === 'La Désirade',
    },
    {
      couleur: 'var(--b)',
      nom: 'Ailleurs en Guadeloupe',
      convient: (lieu) =>
        /^(Les Abymes|Morne|Petit-Bourg|Saint-François|Terre-de|Les Saintes|Capesterre|Trois-Riv|Anse-Bertrand)/.test(
          lieu,
        ),
    },
    { couleur: '#7a4fa3', nom: 'Hors de Guadeloupe', convient: (lieu) => lieu !== '?' },
    { couleur: '#667f88', nom: 'Lieu inconnu', convient: () => true },
  ],
};

/** Lieu de naissance, « ? » s'il manque, null pour une personne vivante. @param {Personne} p */
function lieuDeNaissance(p) {
  if (!p.lignes.length) return null;
  const suite = /^Née?(?: |(?=,))(.*)$/.exec(p.lignes[0])?.[1] ?? '';
  const lieu = suite.split(', ').slice(1).join(', ');
  return !lieu || lieu.includes('lieu ?') ? '?' : lieu;
}

/** @param {Personne} p */
function repere(p) {
  const lieu = lieuDeNaissance(p);
  return lieu === null ? null : REPERES[etat.famille].find(({ convient }) => convient(lieu));
}

/** @param {Personne} p */
export const couleurLieu = (p) => repere(p)?.couleur ?? 'var(--ground)';

/**
 * Lieux à montrer dans la légende, avec le nombre de personnes.
 * @param {Personne[]} liste
 */
export function compterParLieu(liste) {
  const reperes = liste.filter((p) => !p.incertaine && !p.doublon).map(repere);
  return REPERES[etat.famille]
    .map(({ couleur, nom }, i, tous) => ({
      couleur,
      nom,
      nombre: reperes.filter((r) => r === tous[i]).length,
    }))
    .filter(({ nombre }) => nombre);
}
