// Chapitre « 1856 » : Savigny-en-Véron, ses hameaux, la grande crue, et qui sait signer.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { personnesAffichees } from './donnees.js';
import { frere, insecables, nom, sources } from './recit-outils.js';
import { bulle, debutPeint, planche, recitatif, scene } from './recit-peintures.js';
import { signatures } from './recit-signatures.js';

const AD37 = 'https://archives.touraine.fr/ark:/37621';
const M1834 = `${AD37}/wbflxst381rc`;
const M1871 = `${AD37}/0khv5d9bgz76`;
const CRUES = 'https://www.reperesdecrues.developpement-durable.gouv.fr';

const S = {
  presquile: {
    titre: 'Savigny-en-Véron (Wikipédia)',
    url: 'https://fr.wikipedia.org/wiki/Savigny-en-V%C3%A9ron',
  },
  hameau: {
    titre: 'Bertignolles, hameau de mariniers (Parc naturel régional)',
    url: 'https://rando-loireanjoutouraine.fr/fr/trek/1416-Savigny---Bertignolles',
  },
  dupuy: {
    titre: 'le récit de Pierre Dupuy (Amis du Vieux Chinon, 1933)',
    url: 'https://shenandoahdavis.canalblog.com/archives/2014/08/14/30415687.html',
  },
  crue: {
    titre: 'la crue de 1856 (M.-L. Garcia)',
    url: 'https://michel-louis-garcia.com/2026/06/07/la-crue-de-1856-a-la-chapelle-sur-loire/',
  },
  chevire: { titre: 'repère de crue à Cheviré', url: `${CRUES}/export/407851/site` },
  ne1854: {
    titre: 'naissance à Bertignolles, 1854',
    url: `${AD37}/8gwnl56j49cf/2dd475c2-9e46-4d0d-b7db-85fbccbb79d4`,
  },
  matricule: {
    titre: 'fiche militaire de Louis',
    url: `${AD37}/k4fbph7g8rz1/f5acb642-f394-4070-b138-7afa6aecc7c1`,
  },
  m1813: { titre: '1813', url: `${AD37}/3jd60m9fbwk2/0853a84f-04e7-43a3-9398-94627620ed92` },
  m1816: { titre: '1816', url: `${AD37}/cxhm4ksfqtp0/6999c4e7-2624-4a68-913a-49d639cd76c9` },
  m1832: { titre: '1832', url: `${AD37}/5wlp6s2zj908/c585ccb3-3bfc-4f64-8588-c9fe3ad3206c` },
  m1841: { titre: '1841', url: `${M1834}/67b28053-e1ae-41fc-bf94-06ed8952a424` },
  m1850: { titre: '1850', url: `${M1834}/5a8f86f5-4ba5-4d67-b3a4-a183af8bc37a` },
  m1853: { titre: '1853', url: `${M1834}/3c8b5bdd-9b20-4b6e-9b54-9ae5398957ea` },
  m1854a: { titre: 'septembre 1854', url: `${M1834}/5d0f8f08-9bbc-44ca-888c-23f7d8f30049` },
  m1854b: { titre: 'novembre 1854', url: `${M1834}/49649a92-19a6-4630-8115-f25b4a1b9780` },
  m1867: { titre: '1867', url: `${M1834}/93da0526-e1d1-40db-b071-1336c2a1ef2c` },
  m1870: { titre: '1870', url: `${M1834}/e3d48802-a333-47e9-92ed-03e621f1f2aa` },
  m1876: { titre: '1876', url: `${M1871}/60fe595a-f0d9-4c0c-865f-56f1c3a0d73b` },
  m1893: { titre: '1893', url: `${M1871}/8a9f3d67-28e0-493a-9721-303cab2f1132` },
  m1894: { titre: '1894', url: `${M1871}/3a288b46-b568-43f9-9483-b327a90765c3` },
  m1916: { titre: '1916', url: `${AD37}/7r40kfpq8v9l/a87ce291-cecb-4a5d-b78b-a840cf54a6a8` },
};
const noces1850 = { ...S.m1850, titre: 'mariage de 1850' };

/** Les mariages d'ancêtres de Line lus à Savigny, acte par acte, le 01/01/2027. @type {import('./recit-signatures.js').Noce[]} */
const NOCES = [
  { date: '1813', enfant: 'francois-page-1829', maries: [0, 0], parents: [null, 0, 0, null] },
  { date: '1816', enfant: 'marie-babouard-1827', maries: [0, 0], parents: [0, null, null, 0] },
  { date: '1832', enfant: 'anne-emilie-mureau-1833', maries: [0, 0], parents: [null, 0, null, 0] },
  { date: '1841', enfant: 'jean-mexmain-1844', maries: [0, 0], parents: [1, 0, 0, 0] },
  { date: '1850', enfant: 'Marie Louise DUPUY', maries: [0, 0], parents: [0, null, 0, null] },
  { date: '1853', enfant: 'francois-louis-page-1862', maries: [0, 0], parents: [null, 0, 0, null] },
  { date: '1854', enfant: 'emilie-boucher-1859', maries: [1, 0], parents: [null, 0, 0, 0] },
  { date: '1854', enfant: 'louis-taveau-1855', maries: [0, 0], parents: [0, 0, 0, 0] },
  { date: '1867', enfant: 'louis-plouzeau-1868', maries: [1, 0], parents: [0, 0, 0, 0] },
  { date: '1870', enfant: 'marie-louise-mexmain-1872', maries: [0, 1], parents: [0, 0, 0, 0] },
  { date: '1876', enfant: 'emilie-taveau-1878', maries: [1, 1], parents: [0, 0, null, 0] },
  {
    date: '1893',
    enfant: 'louis-emile-marcel-page-1896',
    maries: [1, 1],
    parents: [0, 0, 0, null],
  },
  { date: '1894', enfant: 'emilienne-plouzeau-1896', maries: [1, 1], parents: [1, 0, 1, 1] },
  { date: '1916', enfant: 'Ghislaine Madeleine PAGE', maries: [1, 1], parents: [1, 1, 1, 1] },
];

