// Vue récit : l'histoire d'une famille, en chapitres courts.
import { chapitre1848 } from './recit-1848.js';
import { $ } from './dom.js';
import { fratries } from './donnees.js';
import { etat } from './etat.js';
import { ouvrirFeuille } from './panneau.js';

/** Chapitres de chaque famille. @type {Record<string, (() => string)[]>} */
const CHAPITRES = { line: [], stephane: [chapitre1848] };

/** Famille et nombre de fratries au moment de l'écriture : les frères et sœurs arrivent après l'arbre. */
let ecrit = '';

export const oublierRecit = () => {
  ecrit = '';
};

export function afficherRecit() {
  const etatVoulu = `${etat.famille} ${Object.keys(fratries).length}`;
  if (ecrit !== etatVoulu) {
    ecrit = etatVoulu;
    const chapitres = CHAPITRES[etat.famille];
    $('v-recit').innerHTML = chapitres.length
      ? chapitres.map((chapitre) => chapitre()).join('')
      : '<p class="attente">Le récit de cette famille n’est pas encore écrit.</p>';
  }
  for (const nom of $('v-recit').querySelectorAll('[data-id]')) {
    const estChoisi = Number(nom.dataset.id) === etat.choisie.id && !nom.dataset.frere;
    nom.classList.toggle('sel', estChoisi);
  }
}

/** Ouvre la ligne d'un frère ou d'une sœur dans la fiche qui vient de s'afficher. @param {string} rang */
function ouvrirFrere(rang) {
  const ligne = $('lien').querySelector(`.fra details[data-rang="${rang}"]`);
  if (!ligne) return;
  ligne.open = true;
  if (etat.feuille) ouvrirFeuille('plein');
  ligne.scrollIntoView({ block: 'center' });
}

export function initialiserRecit() {
  $('v-recit').addEventListener('click', (/** @type {MouseEvent} */ e) => {
    const nom = /** @type {Element} */ (e.target).closest('.nm');
    if (!(nom instanceof HTMLElement)) return;
    e.preventDefault(); // le lien ouvre la fiche, sans changer l'adresse
    const { frere } = nom.dataset;
    // La fiche est écrite par l'écouteur général de la page, juste après celui-ci
    if (frere) setTimeout(() => ouvrirFrere(frere));
  });
}
