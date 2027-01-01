// Chapitre « 1868 » : les Castera quittent la terre pour le chemin de fer, puis pour l'épicerie.
// Uniquement des faits sourcés. Ce qui n'est pas prouvé passe par piste().
import { insecables, nom, nomDe, sources, trouver } from './recit-outils.js';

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

function ecrire() {
  // Deux ancêtres s'appellent François Castera : celui-ci est le père de Jean Pierre
  const pere = trouver('jean-pierre-castera-1898').parents[0];
  /** @param {string} [texte] */
  const francois = (texte = 'François') => nomDe(pere, texte);
  const pierre = nom('pierre-castera-1840', 'Pierre');
  const gabrielle = nom('gabrielle-grateloup-1875', 'Gabrielle');
  const jeanPierre = nom('jean-pierre-castera-1898', 'Jean Pierre');
  return insecables(`
<div class="ouv">
  <p class="an1" aria-hidden="true">1868</p>
  <h2><span class="lu">1868 : </span>Du champ au magasin</h2>
  <p>En 1840, les Castera cultivent la terre à Verdun-sur-Garonne. En 1911, ils tiennent une épicerie à Lectoure. Entre les deux, il y a un train.</p>
</div>
<section>
  <h3>Un métier tout neuf</h3>
  <p>${pierre} Castera naît en 1840. Ses parents, ${nom('francois-castera-1805', 'François')} et ${nom('jeanne-anne-salamon-1814', 'Jeanne Anne')}, cultivent la terre et ne savent pas signer. Il a 16 ans quand le chemin de fer arrive à Toulouse, en passant tout près de chez lui.</p>
  <p>Quand il épouse ${nom('magdelaine-labelle-1843', 'Magdelaine Labelle')}, en 1864, il est encore cultivateur. Quatre ans plus tard, il est employé au chemin de fer, près de Castelnaudary.</p>
  ${sources(S.pierre, S.parents, S.ligne, S.bessens)}
</section>
<section>
  <h3>Né au bord des rails</h3>
  <p>Le 22 juin 1868, à neuf heures du soir, ${francois()} naît dans la « maisonnette de Souilhanels », une petite maison du chemin de fer. C’est là que vivent ses parents.</p>
  <p>Le lendemain, Pierre va le déclarer à la mairie de Castelnaudary. Au bas de l’acte, il signe d’une main sûre : « Castéra ». Le même après-midi, un autre employé du chemin de fer vient déclarer son fils.</p>
  ${sources(S.francois)}
</section>
<section class="large">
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
  ${sources(S.pierre, S.bessens, S.francois, S.gimont, S.r1911, S.castres)}
</section>
<section>
  <h3>Sur les routes, puis au comptoir</h3>
  <p>En avril 1901, François a 32 ans et vit à Gimont. Il est représentant de commerce. Sa femme, ${gabrielle}, est tailleuse. Leur fille Georgette vient de naître.</p>
  <p>Dix ans plus tard, la famille est rue Nationale, à Lectoure. François est gérant de La Ruche méridionale, une des premières chaînes de magasins du Sud-Ouest. Née à Agen en 1905, elle a 34 boutiques en 1908, et 157 en 1914.</p>
  <p>C’est un magasin d’alimentation, mais on ne connaît pas ses rayons. Bien plus tard, dans une autre boutique de l’enseigne, à Sainte-Foy-la-Grande, le fils des gérants se souvient d’un peu de tout : de l’épicerie, de la droguerie, du poisson et même des chaussures.</p>
  ${sources(S.gimont, S.r1911, S.ruche, S.saintefoy)}
</section>
<section>
  <h3>Entre le pharmacien et l’avocat</h3>
  <p>Le quartier bouge peu. En 1911 comme en 1926, le recensement note les mêmes voisins : Jacques Candelon, le pharmacien, et Henri Durrieux, l’avocat, qui habite la même maison que les Castera.</p>
  <p>Gabrielle a d’abord son propre métier : en 1911, elle est tailleuse, et patronne. En 1926, elle est négociante.</p>
  <p>En 1931, le pharmacien et l’avocat sont toujours là. Mais François est mort, et un autre couple travaille pour La Ruche dans la maison. Gabrielle vit seule, juste à côté.</p>
  ${sources(S.r1911, S.r1926, S.r1931)}
</section>
<section>
  <h3>Le prochain départ</h3>
  <p>En 1922, ${jeanPierre} épouse ${nom('lucie-gabrielle-marc-1901', 'Lucie Marc')} à Castres. Il est négociant, et vit encore chez ses parents. Leur fils ${nom('Pierre Emile François CASTERA', 'Pierre')} naît à Lectoure en 1927.</p>
  <p>Il porte le prénom de l’employé du chemin de fer. Lui ne choisira ni la terre, ni le rail, ni le magasin : il sera mécanicien dans l’armée de l’air.</p>
  ${sources(S.castres, S.pierre1927)}
</section>`);
}

/** @type {import('./recit.js').Chapitre} */
export const chapitre1868 = { annee: '1868', titre: 'Du champ au magasin', ecrire };