const IMAGES = '1856';

const hameaux = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('bertignolles', 'fond', 'sujet', 'devant'),
        cadre: '52% 78%',
        dit: 'Peinture : des maisons basses au ras du fleuve, et des bateaux à voile carrée',
        haut: recitatif(
          `<h3>Un hameau au ras du fleuve</h3><p>Bertignolles est le hameau des pêcheurs et des mariniers, au bord de la Loire. ${nom('jean-page', 'Jean Page')} y habite en 1813, avec sa mère. Son fils ${nom('francois-page-1829', 'François')} y vit encore en 1853.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('passeur', 'fond', 'sujet', 'devant'),
        cadre: '46% 78%',
        dit: 'Peinture : un passeur fait traverser le fleuve à une famille, sur un bateau plat',
        haut: recitatif(
          `<p>Tout près, au Petit Chouzé, ${nom('francois-dupuy-1818', 'François Dupuy')} est marinier en 1850. Son frère ${frere('francois-dupuy-1818', 'Louis')} est passeur de bac : il fait traverser les gens.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('puy', 'fond', 'sujet', 'devant'),
        cadre: '56% 66%',
        dit: 'Peinture : quelques maisons et un moulin en haut d’une butte, au-dessus des vignes',
        haut: recitatif(
          `<p>Plus haut, sur une butte, il y a le Puy-Rigault. Les familles ${nom('emilie-boucher-1859', 'Boucher')}, ${nom('louis-taveau-1833', 'Taveau')} et ${nom('jean-mexmain-1844', 'Mexmain')} y habitent.</p>`,
        ),
      },
      {
        haut: `<p class="voix">C’est à Bertignolles que l’arrière-petit-fils de Jean, ${nom('louis-emile-marcel-page-1896', 'Louis')}, rentre en 1919, après la guerre.</p>`,
      },
    ],
    S.presquile,
    S.hameau,
    { ...S.m1813, titre: 'mariage de 1813' },
    { ...S.m1853, titre: 'mariage de 1853' },
    S.matricule,
    noces1850,
    { ...S.m1870, titre: 'mariage de 1870' },
    { ...S.m1876, titre: 'mariage de 1876' },
  );

const laCrue = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('crue', 'fond', 'sujet', 'devant'),
        cadre: '52% 66%',
        dit: 'Peinture : la nuit, l’eau monte au pied des maisons, une seule fenêtre est éclairée',
        haut: recitatif(
          '<h3>La nuit du 3 au 4 juin</h3><p>En juin 1856, la Loire et la Vienne débordent ensemble. Un paysan de Savigny, Pierre Dupuy, du hameau de La Croix, le raconte.</p>',
        ),
        bas: bulle('On ne savait si l’on allait vivre ou mourir.'),
      },
      {
        taille: 'c3',
        plans: scene('grange', 'fond', 'sujet', 'devant'),
        cadre: '58% 84%',
        dit: 'Peinture : un paysan de dos, dans l’eau, devant les grandes portes de sa grange',
        haut: recitatif(
          '<p>L’eau monte jusque devant ses grandes portes. Une digue a cédé à La Chapelle. Sans cela, écrit-il, il ne serait resté que la butte du Puy-Rigault à couvrir.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('cahier', 'fond', 'sujet'),
        cadre: '60% 62%',
        dit: 'Peinture : un cahier de comptes ouvert, à la lumière d’une bougie',
        haut: recitatif(
          '<p>Dans le cahier où il tient ses comptes, il note tout ce que la Loire lui a pris : deux champs de blé, des pommes de terre, du fourrage, et le vin d’une vigne.</p>',
        ),
      },
      {
        haut: `<p class="voix">François Page et sa femme ${nom('marie-babouard-1827', 'Marie Babouard')} habitent alors Bertignolles, au bord du fleuve. Leur fils ${frere('francois-louis-page-1862', 'François')} vient d’avoir deux ans.</p>`,
        bas: '<p>Aucun document ne dit comment ils ont passé cette nuit-là. Il y a aussi des Dupuy dans l’arbre de Line : leur lien avec Pierre Dupuy n’est pas établi.</p>',
      },
    ],
    S.dupuy,
    S.crue,
    S.chevire,
    S.ne1854,
  );

