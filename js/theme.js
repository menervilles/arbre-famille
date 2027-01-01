// Thème clair ou sombre : suit l'appareil, sauf si le visiteur choisit l'autre.
// Ce choix reste dans son navigateur. L'en-tête d'index.html l'applique avant le premier affichage.
import { $, avecTransition } from './dom.js';

const appareilSombre = matchMedia('(prefers-color-scheme:dark)');
const { dataset } = document.documentElement;

const estSombre = () => (dataset.theme ? dataset.theme === 'dark' : appareilSombre.matches);

function actualiserBouton() {
  const titre = estSombre() ? 'Passer en mode clair' : 'Passer en mode sombre';
  const bouton = $('theme');
  bouton.classList.toggle('nuit', estSombre());
  bouton.setAttribute('aria-label', titre);
  bouton.title = titre;
}

/** @param {'light' | 'dark'} theme */
function choisirTheme(theme) {
  const commeAppareil = (theme === 'dark') === appareilSombre.matches;
  if (commeAppareil) delete dataset.theme;
  else dataset.theme = theme;
  try {
    if (commeAppareil) localStorage.removeItem('theme');
    else localStorage.setItem('theme', theme);
  } catch {
    // Stockage refusé par le navigateur : le choix dure le temps de la visite
  }
  actualiserBouton();
}

export function initialiserTheme() {
  $('theme').addEventListener('click', () => {
    const theme = estSombre() ? 'light' : 'dark';
    avecTransition($('theme'), () => choisirTheme(theme));
  });
  appareilSombre.addEventListener('change', actualiserBouton);
  actualiserBouton();
}
