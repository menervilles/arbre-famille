// Panneau qui porte la fiche : colonne de droite sur grand écran, feuille qui monte du bas ailleurs.
// Sur grand écran, il montre aussi la liste des lieux de la carte quand personne n'est choisi.
// Pendant la lecture du récit, il s'efface : toucher un prénom le pose par-dessus la page, sans la décaler.
import { $, grandEcran } from './dom.js';
import { etat } from './etat.js';

/** Ouvre, réduit ou ferme la feuille. @param {import('./etat.js').Feuille} position */
export function ouvrirFeuille(position) {
  if (position && grandEcran.matches) position = 'peek'; // à côté ou par-dessus la page, elle n'a qu'une taille
  etat.feuille = position;
  const panneau = $('pan');
  panneau.classList.remove('peek', 'plein');
  if (position) panneau.classList.add(position);
  if (position !== 'plein') panneau.scrollTop = 0;
  actualiserPanneau();
}

/** Accorde le panneau avec la vue et la personne choisie. */
export function actualiserPanneau() {
  const panneau = $('pan');
  const grand = grandEcran.matches;
  const surCarte = grand && etat.vue === 'carte';
  panneau.classList.toggle('lieux', surCarte && !etat.choisie.generation);
  const place = surCarte ? $('pcl') : $('v-carte');
  if ($('cl').parentElement !== place) place.append($('cl'));

  const estPleine = etat.feuille === 'plein';
  const enLecture = grand && etat.vue === 'recit';
  panneau.inert = (!grand || enLecture) && !etat.feuille;
  $('voile').classList.toggle('vu', !grand && estPleine);
  $('poi').setAttribute('aria-label', estPleine ? 'Réduire la fiche' : 'Agrandir la fiche');

  // Aperçu : tout ce qui précède le détail des parents
  const apercu = `${Math.round(Math.min(innerHeight * 0.45, $('lien').offsetTop - 4))}px`;
  const page = panneau.parentElement;
  panneau.style.setProperty('--peek', apercu);
  page.style.setProperty('--peek', apercu);
  page.classList.toggle('lecture', enLecture);
  page.classList.toggle('feuille', !grand && Boolean(etat.feuille));
}

/** Hauteur de la feuille réduite, en pixels. */
export const hauteurApercu = () => parseFloat($('pan').style.getPropertyValue('--peek'));

export function initialiserPanneau() {
  grandEcran.addEventListener('change', () => {
    ouvrirFeuille(!grandEcran.matches && etat.choisie.generation ? 'peek' : '');
  });
  $('poi').addEventListener('click', () => {
    ouvrirFeuille(etat.feuille === 'plein' ? 'peek' : 'plein');
  });
  $('pf').addEventListener('click', () => ouvrirFeuille(''));
  $('voile').addEventListener('click', () => ouvrirFeuille('peek'));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (etat.feuille) ouvrirFeuille(etat.feuille === 'plein' ? 'peek' : '');
  });
  brancherGlissement($('pan'));
}

/** La feuille suit le doigt, vers le haut ou vers le bas. @param {HTMLElement} panneau */
function brancherGlissement(panneau) {
  let enCours = false;
  let y0 = 0;
  let hauteur0 = 0;
  let deplacement = 0;

  /** @param {TouchEvent} e */
  const debut = (e) => {
    const lectureEnCours =
      etat.feuille === 'plein' && !(/** @type {Element} */ (e.target).closest('#tete'));
    enCours = !(grandEcran.matches || e.touches.length > 1 || lectureEnCours);
    if (!enCours) return;
    y0 = e.touches[0].clientY;
    hauteur0 = new DOMMatrix(getComputedStyle(panneau).transform).m42;
    deplacement = 0;
  };
  /** @param {TouchEvent} e */
  const mouvement = (e) => {
    if (!enCours) return;
    deplacement = e.touches[0].clientY - y0;
    if (Math.abs(deplacement) < 8) return;
    panneau.classList.add('tire');
    panneau.style.transform = `translateY(${Math.max(0, hauteur0 + deplacement)}px)`;
  };
  const fin = () => {
    if (!enCours) return;
    enCours = false;
    panneau.classList.remove('tire');
    panneau.style.transform = '';
    if (Math.abs(deplacement) < 45) return;
    if (deplacement < 0) ouvrirFeuille('plein');
    else {
      const unPeu = deplacement < panneau.offsetHeight * 0.55;
      ouvrirFeuille(etat.feuille === 'plein' && unPeu ? 'peek' : '');
    }
  };
  panneau.addEventListener('touchstart', debut, { passive: true });
  panneau.addEventListener('touchmove', mouvement, { passive: true });
  panneau.addEventListener('touchend', fin);
  panneau.addEventListener('touchcancel', fin);
}
