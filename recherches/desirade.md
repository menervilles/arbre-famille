# Registres de La Désirade sur Geneanet

Un registre par an, de 1754 à 1905 (Archives nationales d'outre-mer). Absents de la liste : 1770, 1772, 1774, 1796.
Adresse d'une page : `https://www.geneanet.org/registres/view/NUMÉRO/VUE` (compte gratuit).
Liste par commune : https://www.geneanet.org/registres/ puis la recherche.

**Piège.** Le volume « 1885 » contient 1885 (vues 1 à 27) puis 1886 (vues 28 à 51). Le volume « 1886 » contient en fait 1887, puis 1888 (table des naissances vue 31, des décès vue 43).

## Méthode

1. **Liste guide** : arbre `bretoncreole` (David Quénéhervé), à lire en JavaScript depuis le site : dates, unions, décès, enfants de chaque couple. Il se trompe parfois d'un an (Jules Robin : 1845, pas 1846) ou d'un mois (mariage de Justin Devarieux : juin, pas juillet 1876). Toujours vérifier.
2. **Planches** : depuis la console d'une page du registre, `/registres/api/images/NUMÉRO?min_page=1&max_page=400` donne les vignettes (`image_src`) et les tuiles (`image_base_url`). Afficher toutes les vignettes d'un registre d'un coup, repérer les tables, puis afficher deux ou trois pages en grand sur un même écran.
3. **Tables** : de 1838 à 1905, une table à la fin de chaque type d'acte. De 1824 à 1837, une seule table en fin de registre (sauf 1827 et 1829). En 1818 et 1823, un répertoire. Avant, et en 1819-1822, 1827 et 1829 : pas de table, lire les noms en marge des actes.
4. La date de la table est celle de la déclaration : 5 à 12 jours après la naissance après 1830, mais parfois un ou deux ans après avant 1820 (Michel Robin, né en 1808, inscrit en 1810).
5. **Ouvrir l'acte** si la table contredit l'arbre, si un enfant n'est dans aucun arbre, ou s'il est inscrit sans nom de famille.
6. Relever en même temps toutes nos familles de l'île : Saint-Auret, Robin, Poullin, Devarieux, Ricou, Lezeau, Robert, Martineau, Tuder, Léanville.

## Ce qui est lu

- **1754 à 1803** : noms en marge lus sur toutes les vues (pas de table). 1802 est très pâle, quelques noms y restent illisibles. Ces registres sont des copies : celui de 1763 est certifié « conforme à l'original » en 1777. Une erreur de copie est donc possible (dans l'acte de 1781, le père de Pierre David Robert est nommé François, comme son grand-père).
- **Naissances, 1804 à 1900** : tout est lu, relevé ci-dessous.
- **Décès** : 1804 à 1837, 1839, 1841 à 1848, 1850, 1857, 1859, 1865 (sauf la vue 109), 1885, 1886, 1888, 1896, 1899, 1901, 1903, 1904.
- Saint-François avant 1754 est lu : voir `recherches/saint-francois.md`.

## Presse et études

- **Gallica** : Journal officiel de la Guadeloupe, adresse d'un numéro par sa date : `https://gallica.bnf.fr/ark:/12148/cb344233953/dateAAAAMMJJ`, puis `/texteBrut` pour le texte.
- **Geneanet, « Recherche bibliothèque »** (`https://www.geneanet.org/fonds/bibliotheque/?go=1&nom=...`) : donne la date du journal et un extrait. Le document est payant chez eux, mais souvent gratuit sur Gallica. Saint-Auret : lu. Devarieux : première page lue. Restent Robin, Poullin, Lezeau, Tuder, Ricou, Robert, Martineau.
- **GHC** (ghcaraibe.org), bulletins en `bul/ghcNNN/pPPPP.rtf` : n° 126 p. 2878 (Devarieux), n° 139 p. 3248-3249 (Robin), n° 149 p. 3543 (Julien Robin), n° 218 p. 5674 et suivantes (Ricou).
- **Blog de David Quénéhervé** (famillesdeladesirade.over-blog.com) : ne jamais ouvrir beaucoup de pages d'un coup, Overblog bloque l'adresse internet de Stéphane (arrivé le 01/01/2027).
- **Érudit** : refuse la lecture automatique. À lire par Stéphane : Rossignol 2009 (« mauvais sujets ») et Rossignol 2016 (Guadeloupéens partis en Guyane, utile pour les Léanville et les Martineau).
- À chercher : quel accident a eu lieu au Souffleur dans la nuit du 28 au 29 novembre 1896 (Journal officiel du 15 décembre 1896).

## Relevé des tables et des actes

`vue g` et `vue d` : page de gauche et de droite. N : naissances. D : décès. SA : Saint-Auret. Dev : Devarieux. JL : Jean Louis Robin. Le numéro est celui de l'acte. Avant 1838, le nombre est la vue quand il n'y a pas de table.

