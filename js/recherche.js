// Recherche par nom, prénom, prénom d'usage, lieu, année ou métier, puis dans les histoires de la famille affichée.
// Un bouton signale les résultats de l'autre famille.
import { cartePersonne } from './composants.js';
import { $, esc, pluriel } from './dom.js';
import { personnes, racines } from './donnees.js';
import { etat } from './etat.js';
import { freres, ouvrirFrere } from './fratrie.js';
import { chargerLieux, lieux as tousLesLieux } from './lieux.js';
import { ouvrirFeuille } from './panneau.js';
import { afficherFamille, choisir, lireHistoires } from './navigation.js';
import { de, estATrouver, majuscule, prenom, separerNom, simplifier } from './personnes.js';

/** @typedef {import('./donnees.js').Fiche} Fiche */

/**
 * `frere` : le résultat est un frère ou une sœur de `personne`.
 * `histoire` : rang de l'histoire qui contient les mots cherchés, quand le reste de la fiche ne les a pas.
 * @typedef {{ famille: string, personne: import('./donnees.js').Personne, frere?: { enfant: import('./donnees.js').EnfantFratrie, rang: number }, histoire?: number }} Resultat
 */

const MAXIMUM = 60;

/** Montre-t-on aussi les résultats de l'autre famille ? */
let partout = false;

/** En dessous, presque toutes les histoires répondraient. */
const LETTRES_HISTOIRES = 4;

/** Textes déjà simplifiés : les histoires sont longues, et chaque lettre tapée relance la recherche. @type {WeakMap<object, string>} */
const textes = new WeakMap();

/** @param {Fiche['histoire'][number]} histoire */
function texteDe(histoire) {
  if (!textes.has(histoire)) {
    textes.set(histoire, ` ${simplifier(`${histoire.titre} ${histoire.texte}`)}`);
  }
  return textes.get(histoire);
}

/** Nom complet d'un lieu : « Savigny » s'appelle aussi « Savigny-en-Véron ». @param {string} [lieu] */
const autreNom = (lieu) => tousLesLieux.table?.[lieu]?.nom;

/** Mots des noms et des lieux, pour corriger une faute de frappe. Refaits quand les noms complets des lieux arrivent. */
const connus = { mots: /** @type {Set<string>} */ (new Set()), lieux: tousLesLieux.table };

function motsConnus() {
  if (connus.mots.size && connus.lieux === tousLesLieux.table) return connus.mots;
  connus.lieux = tousLesLieux.table;
  connus.mots.clear();
  const noter = (/** @type {Fiche} */ fiche) => {
    const { nom, usage = '', lieuNaissance = '', lieuDeces = '' } = fiche;
    const lieux = [lieuNaissance, lieuDeces].flatMap((lieu) => [lieu, autreNom(lieu) ?? '']);
    for (const mot of simplifier([nom, usage, ...lieux].join(' ')).split(' ')) {
      if (mot.length > 2) connus.mots.add(mot);
    }
  };
  for (const personne of Object.values(personnes).flat()) {
    if (estATrouver(personne)) continue;
    noter(personne.fiche);
    for (const { enfant } of freres(personne)) if (!enfant.voir) noter(enfant);
  }
  return connus.mots;
}

/** Nombre de lettres à changer, ajouter ou enlever pour passer d'un mot à l'autre. @param {string} a @param {string} b */
function ecart(a, b) {
  let ligne = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i];
    for (let j = 1; j <= b.length; j++) {
      const change = ligne[j - 1] + Number(a[i - 1] !== b[j - 1]);
      suivante.push(Math.min(change, ligne[j] + 1, suivante[j - 1] + 1));
    }
    ligne = suivante;
  }
  return ligne[b.length];
}

