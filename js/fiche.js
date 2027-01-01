// Fiche de la personne choisie : vie, parents, histoires et sources.
import { cartePersonne, etoile, forme, prenomUsage } from './composants.js';
import { $, esc, pluriel } from './dom.js';
import { histoires, personnesAffichees, racine } from './donnees.js';
import { etat } from './etat.js';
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

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {{ quoi: string, date?: string, lieu?: string, age?: string }} Evenement */

/** Titre et explication de chaque niveau de preuve. @type {Record<string, [string, string]>} */
const PREUVES = {
  acte: [
    'Vu dans un acte',
    'Un acte officiel cite cette personne. Certaines dates peuvent venir d’une autre source.',
  ],
  releve: [
    'À confirmer',
    'Connu par un relevé, une étude ou un fichier. L’acte lui-même n’a pas encore été vu.',
  ],
  arbre: [
    'À confirmer',
    'Connu seulement par l’arbre d’une autre personne. Aucun acte vu pour l’instant.',
  ],
  famille: ['Su par la famille', 'Information donnée par la famille.'],
  piste: ['Piste', 'Cette personne ou son lien avec la famille n’est pas prouvé.'],
};

/** @type {Record<string, string>} */
const TYPES_SOURCE = {
  acte: 'Acte',
  arbre: 'Arbre',
  fichier: 'Fichier',
  memoire: 'Mémoire',
  avis: 'Avis',
  releve: 'Relevé',
  famille: 'Famille',
  registre: 'Registre',
  etude: 'Étude',
};