const ecrireSonNom = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c2',
        haut: '<p class="num">0 <small>marié sur 12</small></p>',
        bas: '<p>De 1813 à 1853, aucun des douze mariés ne signe. En 1850 comme en 1853, le maire est même le seul à écrire son nom au bas de l’acte.</p><p>Un père fait exception, en 1841 : Louis Mesmin. Il signe « Mesmin », mais la famille finira par s’appeler Mexmain.</p>',
      },
      {
        taille: 'c4 grande',
        plans: scene('signer', 'fond', 'sujet', 'devant'),
        cadre: '50% 82%',
        dit: 'Peinture : une jeune femme de dos devant le registre, sa famille autour d’elle',
        haut: recitatif(
          `<h3>Un siècle pour écrire son nom</h3><p>En 1870, ${nom('Marie Louise DUPUY', 'Marie Louise Dupuy')}, 18 ans, signe seule : ni son mari, ni leurs parents, ni les témoins ne savent le faire.</p>`,
        ),
      },
      {
        bas: `<p>Elle meurt à 27 ans. En 1893, sa fille ${nom('marie-louise-mexmain-1872', 'Marie Louise')} signe à son tour, à côté de son mari. En 1894, il ne manque plus qu’une signature, celle de ${nom('marie-leon-1845', 'Marie Léon')}, la mère du marié. En 1916, tout le monde signe.</p>`,
      },
    ],
    { ...S.m1841, titre: 'mariage de 1841' },
    { ...S.m1870, titre: 'de 1870' },
    { ...S.m1893, titre: 'de 1893' },
    { ...S.m1894, titre: 'de 1894' },
    { ...S.m1916, titre: 'de 1916' },
  );

const erreur = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande etroite',
        plans: scene('rature', 'fond', 'sujet'),
        cadre: '50% 40%',
        dit: 'Peinture : une page de registre, avec des mots rayés et des corrections dans la marge',
        haut: recitatif(
          `<h3>Le maire s’est trompé de mariée</h3><p>Le 6 novembre 1876, ${nom('louis-taveau-1855', 'Louis Taveau')} épouse ${nom('emilie-boucher-1859', 'Emilie Boucher')}, 17 ans. Mais le maire écrit</p>`,
        ),
        bas: bulle('Marie Louise'),
      },
      {
        taille: 'c2',
        haut: `<p>C’est le prénom de ${frere('emilie-boucher-1859', 'Marie Louise', 'sa sœur aînée')}, morte bébé.</p><p class="num">4 <small>signatures</small></p>`,
        bas: '<p>Il faut rayer, corriger dans la marge, et faire signer chaque correction. Ce jour-là, Emilie écrit son nom quatre fois.</p>',
      },
    ],
    { ...S.m1876, titre: 'mariage de 1876' },
  );

const rester = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('savigny', 'fond', 'sujet', 'devant'),
        cadre: '46% 76%',
        dit: 'Peinture : un couple de dos, un bébé dans les bras, devant un village sous la neige',
        haut: recitatif(
          `<h3>Rester</h3><p>En décembre 1935, ${nom('Ghislaine Madeleine PAGE', 'Ghislaine Page')} naît à Savigny. Ses deux parents y sont nés, et trois de ses quatre grands-parents aussi. Le quatrième vient de Beaumont, le village d’à côté.</p>`,
        ),
      },
    ],
    { ...S.m1893, titre: 'mariage de 1893' },
    { ...S.m1894, titre: 'de 1894' },
    { ...S.m1916, titre: 'de 1916' },
  );

function ecrire() {
  const natifs = personnesAffichees().filter(
    ({ doublon, fiche }) => !doublon && fiche.lieuNaissance === 'Savigny',
  ).length;
  return insecables(`
${debutPeint(
  '1856',
  'Entre Loire et Vienne',
  `Savigny-en-Véron est une presqu’île, là où la Vienne rejoint la Loire. Au moins ${natifs} ancêtres de Line y sont nés. Ils vivent dans quelques hameaux voisins, et leurs familles se marient entre elles.`,
)}
${hameaux()}
${laCrue()}
<section class="large">
  <h3>Qui sait signer ?</h3>
  <p>À chaque mariage, le maire demande aux mariés et à leurs parents de signer. Voici quatorze noces d’ancêtres de Line, célébrées à Savigny.</p>
  ${signatures(NOCES)}
  <p class="cle">Trait de plume : la personne signe. Ligne vide en pointillés : elle est là, mais ne signe pas ; presque toujours, l’acte précise qu’elle ne sait pas. Rien du tout : elle est morte, ou absente.</p>
  <details class="srx"><summary>Sources</summary>${sources(S.m1813, S.m1816, S.m1832, S.m1841, S.m1850, S.m1853, S.m1854a, S.m1854b, S.m1867, S.m1870, S.m1876, S.m1893, S.m1894, S.m1916)}</details>
</section>
${ecrireSonNom()}
${erreur()}
${rester()}`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1856 = { annee: '1856', titre: 'Entre Loire et Vienne', ecrire };