/** La demande avec ses fautes de frappe corrigées, ou '' si un mot ne ressemble à rien. @param {string} demande */
function corriger(demande) {
  const mots = simplifier(demande).split(' ').filter(Boolean);
  const corriges = mots.map((mot) => {
    if (/\d/.test(mot) || mot.length < 4) return mot;
    const permis = mot.length < 7 ? 1 : 2;
    let meilleur = '';
    let reste = permis + 1;
    for (const connu of motsConnus()) {
      if (connu.startsWith(mot)) return mot;
      // La première lettre est rarement fausse : sans cela, « sourdes » donnerait « Lourdes »
      if (connu[0] !== mot[0] || Math.abs(connu.length - mot.length) >= reste) continue;
      const e = ecart(mot, connu);
      if (e < reste) [meilleur, reste] = [connu, e];
    }
    return meilleur;
  });
  const propose = corriges.every(Boolean) ? corriges.join(' ') : '';
  return propose === mots.join(' ') ? '' : propose;
}

const nomFamille = (/** @type {string} */ famille) => `la famille ${de(prenom(racines[famille]))}`;

/** Personnes trouvées : d'abord par le nom, puis par le reste de la fiche, puis dans les histoires. @param {string} demande @returns {Resultat[]} */
export function trouver(demande) {
  const mots = simplifier(demande).split(' ').filter(Boolean);
  if (!mots.length) return [];
  const sontDans = (/** @type {string} */ texte) => mots.every((mot) => texte.includes(` ${mot}`));
  const dansHistoires = mots.join('').length >= LETTRES_HISTOIRES;
  const autres = Object.keys(personnes).filter((famille) => famille !== etat.famille);
  /** @type {(Resultat & { parNom: boolean, ici: boolean })[]} */
  const trouvees = [];
  const dejaVus = new Set(); // une fratrie peut compter plusieurs ancêtres
  for (const famille of [etat.famille, ...autres]) {
    const essayer = (/** @type {Fiche} */ fiche, /** @type {Resultat} */ resultat) => {
      const { nom: complet, usage = '', naissance, deces, metier, note } = fiche;
      const { lieuNaissance, lieuDeces } = fiche;
      const lieux = [lieuNaissance, lieuDeces, autreNom(lieuNaissance), autreNom(lieuDeces)];
      const champs = [...lieux, naissance, deces, metier, note];
      const nom = ` ${simplifier(`${complet} ${usage}`)}`;
      const ici = famille === etat.famille;
      if (sontDans(`${nom} ${simplifier(champs.filter(Boolean).join(' '))}`)) {
        trouvees.push({ ...resultat, parNom: sontDans(nom), ici });
        return;
      }
      if (!dansHistoires || fiche.masque) return;
      const histoire = (fiche.histoire ?? []).findIndex((h) => sontDans(nom + texteDe(h)));
      if (histoire >= 0) trouvees.push({ ...resultat, histoire, parNom: false, ici });
    };
    for (const personne of personnes[famille]) {
      if (personne.doublon) continue;
      if (!estATrouver(personne)) essayer(personne.fiche, { famille, personne });
      for (const frere of freres(personne)) {
        if (frere.enfant.voir || dejaVus.has(frere.enfant)) continue;
        dejaVus.add(frere.enfant);
        essayer(frere.enfant, { famille, personne, frere });
      }
    }
  }
  return trouvees.sort(
    (a, b) =>
      Number(b.parNom) - Number(a.parNom) ||
      Number('histoire' in a) - Number('histoire' in b) ||
      Number(b.ici) - Number(a.ici) ||
      Number(Boolean(a.frere)) - Number(Boolean(b.frere)) ||
      a.personne.generation - b.personne.generation,
  );
}

/** @param {string} famille @param {Resultat['personne']} personne @param {Resultat['frere']} frere */
function carteFrere(famille, personne, { enfant, rang }) {
  const { nom, sexe, naissance, deces, metier, note } = enfant;
  const lien = `${enfant.demi ? 'demi-' : ''}${sexe === 'F' ? 'sœur' : 'frère'}`;
  const proche = estATrouver(personne) ? personne.nom : prenom(personne);
  const dates = [naissance && `${sexe === 'F' ? 'Née' : 'Né'} ${naissance}`, deces && `† ${deces}`];
  const lignes = [`${majuscule(lien)} ${de(proche)}`, ...dates, metier, note].filter(Boolean);
  const initiales = separerNom(/** @type {any} */ ({ nom, usage: '' }))
    .map((mot) => mot[0] ?? '')
    .join('');
  return `<button class="p frere" data-q="${famille}:${personne.id}:${rang}"><i>${initiales}</i><span><b>${esc(nom)}</b>${lignes.map(esc).join('<br>')}</span></button>`;
}