- 1834 (23d,24g) 1 Devarieux Michel 23/1; 12 Dev Lalanne x Revestre 30/4; 40 Dev Antoine Fred x M Julienne Robin 10/9; 54 Dev M Dieudonnée 28/11; 38 Lezeau Hélène 23/8; 17 Martineau Louis Félix 15/5; 39 Martineau Geneviève 8/?; 3 Robert Elisabeth 13/2; 5 Ricou Fs x Pic; 23 Robin Michel Julien x Clementine Dev 17/6; 26 Robin Théodon Olympe x Elisa Pic 18/6; 8 SA Seb x Ricou; 36 SA Gentil Michel 16/8; 49 SA Rose 25/10; 16 Tuder x Osone Poullin 14/5
- 1835 (19d,20g) 22 Dev Antoine 3/7; 12 Ricou Fs Florent 17/4; 25 Robin Michel x Fayette 5/8; 45 Robin M Louise 12/12; 43 Robert Louise Amélie Lavigne 28/11; 18 SA Clotilde; 5 Tuder M Joseph Solange ?/3 (a verifier)
- 1836 (22d,23g) 40 Dev Lucien x Julienne Robin 14/9; 22 Lezeau Charles 21/6; 43 Lezeau Euranie 7/10; 36 Martineau M Evelina; 9 Robin Jean Louis 16/3; 21 Robin Médard ~12/6; 30 Robin M Louise 22/9; 1 Robert Joseph; 29 Tuder Eugénie 23/7
- 1837 (24d,25g) 4 Dev Pierre Firmin x Rose Lise Robin 25/1; 22 Dev Rose 11/6; 35 Dev Etienne 2/10; 20 Lezeau Euranie 6/6; 8 Poullin M Elisabeth 7/3; 10 Robin Fse Eulalie ?/3; 17 Robert Fs Dorville x Ruillier; 45 Robert Louis Octave; 34 et 36 Tuder Omer sept/oct
- 1838 N 12d: 21 Dev Antoine? Frédéric 9/8; 25 Dev Julie 4/9; 30 Dev Ermile 18/10; 19 Lezeau Amédée Fred 7/7; 11 Robin Julien Clément 4/6; 29 Tuder Joseph 12/10
- 1839 N 22d,23g: 12 Dev Augustin 29/4; 7 Robert Louise Octavie 23/3; 9 Robin Joseph Auguste 23/4; 3 Tuder Apolline 18/2. D 39d: 4 Dev M Clémentine 11/6; 13 Martineau M Marthe 20/12
- 1840 N 19d,20g: 16 Dev Louis Ernest; 34 Dev M Emélie; 12 Ricou Joseph; 24 Robert Corneil; 31 Robert Fs Belton; 11 Robin Louise Cécile 10/3; 18 Tuder Ernestin 14/8
- 1841 N 13d: 9 Lezeau Charles 28/4; 14 Ricou Joséphine; 3 Robin M Cécile 4/1; 18 Robin Jean Bte Olympe 27/11. D 28d: 13 Robin M Cécile 6/7; 23 Martineau M Rose vve Lezeau 26/12; 16 Poullin Jean Lebon; 19 Ricou Fs; 2 Robert Fs Belton
- 1842 N 15d: 8 Lezeau M Françoise 19/5; 5 Robin Michel 22/3. D 24d: 1 Lezeau Fred Amédée 6/2; 4 Dev François 28/6
- 1843 N 13: 19 Dev Elise; 8 Martineau M Hermine; 18 Robin Charles Magne 2/10; 5 Tuder Alexandre 26/3; 9 Tuder Marie Aïsa 2/5. D 27d
- 1844 N 21: 38 Dev Ermance Antonine; 36 Lezeau Joséphine Carméline 16/9; 2 Robin M Magd Augusta 9/2; 41 Robin Angélique 27/10; 45 Robin Jules 21/12. D 33g: 3 Poullin Jean Marie; 7 Robin M Sophie ép Maston; 8 Ricou M Fse ép Dubois
- 1845 N 22d,23g: 1 Robin M Elisa Olympie 2/1; 13 Tuder Charles 24/4. D 49d: 12 Robin JB Julien 22/7; 14 Robin Jules 26/9 (ACTE vue 45: Jules 9 mois, fils Michel R x Fayette, mort au bourg, 26/9/1845 9h; oncle Henry Olympe Théodore 32 ans) => arbre faux (1846); 15 Robin M Elisa Olympie; 2 Tuder Charles 15/3
- 1846 N 24d,25g: 37 Lezeau Jean Zéphirin 7/10; 1 Robin Etienne Théodore 3/1. D 53g: 6 Dev Etienne 23/1; 5 Martineau Mathurin; 10 Martineau Jacques
- 1847 N 34: 38 Dev M Augustine 21/7; 20 Poullin Hégésippe; 50 Poullin M Pauline; 61 Poullin M Augustine; 42 Robin M Anna 14/8; 46 Robin M Joséphine Juliette 29/9; 48 SA Firmin 4/10 seul SA. D 59d: 12 Robin M Anna 19/9; 15 Robin Et Théodore 12/10; 10 Robert Fs Dorville; 8 Dev Louis Et.
- 1848 N 27: 8 Dev Joseph Edmond; 46 Lezeau Roselia 14/10; 1 Robin Michel Ange 8/1. D 77: 2 Poullin M Dieudonnée 8/1; 4 Poullin François 26/1
- 1849 N 40,41g: 33 Robert Fs; 35 Poullin Pétronille; 51 Poullin Géry Paul; 56 Poullin Aug Salomon; 70 Robin Guillaume Benjamin 15/11
- 1850 N 30: 13 Dev Simplice; 57 Robin M Eulalie 4/12; 63 Robin M Dieud Olympie 23/12. D 68: 29 Poullin Géry Paul; 30 Poullin M Rose Fortunée; 48 Tuder Eugénie 4/11
- 1851 N 28,29g: 19 Dev Justin 7/5; 23 Poullin M Cécile; 25 P Elisabeth; 38 P Augusta; 39 P Louise Amélie; 8 Robin Jean Louis 15/3; 12 Robert Pierre Louis; 55 Robin Joseph 25/10. Michel Julien Robin MAIRE (clot 1/1/1852), adjoint en 1850 (vue 1850/30) et 1852
- 1852 N 41,42g: 19 Dev Louis Honoré Fs Paul; 23 Dev Jules; 52 Poullin Jurcina Occidalise; 45 Robin M Joséphine 28/8
- 1853 N 35: 47 Dev Jules Eugène; 53 Martineau Nectaire; 9 Poullin Léopold; 13 P Georgette; 16 Robert Stéphanie. Aucun Robin/Lezeau/Tuder/SA
- 1854 N 20d,21g: 49 Dev Amédée; 2 Poullin Hilouert Joseph; 17 P Joséphine; 20 P Sophie; 55 P Marie; 19 Robin M Anne Octavie 10/4
- 1855 N 19d,20: 10 Dev Pauline; 57 Dev Amédée Fred; 59 Martineau Michel; 2 Poullin Louis; 42 P Spire Odilon; 31 Robert Amédée; 58 Robin Charles Eugène 24/11
- 1856 N 21d,22: 52 Dev Laurent; 60 Lezeau Stéphanie 25/10; 6 Martineau B; 3 Poullin Elis. Mélanie; 7 P Héloïse; 1 Robin M Anne Cécile 9/1; 38 Robin Paulin 28/6
- 1857 N 17d,18g: 56 Dev Gertrude; 28 huit Lezeau même acte 27/6 (reconnaissance); 34 Poullin André Benjamin; 15,45,51 Robert; 60 Robin Marie Joseph 31/12
- 1858 N 19d,20g: 49 Dev Louise; 12 Poullin Joséphine; 57 P Fs Théodore; 32 Ricou Louise Anne. Aucun Robin/Lezeau/Tuder
- 1859 N 21d,22g: 35 Dev Julie; 38,39 Lezeau; 6 Robin Benjamin 21/2; 23 Robin Isidore 21/5; 55 Robert Marie (reste RS-Z vue 22d a lire)
- 1860 N 19d,20g: 19 Dev M Alix; 67 Dev Philomène; 4 Martineau Agnès; 3 Poullin M Dieud; 5 P Julien Armand; 39 P Philomène; 52 P Célestin; 21,33 Robert. Aucun Robin
- 1861 N 15d,16g: 12 Dev M Joséphine; 3 Robin Aimée 12/1; 20 Robin Et Armand 13/6; 48 Ricou Célina
- 1862 N 16d,17g: 13 Dev Clémence; 21 Dev Claude Benj; 25 Dev Anatole; 20 Lezeau Saturnin; 31 Robin Emmanuel Aubin 15/8. Aucun SA
- 1863 N 16d,17g: 3 Poullin Rémi; 8 Robin Michel Archange 6/4; 19,35 Robert Anastasie; 43 SA Estelle 24/10; 45 Tuder Joseph Etienne 18/11
- 1864 N 13d,14g: 3 Dev Séverin; 10 Dev Françoise; 6 Martineau Marthe; 26 Poullin Saint Cyr; 25 Ricou Clotilde; 35 Robert Caroline. Aucun Robin/SA
- 1865 N 28d,29g: 2,16,33,34 Dev; 14 Poullin Mathias; 25 Robert Octave; 36 Robin François Olympe 11/10; 44 SA Luce 20/12. D (1er cahier) 14d,15g: 14 Robin Henry Ol Théodore 14/7; 15 Robert Pierre Louis 17/7; 6 Bernard Raphaël veuve 17/3; 27 Poullin JB 20/11
- 1866 N 13d,14g: 3,4,7 Dev; 21 Robin Françoise 26/6 (acte vue 6: fille de François R x M Aliette Robert, pas nous); 12 Tuder Michel Henry
- 1867 N 10d: 16,17 Robert; 7 SA Euphrasie 18/3; 20 SA Henri 24/7
- 1868 N 12d,13g: 13,14 Dev; 12 Robert Léonide; 7 SA Maximilien 20/3; 3,39 Tuder
- 1869 N 13d,14g: 23 Lezeau Louis; 38 Robert Célestine; 44 SA Marie 31/12; 11 Tuder Joséphine Eugénie
- 1870 N 12d,13g: 29 Poullin Louise; 18 Robin M Louise 26/5; 1 SA Aimée 12/1; 8 SA Amédée 6/4; 10,36 Tuder
- 1871 N 14d,15g: 45 Lezeau Louise; 13 Martineau Noémi; 34 Robin M Aug Fernande 23/8; 36,37 Robert; 11 SA Dorothée 31/3
- 1872 N 12d,13g: 30 Dev Joseph Fernand; 4 Robin Auguste Ant Charles 24/1; 34 Robin Augustine Inès 5/9; 39 Robert; 12 SA Lucie 2/4; 11,16 Tuder
- 1873 N 10d: 30 Lezeau Constance; 1 Martineau Thomas; 20,28 Tuder. Ni Robin ni SA
- 1874 N 11d: 6 Dev M Julienne Berthe; 34 Philogène enf de Délie SA 26/12; 35 SA Angelina 26/12; 13 SA Servais 20/5 (fin?)
- 1875 N 13g: 5 Martineau; Tuder. 1876 N 10d: 12 Dev Joseph Aug Maurice; 3 Lezeau Luce; 9 Robert; 17 SA Florence 13/6; SA Sidoine 20/8
- 1877 N 10d: 31 Dev Rose M Sidonie; 30 Martineau; 29 Robert Chéry; 35 SA Rémy 9/10; 8,9,36 Tuder
- 1878 N 11g: 22 Dev Jh Jules Vincent; 31 Dev M Aimée/Anne 14/12; Lezeau x2; SA Philippe Sébastien 27/8; SA Venance 23/5
- 1884 act 30 vue 9: Marie Narcilie née 29/10/1884 1h du matin, fille de Delle Marie Joseph Robin 27 ans cultivatrice, en la demeure de sa mère, quartier du Souffleur; déclarant François Robin 19 ans marin présent à l’accouchement; témoins Elie Henry maître charpentier, Lévincé Zamia planton mairie. Marge: reconnue janv 1907 par M Joseph Robin; mariée 19/1/1907 Rupert Adolphe SA; + 14/9/1963 La Désirade
- 1857 act 60 vue 17: Marie Joseph Robin née 26/12/1857 22h maison du sieur Tuder au Souffleur, père Médard R 21 ans, mère M Jh Solange Tuder 22 ans
- 1889 N 17g: Poullin x2, aucun Robin. 1890 N 13d: 39 Dev René; 11 Robin Joséphine Anastase 5/5; 1891 N 13d,14g: 35 Robin Omer Médard 15/9; Dev x2; Robert x3; SA x2
- 1892 N 14d,15g: aucun Robin; 9,11 Poullin; SA x2. 1893 N 12d,13g: 10 Robin Hervéline 20/5; 3 SA Pauline 2/2
- 1894 N 12d,13g: 5 Robin Amélie 14/2 (acte vue 3: fille de M Joseph R 36 ans, maison de la dame veuve Médard Robin au Souffleur; née 6/2); SA x2
- 1895 N 11d,12g: 26 Robin Espérance 8/8 (acte vue 9: Benjamin x Désirée SA). 1896 N 12d: 11 Robin Georges Joseph 2/5. 1897 N 11d: 23 Robin Michel 16/7
- 1898 N 11d: 30 Robin Joseph (vue 10: Benjamin). 1899 N 14d: aucun Robin. 1900 N 12d,13g: aucun Robin
- 1886 (vol 1885) N 36d: Dev Smitt 8/6, Robin Louis Michel Ernest 21/1, SA x3; D 51g: 18 Robin Olympe François 28/6
- 1857 D 42d,43g: 7 Robin Guillaume Benjamin 6/3. 1859 D 48d,49g: 26 Robin Michel Julien 26/6; 7 Tuder Michel Archange 28/2; 43 Poullin Benjamin Jurcy 9/11
- 1865 D 2e cahier vue 110: 130 Robin Médard 14/12; 164 Robin dame née Fayette M Joseph 18/12. 1899 D 33g: Robin Michel Archange 8/10; Robin Michel Julien veuve 7/12

