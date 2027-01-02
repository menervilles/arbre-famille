// Vue récit : l'histoire d'une famille, en chapitres courts.
import { ecrireAdresse } from './adresse.js';
import { $, defilementDoux, esc } from './dom.js';
import { fratries, personnesAffichees } from './donnees.js';
import { etat } from './etat.js';
import { ouvrirFeuille } from './panneau.js';
import { partagerChapitre } from './partager.js';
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
export const CHAPITRES = {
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

// ---------- Barre des chapitres, toujours à l'écran

const FLECHE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>';

/** Flèche au bord de la barre : elle dit qu'il y a d'autres chapitres de ce côté. Le clavier passe d'un chapitre à l'autre sans elle. @param {'avant' | 'apres'} cote */
const fleche = (cote) =>
  `<button class="${cote}" tabindex="-1" aria-hidden="true">${FLECHE}</button>`;

/** Liste des chapitres. Inutile s'il n'y en a qu'un. */
const sommaire = () =>
  pages.length < 2
    ? ''
    : `<nav class="som" aria-label="Chapitres"><div class="rangee">${pages
        .map(
          ({ chapitre: { annee, titre } }) =>
            `<button data-chap="${annee}"><b>${annee}</b>${esc(titre)}</button>`,
        )
        .join('')}</div>${fleche('avant')}${fleche('apres')}</nav>`;

/** Montre les flèches du côté où il reste des chapitres. */
function accorderFleches() {
  const rangee = $('v-recit').querySelector('.rangee');
  if (!rangee) return;
  const { scrollLeft, scrollWidth, clientWidth } = rangee;
  rangee.parentElement.classList.toggle('a-gauche', scrollLeft > 4);
  rangee.parentElement.classList.toggle('a-droite', scrollLeft < scrollWidth - clientWidth - 4);
}
/** Créé à l'affichage : alleger.mjs lit aussi ce module, hors du navigateur. @type {ResizeObserver | undefined} */
let largeurBarre;

/** Colore le chapitre en cours de lecture, et l'amène au milieu de la barre. @param {string} annee */
function marquerChapitre(annee) {
  const rangee = $('v-recit').querySelector('.rangee');
  const bouton = rangee?.querySelector(`[data-chap="${annee}"]`);
  if (!bouton || bouton.hasAttribute('aria-current')) return;
  for (const autre of rangee.children) autre.removeAttribute('aria-current');
  bouton.setAttribute('aria-current', 'true');
  const { offsetLeft, offsetWidth } = bouton;
  rangee.scrollTo({
    left: offsetLeft - (rangee.clientWidth - offsetWidth) / 2,
    behavior: defilementDoux(),
  });
}

/** Amène un chapitre à l'écran, ou l'endroit où il nomme une personne. @param {string} annee @param {Personne} [p] */
export function allerAuChapitre(annee, p) {
  const chapitre = document.getElementById(`chap-${annee}`);
  if (!chapitre) return;
  attendre(annee); // les chapitres traversés en chemin ne s'allument pas
  marquerChapitre(annee);
  const memes = p ? personnesAffichees().filter(({ fiche }) => fiche === p.fiche) : [];
  const mention = memes
    .map(({ id }) => chapitre.querySelector(`.nm[data-id="${id}"]:not([data-frere])`))
    .find(Boolean);
  (mention ?? chapitre).scrollIntoView({
    block: mention ? 'center' : 'start',
    behavior: defilementDoux(),
  });
}

// ---------- Place dans la lecture

/** Chapitre demandé par l'adresse, tant que le lecteur n'a pas bougé : le texte peut encore être réécrit. */
let attendu = '';
const DUREE_ARRIVEE = 6000;
/** @type {ReturnType<typeof setTimeout> | undefined} */
let finAttente;

/** @param {string} annee */
function attendre(annee) {
  clearTimeout(finAttente);
  attendu = annee;
  finAttente = setTimeout(() => (attendu = ''), DUREE_ARRIVEE);
}

/** Arrive à un chapitre sans défilement animé, et y revient si le récit est réécrit entre-temps. @param {string} annee */
export function rejoindreChapitre(annee) {
  const chapitre = document.getElementById(`chap-${annee}`);
  if (!chapitre) return;
  if (annee !== attendu) attendre(annee);
  marquerChapitre(annee);
  chapitre.scrollIntoView({ block: 'start', behavior: 'instant' });
}

/** Allume dans la barre, et retient dans l'adresse, le chapitre qui passe au milieu de l'écran. */
const lecture = new IntersectionObserver(
  (passages) => {
    const passage = passages.find(({ isIntersecting }) => isIntersecting);
    if (!passage || etat.vue !== 'recit') return;
    const annee = passage.target.id.replace('chap-', '');
    if (attendu && annee !== attendu) return;
    marquerChapitre(annee);
    // Le premier chapitre est le début du récit : l'adresse reste courte
    const chapitre = annee === pages[0]?.chapitre.annee ? '' : annee;
    if (chapitre === etat.chapitre) return;
    etat.chapitre = chapitre;
    ecrireAdresse({ remplacer: true });
  },
  { rootMargin: '-45% 0px -54% 0px' },
);

/** Suit les chapitres qui viennent d'être écrits. */
function suivreLecture() {
  lecture.disconnect();
  for (const chapitre of $('v-recit').querySelectorAll('.chap')) lecture.observe(chapitre);
  const rangee = $('v-recit').querySelector('.rangee');
  if (rangee) {
    rangee.addEventListener('scroll', accorderFleches, { passive: true });
    largeurBarre?.disconnect();
    largeurBarre = new ResizeObserver(accorderFleches);
    largeurBarre.observe(rangee);
    marquerChapitre(attendu || etat.chapitre || pages[0].chapitre.annee);
  }
  if (attendu) rejoindreChapitre(attendu);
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
              `<article class="chap" id="chap-${chapitre.annee}">${html}<p class="envoi"><button data-envoi="${chapitre.annee}">Partager ce chapitre</button><span role="status"></span></p></article>`,
          )
          .join('')
      : '<p class="attente">Le récit de cette famille n’est pas encore écrit.</p>';
    suivreLecture();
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
  for (const geste of ['pointerdown', 'wheel', 'touchstart', 'keydown']) {
    addEventListener(geste, () => (attendu = ''), { passive: true });
  }
  $('v-recit').addEventListener('click', (/** @type {MouseEvent} */ e) => {
    const cible = /** @type {Element} */ (e.target);
    const pousse = cible.closest('.avant, .apres');
    if (pousse) {
      const rangee = pousse.parentElement.querySelector('.rangee');
      const pas = rangee.clientWidth * 0.7 * (pousse.matches('.avant') ? -1 : 1);
      rangee.scrollBy({ left: pas, behavior: defilementDoux() });
      return;
    }
    const envoi = /** @type {HTMLElement | null} */ (cible.closest('[data-envoi]'));
    if (envoi) {
      const { chapitre } = pages.find(({ chapitre: { annee } }) => annee === envoi.dataset.envoi);
      partagerChapitre(chapitre, /** @type {HTMLElement} */ (envoi.nextElementSibling));
      return;
    }
    const nom = cible.closest('.nm');
    if (!(nom instanceof HTMLElement)) return;
    e.preventDefault(); // le lien ouvre la fiche, sans changer l'adresse
    const { id, frere } = nom.dataset;
    frereChoisi = frere ? { id, frere } : undefined;
    // La fiche est écrite par l'écouteur général de la page, juste après celui-ci
    if (frere) setTimeout(() => ouvrirFrere(frere));
  });
}
