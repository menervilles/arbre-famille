// Passer d'une famille, d'une vue ou d'une personne à l'autre, et y revenir avec le bouton Retour.
import { VUES, ecrireAdresse, lireAdresse, nommerPage } from './adresse.js';
import {
  LARGEUR_COLONNES,
  basculer,
  dessinerArbre,
  replierAuDepart,
  toutBasculer,
} from './arbre.js';
import { afficherCarte, changerLieux, oublierCadrage } from './carte-acces.js';
import { dessinerDecor } from './decor.js';
import { $, avecTransition, cocher, defilementDoux, grandEcran, pageFixe } from './dom.js';
import { notes, personnesAffichees, profondeur, racine } from './donnees.js';
import { remonter } from './entete.js';
import { etat } from './etat.js';
import { afficherLegende, basDeLaCase, dessinerEventail, oublierZoom, viser } from './eventail.js';
import { afficherFiche, animerFiche } from './fiche.js';
import { afficherListe, viderListe } from './liste.js';
import { actualiserPanneau, hauteurApercu, ouvrirFeuille } from './panneau.js';
import { afficherRecit, allerAuChapitre, oublierRecit, rejoindreChapitre } from './recit-acces.js';
import { arreterLecture } from './remonter-temps.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** Village d'où vient une grande partie de chaque famille. @type {Record<string, { nom: string, complet: string }>} */
const BERCEAUX = {
  line: { nom: 'Savigny', complet: 'Savigny-en-Véron, en Touraine' },
  stephane: { nom: 'La Désirade', complet: 'La Désirade, en Guadeloupe' },
};

// ---------- Familles et vues

/** Affiche une famille depuis son point de départ. @param {string} famille */
export function afficherFamille(famille) {
  arreterLecture();
  if (etat.feuille) ouvrirFeuille('');
  oublierCadrage();
  oublierZoom();
  etat.famille = famille;
  etat.choisie = racine();
  replierAuDepart();
  viderListe();
  oublierRecit();

  const page = document.documentElement;
  page.dataset.fam = famille;
  $('sub').textContent = presenter(famille);
  $('notes').textContent = notes[famille].replace(
    'Cases en pointillés : à trouver ou non prouvé. ',
    '',
  );
  cocher('[data-f]', (bouton) => bouton.dataset.f === famille);
  dessinerDecor(famille);
  afficherLegende();
  afficherVue();
  if (etat.vue === 'fan') dessinerEventail('unfold');
  afficherFiche();
  page.classList.remove('att');
  if (pageFixe.matches && etat.vue === 'arbre') montrer(etat.choisie, true);
}

/** Phrase sous le titre de la page. @param {string} famille */
function presenter(famille) {
  const { nom, complet } = BERCEAUX[famille];
  const neAuVillage = new RegExp(`^Née? .*, ${nom}$`);
  const nombre = personnesAffichees().filter(
    (p) => !p.doublon && p.lignes[0] && neAuVillage.test(p.lignes[0]),
  ).length;
  return `${profondeur()} générations d’ancêtres, dont ${nombre} personnes nées à ${complet}.`;
}

/** Montre la vue ouverte. L'éventail se dessine à part, avec son animation. */
function afficherVue() {
  for (const vue of VUES) $(`v-${vue}`).hidden = vue !== etat.vue;
  cocher('[data-v]', (bouton) => bouton.dataset.v === etat.vue);
  if (etat.vue === 'arbre') dessinerArbre();
  if (etat.vue === 'carte') afficherCarte();
  if (etat.vue === 'recit') afficherRecit();
  if (etat.vue === 'liste') afficherListe();
}

/** @param {import('./etat.js').Vue} vue */
function ouvrirVue(vue) {
  const aChoisi = etat.choisie.generation > 0;
  etat.vue = vue;
  arreterLecture();
  if (grandEcran.matches) ouvrirFeuille('');
  else if (etat.feuille === 'plein') ouvrirFeuille('peek');
  afficherVue();
  if (vue === 'fan') {
    oublierZoom();
    dessinerEventail('unfold');
    if (aChoisi) viser(etat.choisie);
  }
  afficherFiche();
  if (aChoisi || (pageFixe.matches && vue === 'arbre')) montrer(etat.choisie, true);
}

