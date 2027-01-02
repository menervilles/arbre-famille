// Point d'entrée de la page : charge l'arbre, l'affiche, puis ajoute les histoires et les sources.
import { dessinerArbre } from './arbre.js';
import { prechargerCarte } from './carte-acces.js';
import { initialiserDecor } from './decor.js';
import { apresAffichage, initialiserFenetres, prechargerLeReste } from './differe.js';
import { $ } from './dom.js';
import {
  chargerArbre,
  chargerComplet,
  chargerFratries,
  epoque,
  histoires,
  joindreHistoires,
  remplacer,
} from './donnees.js';
import { initialiserEntete } from './entete.js';
import { etat } from './etat.js';
import { initialiserEventail } from './eventail.js';
import { afficherFiche } from './fiche.js';
import { chargerLieux } from './lieux.js';
import { initialiserNavigation, reprendreApres } from './navigation.js';
import { initialiserPanneau } from './panneau.js';
import { afficherRecit } from './recit-acces.js';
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

/** Réécrit la fiche sans la faire défiler. */
function rafraichirFiche() {
  const { scrollTop } = $('pan');
  afficherFiche();
  $('pan').scrollTop = scrollTop;
}

/** Les frères et sœurs arrivent eux aussi après l'arbre. */
async function ajouterFratries() {
  await chargerFratries();
  rafraichirFiche();
  if (etat.vue === 'arbre') dessinerArbre();
  if (etat.vue === 'recit') afficherRecit();
}

/** Départements des lieux, dans la frise de la fiche. Sans eux, le reste marche. */
async function ajouterLieux() {
  try {
    await chargerLieux();
    rafraichirFiche();
  } catch {
    // Connexion coupée
  }
}

/** Les histoires et les sources arrivent après l'arbre, qui est déjà lisible. */
async function completer() {
  try {
    const familles = await chargerComplet();
    histoires.enAttente = false;
    if (joindreHistoires(familles)) {
      rafraichirFiche();
    } else reprendreApres(() => remplacer(familles)); // arbre.json n'est plus à jour
  } catch {
    histoires.enPanne = true;
    afficherFiche();
  }
}

/** La grande histoire vient en dernier. Sans elle, la fiche marche. */
async function ajouterEpoque() {
  try {
    const { chargerEpoque, vecus } = await import('./epoque.js');
    await chargerEpoque();
    epoque.vecus = vecus;
    rafraichirFiche();
    document.documentElement.dataset.epoque = 'oui'; // lu par les tests
  } catch {
    // Connexion coupée : la frise s'affiche sans les événements
  }
}

async function demarrer() {
  // Arrivée directe sur la carte : son code arrive en même temps que l'arbre
  if (/-carte(\/|$)/.test(location.hash)) prechargerCarte().catch(() => {}); // échec traité à l'ouverture
  try {
    await chargerArbre();
  } catch {
    afficherPanne();
    return;
  }
  initialiserEntete();
  initialiserPanneau();
  initialiserFenetres();
  initialiserTheme();
  initialiserDecor();
  initialiserEventail();
  initialiserLecture();
  initialiserNavigation();
  document.addEventListener('recit-pret', rafraichirFiche);
  await Promise.all([histoires.enAttente && completer(), ajouterFratries(), ajouterLieux()]);
  await new Promise((pret) => apresAffichage(() => pret(undefined)));
  await ajouterEpoque();
  prechargerLeReste();
}

await demarrer();
