// Chapitre « 1868 » : les Castera quittent la terre pour le chemin de fer, puis pour l'épicerie.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { insecables, nom, nomDe, sources, trouver } from './recit-outils.js';
import { bulle, debutPeint, planche, recitatif, scene } from './recit-peintures.js';

const AD82 = 'https://viewer-recherche.archives82.fr/series/002_etat_civil_ec/6e';
const AD32 = 'https://www.archives32.fr/archives_numerisees/fonds';

const S = {
  pierre: { titre: 'naissance de Pierre, 1840', url: `${AD82}/190/190_037_07_6e190` },
  parents: { titre: 'mariage de ses parents, 1835', url: `${AD82}/190/190_035_04_6e190` },
  bessens: { titre: 'mariage de Pierre, 1864', url: `${AD82}/017/017_010_02_6e017` },
  ligne: {
    titre: 'la ligne de Bordeaux à Sète (Wikipédia)',
    url: 'https://en.wikipedia.org/wiki/Bordeaux%E2%80%93S%C3%A8te_railway',
  },
  francois: {
    titre: 'naissance de François, 1868 (vue 65)',
    url: 'https://mdr.aude.fr/mdr_aude/index.php/docnumViewer/calculHierarchieDocNum/535927/504933:540589:540597:540598:535927/1080/1920',
  },
  gimont: {
    titre: 'naissance de Georgette, 1901',
    url: `${AD32}/5E/5E_Auch/Jeu2/FRAD032_5E_38407/1/FRAD032_5E_38407_0001_0065.jpg`,
  },
  r1911: {
    titre: 'recensement de 1911',
    url: `${AD32}/6M/FRAD032_6M_490_0005/FRAD032_6M_490_0005_0031.jpg`,
  },
  r1926: {
    titre: 'de 1926',
    url: `${AD32}/6M/FRAD032_6M_542_0005/FRAD032_6M_542_0005_0004.jpg`,
  },
  r1931: {
    titre: 'de 1931',
    url: `${AD32}/6M/FRAD032_6M_571_0005/FRAD032_6M_571_0005_0004.jpg`,
  },
  ruche: {
    titre: 'La Ruche méridionale (ville d’Agen)',
    url: 'https://www.agen.fr/annuaires/annuaire-generique/annuaire/07-baladexpo-ecoquartier-labor-omnia-vincit-improbus',
  },
  saintefoy: {
    titre: 'souvenirs de Sainte-Foy-la-Grande (revue n° 100, page 13)',
    url: 'https://www.saintefoylagrandehistoire.com/wp-content/uploads/2025/06/Revue_2012-2-100.pdf',
  },
  castres: {
    titre: 'mariage de Jean Pierre, 1922',
    url: 'https://www.geneanet.org/registres/view/1354675/46',
  },
  pierre1927: {
    titre: 'plaque de Mont-de-Marsan (Aérostèles)',
    url: 'https://www.aerosteles.net/stelefr-mdm-noratlas2',
  },
};

/** @typedef {{ an: string, lieu: string, texte: string, metier: 'terre' | 'rail' | 'vente' | 'inconnu' }} Arret */

const METIERS = {
  terre: 'La terre',
  rail: 'Le rail',
  vente: 'Le commerce',
  inconnu: 'On ne sait pas',
};

/** @param {Arret[]} arrets */
function ligne(arrets) {
  const gares = arrets
    .map(
      ({ an, lieu, texte, metier }) =>
        `<li class="${metier}"><b>${an}</b><span><strong>${lieu}</strong> <em>${METIERS[metier]}</em><br>${texte}</span></li>`,
    )
    .join('');
  return `<figure class="lig"><ol>${gares}</ol></figure>`;
}

const IMAGES = '1868';

