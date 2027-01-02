// En-tête sur téléphone et tablette : en descendant, le titre s'efface et la rangée des vues reste en haut.
// Le style est dans index.html. Sur grand écran, la page ne défile pas : l'en-tête est toujours là.
import { $ } from './dom.js';

const MARGE = 8;
/** Partie de l'en-tête qui s'efface, au-dessus de la rangée des vues, en pixels. */
let cachee = 0;

/** Mesure ce qui s'efface et ce qui reste : le titre peut tenir sur une ou deux lignes. @param {HTMLElement} entete */
function mesurer(entete) {
  const { top, height } = entete.getBoundingClientRect();
  cachee = Math.max(0, Math.round($('vues').getBoundingClientRect().top - top - MARGE));
  const { style } = document.documentElement;
  style.setProperty('--monte', `${cachee}px`);
  style.setProperty('--tete', `${Math.round(height) - cachee}px`);
}

/** Remonte au début de la vue, sans faire revenir l'en-tête s'il était déjà réduit. */
export const remonter = () => {
  if (scrollY > cachee) scrollTo({ top: cachee, behavior: 'instant' });
};

export function initialiserEntete() {
  const entete = document.querySelector('header');
  new ResizeObserver(() => mesurer(entete)).observe(entete);
}
