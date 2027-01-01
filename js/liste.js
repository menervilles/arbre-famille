// Vue liste : tous les ancêtres par génération, puis ce qu'il reste à trouver.
import { cartePersonne, prenomUsage } from './composants.js';
import { $, esc, grandEcran, pluriel } from './dom.js';
import { personnesAffichees, profondeur } from './donnees.js';
import { etat } from './etat.js';
import { estATrouver, initiales, niveauDePreuve, nomGeneration } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** @param {string} titre @param {Personne[]} liste */
const contenuGroupe = (titre, liste) =>
  `<summary>${titre}<span>${liste.length} personne${pluriel(liste.length)}</span></summary><div>${liste.map((p) => cartePersonne(p, '')).join('')}</div>`;

/** À appeler quand la famille change : la liste sera réécrite à sa prochaine ouverture. */
export function viderListe() {
  $('gens').innerHTML = '';
}

/** Écrit la liste si besoin, et marque la personne choisie. */
export function afficherListe() {
  const generations = $('gens');
  if (!generations.firstChild) ecrireListe(generations);
  generations.querySelector('.sel')?.classList.remove('sel');
  if (etat.choisie.generation) {
    generations.querySelector(`[data-id="${etat.choisie.id}"]`)?.classList.add('sel');
  }
}

/** @param {HTMLElement} generations */
function ecrireListe(generations) {
  const uniques = personnesAffichees().filter((p) => !p.doublon);
  const groupes = [];
  for (let n = 1; n <= profondeur(); n++) {
    const liste = uniques.filter((p) => p.generation === n && !estATrouver(p));
    if (!liste.length) continue;
    const ouvert = grandEcran.matches || n < 4 ? ' open' : '';
    groupes.push(`<details class="g"${ouvert}>${contenuGroupe(nomGeneration(n), liste)}</details>`);
  }
  generations.innerHTML = groupes.join('');

  // Les parents supposés d'une personne elle-même incertaine attendront leur tour
  const aTrouver = uniques.filter(
    (p) => p.incertaine && !(p.fiche.hypothese && p.enfant.incertaine),
  );
  $('todo').innerHTML = aTrouver
    .map((p) => {
      const manque = estATrouver(p) ? 'Nom inconnu' : 'À confirmer par un acte';
      return `<li><button class="p u" data-id="${p.id}"><i>${initiales(p)}</i><span><b>${esc(p.nom)}</b>${prenomUsage(p)}${manque}</span></button></li>`;
    })
    .join('');

  const sansActe = uniques.filter((p) => ['releve', 'arbre'].includes(niveauDePreuve(p)));
  $('sans').hidden = !sansActe.length;
  $('sans').innerHTML = contenuGroupe('Sans acte pour l’instant', sansActe);
}
