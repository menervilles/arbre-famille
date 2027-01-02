// Fiche de la personne choisie : vie, parents, histoires et sources.
import { cartePersonne, etoile, figurePortrait, forme, prenomUsage } from './composants.js';
import { $, esc } from './dom.js';
import { epoque, histoires, personnesAffichees, racine, recitDe } from './donnees.js';
import { etat } from './etat.js';
import { freresEtSoeurs, autresEnfants } from './fratrie.js';
import { actualiserPanneau } from './panneau.js';
import {
  estATrouver,
  estFemme,
  initiales,
  lienAvecDepart,
  lienAvecEnfant,
  majuscule,
  niveauDePreuve,
  prenom,
  role,
  separerNom,
} from './personnes.js';
import { articleHistoire, etiquettePreuve, listeSources } from './sources.js';
import { friseVie } from './vie.js';

/** @typedef {import('./donnees.js').Personne} Personne */

/** Écrit la fiche de la personne choisie. */
export function afficherFiche() {
  const p = etat.choisie;
  afficherHistoires(p);
  afficherSources(p);
  $('gen').textContent = situer(p);
  $('nom').textContent = p.nom;
  $('ini').textContent = initiales(p);
  $('por').hidden = !p.fiche.portrait;
  if (p.fiche.portrait) $('por').src = p.fiche.portrait.image;
  $('blob').setAttribute('d', forme(p.generation));
  $('info').innerHTML = prenomUsage(p) + figurePortrait(p.fiche) + resume(p) + sceau(p);
  $('partager').hidden = Boolean(p.fiche.masque) || estATrouver(p);
  $('dr').innerHTML = dansLeRecit(p);
  $('quel').hidden = estATrouver(p);
  $('path').innerHTML = chemin(p);
  $('back').hidden = !p.generation;
  $('back').textContent = etat.vue === 'carte' ? '← Tous les lieux' : `← Revenir à ${racine().nom}`;
  $('nav').innerHTML = raccourcis(p);
  $('lien').innerHTML = proches(p);
  actualiserPanneau();
}

/** Rejoue l'apparition du nom, du résumé et des proches. */
export function animerFiche() {
  for (const id of ['nom', 'info', 'lien']) {
    const element = $(id);
    element.classList.remove('in');
    void element.offsetWidth; // sans cette mesure, l'animation ne repartirait pas
    element.classList.add('in');
  }
}

// ---------- Haut de la fiche

/** @param {Personne} p */
function situer(p) {
  if (!p.generation) return 'Point de départ';
  const lien = majuscule(lienAvecEnfant(p));
  return p.generation > 1 ? `${lien}, ${lienAvecDepart(p)}` : lien;
}

/** @param {Personne} p */
const resume = (p) =>
  (p.fiche.masque || estATrouver(p) || !p.generation
    ? ''
    : friseVie(p.fiche, estFemme(p), p.enfant, epoque.vecus(p))) ||
  p.lignes.map(esc).join('<br>') ||
  (p.generation ? 'Dates non affichées.' : 'Touchez un ancêtre pour voir sa fiche et sa lignée.');

/** Renvois vers les chapitres du récit qui parlent de la personne. @param {Personne} p */
const dansLeRecit = (p) =>
  p.fiche.masque
    ? ''
    : recitDe
        .chapitres(p)
        .map(
          ({ annee, titre }) =>
            `<button data-chap="${annee}" data-vers="${p.id}"><small>Dans le récit, ${annee}</small>${esc(titre)}</button>`,
        )
        .join('');

/** Niveau de preuve, avec un avertissement si la branche passe par une piste. @param {Personne} p */
function sceau(p) {
  const niveau = niveauDePreuve(p);
  if (!niveau) return '';
  let piste = p.enfant;
  while (piste && !piste.fiche.hypothese) piste = piste.enfant;
  const avertissement =
    piste && niveau !== 'piste'
      ? ` Mais plus bas dans la branche, ${esc(prenom(piste))} est une piste : le lien avec la famille reste à prouver.`
      : '';
  return etiquettePreuve(niveau, p.fiche, avertissement);
}

// ---------- Proches

