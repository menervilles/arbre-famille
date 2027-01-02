// Modules inutiles au premier affichage : chargés au premier usage, ou dès que la page est au calme.
import { prechargerCarte } from './carte-acces.js';
import { $, differer } from './dom.js';
import { etat } from './etat.js';
import { chargerStyle, prechargerRecit } from './recit-acces.js';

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

const lien = differer(async () => {
  const [module] = await Promise.all([import('./lien.js'), chargerStyle('lien.css')]);
  module.initialiserLien();
  return module;
});

const partage = differer(() => import('./partager.js'));

const livret = differer(async () => {
  const [module] = await Promise.all([
    import('./livret.js'),
    chargerStyle('livret.css'),
    import('./version.js').then(({ chargerVersion }) => chargerVersion()),
  ]);
  module.initialiserLivret();
  return module;
});

/** Ouvre une fenêtre, tout de suite si son module est là : sur iPhone, le clavier ne s'ouvre qu'à cette condition. @param {typeof recherche | typeof aide} fenetre */
async function ouvrir(fenetre) {
  const { ouvrir: montrer } = fenetre.module ?? (await fenetre.charger());
  montrer();
}

/** Fenêtre « Quel lien ? », avec les personnes déjà choisies. @param {import('./donnees.js').Personne[]} deja */
async function ouvrirLien(deja) {
  const { ouvrir: montrer } = lien.module ?? (await lien.charger());
  montrer(deja);
}

/** Boutons dont le code arrive plus tard, et raccourci clavier de la recherche. */
export function initialiserFenetres() {
  $('cher').addEventListener('click', () => ouvrir(recherche));
  $('aide').addEventListener('click', () => ouvrir(aide));
  $('quel').addEventListener('click', () => ouvrirLien([etat.choisie]));
  $('cousins').addEventListener('click', () => ouvrirLien([]));
  document.addEventListener('lien', (e) => ouvrirLien(/** @type {CustomEvent} */ (e).detail));
  $('imprimer').addEventListener('click', async () => {
    const { imprimer } = livret.module ?? (await livret.charger());
    imprimer();
  });
  $('partager').addEventListener('click', async () => {
    const { partager } = partage.module ?? (await partage.charger());
    partager();
  });
  addEventListener('keydown', (e) => {
    const { tagName } = /** @type {Element} */ (e.target);
    if (e.key !== '/' || /INPUT|TEXTAREA/.test(tagName)) return;
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    ouvrir(recherche);
  });
}

/** Attend que le navigateur annonce le premier affichage de la page. @param {() => void} suite */
export function apresAffichage(suite) {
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
  $('imprimer').disabled = false; // les histoires et les sources sont là
  const auCalme = window.requestIdleCallback ?? ((suite) => setTimeout(suite, 200)); // absent de Safari
  const charger = () =>
    Promise.allSettled([
      recherche.charger(),
      aide.charger(),
      partage.charger(),
      lien.charger(),
      livret.charger(),
      prechargerCarte(),
      prechargerRecit(),
    ]);
  apresAffichage(() => auCalme(charger));
}
