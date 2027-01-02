// Arbre au format GEDCOM 5.5.1, lu par Geneanet et par les logiciels de généalogie.
// Tout y est : ancêtres, frères et sœurs, conjoints, sources, notes et histoires. Les vivants n'ont que leur nom affiché.
import { lieux, nomDuDepartement } from './lieux.js';
import { estPiste, relier } from './parente.js';
import { estFemme, majuscule, prenom } from './personnes.js';
import { actesDe } from './preuve.js';

/** @typedef {import('./parente.js').Noeud} Noeud */
/** @typedef {import('./donnees.js').Fiche} Fiche */
/** @typedef {import('./preuve.js').Source} Source */
/** Une union : le couple, ses enfants, et son mariage s'il est connu. @typedef {{ epoux: Noeud[], enfants: Noeud[], mariage?: { date?: string, lieu?: string } }} Union */

const SITE = 'https://menervilles.github.io/arbre-famille/';
const LARGEUR = 200; // la norme s'arrête à 255 octets par ligne, et un accent en prend deux
const MOIS = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
const MOIS_FRANCAIS =
  'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');

// ---------- Écriture

/** Une ligne, coupée en CONC si elle est longue et en CONT à chaque paragraphe. @param {number} niveau @param {string} balise @param {string} [valeur] */
function ligne(niveau, balise, valeur = '') {
  /** @type {string[]} */
  const lignes = [];
  valeur.split('\n').forEach((paragraphe, i) => {
    let reste = paragraphe.replaceAll('@', '@@');
    let debut = i ? `${niveau + 1} CONT` : `${niveau} ${balise}`;
    while (reste.length > LARGEUR) {
      // Jamais au bord d'un espace : certains logiciels l'effacent
      let fin = LARGEUR;
      while (reste[fin] === ' ' || reste[fin - 1] === ' ') fin--;
      lignes.push(`${debut} ${reste.slice(0, fin)}`);
      reste = reste.slice(fin);
      debut = `${niveau + 1} CONC`;
    }
    lignes.push(reste ? `${debut} ${reste}` : debut);
  });
  return lignes;
}

/** « vers le 12/03/1850 » devient « ABT 12 MAR 1850 ». Ce qui ne se traduit pas reste en toutes lettres. @param {string} date */
export function dateGedcom(date) {
  const trouve =
    /^(vers |avant )?(?:le )?(?:(\d\d)\/(\d\d)\/|(\p{L}+) )?(\d{4})( \(à confirmer\))?$/u.exec(
      date,
    );
  const rang = trouve?.[4] ? MOIS_FRANCAIS.indexOf(trouve[4]) : Number(trouve?.[3] ?? 1) - 1;
  if (!trouve || !MOIS[rang]) return `(${date})`;
  const [, approche, jour, , mois, annee, doute] = trouve;
  const debut = approche === 'avant ' ? 'BEF ' : approche || doute ? 'ABT ' : '';
  return (
    debut + [jour && Number(jour), (jour || mois) && MOIS[rang], annee].filter(Boolean).join(' ')
  );
}