/** @param {Resultat} resultat */
export function carte({ famille, personne, frere, histoire }) {
  const bouton = frere
    ? carteFrere(famille, personne, frere)
    : cartePersonne(personne).replace('data-id="', `data-q="${famille}:`);
  if (histoire === undefined) return bouton;
  const { titre } = (frere?.enfant ?? personne.fiche).histoire[histoire];
  return bouton
    .replace('data-q=', `data-h="${histoire}" data-q=`)
    .replace('</span>', `<br><em>Histoire : ${esc(titre)}</em></span>`);
}

/** Les fiches, puis les histoires sous leur propre titre. @param {Resultat[]} resultats */
function boutons(resultats) {
  const affiches = resultats.slice(0, MAXIMUM);
  const fiches = affiches.filter(({ histoire }) => histoire === undefined);
  const histoires = affiches.slice(fiches.length);
  const titre = histoires.length ? '<h3>Dans leurs histoires</h3>' : '';
  return [...fiches.map(carte), titre, ...histoires.map(carte)].join('');
}

const compter = (/** @type {number} */ nombre) => `${nombre} personne${pluriel(nombre)}`;

/** Phrase lue au-dessus des résultats. @param {string} demande @param {Resultat[]} ici @param {Resultat[]} ailleurs */
function resumer(demande, ici, ailleurs) {
  const famille = nomFamille(etat.famille);
  if (!simplifier(demande))
    return `Un nom, un lieu, un métier, ou un mot d’une histoire de ${famille}.`;
  if (!ici.length) {
    const conseil = ailleurs.length ? '' : ' Essayez un autre mot.';
    return `Personne ne correspond dans ${famille}.${conseil}`;
  }
  const limite = ici.length > MAXIMUM ? `, les ${MAXIMUM} premières sont affichées` : '';
  return compter(ici.length) + limite;
}

function afficherResultats() {
  const saisie = $('q').value;
  let demande = saisie;
  let resultats = trouver(demande);
  const corrigee = resultats.length ? '' : corriger(saisie);
  if (corrigee) {
    const trouves = trouver(corrigee);
    if (trouves.length) [demande, resultats] = [corrigee, trouves];
  }
  const ici = resultats.filter(({ famille }) => famille === etat.famille);
  const ailleurs = resultats.filter(({ famille }) => famille !== etat.famille);
  const correction =
    demande === saisie ? '' : `Rien pour « ${saisie.trim()} ». Voici « ${demande} » : `;
  $('rn').textContent = correction + resumer(demande, ici, ailleurs);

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

export function ouvrir() {
  partout = false;
  const titre = `Chercher dans ${nomFamille(etat.famille)}`;
  $('q').placeholder = titre;
  $('q').setAttribute('aria-label', `${titre}, par nom, lieu, métier ou histoire`);
  $('rech').showModal();
  $('q').select();
  afficherResultats();
  // Sans les noms complets des lieux, le reste de la recherche marche
  if (!tousLesLieux.table) chargerLieux().then(afficherResultats, () => {});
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
  const [famille, id, rang] = bouton.dataset.q.split(':');
  fenetre.close();
  if (famille !== etat.famille) afficherFamille(famille);
  choisir(Number(id), { montrer: true });
  if (rang) {
    if (etat.feuille) ouvrirFeuille('plein'); // sur téléphone, l'aperçu s'arrête avant les frères et sœurs
    ouvrirFrere(Number(rang));
  } else if (bouton.dataset.h) lireHistoires(Number(bouton.dataset.h));
}

export function initialiserRecherche() {
  const fenetre = $('rech');
  const champ = $('q');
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
}