### 1879 à 1888

- 1879 N 11g : 1 Dev Paul Vincent Marius 27/1 ; 44 SA Hélène (père de 31 ans, pas Willeb) ; jumelles Daney 22/10 (mère Augusta Robin). 1880 N 13g : 1 Dev M Joséphine 26/1 ; 32 Dev M Athanase 23/8 ; Robert x2 ; SA Joseph 27/5 ; SA Rupert Adolphe 3/4
- 1881 N 13g : Dev x2 ; Poullin ; Robert ; SA M Rose Hélène ; SA Paul François 1/10. 1882 N 11g : 5 SA M Françoise 23/2 ; SA Modeste ; Dev M Eugène ; Lezeau ; Tuder
- 1883 N 12g : SA Abélard, SA M Joseph, SA Sylvain ; Lezeau Athénaïs ; Martineau x2. 1884 N 12g : SA Gabrielle, Julien, M Denise, Virginie ; Marie Narcilie 5/11 (30) ; Tuder x2
- 1885 N 14d-15g : SA Julienne 27/2 ; Poullin Joseph Charles Auguste ; Lezeau ; Tuder. D 27g : Robin M Anne Octavie 10/7 ; SA Virginie 12/5 ; SA M Louise 18/5
- 1887 (vol. 1886) N 12d : SA Françoise 11/4, SA Hilaire Gertrude 13/6 ; Poullin ; Robert. 1888 N 31d : Dev Clément 29/11 ; Poullin Delphine ; SA François Olympe 9/7, SA Gertrude 24/3. Aucun Robin de 1879 à 1888, sauf Marie Narcilie (sans nom) et Louis Michel Ernest (1886)
- 1896 D 32d-33g : 34 SA Jude 18/11 (vue 31g) ; 37 SA M Françoise 24/11 (31d) ; 39 et 40, enfants Dupuis et Congré, 29/11 (32g), nuit de l'accident du Souffleur ; 41 SA Marie 13/12