/** Lieu en entier, avec ses coordonnées : « Savigny-en-Véron, Indre-et-Loire, France ». @param {number} niveau @param {string} lieu */
function lignesLieu(niveau, lieu) {
  const connu = lieux.table?.[lieu];
  if (!connu) return ligne(niveau, 'PLAC', lieu);
  const nom = connu.nom.split(/,| \(/)[0];
  const suite = {
    france: [nomDuDepartement(connu.commune), 'France'],
    guadeloupe: ['Guadeloupe'],
    martinique: ['Martinique'],
    monde: [/\((.+)\)/.exec(lieu)?.[1] ?? ''],
  }[connu.carte];
  const lignes = ligne(niveau, 'PLAC', [nom, ...suite].filter(Boolean).join(', '));
  if (connu.lon === undefined) return lignes;
  return [
    ...lignes,
    `${niveau + 1} MAP`,
    `${niveau + 2} LATI ${connu.lat < 0 ? 'S' : 'N'}${Math.abs(connu.lat)}`,
    `${niveau + 2} LONG ${connu.lon < 0 ? 'W' : 'E'}${Math.abs(connu.lon)}`,
  ];
}

/** « Marie Jeanne /FOY/ ». Un surnom écrit après le nom rejoint les prénoms. @param {string} nom */
export function nomGedcom(nom) {
  const famille = /[\p{Lu}’'-]{2,}(?: [\p{Lu}’'-]{2,})*/u.exec(nom);
  if (!famille) return `${nom} //`;
  const avant = nom.slice(0, famille.index).trim();
  const apres = nom.slice(famille.index + famille[0].length).replace(/^,/, '');
  return `${avant}${apres} /${famille[0]}/`.trim();
}

/** Nom d'une personne vivante : « Stéphane M. » @param {string} nom */
const nomVivant = (nom) => nom.replace(/ (\p{Lu})\.$/u, ' /$1./');

// ---------- Personnes, unions et sources

/** @param {string} nom @param {'M' | 'F'} sexe @returns {Noeud} */
const conjoint = (nom, sexe) => ({
  fiche: { nom, sexe },
  piste: false,
  pisteEnfant: false,
  parents: [],
  enfants: [],
});

const sexe = (/** @type {Noeud} */ { fiche, personne, rang }) => {
  if (!personne || rang !== undefined) return fiche.sexe === '?' ? 'U' : (fiche.sexe ?? 'U');
  if (!personne.generation || fiche.sexe === '?') return fiche.sexe?.replace('?', 'U') ?? 'U';
  return estFemme(personne) ? 'F' : 'M';
};

/** Toutes les personnes et toutes les unions, conjoints cités compris. @param {Map<object, Noeud>} noeuds */
function rassembler(noeuds) {
  const connues = new Set(noeuds.values());
  const gens = new Set(connues);
  /** @type {Union[]} */
  const unions = [];
  const union = (/** @type {Noeud[]} */ epoux) => {
    const deja = unions.find(
      (u) => u.epoux.length === epoux.length && epoux.every((e) => u.epoux.includes(e)),
    );
    if (deja) return deja;
    /** @type {Union} */
    const nouvelle = { epoux, enfants: [] };
    unions.push(nouvelle);
    return nouvelle;
  };
  /** La personne de ce nom avec qui `noeud` a eu un enfant ou s'est mariée. @param {Noeud} noeud @param {string} nom */
  const avec = (noeud, nom) => {
    const connus = [
      ...noeud.enfants.flatMap(({ parents }) => parents),
      ...unions.filter(({ epoux }) => epoux.includes(noeud)).flatMap(({ epoux }) => epoux),
      ...[...connues].filter(({ fiche }) =>
        fiche.mariages?.some((m) => m.avec === noeud.fiche.nom),
      ),
    ];
    const trouve = connus.find((n) => n !== noeud && n.fiche.nom === nom);
    if (trouve) return trouve;
    const cree = conjoint(nom, sexe(noeud) === 'F' ? 'M' : 'F');
    gens.add(cree);
    return cree;
  };

  for (const noeud of connues) {
    // Un parent connu seulement par fratries.json. « ? » ne s'écrit pas, mais l'union garde la fratrie ensemble
    for (const parent of noeud.parents) if (parent.fiche.nom !== '?') gens.add(parent);
    const parents = noeud.parents.filter(({ fiche }) => fiche.nom !== '?');
    const { demi } = /** @type {import('./donnees.js').EnfantFratrie} */ (noeud.fiche);
    const nomme = demi && !demi.avec.startsWith('un ');
    if (nomme && parents.length === 1) parents.push(avec(parents[0], demi.avec));
    if (noeud.parents.length) {
      let foyer = parents.length
        ? union(parents)
        : unions.find(({ enfants }) => enfants.some((e) => e.parents[0] === noeud.parents[0]));
      if (!foyer) {
        foyer = { epoux: [], enfants: [] };
        unions.push(foyer);
      }
      foyer.enfants.push(noeud);
    }
  }
  for (const noeud of connues) {
    for (const { date, lieu, avec: nom } of noeud.fiche.mariages ?? []) {
      const u = union([noeud, avec(noeud, nom)]);
      u.mariage ??= { date, lieu };
    }
  }
  return { gens: [...gens], unions };
}

