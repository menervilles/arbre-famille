// Modules inutiles au premier affichage : chargés au premier usage, ou dès que la page est au calme.
import { prechargerCarte } from './carte-acces.js';
import { $, differer } from './dom.js';
import { prechargerRecit } from './recit-acces.js';

const recherche = differer(async () => {
  const module = await import('./recherche.js');
  module.initialiserRecherche();
  return module;
});

const aide = differer(async () => {
  const module = await import('./aide.js');
  module.initialiserAide();
  return module;
});

/** Ouvre une fenêtre, tout de suite si son module est là : sur iPhone, le clavier ne s'ouvre qu'à cette condition. @param {typeof recherche | typeof aide} fenetre */
async function ouvrir(fenetre) {
  const { ouvrir: montrer } = fenetre.module ?? (await fenetre.charger());
  montrer();
}

/** Boutons et raccourci clavier des fenêtres de recherche et d'aide. */
export function initialiserFenetres() {
  $('cher').addEventListener('click', () => ouvrir(recherche));
  $('aide').addEventListener('click', () => ouvrir(aide));
  addEventListener('keydown', (e) => {
    const { tagName } = /** @type {Element} */ (e.target);
    if (e.key !== '/' || /INPUT|TEXTAREA/.test(tagName)) return;
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    ouvrir(recherche);
  });
}

/** Attend que le navigateur annonce le premier affichage de la page. @param {() => void} suite */
function apresAffichage(suite) {
  if (!window.PerformanceObserver?.supportedEntryTypes?.includes('paint')) {
    requestAnimationFrame(() => requestAnimationFrame(suite));
    return;
  }
  const observateur = new PerformanceObserver((liste) => {
    if (!liste.getEntriesByName('first-contentful-paint').length) return;
    observateur.disconnect();
    suite();
  });
  observateur.observe({ type: 'paint', buffered: true });
}

/** Charge le reste du code quand le navigateur n'a rien de mieux à faire. Un échec ici est sans effet. */
export function prechargerLeReste() {
  const auCalme = window.requestIdleCallback ?? ((suite) => setTimeout(suite, 200)); // absent de Safari
  const charger = () =>
    Promise.allSettled([recherche.charger(), aide.charger(), prechargerCarte(), prechargerRecit()]);
  apresAffichage(() => auCalme(charger));
}