### Avant 1838, par vue

- 1805: 15 Louis Joseph Poullin; 16 Anne Félicia Robin; 18 Alexis D Poullin; 23-24 mar Tuder x M Cath Poullin; 21 D M Dés. Léanville; 12 D M Fse Poullin ép Dev; 14 mar PE Dev x M Julie Favreau; 20 Amédée Fréd Lezeau
- 1806: 4 mar JJ Poullin x Solange SA; 9 Joseph SA; 15 M Annicette Poullin, Gédéon Poullin; 10 M Evelina Martineau; 12 mar Pic x Rose Fortunée Poullin; 14 pub JB Poullin x Sablon
- 1807: 6 mar Leufgent x Sophie Robin; 8 Honoré Prosper Poullin; 13 D JP Martineau; 14 Pierre Jh Emery Lezeau; 15 M Elisabeth Robin; 17 Lecluse Martineau
- 1808: 2 D Madelaine Robin ve Favreau; 4 D Germain Poullin; 5 D Séverin Dev
- 1809: 2 D Judith Robin ép Chastan; 8 mar JB Julien Robin x A Théotiste Poullin; 9 M Geneviève Poullin; 11 Anne Rose Dev; 10 Angèle Robert
- 1810: 2 D M Elisabeth Robin; 3 Lucien Dev, Louis Ch Martineau; 4 Michel Robin (né 12/5/1808); 5 Sébastien et Gentil SA; 6 Rose Elie et Michel Archange Tuder
- 1811: 2 Louise Fse Théodore Poullin, Julienne Robin (née 17/5/1811, acte 21/10); 3 Venance Poullin; 4 Lezeau
- 1812: 2 mar Ricou x ve Dally; 3 François et M Fse Elis. Ricou; 4 D A Julie Martineau ép Poullin
- 1813: 5 Ausone Poullin, Henry Olympe Théodore Robin; 6 Lezeau
- 1814: 2 mar L Ch Fs Poullin x Robert; 3 M Fse Stéphanie Ricou; 4 Michel Julien Robin; 5 Antoine Fréd Dev, Charles SA; 9 Joseph Ignace Tuder, Angélique Robin (née 30/7/1814); 11 jumelles Ricou
- 1815: 3 mar PL Robert x M Fse Dev; 5 M Joséphine Louise Lezeau, M Julienne Robin; 6 M Elisabeth Poullin; 11 D vve P Ch Dev
- 1816: 3 Joséphine Robert; 5 Alexandre SA, Joseph Cadet Poullin; 6 Pierre Jh Emery Ricou, Fs Dorville Robert; 7 Pierre Firmin Dev
- 1817: 4 Louise Amélie Robert, D M Sophie Robin; 6 D Solange SA ép Poullin; 7-8 Rose Lise Robin (née 1/2/1816); 8 Paul Carmélus Lezeau; 10 Emélie Tuder; 11 Louis Henry Poullin; 13 D Salomon Poullin
- 1818 table 19d,20g: mar JJ Poullin x M Mad Robert, mar JL Robin; Ricou M Catherine; SA Victoire
- 1819: 3 mar JB Poullin x Francillette Robert, Anne Julie Ricou; 4 Jean Jh Robin (fils JL); Etienne Poullin; 5 M Joséphine Poullin; 7 M Dieud Elise Poullin; 8 D Louis Poullin
- 1820: 3 Etienne Robert; 4 L Clément Lezeau, Fs Justin Ricou; 5 D JB Poullin, Anne Pétronille Robert; 6 Mathieu Prime Robert, Bazilide Francillette Poullin; 7 Jean Clair Poullin, Elisabeth Robin (JL); 8 D Benjamin Robin, Henry SA
- 1821: 3 St Charles Poullin; 4 Lise Martineau; 10 Et Zéphirin Ricou; 12 D Jean Clair Poullin, Pierre Louis Robert
- 1822: 2 Virginie Stéphanie Poullin, Angèle Robert; 3 M Clémentine Robert; 4 Elise Poullin; 6 mar Monvillier Poullin x Dev; 8 Fse Joséphine Robin (JL), St Jean Bon Poullin; 9 D M Fse Dev ép JB Poullin
- 1823 table 11d: aucun Robin/Poullin. 1824 table 9d: Poullin Paul; D Pierre Robert. 1825 table 17d: D M Fse Léanville, D Charles Poullin, N Auguste Poullin, D Victoire Poullin, N M Sophie Robin (JL, vue 8), N Véronique Ricou, N Michel Fréd SA
- 1826 table 17d: mar Gédéon Poullin. 1827: 2 Benjamin Jurcy Poullin; 3 Etienne Poullin; 6 M Elis Robert; 8 D JB Dev
- 1828 table 16d: 2 Poullin JB 4/1; 19 D Poullin Jean Joseph 21/7; 22 D Robin ve JB 14/8; 8 Poullin M Clairise
- 1829: 3 Louis Robin (JL), Fs Hilaire Poullin; 5 D ve Benjamin Robin, Zoé Poullin; 8 M Dieud Poullin; 12 D Gédéon Poullin
- 1830 table 13d: 1 D Robin M Dieudonnée 25/1; 2 D SA Gédéon 14/2; D Robin Jean Louis 30/4; D Robin Cécile 1/6; D Ricou François 1/11
- 1831 table 11d: Poullin Isabelle Lorvélie 14/3 (n°5); D Poullin François. 1832 table 8d: D Dev Pierre; Robin François 6/1. 1833 table 20d: 20 mar Lezeau Amédée x Angélique Robin 14/8; 18 D Poullin Joseph Cadet 30/7; 2 D Lezeau Charles fils