/** @param {import('./etat.js').Vue} vue */
function changerVue(vue) {
  const revient = vue === 'recit' && etat.vue !== 'recit';
  etat.vue = vue;
  ecrireAdresse(); // avant de changer la page : le navigateur retient ici la place où revenir
  if (!pageFixe.matches) remonter(); // la rangée des vues sert aussi au milieu d'une longue page
  ouvrirVue(vue);
  if (revient && etat.chapitre && !pageFixe.matches) rejoindreChapitre(etat.chapitre);
}

/** Ouvre le récit à un chapitre, à l'endroit qui nomme la personne si le lien vient de sa fiche. @param {HTMLElement} bouton */
function ouvrirChapitre({ dataset: { chap, vers } }) {
  if (etat.feuille) ouvrirFeuille(''); // sur téléphone, la fiche cacherait le texte
  if (etat.vue !== 'recit') changerVue('recit');
  allerAuChapitre(chap, vers && personnesAffichees()[Number(vers)]);
}

/** @param {HTMLElement} bouton */
function changerFamille(bouton) {
  const famille = bouton.dataset.f;
  if (famille === etat.famille) return;
  etat.chapitre = '';
  avecTransition(bouton, () => {
    afficherFamille(famille);
    ecrireAdresse();
  });
}

// ---------- Personnes

/** Retient la personne, et déplie l'arbre jusqu'à elle. @param {Personne} p */
function retenir(p) {
  etat.choisie = p;
  // Toute sa lignée doit être visible. En colonnes, ses parents aussi.
  const depuis = innerWidth < LARGEUR_COLONNES ? p.enfant : p;
  for (let d = depuis; d; d = d.enfant) etat.repliees.delete(d);
}

/** Sa lignée s'allume et sa fiche s'écrit. @param {Personne} p */
function afficherPersonne(p) {
  arreterLecture();
  retenir(p);
  if (etat.vue === 'fan') {
    dessinerEventail('lit');
    viser(p);
  }
  animerFiche();
  afficherVue();
  afficherFiche();
}

/**
 * Choisit une personne : sa lignée s'allume et sa fiche s'ouvre.
 * @param {number} id
 * @param {{ montrer?: boolean }} [options] montrer : l'amener à l'écran, si le clic vient d'ailleurs que de la vue
 */
export function choisir(id, { montrer: aMontrer = false } = {}) {
  const p = personnesAffichees()[id];
  if (!p) return;
  afficherPersonne(p);
  const petitEcran = !grandEcran.matches;
  if ((petitEcran || etat.vue === 'recit') && !etat.feuille) ouvrirFeuille('peek');
  else actualiserPanneau();
  ecrireAdresse(); // avant de défiler : le navigateur retient ici la place où revenir
  if (aMontrer) montrer(p);
  if (petitEcran && (etat.vue === 'fan' || !aMontrer)) degager(p);
}

/** Affiche ce que dit l'adresse : à l'arrivée, puis avec les boutons Retour et Suivant. @param {import('./adresse.js').Trace | null} trace @param {boolean} [arrivee] */
function suivreAdresse(trace, arrivee = !trace) {
  const { famille, vue, personne, chapitre, autre } = lireAdresse(trace);
  etat.chapitre = chapitre;
  const autreFamille = famille !== etat.famille;
  const autreVue = vue !== etat.vue;
  for (const fenetre of document.querySelectorAll('dialog[open]')) {
    /** @type {HTMLDialogElement} */ (fenetre).close();
  }
  if (autreFamille) {
    etat.vue = vue;
    afficherFamille(famille);
  }
  const autrePersonne = personne !== etat.choisie;
  if (autreVue && !autreFamille) {
    retenir(personne);
    ouvrirVue(vue);
  } else if (autrePersonne) afficherPersonne(personne);

  // La fiche cache une partie de l'écran : elle revient comme elle était
  if (!grandEcran.matches || vue === 'recit') {
    ouvrirFeuille((trace?.feuille ?? personne.generation > 0) ? 'peek' : '');
  }
  if (personne.generation && autreFamille) montrer(personne, true);
  // Sur téléphone, le navigateur remet lui-même la page à sa place
  else if (autrePersonne && pageFixe.matches) rapprocher(personne);
  nommerPage();
  if (autre) document.dispatchEvent(new CustomEvent('lien', { detail: [personne, autre] }));
  // Avec Retour, le navigateur remet la lecture à sa place exacte
  if (vue === 'recit' && chapitre && arrivee) rejoindreChapitre(chapitre);
}

