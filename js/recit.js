// Vue récit : l'histoire d'une famille, en chapitres courts.
import { $, defilementDoux, esc } from './dom.js';
import { fratries, personnesAffichees } from './donnees.js';
import { etat } from './etat.js';
import { ouvrirFeuille } from './panneau.js';
import { chapitre1664 } from './recit-1664.js';
import { chapitre1739 } from './recit-1739.js';
import { chapitre1754 } from './recit-1754.js';
import { chapitre1794 } from './recit-1794.js';
import { chapitre1806 } from './recit-1806.js';
import { chapitre1848 } from './recit-1848.js';
import { chapitre1856 } from './recit-1856.js';
import { chapitre1865 } from './recit-1865.js';
import { chapitre1868 } from './recit-1868.js';
import { chapitre1898 } from './recit-1898.js';
import { chapitre1917 } from './recit-1917.js';
import { chapitre1944 } from './recit-1944.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {{ annee: string, titre: string, ecrire: () => string }} Chapitre l'année sert aussi d'identifiant */

/** Chapitres de chaque famille, dans l'ordre du temps. @type {Record<string, Chapitre[]>} */
const CHAPITRES = {
  line: [chapitre1806, chapitre1856, chapitre1868, chapitre1898, chapitre1917, chapitre1944],
  stephane: [chapitre1664, chapitre1739, chapitre1754, chapitre1794, chapitre1848, chapitre1865],
};

/** Famille et nombre de fratries au moment de l'écriture : les frères et sœurs arrivent après l'arbre. */
let ecrit = '';
/** Chapitres écrits : leur texte, et les fiches qu'ils nomment. @type {{ chapitre: Chapitre, html: string, nommes: Set<object> }[]} */
let pages = [];

/** Frère ou sœur dont le lien vient d'être touché : c'est lui qui est surligné, pas l'ancêtre dont la fiche s'ouvre. @type {{ id: string, frere: string } | undefined} */
let frereChoisi;

/** Écrit les chapitres si la famille ou les fratries ont changé. @returns {boolean} true si le texte est nouveau */
function preparer() {
  const etatVoulu = `${etat.famille} ${Object.keys(fratries).length}`;
  if (ecrit === etatVoulu) return false;
  ecrit = etatVoulu;
  $('v-recit').innerHTML = ''; // écrit à l'ouverture de la vue
  pages = CHAPITRES[etat.famille].flatMap((chapitre) => {
    let html = '';
    try {
      html = chapitre.ecrire();
    } catch (erreur) {
      console.error(erreur); // un ancêtre a changé de nom : les autres chapitres et les fiches marchent toujours
      return [];
    }
    // Seulement les noms du texte, pas les lignes des graphiques, ni les frères et sœurs
    const ids = html.matchAll(/class="nm(?: u)?" href="#" data-id="(\d+)">/g);
    const nommes = new Set([...ids].map(([, id]) => personnesAffichees()[Number(id)].fiche));
    return [{ chapitre, html, nommes }];
  });
  return true;
}

/** Chapitres dont le texte nomme cette personne. @param {Personne} p */
export function chapitresDe(p) {
  preparer();
  return pages.filter(({ nommes }) => nommes.has(p.fiche)).map(({ chapitre }) => chapitre);
}

/** Liste des chapitres, en haut du récit. Inutile s'il n'y en a qu'un. */
const sommaire = () =>
  pages.length < 2
    ? ''
    : `<nav class="som" aria-label="Chapitres">${pages
        .map(
          ({ chapitre: { annee, titre } }) =>
            `<button data-chap="${annee}"><b>${annee}</b>${esc(titre)}</button>`,
        )
        .join('')}</nav>`;

/** Amène un chapitre à l'écran, ou l'endroit où il nomme une personne. @param {string} annee @param {Personne} [p] */
export function allerAuChapitre(annee, p) {
  const chapitre = document.getElementById(`chap-${annee}`);
  if (!chapitre) return;
  const memes = p ? personnesAffichees().filter(({ fiche }) => fiche === p.fiche) : [];
  const mention = memes
    .map(({ id }) => chapitre.querySelector(`.nm[data-id="${id}"]:not([data-frere])`))
    .find(Boolean);
  (mention ?? chapitre).scrollIntoView({
    block: mention ? 'center' : 'start',
    behavior: defilementDoux(),
  });
}

export const oublierRecit = () => {
  ecrit = '';
};

export function afficherRecit() {
  if (preparer() || !$('v-recit').querySelector('.chap')) {
    $('v-recit').innerHTML = pages.length
      ? sommaire() +
        pages
          .map(
            ({ chapitre, html }) =>
              `<article class="chap" id="chap-${chapitre.annee}">${html}</article>`,
          )
          .join('')
      : '<p class="attente">Le récit de cette famille n’est pas encore écrit.</p>';
  }
  if (Number(frereChoisi?.id) !== etat.choisie.id) frereChoisi = undefined;
  for (const nom of $('v-recit').querySelectorAll('[data-id]')) {
    const { id, frere } = nom.dataset;
    const estChoisi = Number(id) === etat.choisie.id && frere === frereChoisi?.frere;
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
    const { id, frere } = nom.dataset;
    frereChoisi = frere ? { id, frere } : undefined;
    // La fiche est écrite par l'écouteur général de la page, juste après celui-ci
    if (frere) setTimeout(() => ouvrirFrere(frere));
  });
}
