// Petits outils pour la page : trouver un élément, écrire du HTML sans risque, connaître l'écran.

/** @param {string} id @returns {any} */
export const $ = (id) => document.getElementById(id);

/** @type {Record<string, string>} */
const ENTITES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/** Rend un texte des données sûr dans du HTML. @param {string} texte */
export const esc = (texte) => texte.replace(/[&<>"]/g, (c) => ENTITES[c]);

/** Marque d'un pluriel : 2 → « s ». @param {number} nombre */
export const pluriel = (nombre) => (nombre > 1 ? 's' : '');

/**
 * Regroupe une liste par clé, dans l'ordre. Remplace Map.groupBy, que les iPhone restés à iOS 16 n'ont pas.
 * @template T, C
 * @param {Iterable<T>} liste
 * @param {(element: T) => C} cle
 */
export function regrouper(liste, cle) {
  /** @type {Map<C, T[]>} */
  const groupes = new Map();
  for (const element of liste) {
    const c = cle(element);
    if (groupes.has(c)) groupes.get(c).push(element);
    else groupes.set(c, [element]);
  }
  return groupes;
}

/** La fiche est une colonne à droite. En dessous, c'est une feuille qui monte du bas. */
export const grandEcran = matchMedia('(min-width:1100px)');

/** La page ne défile pas : chaque zone a sa propre hauteur (même condition dans style.css). */
export const pageFixe = matchMedia('(min-width:1100px) and (min-height:560px)');

const animationsReduites = matchMedia('(prefers-reduced-motion:reduce)');
export const sansAnimation = () => animationsReduites.matches;

/** @returns {ScrollBehavior} */
export const defilementDoux = () => (sansAnimation() ? 'auto' : 'smooth');

/** Coche le bouton actif d'un groupe. @param {string} selecteur @param {(bouton: HTMLElement) => boolean} estActif */
export function cocher(selecteur, estActif) {
  for (const bouton of document.querySelectorAll(selecteur)) {
    bouton.setAttribute('aria-pressed', String(estActif(/** @type {HTMLElement} */ (bouton))));
  }
}

/**
 * Change la page avec un cercle qui s'ouvre depuis un bouton, si le navigateur sait le faire.
 * @param {Element} bouton
 * @param {() => void} changer
 */
export function avecTransition(bouton, changer) {
  const { x, y, width, height } = bouton.getBoundingClientRect();
  const { style } = document.documentElement;
  style.setProperty('--vx', `${x + width / 2}px`);
  style.setProperty('--vy', `${y + height / 2}px`);
  if (document.startViewTransition && !sansAnimation()) document.startViewTransition(changer);
  else changer();
}

/**
 * Anime une valeur de 0 à 1 en ralentissant à la fin.
 * @param {number} duree en millisecondes
 * @param {(avancee: number, fini: boolean) => void} etape
 * @param {(image: number) => void} retenir reçoit chaque demande d'image, pour pouvoir l'annuler
 */
export function animer(duree, etape, retenir) {
  const debut = performance.now();
  const pas = (/** @type {number} */ maintenant) => {
    const temps = Math.min(1, Math.max(0, (maintenant - debut) / duree));
    etape(1 - Math.pow(1 - temps, 3), temps === 1);
    if (temps < 1) retenir(requestAnimationFrame(pas));
  };
  pas(debut);
}

/**
 * Prépare un module sans le charger.
 * @template T
 * @param {() => Promise<T>} importer
 */
export function differer(importer) {
  /** @type {T | null} */
  let module = null;
  /** @type {Promise<T> | null} */
  let demande = null;
  return {
    /** Le module, ou null s'il n'est pas encore là. */
    get module() {
      return module;
    },
    /** Après un échec, un nouvel appel refait un essai. */
    async charger() {
      demande ??= importer();
      try {
        module = await demande;
      } catch (erreur) {
        demande = null;
        throw erreur;
      }
      return module;
    },
  };
}