/** Case d'une personne dans l'arbre ou la liste. @param {Personne} p @returns {HTMLElement | null} */
function caseDe(p) {
  if (etat.vue === 'arbre') return $('tree').querySelector(`[data-id="${p.id}"]`);
  if (etat.vue === 'liste') return $('gens').querySelector(`[data-id="${p.id}"]`);
  return null;
}

/** Amène la personne à l'écran quand elle vient de la recherche ou de la fiche. @param {Personne} p @param {boolean} [vite] */
function montrer(p, vite = false) {
  // La liste ne montre qu'une fois les ancêtres présents dans deux branches
  const affichee =
    etat.vue === 'liste' && p.doublon
      ? personnesAffichees().find((a) => a.fiche === p.fiche && !a.doublon)
      : p;
  const element = caseDe(affichee);
  if (etat.vue === 'recit') return; // on garde la place dans la lecture
  if (!element) {
    if ($('vue').getBoundingClientRect().top < -40) {
      scrollTo({ top: 0, behavior: defilementDoux() });
    }
    return;
  }
  const groupe = element.closest('details');
  if (groupe) groupe.open = true;
  element.scrollIntoView({
    block: grandEcran.matches ? 'center' : 'start',
    inline: 'center',
    behavior: vite || etat.vue === 'liste' ? 'auto' : defilementDoux(),
  });
}

/** Fait défiler la page si la fiche recouvre la personne choisie. @param {Personne} p */
function degager(p) {
  if (etat.vue === 'fan' && !p.generation) return;
  const bas = etat.vue === 'fan' ? basDeLaCase(p) : caseDe(p)?.getBoundingClientRect().bottom;
  const cache = bas - (innerHeight - hauteurApercu() - 14);
  if (cache > 0) scrollBy({ top: cache, behavior: defilementDoux() });
}