/** Lignée, du départ à la personne. @param {Personne} p */
function chemin(p) {
  const descendants = [];
  for (let d = p.enfant; d; d = d.enfant) descendants.unshift(d);
  const boutons = descendants.map(
    (d) =>
      `<button data-id="${d.id}">${esc(separerNom(d)[0])}</button><span aria-hidden="true">›</span>`,
  );
  if (p.generation) {
    boutons.push(`<span style="opacity:1">${esc(separerNom(p)[0] || p.nom)}</span>`);
  }
  return boutons.join('');
}

const FLECHE_HAUT = 'M12 4 5 11h4.500v9h5v-9H19Z';
const FLECHE_BAS = 'M12 20 5 13h4.500V4h5v9H19Z';

/** Boutons vers l'enfant et les parents, visibles sur petit écran. @param {Personne} p */
function raccourcis(p) {
  const bouton = (
    /** @type {Personne} */ proche,
    /** @type {string} */ titre,
    /** @type {string} */ fleche,
  ) =>
    `<button class="${proche.incertaine ? 'u' : ''}" data-id="${proche.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${fleche}"/></svg><span><small>${titre}</small>${estATrouver(proche) ? 'À trouver' : esc(prenom(proche))}</span></button>`;
  return [
    p.enfant ? bouton(p.enfant, 'Enfant', FLECHE_BAS) : '',
    ...p.parents.map((parent) => bouton(parent, majuscule(role(parent)), FLECHE_HAUT)),
  ].join('');
}

/** « Ses parents », ou « Sa mère » quand un seul est connu. @param {Personne[]} parents */
function titreParents([premier, second]) {
  if (!premier || second) return 'Ses parents';
  const seul = role(premier);
  return `${seul === 'mère' ? 'Sa' : 'Son'} ${seul}`;
}

/** @param {Personne} p */
function proches(p) {
  const titre = titreParents(p.parents);
  const enfant = p.enfant
    ? `<h3>Son enfant dans la lignée</h3><div class="duo grp">${cartePersonne(p.enfant)}</div>`
    : '';
  return `<h3>${titre}</h3>${parents(p)}${freresEtSoeurs(p)}${enfant}${autresEnfants(p)}`;
}

/** @param {Personne} p */
function parents(p) {
  if (p.parents.length) {
    return `<div class="duo grp">${p.parents.map((parent) => cartePersonne(parent)).join('')}</div>`;
  }
  if (p.parentsAilleurs) {
    const autre = personnesAffichees().find((a) => a.fiche === p.fiche && !a.doublon);
    return `<p style="margin:0 0 10px">${esc(prenom(p))} apparaît plusieurs fois dans l’arbre, car des branches de la famille se rejoignent. Ses parents sont affichés à un seul endroit.</p><div class="duo grp"><button class="p" data-id="${autre.id}"><i>${initiales(autre)}</i><span><b>Voir ses parents</b>${esc(majuscule(lienAvecEnfant(autre)))}</span></button></div>`;
  }
  const raison = p.fiche.suite
    ? 'Connus, mais trop anciens pour ce site. Ils figurent dans l’arbre cité en source.'
    : 'Pas encore retrouvés.';
  return `<p style="margin:0 0 18px">${raison}</p>`;
}

// ---------- Histoires et sources

/** @param {Personne} p */
function afficherHistoires(p) {
  const liste = (!p.fiche.masque && p.fiche.histoire) || [];
  const attendues = histoires.enAttente && p.histoires > 0;
  $('hist').hidden = !liste.length && !attendues;
  $('ht').textContent = estATrouver(p) ? 'Ce que l’on sait' : 'Son histoire';
  const attente = histoires.enPanne
    ? 'Les histoires n’ont pas pu se charger. Rechargez la page.'
    : 'Chargement…';
  $('hist').lastElementChild.innerHTML = attendues
    ? `<article><p>${attente}</p></article>`
    : liste.map(articleHistoire).join('');

  const nombre = p.histoires;
  $('lire').hidden = !nombre;
  const invitation = nombre > 1 ? `Lire ses ${nombre} histoires` : 'Lire son histoire';
  $('lire').innerHTML = nombre ? etoile(p) + invitation : '';
}

/** @param {Personne} p */
function afficherSources(p) {
  const liste = listeSources(p.fiche.sources);
  $('src').innerHTML = liste && `<h3>D’où vient l’information</h3>${liste}`;
}
