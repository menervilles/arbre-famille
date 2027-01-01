// Frise de vie : naissance, mariages, enfant dont on descend, décès.
// À n'appeler que pour des personnes décédées ou nées il y a plus de 100 ans.
import { esc, pluriel } from './dom.js';
import { estFemme, majuscule, prenom } from './personnes.js';

/** @typedef {import('./donnees.js').Fiche} Fiche */
/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {{ quoi: string, date?: string, lieu?: string, age?: string }} Evenement */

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

/** @param {Fiche} fiche @param {boolean} femme @param {Personne | null} [enfant] enfant dans la lignée @returns {Evenement[]} */
function evenements(fiche, femme, enfant) {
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
    vie.push({ quoi: femme ? 'Morte' : 'Mort', date: deces, lieu: lieuDeces, age: age(deces) });
  }
  return vie;
}

/** Métier, frise et remarques, en HTML. @param {Fiche} fiche @param {boolean} femme @param {Personne | null} [enfant] */
export function friseVie(fiche, femme, enfant = null) {
  const { metier, hypothese, note } = fiche;
  const vie = evenements(fiche, femme, enfant).map(({ quoi, date, lieu, age }) => {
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