### 1754 à 1803, par vue

B : baptême. M : mariage. S : sépulture ou décès. Nos familles seulement.

- 1754 : 3g François Brunard ; 3d Jean Pierre Martineau ; 4g M Thérèse Robin, Rose Constance Poullin ; 5g Anne Judith Robin ; 6g François Marie Dev ; 6d M Magdeleine Poullin
- 1755 : 4g Pierre Marie Léanville ; 6d **M Magdeleine Elisabeth Gollin 24/8** ; 6d-7g M Rose Brunard. 1756 : 4g S Louis Robin ; 4d Victoire Poullin ; 5g M Anne Gervaise Dev ; 6g M Elisabeth Robin
- 1757 : 3g Elisabeth Léanville, M Saint-Auret x Foy ; 5g M Bernard x Desamis ; 6g Jean Pierre Martineau ; 6d M Noël Gollin. 1758 : 3g M Thérèse Bernard ; 3d Noël Bernard SA ; 4g Rose Robin ; 6g-6d Jean François et Marie Dev
- 1759 : 3g Pierre Etienne Dev ; 3d Pierre Balthazar Bernard ; 4g M Désirée Léanville ; 4d Jean de Dieu SA. 1760 : 3g M Léanville x Martineau ; 4g Michel Robin ; 4d S JB Robert ; 7g Marie Dev ; 8d Jean Pierre Léanville
- 1761 : 3d Jean François Bernard ; 5g M Jeanne Gollin, M Marthe Léanville ; 6d M Ladoyée x Poullin ; 7g M Mirre x Dev. 1762 : 2d Jean Pierre SA, Louis Bernard ; 3g Michel Dev ; 3d M Pic x Robin ; 4d M Poullin x Léanville
- 1763 : 2d M Vangout x Gollin ; 4g S Millard, S Seveaux ; 4d M Catherine Joseph Robin ; 5d S Pierre Martineau, M Blanchet x Poullin ; 6g Jacques Léanville ; 6d M Anne Rosaire Bernard ; 7g **S Jeanne Louise Roussel 29/12**
- 1764 : 3g M Martineau x Léanville ; 4g S Elisabeth Léanville ; 5g M Jeanne Elisabeth Bernard ; 5d S Louis Bernard. 1765 : 3g-3d **M Désirée Martineau 17/6** ; 3d M Jeanne Françoise Léanville ; 4d M Elisabeth Léanville ; 5d Pierre François Dev ; 6g M Robin x Lescure ; 6d S Michel Dev
- 1766 : 2d Jean Michel Bernard ; 3g S André Louis de Saint Paul (prisonnier du roi), **M Françoise Dev 29/3** ; 3d M Favreau x Robin ; 5g M Léanville x Vangout. 1767 : 2d M Robin x Léanville ; 3d Anne Marie Bernard, Pierre Marie Martineau ; 4d JB Gabriel Robin ; 5d Bernard Sébastien SA ; 6g Joseph Léanville ; 7g S JB Seveaux
- 1768 : 2d M Magdeleine Bernard ; 4g JJ Louis Favreau ; 4d Pierre Augustin Dev ; 5g M Ruillier x Poullin ; 5d (Pierre ?) Louis Robin ; 7d M Françoise Poullin, S Pierre Dev. 1769 : 2d M Robin x Gollin ; 3g JB Robin ; 3d JJ Martineau ; 4d M Noël x veuve Dev ; 5d Charles Robert ; 6d JJ Robin ; 7d S François Robert
- 1771 : 2d Geneviève Robin ; 3g Benjamin Léanville ; 3d Louis Jean Marie Poullin ; 4g S M Noël Gollin ; 5d M Catherine Dev ; 6g Victoire Anastasie Robert ; 6d Jacques Martineau. 1773 : 5g JB Robin ; 7g M Poullin x Poullin ; 8d François Xavier Poullin ; 9d S Rose Constance Poullin
- 1775 : 7d M Françoise Dieudonnée Robert ; 10g M Dev x Seveaux. 1776 : 2d Louis François Robin ; 4d Louis Augustin et Victoire Poullin ; 6g Michel Frédéric Favreau ; 7g JB et M Jeanne Bernard ; 7d M Desamis x Poullin ; 8d M Poullin x Dev ; 9d Jean Pierre Martineau
- 1777 : 3g Louis Michel Martineau ; 3d S Pierre Robin ; 5g M Dieudonnée Dev ; 5d Louis Charles François Poullin. 1778 : 3g M Charlas x Robin ; 5g M Poullin x Dev ; 7d JB Julien Robin, Anne Théotiste Poullin ; 9g Charles François Martineau
- 1779 : 3g Henry Victoire Poullin ; 4g François Archange Poullin ; 5g fin. 1780 : 2g M Elisabeth Robert ; 2d S François Archange Poullin
- 1781 : 1g S François, Joseph Martineau, Françoise Dev ; 1d **S Pierre David Robert 7/8**, S Pierre Augustin Dev ; 2g S Rose Robin 8/10. 1782 : 1d-2g S Joseph Bernard, S Bernard SA
- 1783 : 2g S François Martineau ; 2d S Marie Dev, S Anne Leblanc 12/10, S Louis Poullin (15 janvier, écrit 1783, sans doute 1784) ; 3d M Dieudonnée Robin, M Geneviève Bernard ; 4g M Madeleine Robert ; 5g Jean Louis Poullin, Rose Martineau ; 5d Jean Mathieu Robert ; 6g M Françoise Poullin ; 8d M Robert x Martineau ; 14g M Catherine Poullin
- 1784 : 2g M Madelaine Poullin, M Françoise Dev ; 3d M SA x Poullin. 1785 : 2g Anne Louise Favreau, M Madelaine Robert ; 2d Jean Louis Robin ; 3g Pierre Louis Robert, M Thérèse Elisabeth Poullin ; 4g M Bernard x Léanville. 1786 : 2d Gédéon SA, Pierre Augustin Poullin ; 3g Charles Etienne Hilaire Poullin ; 3d Elisabeth Geneviève Dev ; 4g M Elisabeth Robert
- 1787 : 2d JB Poullin, Etienne Robert ; 3d M Rachel Poullin ; 4g M Joséphine Soulange SA. 1788 : 1g Louis Alexandre Favreau ; 1d Pierre Elie Bernard, Pierre Etienne Dev ; 3g M Dieudonnée Robert, M Contaret x Robert ; 4g S Louis Gollin ; 8 à 9 S M Anne Dev, Elisabeth Bernard, JB Robin
- 1789 : 2d M Anne Dieudonnée Poullin ; 3d M SA x Robin ; 4d JJ Poullin ; 5g S Louis Poullin ; 5d Anne Théotiste Dev, M Anne Francillette Robert ; 6g S M Madeleine Fauchon (14/1/1790). 1790 : 2g M Martineau x Favreau ; 2d M Ruillier x Dev ; 3d M Anne Fortunée et M Josèphe Angélique Poullin ; 4g S Bernard Sébastien SA, S M Anne Robin
- 1791 : 1d M Françoise Robert ; 2g-2d M Michel et Pierre Bernard ; 3g M François Dev x Poullin ; 3d S Elie Bernard, S François Poullin ; 4g S M Anne (Jeanne) Gollin ; 4d M Joseph Théotiste Robert, M Dieudonnée Dev. 1792 : 2g Jean Sébastien Poullin, S M Jeanne Foy ; 3g M Louis Jean Marie Poullin ; 3d Jean Michel Frédéric SA ; 4d S M Madelaine Bernard
- 1793 : 1d M Sablon x Dev, S Jean Michel SA. 1794 : 3g Joseph Salomon Poullin ; 3d JJ Robert ; 4g S M Jeanne Poullin ; 4d S Rachel Poullin, S Pierre François Dev ; 5g S (Louis) François Robin ; 6g S M Rose Dev
- 1795 : 9g S Pierre Charles Dev, M Gabrielle SA. 1797 : 1d Anne Adélaïde Dev ; 2g Rachelle Robert ; 2d Jean Michel Martineau ; 3g S Jeanne Roussel, pub. Martiny x Bernard. 1798 : 2g M Poullin x Martineau ; 4g-5g M Louis Poullin x Dev ; 6g S Jean de Dieu SA, S Henry Poullin
- 1799 : 2d S Victoire Poullin ; 6g M Clémentine Dev ; 8g M Martineau x Bernard ; 10g Monvillier (Gédéon) Poullin ; 10d S Anne Marie Léanville. 1800 : 3d S M Rose Bernard ; 5g S Pierre Marie Martineau
- 1801 : 2g S Pierre Martineau ; 4d M Madelaine Robert ; 5g S Jean Marie Poullin ; 5d S Elisabeth Desamis ; 6g Thierry Dev, M Poullin x Robin ; 7d M Lezeau x Martineau. 1802 : 8g M Michel Favreau ; 9d à 11d enfants d'esclaves (11 fructidor an X) ; 19d-20g S M Josèphe Angélique et M Madelaine Poullin
- 1803 : 2g S M Elisabeth Dev ; 3d S M Joseph Théotiste Robert ; 4g S Pierre Bernard père ; 7g M David Robert ; 8g M Gédéon SA x Favreau ; 9g S Pierre Augustin Dev ; 9d S Thérèse Bernard, S François Bernard