const metierNeuf = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3 haute',
        plans: scene('champ', 'fond', 'sujet', 'devant'),
        encre: true,
        cadre: '52% 78%',
        dit: 'Peinture : un paysan de dos, sa houe à la main, dans un champ labouré',
        haut: recitatif(
          `<h3>Un métier tout neuf</h3><p>${nom('pierre-castera-1840', 'Pierre')} Castera naît en 1840. Ses parents, ${nom('francois-castera-1805', 'François')} et ${nom('jeanne-anne-salamon-1814', 'Jeanne Anne')}, cultivent la terre et ne savent pas signer.</p>`,
        ),
      },
      {
        taille: 'c3',
        plans: scene('passage', 'fond', 'sujet', 'devant'),
        cadre: '42% 74%',
        dit: 'Peinture : un garçon de dos regarde passer un train à vapeur',
        haut: recitatif(
          '<p>Il a 16 ans quand le chemin de fer arrive à Toulouse, en passant tout près de chez lui.</p>',
        ),
      },
      {
        taille: 'c3',
        plans: scene('voie', 'fond', 'sujet', 'devant'),
        cadre: '44% 76%',
        dit: 'Peinture : un employé de dos, sa lanterne à la main, au bord des rails',
        haut: recitatif(
          `<p>Quand il épouse ${nom('magdelaine-labelle-1843', 'Magdelaine Labelle')}, en 1864, il est encore cultivateur. Quatre ans plus tard, il est employé au chemin de fer, près de Castelnaudary.</p>`,
        ),
      },
    ],
    S.pierre,
    S.parents,
    S.ligne,
    S.bessens,
  );

/** @param {string} francois */
const auxRails = (francois) =>
  planche(
    IMAGES,
    [
      {
        taille: 'c4 grande',
        plans: scene('maisonnette', 'fond', 'sujet', 'devant'),
        cadre: '60% 78%',
        dit: 'Peinture : la nuit, une petite maison éclairée au bord de la voie ferrée',
        haut: recitatif(
          `<h3>Né au bord des rails</h3><p>Le 22 juin 1868, à neuf heures du soir, ${francois} naît dans une petite maison du chemin de fer. C’est là que vivent ses parents.</p>`,
        ),
        bas: bulle('maisonnette de Souilhanels'),
      },
      {
        taille: 'c2',
        plans: scene('signature', 'fond', 'sujet'),
        cadre: '50% 90%',
        dit: 'Peinture : une signature à la plume, au bas d’un acte',
        haut: recitatif(
          '<p>Le lendemain, Pierre va le déclarer à la mairie de Castelnaudary. Au bas de l’acte, il signe d’une main sûre : « Castéra ».</p>',
        ),
      },
      {
        bas: '<p>Le même après-midi, un autre employé du chemin de fer vient déclarer son fils.</p>',
      },
    ],
    S.francois,
  );

const comptoir = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c2',
        plans: scene('route', 'fond', 'sujet', 'devant'),
        cadre: '48% 76%',
        dit: 'Peinture : un homme de dos, sa valise à la main, sur une route de campagne',
        haut: recitatif(
          `<h3>Sur les routes, puis au comptoir</h3><p>Avril 1901, à Gimont. François a 32 ans, et il est représentant de commerce. Sa femme, ${nom('gabrielle-grateloup-1875', 'Gabrielle')}, est tailleuse. Leur fille Georgette vient de naître.</p>`,
        ),
      },
      {
        taille: 'c4 grande etroite',
        plans: scene('epicerie', 'fond', 'sujet', 'devant'),
        cadre: '50% 84%',
        dit: 'Peinture : une épicerie, ses vitrines pleines de bocaux et son store rayé',
        haut: recitatif(
          '<p>Dix ans plus tard, la famille est rue Nationale, à Lectoure. François est gérant de La Ruche méridionale.</p>',
        ),
      },
      {
        taille: 'c3',
        haut: '<p class="num">157 <small>boutiques en 1914</small></p>',
        bas: '<p>La Ruche est une des premières chaînes de magasins du Sud-Ouest. Née à Agen en 1905, elle a déjà 34 boutiques en 1908.</p>',
      },
      {
        taille: 'c3',
        plans: scene('rayons', 'fond', 'sujet'),
        cadre: '50% 82%',
        dit: 'Peinture : des étagères pleines de bocaux, de boîtes et de bouteilles',
        haut: recitatif(
          '<p>On ne connaît pas ses rayons. Bien plus tard, à Sainte-Foy-la-Grande, le fils des gérants d’une autre boutique se souvient d’un peu de tout : de l’épicerie, de la droguerie, du poisson et même des chaussures.</p>',
        ),
      },
    ],
    S.gimont,
    S.r1911,
    S.ruche,
    S.saintefoy,
  );

