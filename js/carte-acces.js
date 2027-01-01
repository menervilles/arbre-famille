// Entrée de la vue carte. Son code n'est chargé qu'au besoin, ou quand la page est au calme (voir differe.js).
import { forme } from './composants.js';
import { $, differer } from './dom.js';
import { etat } from './etat.js';
import { actualiserPanneau } from './panneau.js';

const carte = differer(async () => {
  const module = await import('./carte.js');
  module.initialiserCarte();
  return module;
});

export const prechargerCarte = () => carte.charger();

export async function afficherCarte() {
  if (!carte.module) {
    actualiserPanneau();
    annoncerChargement();
    try {
      await carte.charger();
    } catch {
      // Certains navigateurs retiennent l'échec d'un module : seule une nouvelle page le redemande
      annoncerChargement({ reessayer: () => location.reload() });
      return;
    }
    if (etat.vue !== 'carte') return; // vue quittée pendant le chargement
  }
  await carte.module.afficherCarte();
}

/** Passe des naissances aux décès, ou l'inverse. @param {import('./carte-donnees.js').Champ} champ */
export const changerLieux = (champ) => carte.module?.changerLieux(champ);

/** La prochaine ouverture montrera toute la carte. */
export const oublierCadrage = () => carte.module?.oublierCadrage();

/** Message à la place de la carte. Avec `reessayer`, c'est une panne. @param {{ reessayer?: () => void }} [options] */
export function annoncerChargement({ reessayer } = {}) {
  $('cw').className = reessayer ? 'charge panne' : 'charge';
  $('cl').innerHTML = reessayer ? '' : '<p>Les lieux s’affichent avec la carte.</p>';
  const message = reessayer
    ? 'La carte n’a pas pu se charger. Vérifiez votre connexion.'
    : 'Chargement de la carte…';
  $('att').innerHTML =
    `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${forme(0)}"/></svg><p>${message}</p>${reessayer ? '<button>Réessayer</button>' : ''}`;
  $('att')
    .querySelector('button')
    ?.addEventListener('click', () => reessayer());
}
