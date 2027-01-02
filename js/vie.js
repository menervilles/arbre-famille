// Frise de vie : naissance, mariages, enfant dont on descend, décès, et la grande histoire (epoque.js).
// À n'appeler que pour des personnes décédées ou nées il y a plus de 100 ans.
import { esc, pluriel } from './dom.js';
import { situerEnFrance } from './lieux.js';
import { estFemme, majuscule, prenom } from './personnes.js';
import { lienWeb } from './sources.js';

/** @typedef {import('./donnees.js').Fiche} Fiche */
/** @typedef {import('./donnees.js').Personne} Personne */
/**
 * Un moment de la frise. `sources` : seulement pour un événement historique.
 * `ordre` : jour qui sert à ranger, quand la date affichée est trop vague.
 * @typedef {{ quoi: string, date?: string, lieu?: string, age?: string, ordre?: string, sources?: { titre: string, url: string }[] }} Evenement
 */

/** Année, mois et jour d'une date complète, ou null. @param {string} [date] */
function decouperDate(date) {
  const trouve = /(\d\d)\/(\d\d)\/(\d{4})/.exec(date || '');
  return trouve && { annee: +trouve[3], mois: +trouve[2], jour: +trouve[1] };
}

/** Nombre qui range les dates dans l'ordre, même si seule l'année est connue. @param {string} [date] */
export function ordreDate(date) {
  const d = decouperDate(date);
  if (d) return d.annee * 1e4 + d.mois * 100 + d.jour;
  return Number(/\d{4}/.exec(date || '')?.[0] ?? 0) * 1e4;
}

/** « à 32 ans », si les deux dates sont complètes. @param {string} [naissance] @param {string} [date] */
export function ageA(naissance, date) {
  const a = decouperDate(naissance);
  const b = decouperDate(date);
  if (!a || !b) return '';
  const avantAnniversaire = b.mois < a.mois || (b.mois === a.mois && b.jour < a.jour);
  const ans = b.annee - a.annee - Number(avantAnniversaire);
  return `à ${ans} an${pluriel(ans)}`;
}

/** @param {Fiche} fiche @param {boolean} femme @param {Personne | null} enfant enfant dans la lignée @param {Evenement[]} histoire @returns {Evenement[]} */
function evenements(fiche, femme, enfant, histoire) {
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
  vie.push(...histoire);
  vie.sort((a, b) => ordreDate(a.ordre ?? a.date) - ordreDate(b.ordre ?? b.date));
  if (deces || lieuDeces) {
    vie.push({ quoi: femme ? 'Morte' : 'Mort', date: deces, lieu: lieuDeces, age: age(deces) });
  }
  return vie;
}

/** @param {Evenement} evenement */
function moment({ quoi, date, lieu, age, sources }) {
  const titre = esc(quoi) + (age ? `, ${age}` : '');
  const quand = esc([date, lieu].filter(Boolean).join(', '));
  if (!sources) return `<li><b>${titre}</b><span>${quand}</span></li>`;
  const liens = sources.map(lienWeb).join(', ');
  return `<li class="ev"><b>${titre}</b><span>${quand}, source${pluriel(sources.length)} : ${liens}</span></li>`;
}

/** Métier, frise et remarques, en HTML. @param {Fiche} fiche @param {boolean} femme @param {Personne | null} [enfant] @param {Evenement[]} [histoire] événements historiques */
export function friseVie(fiche, femme, enfant = null, histoire = []) {
  const { metier, hypothese, note } = fiche;
  /** Le département suit la première mention d'un lieu, pas les autres. @type {Set<string>} */
  const dejaSitues = new Set();
  const vie = evenements(fiche, femme, enfant, histoire).map((evenement) => {
    const { lieu, sources } = evenement;
    if (!lieu || sources || dejaSitues.has(lieu)) return moment(evenement);
    dejaSitues.add(lieu);
    return moment({ ...evenement, lieu: situerEnFrance(lieu) });
  });
  const remarques = [hypothese === true ? 'hypothèse non prouvée' : hypothese, note];
  return [
    metier ? `<p class="me"><small>Métier</small>${esc(metier)}</p>` : '',
    vie.length ? `<ol class="vie">${vie.join('')}</ol>` : '',
    histoire.length
      ? `<p class="lev">Ronds vides : la grande histoire, là où ${femme ? 'elle' : 'il'} vivait d’après les dates connues.</p>`
      : '',
    ...remarques
      .filter((remarque) => typeof remarque === 'string' && remarque)
      .map((remarque) => `<p>${esc(majuscule(/** @type {string} */ (remarque)))}</p>`),
  ].join('');
}
