// Graphique « les vies en parallèle » : une barre par ancêtre, traversée par les grands événements.
import { esc, pluriel } from './dom.js';
import { anneeDe, separerNom } from './personnes.js';

/** @typedef {import('./donnees.js').Personne} Personne */
/** @typedef {{ annee: number, nom: string, cote: 'gau' | 'mil' | 'dro', fort?: boolean }} Evenement cote : texte à gauche, au milieu ou à droite du trait */
/** @typedef {{ titre: string, classe: string, gens: Personne[] }} Groupe */

const estVague = (/** @type {string} */ date = '') => /vers|avant|après|\?/.test(date);

/** « v. 1794 », « 1810 » ou « ? ». @param {string} [date] */
const court = (date) => {
  const annee = anneeDe(date);
  return annee ? (estVague(date) ? 'v. ' : '') + annee : '?';
};

/** Dernière année où la personne est sûrement en vie, quand son décès est inconnu. @param {Personne} p */
const derniereTrace = ({ fiche, enfant }) =>
  Math.max(
    anneeDe(fiche.naissance),
    anneeDe(enfant?.fiche.naissance),
    ...(fiche.mariages ?? []).map(({ date }) => anneeDe(date)),
  );

/** Âge à une date, en clair. @param {Personne} p @param {Date} jour */
function age({ fiche: { naissance = '' } }, jour) {
  const [, j, m, a] = /(\d\d)\/(\d\d)\/(\d{4})/.exec(naissance) ?? [];
  if (!a) return `env. ${jour.getFullYear() - anneeDe(naissance)} ans`;
  const mois =
    (jour.getFullYear() - Number(a)) * 12 +
    (jour.getMonth() + 1 - Number(m)) -
    Number(jour.getDate() < Number(j));
  const ans = Math.floor(mois / 12);
  return ans ? `${ans} an${pluriel(ans)}` : `${mois} mois`;
}

/** Jour exact d'une date complète, sinon rien. @param {string} [date] */
function jourDe(date = '') {
  const [, j, m, a] = /(\d\d)\/(\d\d)\/(\d{4})/.exec(date) ?? [];
  return a ? new Date(Number(a), Number(m) - 1, Number(j)) : undefined;
}

/** Ancêtres en vie un jour donné, chacun une seule fois. @param {Personne[]} personnes @param {Date} jour */
export const enVie = (personnes, jour) =>
  personnes.filter((p) => {
    const annee = jour.getFullYear();
    if ((jourDe(p.fiche.naissance) ?? jour) > jour || (jourDe(p.fiche.deces) ?? jour) < jour)
      return false;
    const ne = anneeDe(p.fiche.naissance);
    const mort = anneeDe(p.fiche.deces);
    return (
      !p.doublon && !p.fiche.masque && ne && ne <= annee && (mort || derniereTrace(p)) >= annee
    );
  });

/**
 * @param {object} options
 * @param {Groupe[]} options.groupes
 * @param {Evenement[]} options.evenements
 * @param {[number, number]} options.epoque première et dernière année
 * @param {Date} options.jour l'âge de chacun est donné à cette date
 */
export function viesEnParallele({ groupes, evenements, epoque: [debut, fin], jour }) {
  const place = (/** @type {number} */ annee) =>
    (((annee - debut) / (fin - debut)) * 100).toFixed(2);

  const barre = (/** @type {Personne} */ p) => {
    const { naissance, deces } = p.fiche;
    const de = anneeDe(naissance);
    const a = anneeDe(deces) || derniereTrace(p) + 6; // le bout s'efface : décès inconnu
    const flou = [estVague(naissance) && 'fd', (!deces || estVague(deces)) && 'ff'];
    return `<i class="${flou.filter(Boolean).join(' ')}" style="left:${place(de)}%;width:${(Number(place(a)) - Number(place(de))).toFixed(2)}%"></i>`;
  };
  const rangee = (/** @type {Personne} */ p) => {
    const [prenoms, famille] = separerNom(p);
    const dates = `${court(p.fiche.naissance)} – ${court(p.fiche.deces)}`;
    return `<li><button data-id="${p.id}"${p.incertaine ? ' class="u"' : ''}><span class="qui"><b>${esc(prenoms)}</b> ${esc(famille)}</span><span class="dat">${dates}</span><span class="age">${age(p, jour)}</span><span class="rail" aria-hidden="true">${barre(p)}</span></button></li>`;
  };
  const traits = evenements
    .map(
      ({ annee, nom, cote, fort }) =>
        `<span class="${cote}${fort ? ' fort' : ''}" style="left:${place(annee)}%"><b>${annee}</b>${esc(nom)}</span>`,
    )
    .join('');
  const naissance = (/** @type {Personne} */ p) => anneeDe(p.fiche.naissance);
  const blocs = groupes
    .filter(({ gens }) => gens.length)
    .map(
      ({ titre, classe, gens }) =>
        `<h4 class="${classe}">${titre}</h4><ol class="${classe}">${[...gens]
          .sort((x, y) => naissance(x) - naissance(y))
          .map(rangee)
          .join('')}</ol>`,
    )
    .join('');
  return `<div class="vies"><div class="evs"><span class="col">Âge en ${jour.getFullYear()}</span><div class="rail">${traits}</div></div><div class="lgn" aria-hidden="true"><div class="rail">${evenements.map(({ annee, fort }) => `<i${fort ? ' class="fort"' : ''} style="left:${place(annee)}%"></i>`).join('')}</div></div>${blocs}</div>`;
}
