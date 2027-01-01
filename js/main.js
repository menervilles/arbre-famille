// Point d'entrée de la page : charge l'arbre, l'affiche, puis ajoute les histoires et les sources.
import { prechargerCarte } from './carte-acces.js';
import { initialiserDecor } from './decor.js';
import { initialiserFenetres, prechargerLeReste } from './differe.js';
import { $ } from './dom.js';
import { chargerArbre, chargerComplet, histoires, joindreHistoires, remplacer } from './donnees.js';
import { initialiserEventail } from './eventail.js';
import { afficherFiche } from './fiche.js';
import { initialiserNavigation, reprendreApres } from './navigation.js';
import { initialiserPanneau } from './panneau.js';
import { initialiserLecture } from './remonter-temps.js';
import { initialiserTheme } from './theme.js';

function afficherPanne() {
  document.documentElement.classList.remove('att');
  document
    .querySelector('h1')
    .insertAdjacentHTML(
      'afterend',
      '<p style="display:block">Impossible de charger l’arbre. Vérifiez la connexion, puis rechargez la page.</p>',
    );
}

/** Les histoires et les sources arrivent après l'arbre, qui est déjà lisible. */
async function completer() {
  try {
    const familles = await chargerComplet();
    histoires.enAttente = false;
    if (joindreHistoires(familles)) {
      const { scrollTop } = $('pan');
      afficherFiche();
      $('pan').scrollTop = scrollTop;
    } else reprendreApres(() => remplacer(familles)); // arbre.json n'est plus à jour
  } catch {
    histoires.enPanne = true;
    afficherFiche();
  }
}

async function demarrer() {
  // Arrivée directe sur la carte : son code arrive en même temps que l'arbre
  if (location.hash.endsWith('-carte')) prechargerCarte().catch(() => {}); // échec traité à l'ouverture
  try {
    await chargerArbre();
  } catch {
    afficherPanne();
    return;
  }
  initialiserPanneau();
  initialiserFenetres();
  initialiserTheme();
  initialiserDecor();
  initialiserEventail();
  initialiserLecture();
  initialiserNavigation();
  if (histoires.enAttente) await completer();
  prechargerLeReste();
}

await demarrer();
