// Recherche par nom, prénom, prénom d'usage, lieu ou année, dans la famille affichée.
// Un bouton signale les résultats de l'autre famille.
import { cartePersonne } from './composants.js';
import { $, esc, pluriel } from './dom.js';
import { personnes, racines } from './donnees.js';
import { etat } from './etat.js';
import { afficherFamille, choisir, ecrireAdresse } from './navigation.js';
import { de, estATrouver, prenom } from './personnes.js';

/** @typedef {{ famille: string, personne: import('./donnees.js').Personne }} Resultat */

const MAXIMUM = 60;

/** Montre-t-on aussi les résultats de l'autre famille ? */
let partout = false;

/** Enlève accents, majuscules et ponctuation. @param {string} texte */
const simplifier = (texte) =>
  texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const nomFamille = (/** @type {string} */ famille) => `la famille ${de(prenom(racines[famille]))}`;

/** Personnes trouvées : d'abord par le nom, puis dans la famille affichée, puis les plus proches. @param {string} demande @returns {Resultat[]} */
function trouver(demande) {
  const mots = simplifier(demande).split(' ').filter(Boolean);
  if (!mots.length) return [];
  const sontDans = (/** @type {string} */ texte) => mots.every((mot) => texte.includes(` ${mot}`));
  const autres = Object.keys(personnes).filter((famille) => famille !== etat.famille);
  const trouvees = [];
  for (const famille of [etat.famille, ...autres]) {
    for (const personne of personnes[famille]) {
      if (personne.doublon || estATrouver(personne)) continue;
      const { lieuNaissance, lieuDeces, naissance, deces } = personne.fiche;
      const details = [lieuNaissance, lieuDeces, naissance, deces].filter(Boolean).join(' ');
      const nom = ` ${simplifier(`${personne.nom} ${personne.usage}`)}`;
      if (!sontDans(`${nom} ${simplifier(details)}`)) continue;
      trouvees.push({ famille, personne, parNom: sontDans(nom), ici: famille === etat.famille });
    }
  }
  return trouvees.sort(
    (a, b) =>
      Number(b.parNom) - Number(a.parNom) ||
      Number(b.ici) - Number(a.ici) ||
      a.personne.generation - b.personne.generation,
  );
}

/** @param {Resultat[]} resultats */
const boutons = (resultats) =>
  resultats
    .slice(0, MAXIMUM)
    .map(({ famille, personne }) =>
      cartePersonne(personne).replace('data-id="', `data-q="${famille}:`),
    )
    .join('');

const compter = (/** @type {number} */ nombre) => `${nombre} personne${pluriel(nombre)}`;

/** Phrase lue au-dessus des résultats. @param {string} demande @param {Resultat[]} ici @param {Resultat[]} ailleurs */
function resumer(demande, ici, ailleurs) {
  const famille = nomFamille(etat.famille);
  if (!simplifier(demande)) return `Un nom, un prénom ou un lieu de ${famille}.`;
  if (!ici.length) {
    const conseil = ailleurs.length ? '' : ' Essayez un autre nom, ou un lieu.';
    return `Personne ne correspond dans ${famille}.${conseil}`;
  }
  const limite = ici.length > MAXIMUM ? `, les ${MAXIMUM} premières sont affichées` : '';
  return compter(ici.length) + limite;
}

function afficherResultats() {
  const demande = $('q').value;
  const resultats = trouver(demande);
  const ici = resultats.filter(({ famille }) => famille === etat.famille);
  const ailleurs = resultats.filter(({ famille }) => famille !== etat.famille);
  $('rn').textContent = resumer(demande, ici, ailleurs);

  let suite = '';
  if (ailleurs.length) {
    const autre = esc(nomFamille(ailleurs[0].famille));
    suite = partout
      ? `<h3>Dans ${autre}</h3>${boutons(ailleurs)}`
      : `<button id="la">Voir aussi ${compter(ailleurs.length)} dans ${autre}</button>`;
  }
  $('rl').innerHTML = boutons(ici) + suite;
  if (!partout) $('rl').scrollTop = 0;
}

function ouvrir() {
  partout = false;
  const titre = `Chercher dans ${nomFamille(etat.famille)}`;
  $('q').placeholder = titre;
  $('q').setAttribute('aria-label', `${titre}, par nom, prénom ou lieu`);
  $('rech').showModal();
  $('q').select();
  afficherResultats();
}

/** @param {MouseEvent} e */
function cliquer(e) {
  const fenetre = $('rech');
  const cible = /** @type {Element} */ (e.target);
  if (cible === fenetre) {
    fenetre.close(); // clic à côté de la fenêtre
    return;
  }
  if (cible.closest('#la')) {
    partout = true;
    afficherResultats();
    $('rl').querySelector('h3+button').focus();
    return;
  }
  const bouton = /** @type {HTMLElement} */ (cible.closest('[data-q]'));
  if (!bouton) return;
  const [famille, id] = bouton.dataset.q.split(':');
  fenetre.close();
  if (famille !== etat.famille) {
    ecrireAdresse(famille);
    afficherFamille(famille);
  }
  choisir(Number(id), { montrer: true });
}

export function initialiserRecherche() {
  const fenetre = $('rech');
  const champ = $('q');
  $('cher').addEventListener('click', ouvrir);
  $('rx').addEventListener('click', () => fenetre.close());
  fenetre.addEventListener('click', cliquer);
  champ.addEventListener('input', () => {
    partout = false;
    afficherResultats();
  });
  champ.addEventListener('keydown', (/** @type {KeyboardEvent} */ e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault(); // sinon, la touche vide d'abord le champ
    fenetre.close();
  });
  fenetre.querySelector('form').addEventListener('submit', (/** @type {SubmitEvent} */ e) => {
    e.preventDefault();
    $('rl').querySelector('button')?.click();
  });
  addEventListener('keydown', (e) => {
    const { tagName } = /** @type {Element} */ (e.target);
    if (e.key !== '/' || /INPUT|TEXTAREA/.test(tagName)) return;
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    ouvrir();
  });
}
