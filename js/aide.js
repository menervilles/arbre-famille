// Fenêtre « Comment ça marche » : une explication par vue.
import { TRACE_ETOILE } from './composants.js';
import { teinte } from './couleurs.js';
import { $, esc } from './dom.js';
import { profondeur, racine } from './donnees.js';
import { etat } from './etat.js';
import { LARGEUR_COLONNES } from './arbre.js';
import { de, estATrouver, majuscule, prenom, role } from './personnes.js';

/** @typedef {{ icone: string, titre: string, texte: string }} Point */

const icone = (/** @type {string} */ contenu) =>
  `<svg viewBox="0 0 56 44" aria-hidden="true">${contenu}</svg>`;

const arc = (/** @type {string} */ trace, /** @type {string} */ couleur) =>
  `<path d="${trace}" fill="none" stroke-width="7" stroke="var(--${couleur})"/>`;

const ICONES = {
  anneaux: icone(
    `${arc('M8 40a20 20 0 0 1 40 0', 'c')}${arc('M-2 40a30 30 0 0 1 60 0', 'a')}<path d="M19 40a9 9 0 0 1 18 0z" fill="var(--sun)"/>`,
  ),
  couleurs: icone(
    '<path d="M28 40 0 40A28 28 0 0 1 8 20Z" fill="var(--a)"/><path d="M28 40 8 20A28 28 0 0 1 28 12Z" fill="var(--b)"/><path d="M28 40V12A28 28 0 0 1 48 20Z" fill="var(--c)"/><path d="M28 40 48 20A28 28 0 0 1 56 40Z" fill="var(--d)"/>',
  ),
  lignee: icone(
    '<rect x="2" y="24" width="24" height="17" rx="6" fill="var(--sun)"/><rect x="30" y="24" width="24" height="17" rx="6" fill="var(--box2)"/><rect x="16" y="3" width="24" height="17" rx="6" fill="var(--sun)"/>',
  ),
  etoile: `<svg class="eto pl" viewBox="-13 -13 26 26" aria-hidden="true"><path d="${TRACE_ETOILE}"/></svg>`,
  pointilles: icone(
    '<rect x="4" y="8" width="48" height="28" rx="8" fill="none" stroke="var(--dim)" stroke-width="2" stroke-dasharray="5 5"/>',
  ),
  zoom: icone(
    '<circle cx="24" cy="19" r="13" fill="none" stroke="var(--pri)" stroke-width="4"/><path d="M34 29 46 40M18 19h12M24 13v12" stroke="var(--pri)" stroke-width="4" stroke-linecap="round"/>',
  ),
  bascule: icone(
    '<circle cx="28" cy="22" r="16" fill="var(--sec)"/><path d="M20 22h16M28 14v16" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>',
  ),
  lieu: icone(
    '<circle cx="28" cy="22" r="17" fill="var(--pri)"/><text x="28" y="28" text-anchor="middle" font-size="17" font-weight="800" fill="var(--onpri)">5</text>',
  ),
  trajet: icone(
    '<path d="M4 38Q20 4 52 8" stroke="var(--pri)" stroke-width="4" fill="none"/><path d="M20 24l3-12 9 6z" fill="var(--pri)"/>',
  ),
  curseur: icone(
    '<path d="M4 22h48" stroke="var(--dim)" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="22" r="9" fill="var(--pri)"/>',
  ),
};

/** @type {Point} */
const ETOILES = {
  icone: ICONES.etoile,
  titre: 'Une étoile',
  texte: 'Cette personne a une histoire à lire. Étoile pleine : il y en a plusieurs.',
};

/** @type {Point} */
const POINTILLES = {
  icone: ICONES.pointilles,
  titre: 'Une case en pointillés',
  texte: 'La personne est à trouver, ou son lien n’est pas encore prouvé.',
};

/** @returns {Point} */
const lignee = () => ({
  icone: ICONES.lignee,
  titre: 'En jaune',
  texte: `La lignée de la personne choisie, jusqu’à ${prenom(racine())}.`,
});

const conseilZoom = () =>
  matchMedia('(pointer:coarse)').matches
    ? 'Écartez deux doigts pour zoomer, puis déplacez avec deux doigts.'
    : 'Utilisez les boutons + et −, ou Ctrl et la molette. Cliquez et glissez pour vous déplacer. Au clavier, les flèches passent d’une personne à l’autre.';

/** Les grands-parents, chacun avec sa couleur. */
function couleursDesBranches() {
  const branches = racine().parents.flatMap((parent) =>
    parent.parents.map((p) => {
      const nom = estATrouver(p) ? `${majuscule(role(p))} ${de(prenom(parent))}` : prenom(p);
      return `<span><i style="background:${teinte(p)}"></i>${esc(nom)}</span>`;
    }),
  );
  return `Une couleur par grand-parent :<span class="br4">${branches.join('')}</span>`;
}