## Numéros

- 1754 : 361658 · 1755 : 360704 · 1756 : 362229 · 1757 : 363656 · 1758 : 361757 · 1759 : 361134 · 1760 : 360447 · 1761 : 361008
- 1762 : 362188 · 1763 : 361871 · 1764 : 360932 · 1765 : 359307 · 1766 : 363227 · 1767 : 362940 · 1768 : 363996 · 1769 : 363021
- 1771 : 360622 · 1773 : 363463 · 1775 : 361952 · 1776 : 360041 · 1777 : 362075 · 1778 : 361440 · 1779 : 363356 · 1780 : 362081
- 1781 : 360277 · 1782 : 362593 · 1783 : 363092 · 1784 : 361086 · 1785 : 359854 · 1786 : 362063 · 1787 : 360067 · 1788 : 363093
- 1789 : 362649 · 1790 : 361500 · 1791 : 359945 · 1792 : 363271 · 1793 : 364000 · 1794 : 361842 · 1795 : 363245 · 1797 : 359343
- 1798 : 361988 · 1799 : 362064 · 1800 : 360165 · 1801 : 361342 · 1802 : 361229 · 1803 : 361723 · 1804 : 363252 · 1805 : 362334
- 1806 : 361260 · 1807 : 359661 · 1808 : 362730 · 1809 : 363509 · 1810 : 360214 · 1811 : 361840 · 1812 : 362513 · 1813 : 362174
- 1814 : 359522 · 1815 : 359583 · 1816 : 362948 · 1817 : 361708 · 1818 : 362603 · 1819 : 363143 · 1820 : 363054 · 1821 : 361967
- 1822 : 360675 · 1823 : 361610 · 1824 : 361308 · 1825 : 361878 · 1826 : 361141 · 1827 : 362097 · 1828 : 362005 · 1829 : 359836
- 1830 : 360879 · 1831 : 359650 · 1832 : 359930 · 1833 : 361475 · 1834 : 363669 · 1835 : 359361 · 1836 : 361505 · 1837 : 361520
- 1838 : 359319 · 1839 : 359903 · 1840 : 360159 · 1841 : 361466 · 1842 : 363282 · 1843 : 362313 · 1844 : 364019 · 1845 : 360969
- 1846 : 361109 · 1847 : 360836 · 1848 : 359385 · 1849 : 362898 · 1850 : 359272 · 1851 : 361078 · 1852 : 362561 · 1853 : 359704
- 1854 : 360705 · 1855 : 363024 · 1856 : 361420 · 1857 : 362935 · 1858 : 360537 · 1859 : 361940 · 1860 : 361722 · 1861 : 359894
- 1862 : 362714 · 1863 : 362398 · 1864 : 363454 · 1865 : 363781 · 1866 : 363032 · 1867 : 364016 · 1868 : 362403 · 1869 : 361125
- 1870 : 360718 · 1871 : 360154 · 1872 : 361956 · 1873 : 360394 · 1874 : 361874 · 1875 : 362022 · 1876 : 362978 · 1877 : 359794
- 1878 : 361373 · 1879 : 363445 · 1880 : 360609 · 1881 : 359805 · 1882 : 360627 · 1883 : 361712 · 1884 : 360986 · 1885 : 362493
- 1886 : 361632 · 1889 : 362515 · 1890 : 360140 · 1891 : 360378 · 1892 : 363905 · 1893 : 363716 · 1894 : 361951 · 1895 : 359147
- 1896 : 362594 · 1897 : 361238 · 1898 : 362424 · 1899 : 361767 · 1900 : 360363 · 1901 : 361709 · 1902 : 360844 · 1903 : 360329
- 1904 : 360278 · 1905 : 359261