/** Fait défiler la vue juste assez pour voir la personne. @param {Personne} p */
function rapprocher(p) {
  const element = caseDe(p);
  const groupe = element?.closest('details');
  if (groupe) groupe.open = true;
  element?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

/** Va aux histoires de la fiche ouverte, ou à l'une d'elles. @param {number} [rang] */
export function lireHistoires(rang = 0) {
  const surPetitEcran = !grandEcran.matches;
  if (surPetitEcran) ouvrirFeuille('plein');
  const entete = surPetitEcran ? $('tete').offsetHeight : 0;
  const but = rang ? $('hist').querySelectorAll('article')[rang] : null;
  const haut =
    (but ?? $('hist')).getBoundingClientRect().top - $('pan').getBoundingClientRect().top;
  $('pan').scrollTo({ top: $('pan').scrollTop + haut - entete - 8, behavior: defilementDoux() });
}

// ---------- Clavier dans l'éventail

/** Personne à côté, avec une flèche : vers les parents, vers l'enfant, ou le long de l'anneau. @param {Personne} p @param {string} touche */
function voisineDe(p, touche) {
  if (touche === 'ArrowUp') return p.parents[0];
  if (touche === 'ArrowDown') return p.enfant;
  const anneau = personnesAffichees().filter(({ generation }) => generation === p.generation);
  return anneau[anneau.indexOf(p) + (touche === 'ArrowRight' ? 1 : -1)];
}

/** Une seule case de l'éventail s'arrête à la touche Tab : on circule ensuite avec les flèches. @param {Personne} p */
function allerALaCase(p) {
  const fan = $('fan');
  const but = fan.querySelector(`[data-id="${p.id}"]`);
  if (!but) return;
  fan.querySelector('[data-id][tabindex="0"]')?.setAttribute('tabindex', '-1');
  but.setAttribute('tabindex', '0');
  viser(p);
  but.focus({ preventScroll: true });
}

// ---------- Clics et fenêtre

/** Un seul écouteur pour toute la page : les boutons sont sans cesse réécrits. @param {MouseEvent} e */
function cliquer(e) {
  /** @param {string} selecteur @returns {HTMLElement | null} */
  const bouton = (selecteur) => /** @type {Element} */ (e.target).closest(selecteur);
  const vue = bouton('[data-v]');
  const lieux = bouton('[data-k]');
  const bascule = bouton('[data-p]');
  const famille = bouton('[data-f]');
  const personne = bouton('[data-id]');
  const chapitre = bouton('[data-chap]');

  if (bouton('[data-tout]')) toutBasculer();
  else if (bouton('#lire')) lireHistoires();
  else if (chapitre) ouvrirChapitre(chapitre);
  else if (vue) changerVue(/** @type {import('./etat.js').Vue} */ (vue.dataset.v));
  else if (lieux) changerLieux(/** @type {any} */ (lieux.dataset.k));
  else if (bascule) basculer(personnesAffichees()[Number(bascule.dataset.p)]);
  else if (famille) changerFamille(famille);
  else if (personne) {
    choisir(Number(personne.dataset.id), { montrer: !personne.closest('#vue') });
  }
}

/** Redessine quand la largeur change. Sur téléphone, la hauteur bouge sans cesse : on l'ignore. */
function surveillerTaille() {
  let largeur = innerWidth;
  let hauteur = innerHeight;
  addEventListener('resize', () => {
    const aChange = innerWidth !== largeur || (pageFixe.matches && innerHeight !== hauteur);
    if (!aChange) return;
    largeur = innerWidth;
    hauteur = innerHeight;
    oublierZoom();
    afficherVue();
    if (etat.vue === 'fan') {
      dessinerEventail();
      if (etat.choisie.generation) viser(etat.choisie);
    }
    afficherFiche();
  });
}

/** Branche la navigation, puis affiche la famille de l'adresse. */
export function initialiserNavigation() {
  document.addEventListener('click', cliquer);
  $('back').addEventListener('click', () => choisir(0, { montrer: true }));
  $('lieu').addEventListener('click', () => {
    arreterLecture();
    etat.parLieu = !etat.parLieu;
    $('lieu').setAttribute('aria-pressed', etat.parLieu);
    afficherLegende();
    dessinerEventail('unfold');
  });
  // Les cases de l'éventail sont des dessins : le clavier doit être géré à la main
  $('fan').addEventListener('keydown', (/** @type {KeyboardEvent} */ e) => {
    const { id } = /** @type {SVGElement} */ (e.target).dataset;
    if (!id) return;
    const p = personnesAffichees()[Number(id)];
    if (e.key === 'Enter' || e.key === ' ') choisir(p.id);
    const voisine = e.key.startsWith('Arrow') ? voisineDe(p, e.key) : p;
    if (!voisine || (voisine === p && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    allerALaCase(voisine);
  });
  surveillerTaille();
  addEventListener('popstate', ({ state }) => suivreAdresse(state));
  suivreAdresse(history.state, true);
  ecrireAdresse({ remplacer: true });
}

/** Reprend l'affichage après l'arrivée de données différentes, sans perdre la personne choisie. @param {() => void} changer */
export function reprendreApres(changer) {
  const { nom, generation } = etat.choisie;
  const { feuille } = etat;
  changer();
  afficherFamille(etat.famille);
  const p =
    generation && personnesAffichees().find((a) => a.nom === nom && a.generation === generation);
  if (!p) return;
  choisir(p.id);
  ouvrirFeuille(feuille);
}