const voisins = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c6 grande',
        plans: scene('rue', 'fond', 'sujet', 'devant'),
        cadre: '50% 78%',
        dit: 'Peinture : des voisins de dos, dans une rue bordée de boutiques',
        haut: recitatif(
          '<h3>Entre le pharmacien et l’avocat</h3><p>Le quartier bouge peu. En 1911 comme en 1926, le recensement note les mêmes voisins : Jacques Candelon, le pharmacien, et Henri Durrieux, l’avocat, qui habite la même maison que les Castera.</p>',
        ),
      },
      {
        taille: 'c3',
        bas: '<p>Gabrielle a d’abord son propre métier : en 1911, elle est tailleuse, et patronne. En 1926, elle est négociante.</p>',
      },
      {
        taille: 'c3',
        plans: scene('seule', 'fond', 'sujet', 'devant'),
        cadre: '58% 78%',
        dit: 'Peinture : une femme seule, de dos, devant une rangée de maisons',
        haut: recitatif(
          '<p>1931. Le pharmacien et l’avocat sont toujours là. Mais François est mort, et un autre couple travaille pour La Ruche dans la maison. Gabrielle vit seule, juste à côté.</p>',
        ),
      },
    ],
    S.r1911,
    S.r1926,
    S.r1931,
  );

const depart = () =>
  planche(
    IMAGES,
    [
      {
        taille: 'c3',
        haut: '<h3>Le prochain départ</h3>',
        bas: `<p>En 1922, ${nom('jean-pierre-castera-1898', 'Jean Pierre')} épouse ${nom('lucie-gabrielle-marc-1901', 'Lucie Marc')} à Castres. Il est négociant, et vit encore chez ses parents. Leur fils ${nom('Pierre Emile François CASTERA', 'Pierre')} naît à Lectoure en 1927.</p><p>Il porte le prénom de l’employé du chemin de fer.</p>`,
      },
      {
        taille: 'c3 grande',
        plans: scene('avion', 'fond', 'sujet', 'devant'),
        cadre: '64% 70%',
        dit: 'Peinture : un jeune homme de dos regarde passer un avion, au crépuscule',
        haut: recitatif(
          '<p>Lui ne choisira ni la terre, ni le rail, ni le magasin : il sera mécanicien dans l’armée de l’air.</p>',
        ),
      },
    ],
    S.castres,
    S.pierre1927,
  );

function ecrire() {
  // Deux ancêtres s'appellent François Castera : celui-ci est le père de Jean Pierre
  const francois = nomDe(trouver('jean-pierre-castera-1898').parents[0], 'François');
  return insecables(`
${debutPeint(
  '1868',
  'Du champ au magasin',
  'En 1840, les Castera cultivent la terre à Verdun-sur-Garonne. En 1911, ils tiennent une épicerie à Lectoure. Entre les deux, il y a un train.',
)}
${metierNeuf()}
${auxRails(francois)}
<section class="large acote">
  <h3>La ligne des Castera</h3>
  <p>Trois générations, sept arrêts. À chaque fois, un acte ou un recensement dit où ils vivent, et souvent leur métier.</p>
  ${ligne([
    {
      an: '1840',
      lieu: 'Verdun-sur-Garonne',
      metier: 'terre',
      texte: 'Pierre naît, fils de cultivateur.',
    },
    { an: '1864', lieu: 'Bessens', metier: 'terre', texte: 'Pierre se marie. Il est cultivateur.' },
    {
      an: '1868',
      lieu: 'Souilhanels',
      metier: 'rail',
      texte: 'Pierre est employé au chemin de fer. François naît.',
    },
    {
      an: '1898',
      lieu: 'Toulouse',
      metier: 'inconnu',
      texte: 'Jean Pierre, fils de François, naît. L’acte reste à lire.',
    },
    {
      an: '1901',
      lieu: 'Gimont',
      metier: 'vente',
      texte: 'François est représentant de commerce. Georgette naît.',
    },
    { an: '1911', lieu: 'Lectoure', metier: 'vente', texte: 'François est gérant d’une épicerie.' },
    {
      an: '1922',
      lieu: 'Lectoure',
      metier: 'vente',
      texte: 'Jean Pierre est négociant, comme son père.',
    },
  ])}
  <details class="srx"><summary>Sources</summary>${sources(S.pierre, S.bessens, S.francois, S.gimont, S.r1911, S.castres)}</details>
</section>
${comptoir()}
${voisins()}
${depart()}`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1868 = { annee: '1868', titre: 'Du champ au magasin', ecrire };