/** Écrit la fiche de la personne choisie. */
export function afficherFiche() {
  const p = etat.choisie;
  afficherHistoires(p);
  afficherSources(p);
  $('gen').textContent = situer(p);
  $('nom').textContent = p.nom;
  $('ini').textContent = initiales(p);
  $('blob').setAttribute('d', forme(p.generation));
  $('info').innerHTML = prenomUsage(p) + resume(p) + sceau(p);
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
  frise(p) ||
  p.lignes.map(esc).join('<br>') ||
  (p.generation ? 'Dates non affichées.' : 'Touchez un ancêtre pour voir sa fiche et sa lignée.');

/** Niveau de preuve, avec un avertissement si la branche passe par une piste. @param {Personne} p */
function sceau(p) {
  const niveau = niveauDePreuve(p);
  if (!niveau) return '';
  let piste = p.enfant;
  while (piste && !piste.fiche.hypothese) piste = piste.enfant;
  const [titre, explication] = PREUVES[niveau];
  const avertissement =
    piste && niveau !== 'piste'
      ? ` Mais plus bas dans la branche, ${esc(prenom(piste))} est une piste : le lien avec la famille reste à prouver.`
      : '';
  return `<div class="pv ${niveau}"><b>${titre}</b><span>${explication}${avertissement}</span></div>`;
}

// ---------- Frise de vie : naissance, mariages, enfant dont on descend, décès. Rien sur les personnes vivantes.

/** Année, mois et jour d'une date complète, ou null. @param {string} [date] */
function decouperDate(date) {
  const trouve = /(\d\d)\/(\d\d)\/(\d{4})/.exec(date || '');
  return trouve && { annee: +trouve[3], mois: +trouve[2], jour: +trouve[1] };
}

/** Nombre qui range les dates dans l'ordre, même si seule l'année est connue. @param {string} [date] */
function ordreDate(date) {
  const d = decouperDate(date);
  if (d) return d.annee * 1e4 + d.mois * 100 + d.jour;
  return Number(/\d{4}/.exec(date || '')?.[0] ?? 0) * 1e4;
}

/** « à 32 ans », si les deux dates sont complètes. @param {string} [naissance] @param {string} [date] */
function ageA(naissance, date) {
  const a = decouperDate(naissance);
  const b = decouperDate(date);
  if (!a || !b) return '';
  const avantAnniversaire = b.mois < a.mois || (b.mois === a.mois && b.jour < a.jour);
  const ans = b.annee - a.annee - Number(avantAnniversaire);
  return `à ${ans} an${pluriel(ans)}`;
}

/** @param {Personne} p @returns {Evenement[]} */
function evenements(p) {
  const { fiche, enfant } = p;
  const { naissance, lieuNaissance, deces, lieuDeces, mariages = [] } = fiche;
  const age = (/** @type {string} */ date) => ageA(naissance, date);
  /** @type {Evenement[]} */
  const vie = [];
  if (naissance || lieuNaissance) {
    vie.push({ quoi: 'Naissance', date: naissance, lieu: lieuNaissance });
  }
  for (const { date, lieu, avec } of mariages) {
    vie.push({ quoi: `Mariage avec ${avec}`, date, lieu, age: age(date) });
  }
  if (enfant && !enfant.fiche.masque && enfant.fiche.naissance) {
    const { naissance: date, lieuNaissance: lieu } = enfant.fiche;
    const quoi = `Naissance de ${estFemme(enfant) ? 'sa fille' : 'son fils'} ${prenom(enfant)}`;
    vie.push({ quoi, date, lieu, age: age(date) });
  }
  vie.sort((a, b) => ordreDate(a.date) - ordreDate(b.date));
  if (deces || lieuDeces) {
    const quoi = estFemme(p) ? 'Morte' : 'Mort';
    vie.push({ quoi, date: deces, lieu: lieuDeces, age: age(deces) });
  }
  return vie;
}

/** @param {Personne} p */
function frise(p) {
  const { masque, metier, hypothese, note } = p.fiche;
  if (masque || estATrouver(p) || !p.generation) return '';
  const vie = evenements(p).map(({ quoi, date, lieu, age }) => {
    const titre = esc(quoi) + (age ? `, ${age}` : '');
    return `<li><b>${titre}</b><span>${esc([date, lieu].filter(Boolean).join(', '))}</span></li>`;
  });
  const remarques = [hypothese === true ? 'hypothèse non prouvée' : hypothese, note];
  return [
    metier ? `<p class="me"><small>Métier</small>${esc(metier)}</p>` : '',
    vie.length ? `<ol class="vie">${vie.join('')}</ol>` : '',
    ...remarques
      .filter((remarque) => typeof remarque === 'string' && remarque)
      .map((remarque) => `<p>${esc(majuscule(/** @type {string} */ (remarque)))}</p>`),
  ].join('');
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

/** @param {Personne} p */
function proches(p) {
  const titre = p.parents.length === 1 ? 'Son père' : 'Ses parents';
  const enfant = p.enfant
    ? `<h3>Son enfant dans la lignée</h3><div class="duo grp">${cartePersonne(p.enfant)}</div>`
    : '';
  return `<h3>${titre}</h3>${parents(p)}${enfant}`;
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

const estLienWeb = (/** @type {string} */ url = '') => /^https?:/.test(url);

/** @param {{ titre: string, url?: string }} lien */
const lienWeb = ({ titre, url }) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(titre)}</a>`;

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

/** @param {Personne['fiche']['histoire'][number]} histoire */
function articleHistoire({ titre, texte, piste, liens }) {
  const sources = liens
    ? `<nav><span>${liens.length > 1 ? 'Sources' : 'Source'} :</span>${liens
        .filter(({ url }) => estLienWeb(url))
        .map(lienWeb)
        .join('')}</nav>`
    : '';
  return `<article class="${piste ? 'piste' : ''}">${piste ? '<em>Piste, non prouvée</em>' : ''}<h4>${esc(titre)}</h4><p>${esc(texte)}</p>${sources}</article>`;
}

/** @param {Personne} p */
function afficherSources(p) {
  const lignes = (p.fiche.sources ?? []).map((source) => {
    const type = TYPES_SOURCE[source.type] || 'Source';
    const titre = estLienWeb(source.url) ? lienWeb(source) : `<span>${esc(source.titre)}</span>`;
    return `<li><em class="${esc(source.type)}">${type}</em>${titre}</li>`;
  });
  $('src').innerHTML = lignes.length
    ? `<h3>D’où vient l’information</h3><ul>${lignes.join('')}</ul>`
    : '';
}