## 1794-1802, la liberté et sa fin (02/01/2027)

- **Corrigé le 02/01/2027** dans les fiches de Pierre Etienne Devarieux et de Marie Madeleine Robin (histoires « Août 1802 : appartenant à ») : le mot « appartenant » est déjà écrit le 7 et le 19 juin 1802. Ce qui disparaît en août, c’est « citoyenne » et « cultivatrice ».
- Huit naissances de l’an X, relevées par D. Quénéhervé : Lucile (09/02/1802), Anne Victoire (18/04, son article écrit « an VIII » par erreur), Gabriel Thézénasse (19/06), puis Samson, Valentin, Fanchonnette, Jean Pierre et Victorine (29/08). Parrains et marraines de nos familles : Gédéon Saint-Auret et Marie Madeleine Favreau, Jean Baptiste Julien Robin, Marie Françoise Devarieux, Benjamin Robin.
- Chronologie : médiathèque Caraïbe (lameca.org), dossier « 1802, la rébellion en Guadeloupe ».
- **Recensement de l’an IV (1796)**, ANOM G1 502, saisi par D. Quénéhervé et publié en images : https://famillesdeladesirade.over-blog.com/2016/06/recensement-de-la-desirade-de-1796.html. Lu le 02/01/2027, images 2 à 31 ; **pas vues : 19, 24 et 32** (erreur 429 : le site bloque après une quinzaine de pages espacées de 7 secondes). Colonnes : âge, métier, puis **blancs, rouges, noirs**. « Rouges » n’est pas expliqué dans la saisie ; sans doute les personnes métissées, à vérifier.
  - Veuve Robin, 49 ans, habitante cotonnière ; Julien 18 ans, garde national ; Rose 16, Jean Louis 12 : blancs. Cultivatrice Victoire, 15 ans : noire (images 15 et 16).
  - Veuve Favreau, 48 ans ; Michel son fils 22 ans, garde national ; Magdeleine 14, Louise 13 : blancs. Luce 15 ans et Marianne 11 ans : noires ; Urbin 34 ans, garde national : noir (image 7).
  - Saint-Auret 40 ans, Victoire Poullin 38, Gédéon 12, « Solande » 8 : blancs (image 11). Gédéon avait 10 ans d’après sa naissance (03/12/1785).
  - Jean Baptiste Poullin 49 ans, Françoise Devarieux 36 et sept enfants : blancs (image 10). François Bernard 37, Anne Léanville 47 : blancs (image 10). Pierre Bernard 69 ans, Zabeth Desamis 56 : blancs (image 25).
  - Benjamin Robin 26 ans, garde national et cotonnier : blanc (image 17). Jean Pierre Martineau 41 ans : blanc (image 21). Joachim Desamis 48 ans : blanc (image 13).
  - Étienne Devarieux 38 ans, marin, Françoise Poullin et six filles, dont Marie Françoise 14 ans : blancs. Chez lui, Ursule 30 ans, Marie 21 ans et Catherine 22 ans, noires : **piste**, sans doute Ressule, Marie et Marie Catherine, les mères de 1802 (image 29).
  - La garde nationale compte des hommes noirs et des blancs, et quelques « rouges ».
