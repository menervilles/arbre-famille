// La grande histoire dans la frise de vie : un ou deux événements par personne (evenements.json).
// Un événement n'est montré que si les dates connues placent la personne sur les lieux, juste avant et juste après.
import { pluriel } from './dom.js';
import { personnesAffichees } from './donnees.js';
import { anneeDe, estFemme } from './personnes.js';

/** @typedef {import('./donnees.js').Fiche} Fiche */
/** @typedef {import('./donnees.js').Personne} Personne */

/**
 * @typedef {object} EvenementHistorique
 * @property {string} id
 * @property {string} quoi
 * @property {string} date telle qu'elle s'affiche
 * @property {string} le jour qui sert aux calculs, choisi dans la période si le jour exact est inconnu
 * @property {string[]} lieux lieux touchés, écrits comme dans famille.json
 * @property {number} poids les plus forts passent en premier
 * @property {boolean} [guerre] un homme en âge d'être soldat était peut-être ailleurs
 * @property {{ titre: string, url: string }[]} sources
 */

const MAXIMUM = 2;
/** « vers 1756 » peut vouloir dire quelques années de plus ou de moins. */
const MARGE = 5;

/** @type {EvenementHistorique[]} */
let evenements = [];

export async function chargerEpoque() {
  const reponse = await fetch('evenements.json', { cache: 'no-cache' });
  if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
  evenements = await reponse.json();
}

/** Mois comptés depuis l'an 0, avec le jour en fraction. @param {string} jma */
function mois(jma) {
  const [j, m, a] = jma.split('/').map(Number);
  return a * 12 + m - 1 + (j - 1) / 31;
}

/** Début et fin possibles d'une date, en mois, ou null si elle est trop vague. @param {string} [date] @returns {[number, number] | null} */
function periode(date = '') {
  const jour = /\d\d\/\d\d\/\d{4}/.exec(date)?.[0];
  if (/avant|après|confirmer|\?/.test(date)) return null;
  if (jour) return [mois(jour), mois(jour)];
  const annee = Number(/\d{4}/.exec(date)?.[0]);
  if (!annee) return null;
  const marge = date.includes('vers') ? MARGE : 0;
  return [(annee - marge) * 12, (annee + marge + 1) * 12];
}

/** Moments de la vie dont on connaît la date et le lieu. @param {Personne} p */
function reperes({ fiche }) {
  const { naissance, lieuNaissance, deces, lieuDeces, mariages = [] } = fiche;
  const enfants = personnesAffichees()
    .filter((autre) => autre.fiche === fiche && autre.enfant && !autre.enfant.fiche.masque)
    .map(({ enfant }) => [enfant.fiche.naissance, enfant.fiche.lieuNaissance]);
  return [
    [naissance, lieuNaissance],
    [deces, lieuDeces],
    ...mariages.map(({ date, lieu }) => [date, lieu]),
    ...enfants,
  ]
    .map(([date, lieu]) => ({ quand: periode(date), lieu }))
    .filter(({ quand, lieu }) => quand && lieu);
}

/** « à 32 ans », « à environ 32 ans », « à 8 mois », ou rien. @param {string} naissance @param {EvenementHistorique} evenement */
function age(naissance, { date, le }) {
  const ne = periode(naissance);
  if (!ne) return '';
  if (ne[0] !== ne[1]) {
    const environ = anneeDe(le) - anneeDe(naissance);
    return environ ? `à environ ${environ} an${pluriel(environ)}` : '';
  }
  const ecart = mois(le) - ne[0];
  const ans = Math.floor(ecart / 12);
  const moisConnu = /[a-zé]/.test(date); // « mars 1808 » : l'âge est sûr, sauf anniversaire ce mois-là
  const loinDeLAnniversaire = ecart % 12 > 1 && ecart % 12 < 11;
  const sur = date === le || (moisConnu && loinDeLAnniversaire);
  if (!ans) return sur && ecart >= 1 ? `à ${Math.floor(ecart)} mois` : '';
  return `à ${sur ? '' : 'environ '}${ans} an${pluriel(ans)}`;
}

/** @param {Personne} p @param {EvenementHistorique} evenement */
function aVecu(p, { le, lieux, guerre }) {
  const jour = mois(le);
  const ne = periode(p.fiche.naissance);
  const mort = periode(p.fiche.deces);
  if ((ne && ne[1] > jour) || (mort && mort[0] < jour)) return false;
  const ans = ne ? (jour - ne[0]) / 12 : 0;
  if (guerre && !estFemme(p) && (!ne || (ans >= 18 && ans <= 48))) return false;
  const connus = reperes(p);
  const avant = connus.filter(({ quand }) => quand[1] <= jour);
  const apres = connus.filter(({ quand }) => quand[0] > jour);
  if (!avant.length || !apres.length) return false;
  const dernier = avant.reduce((a, b) => (b.quand[1] > a.quand[1] ? b : a));
  const prochain = apres.reduce((a, b) => (b.quand[0] < a.quand[0] ? b : a));
  return lieux.includes(dernier.lieu) && lieux.includes(prochain.lieu);
}

/** Événements vécus par une personne, prêts pour la frise. @param {Personne} p @returns {import('./vie.js').Evenement[]} */
export const vecus = (p) =>
  p.fiche.masque
    ? []
    : evenements
        .filter((evenement) => aVecu(p, evenement))
        .sort((a, b) => b.poids - a.poids)
        .slice(0, MAXIMUM)
        .map((evenement) => ({
          quoi: evenement.quoi,
          date: evenement.date,
          ordre: evenement.le,
          age: age(p.fiche.naissance, evenement),
          sources: evenement.sources,
        }));