const QUALITE = { acte: 3, registre: 3, releve: 2, fichier: 2, etude: 2, memoire: 2, avis: 2 };

/** Texte des histoires, avec leurs liens. @param {Fiche} fiche */
const histoires = ({ histoire = [] }) =>
  histoire.map(({ titre, texte, piste, liens = [] }) =>
    [
      `${piste ? 'Piste, non prouvée. ' : ''}${titre}`,
      texte,
      ...liens.map(({ titre: nom, url }) => `${nom} : ${url}`),
    ].join('\n'),
  );

/**
 * L'arbre d'une famille au format GEDCOM.
 * @param {import('./donnees.js').Personne[]} personnes
 * @param {Record<string, import('./donnees.js').Fratrie>} fratries
 * @param {string} version
 */
export function ecrireGedcom(personnes, fratries, version) {
  const { gens, unions } = rassembler(relier(personnes, fratries));
  const numeros = new Map(gens.map((noeud, i) => [noeud, `@I${i + 1}@`]));
  /** Une source citée par plusieurs fiches n'est écrite qu'une fois. @type {Map<string, { id: string, source: Source }>} */
  const sources = new Map();
  const citer = (/** @type {number} */ niveau, /** @type {Source} */ source) => {
    const cle = `${source.titre}|${source.url ?? ''}`;
    if (!sources.has(cle)) sources.set(cle, { id: `@S${sources.size + 1}@`, source });
    return [
      `${niveau} SOUR ${sources.get(cle).id}`,
      `${niveau + 1} QUAY ${QUALITE[/** @type {keyof typeof QUALITE} */ (source.type)] ?? 1}`,
    ];
  };

  /** @param {string} balise @param {string} [date] @param {string} [lieu] @param {Source[]} [actes] */
  const evenement = (balise, date, lieu, actes = []) =>
    date || lieu
      ? [
          `1 ${balise}`,
          ...(date ? ligne(2, 'DATE', dateGedcom(date)) : []),
          ...(lieu ? lignesLieu(2, lieu) : []),
          ...actes.flatMap((acte) => citer(2, acte)),
        ]
      : [];

  const individu = (/** @type {Noeud} */ noeud) => {
    const { fiche, personne, rang } = noeud;
    const debut = [`0 ${numeros.get(noeud)} INDI`];
    const famille = unions.flatMap((u, i) => {
      const id = `@F${i + 1}@`;
      if (u.epoux.includes(noeud)) return [`1 FAMS ${id}`];
      if (!u.enfants.includes(noeud)) return [];
      const doute = noeud.parents.some((parent) => estPiste(noeud, parent));
      return [`1 FAMC ${id}`, ...(doute ? ['2 STAT challenged'] : [])];
    });
    if (fiche.masque) {
      return [
        ...debut,
        ...ligne(1, 'NAME', nomVivant(fiche.nom)),
        `1 SEX ${sexe(noeud)}`,
        '1 RESN privacy',
        ...famille,
      ];
    }
    const { n, m, d } = actesDe(fiche);
    const places = new Set([...n, ...m.flat(), ...d]);
    const remarques = [
      fiche.inconnu && 'Personne à trouver : elle relie la lignée, mais son nom est inconnu.',
      fiche.hypothese &&
        `Piste, non prouvée${typeof fiche.hypothese === 'string' ? ` : ${fiche.hypothese}` : ''}.`,
      fiche.note && majuscule(fiche.note),
      fiche.portrait && `Portrait : ${SITE}${fiche.portrait.image}\n${fiche.portrait.credit}`,
      ...histoires(fiche),
    ];
    return [
      ...debut,
      ...ligne(1, 'NAME', fiche.inconnu ? '? /?/' : nomGedcom(fiche.nom)),
      ...(fiche.usage && personne && rang === undefined ? ligne(2, 'NICK', prenom(personne)) : []),
      `1 SEX ${sexe(noeud)}`,
      ...evenement('BIRT', fiche.naissance, fiche.lieuNaissance, n),
      ...evenement('DEAT', fiche.deces, fiche.lieuDeces, d),
      ...(fiche.metier ? ligne(1, 'OCCU', fiche.metier) : []),
      ...famille,
      ...remarques.flatMap((texte) => (texte ? ligne(1, 'NOTE', texte) : [])),
      ...(fiche.sources ?? []).filter((s) => !places.has(s)).flatMap((s) => citer(1, s)),
    ];
  };

  const foyer = (/** @type {Union} */ { epoux, enfants, mariage }, /** @type {number} */ i) => {
    const [premier, second] = epoux;
    const inverse = premier && (sexe(premier) === 'F' || (second && sexe(second) === 'M'));
    const [mari, femme] = inverse ? [second, premier] : [premier, second];
    const annee = /\d{4}/.exec(mariage?.date ?? '')?.[0];
    const actes = new Map(
      epoux
        .flatMap(({ fiche }) => actesDe(fiche).m.flat())
        .filter(({ titre }) => annee && titre.includes(annee))
        .map((source) => [source.titre, source]),
    );
    return [
      `0 @F${i + 1}@ FAM`,
      ...(mari ? [`1 HUSB ${numeros.get(mari)}`] : []),
      ...(femme ? [`1 WIFE ${numeros.get(femme)}`] : []),
      ...enfants.map((enfant) => `1 CHIL ${numeros.get(enfant)}`),
      ...(mariage ? evenement('MARR', mariage.date, mariage.lieu, [...actes.values()]) : []),
    ];
  };

  const corps = [...gens.flatMap(individu), ...unions.flatMap(foyer)]; // remplit aussi `sources`
  const aujourdhui = new Date();
  const entete = [
    '0 HEAD',
    '1 SOUR ARBRE-FAMILLE',
    `2 VERS ${version || '1'}`,
    '2 NAME Nos arbres généalogiques',
    `1 DATE ${aujourdhui.getDate()} ${MOIS[aujourdhui.getMonth()]} ${aujourdhui.getFullYear()}`,
    '1 SUBM @U1@',
    '1 GEDC',
    '2 VERS 5.5.1',
    '2 FORM LINEAGE-LINKED',
    '1 CHAR UTF-8',
    '1 LANG French',
    `1 NOTE Les pistes non prouvées sont signalées dans les notes. Site : ${SITE}`,
    '0 @U1@ SUBM',
    '1 NAME Nos arbres généalogiques',
  ];
  const listeSources = [...sources.values()].flatMap(({ id, source }) => [
    `0 ${id} SOUR`,
    ...ligne(1, 'TITL', source.titre),
    ...(source.url ? ligne(1, 'PUBL', source.url) : []),
  ]);
  return [...entete, ...corps, ...listeSources, '0 TRLR', ''].join('\r\n');
}

/** Télécharge l'arbre d'une famille. @param {string} famille @param {Parameters<typeof ecrireGedcom>} donnees */
export function telechargerGedcom(famille, ...donnees) {
  const fichier = new Blob([ecrireGedcom(...donnees)], { type: 'text/vnd.familysearch.gedcom' });
  const lien = document.createElement('a');
  lien.href = URL.createObjectURL(fichier);
  lien.download = `arbre-${famille}.ged`;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(lien.href), 60000);
}