/** Titre, introduction et points à connaître pour chaque vue. @type {Record<import('./etat.js').Vue, () => { titre: string, intro: string, points: Point[] }>} */
const AIDES = {
  fan() {
    const depart = esc(prenom(racine()));
    const generations = profondeur();
    const conseil =
      generations > 8
        ? `Dézoomez pour voir les ${generations} générations, zoomez pour lire les noms. `
        : '';
    return {
      titre: 'Lire l’éventail',
      intro: `<b>${depart} est au centre.</b> Plus on s’éloigne, plus on remonte le temps : chaque anneau est une génération. Touchez un nom pour voir sa fiche.`,
      points: [
        {
          icone: ICONES.anneaux,
          titre: 'Le centre et les anneaux',
          texte: `${depart} est au centre. Le premier anneau montre ses parents, le deuxième ses grands-parents, et ainsi de suite.`,
        },
        { icone: ICONES.couleurs, titre: 'Les couleurs', texte: couleursDesBranches() },
        lignee(),
        ETOILES,
        POINTILLES,
        { icone: ICONES.zoom, titre: 'Zoomer', texte: conseil + conseilZoom() },
      ],
    };
  },
  arbre() {
    const depart = esc(prenom(racine()));
    const etroit = innerWidth < LARGEUR_COLONNES;
    return {
      titre: 'Lire l’arbre',
      intro: `<b>${depart} est ${etroit ? 'en haut' : 'à gauche'}</b>, ses parents juste après, et ainsi de suite. Touchez un nom pour voir sa fiche, ou « + » pour ouvrir ses parents.`,
      points: [
        {
          icone: ICONES.lignee,
          titre: etroit ? 'De haut en bas' : 'De gauche à droite',
          texte: `${depart} est au départ. Les traits mènent à ses parents, puis à leurs parents.`,
        },
        {
          icone: ICONES.bascule,
          titre: 'Les boutons + et −',
          texte: 'Ils ouvrent ou ferment la suite d’une branche.',
        },
        lignee(),
        ETOILES,
        POINTILLES,
      ],
    };
  },
  recit: () => ({
    titre: 'Lire le récit',
    intro:
      '<b>L’histoire de la famille, en chapitres courts.</b> Touchez un prénom souligné pour voir sa fiche. Dans une fiche, « Dans le récit » mène au chapitre qui parle de la personne.',
    points: [POINTILLES],
  }),
  liste: () => ({
    titre: 'Lire la liste',
    intro:
      '<b>Tous les ancêtres, génération par génération.</b> Touchez une génération pour l’ouvrir ou la fermer, et un nom pour voir sa fiche.',
    points: [ETOILES, POINTILLES],
  }),
  carte: () => ({
    titre: 'Lire la carte',
    intro:
      '<b>Chaque point est un lieu</b>, avec le nombre d’ancêtres. Touchez un point ou une ligne pour voir de qui il s’agit.',
    points: [
      {
        icone: ICONES.lieu,
        titre: 'Un point',
        texte: 'Un lieu, avec le nombre d’ancêtres nés ou morts à cet endroit.',
      },
      {
        icone: ICONES.trajet,
        titre: 'Une ligne',
        texte:
          'Côté « Naissances », du lieu de naissance d’un parent à celui de son enfant. Côté « Décès », du lieu de naissance au lieu de mort d’une personne.',
      },
      {
        icone: ICONES.curseur,
        titre: 'Le curseur du bas',
        texte:
          'Il fait apparaître les ancêtres époque par époque. Le bouton lecture le fait avancer tout seul.',
      },
      {
        icone: ICONES.zoom,
        titre: 'Zoomer',
        texte: `${conseilZoom()} Les boutons du haut mènent directement à une région.`,
      },
    ],
  }),
};

export function ouvrir() {
  const { titre, intro, points } = AIDES[etat.vue]();
  $('dt').textContent = titre;
  $('exp').innerHTML = intro;
  $('dl').innerHTML = points
    .map((p) => `<li>${p.icone}<div><b>${p.titre}</b>${p.texte}</div></li>`)
    .join('');
  $('dlg').showModal();
  $('dlg').scrollTop = 0;
}

export function initialiserAide() {
  const fenetre = $('dlg');
  $('dx').addEventListener('click', () => fenetre.close());
  $('dok').addEventListener('click', () => fenetre.close());
  fenetre.addEventListener('click', (/** @type {MouseEvent} */ e) => {
    if (e.target === fenetre) fenetre.close(); // clic à côté de la fenêtre
  });
}