- **Recensement de 1797**, même auteur, pas lu : https://famillesdeladesirade.over-blog.com/2016/05/recensement-de-la-desirade-de-1797.html. Les ANOM refusent le navigateur en ligne de Claude (403).

## Actes de décès des ancêtres (lus le 02/01/2027)

Presque tous les ancêtres morts à La Désirade entre 1756 et 1904 ont maintenant leur acte de décès ou de sépulture en source (48 actes ajoutés, avec le numéro de registre et la vue).

- **Date corrigée** : Louise Etienne Armand Ricou meurt le 10 juillet 1898, pas le 10 juin (acte n° 18 du lundi 11 juillet, 362424, vue 28).
- **Date précisée** : Louis Poullin, inhumé le 15 janvier 1784. Le curé écrit 1783, mais l’acte suit celui du 12 octobre 1783 (363092, vue 2).
- Sur la même page : Marie Devarieux, première femme de François Poullin, 25 ans environ, inhumée le 2 septembre 1783.
- **Pas en ligne** (après 1905) : Rupert Adolphe Saint-Auret (1959), Ernest Sully Jeannot Saint-Auret (2011). Marie Narcilie Robin : la date est en marge de sa naissance.
- **Date inconnue** : Louise Saint-Auret (1844), Justin Devarieux (1851), Stéphanie Lezeau (1856), Marie Joseph Robin (1857), Aimée Saint-Auret (1870), René Devarieux (1890), Hervéline Robin (1893). Sans doute tous après 1905 : à demander à la mairie.
- Le registre de 1865 a deux cahiers de décès : le premier à partir de la vue 2, le second (à partir du 25 novembre, choléra) à la vue 38.
