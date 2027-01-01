// Gestes communs à l'éventail et à la carte : molette, souris et doigts.

/**
 * Ce que le zoom a besoin de savoir d'un doigt ou de la souris.
 * @typedef {{ pointerId: number, clientX?: number, clientY?: number }} Pointeur
 */

/**
 * Suite d'un geste : chaque doigt se pose, bouge, puis se lève.
 * @typedef {object} Suivi
 * @property {(p: any) => void} poser
 * @property {(p: any) => void} bouger
 * @property {(p: any) => void} lever
 */

const CONSEIL_MOLETTE = 1100;
const CONSEIL_DOIGTS = 1600;

/** Conseil affiché au milieu de la zone. @param {Element} zone @returns {HTMLElement} */
const conseil = (zone) => zone.querySelector('.astuce');

let attenteMolette = 0;

/**
 * La molette seule fait défiler la page : le zoom demande Ctrl (ou Cmd), ou un pincement sur pavé tactile.
 * @param {WheelEvent} e
 * @param {Element} zone
 * @returns {boolean} true s'il faut zoomer
 */
export function moletteZoome(e, zone) {
  const astuce = conseil(zone);
  if (e.ctrlKey || e.metaKey) {
    e.preventDefault();
    astuce.classList.remove('vu');
    return true;
  }
  astuce.dataset.t ??= astuce.textContent; // le conseil pour les doigts, à remettre ensuite
  const touche = /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl';
  astuce.textContent = `Maintenez ${touche} et tournez la molette pour zoomer`;
  astuce.classList.add('vu');
  clearTimeout(attenteMolette);
  attenteMolette = setTimeout(() => astuce.classList.remove('vu'), CONSEIL_MOLETTE);
  return false;
}

/** Force du zoom pour un cran de molette ou de pavé tactile. Positif : on recule. @param {WheelEvent} e */
export function forceMolette(e) {
  const pixels = e.deltaMode ? e.deltaY * 18 : e.deltaY;
  const paveTactile = Math.abs(e.deltaY) < 50 && !e.deltaMode;
  return Math.max(-60, Math.min(60, pixels)) * (paveTactile ? 0.012 : 0.005);
}

/**
 * Branche la souris, puis les doigts comme sur une carte intégrée à une page :
 * un doigt fait défiler la page, deux doigts déplacent et zooment.
 * @param {HTMLElement | SVGElement} element
 * @param {Element} zone contient le conseil
 * @param {Suivi & { toucher: () => void }} suivi toucher : un doigt se pose, sans geste en cours
 * @param {() => boolean} peutBouger un déplacement aurait-il un sens ?
 */
export function suivreGestes(element, zone, suivi, peutBouger) {
  const souris =
    (/** @type {(e: PointerEvent) => void} */ suite) => (/** @type {PointerEvent} */ e) => {
      if (e.pointerType !== 'touch') suite(e);
      else if (e.type === 'pointerdown') suivi.toucher();
    };
  element.addEventListener('pointerdown', souris(suivi.poser));
  element.addEventListener('pointermove', souris(suivi.bouger));
  element.addEventListener('pointerup', souris(suivi.lever));
  element.addEventListener('pointercancel', souris(suivi.lever));
  suivreDoigts(element, zone, suivi, peutBouger);
}

/**
 * @param {HTMLElement | SVGElement} element
 * @param {Element} zone
 * @param {Suivi} suivi
 * @param {() => boolean} peutBouger
 */
function suivreDoigts(element, zone, suivi, peutBouger) {
  const astuce = conseil(zone);
  const cacher = () => astuce.classList.remove('vu');
  const nonPassif = { passive: false };
  let aDeuxDoigts = false;
  let attente = 0;
  let depart = { x: 0, y: 0 };

  /** @param {Touch} doigt @param {number} pointerId @returns {Pointeur} */
  const pointeur = ({ clientX, clientY }, pointerId) => ({ pointerId, clientX, clientY });
  const arreter = () => {
    if (!aDeuxDoigts) return;
    suivi.lever({ pointerId: 0 });
    suivi.lever({ pointerId: 1 });
    aDeuxDoigts = false;
  };

  /** @param {TouchEvent} e */
  const debut = (e) => {
    if (e.touches.length !== 2) {
      arreter();
      depart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      return;
    }
    e.preventDefault();
    cacher();
    arreter();
    aDeuxDoigts = true;
    [...e.touches].forEach((doigt, i) => suivi.poser(pointeur(doigt, i)));
  };

  /** @param {TouchEvent} e */
  const mouvement = (e) => {
    if (aDeuxDoigts) {
      if (e.cancelable) e.preventDefault();
      [...e.touches].slice(0, 2).forEach((doigt, i) => suivi.bouger(pointeur(doigt, i)));
      return;
    }
    // Un seul doigt, plutôt de côté : sans doute quelqu'un qui cherche à déplacer le dessin
    const dx = Math.abs(e.touches[0].clientX - depart.x);
    const dy = Math.abs(e.touches[0].clientY - depart.y);
    if (!peutBouger() || dx <= 14 || dx <= dy) return;
    if (astuce.dataset.t) astuce.textContent = astuce.dataset.t;
    astuce.classList.add('vu');
    clearTimeout(attente);
    attente = setTimeout(cacher, CONSEIL_DOIGTS);
  };

  /** @param {TouchEvent} e */
  const fin = (e) => {
    if (e.touches.length < 2) arreter();
  };

  element.addEventListener('touchstart', debut, nonPassif);
  element.addEventListener('touchmove', mouvement, nonPassif);
  element.addEventListener('touchend', fin);
  element.addEventListener('touchcancel', fin);
}
