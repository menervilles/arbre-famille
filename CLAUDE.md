# Arbre de famille : reprise du travail

Arbres généalogiques de Stéphane (Menerville, Saint-Auret, Guadeloupe) et de Line (Castera).
Site : https://menervilles.github.io/arbre-famille/ (GitHub Pages, branche `main`).
Le format des données et le rôle de chaque module sont décrits dans `README.md`.

## Règles

- Répondre en français, simple et court, en tutoyant.
- Noms des vivants : Stéphane a choisi le 02/01/2027 de garder l’affichage actuel (prénoms et initiale), même si le nom se devine par les parents. Ne plus reposer la question.
- **Dépôt public.** Personnes vivantes : prénom(s) et initiale du nom, sans date, lieu ni histoire (`masque: true`). Jamais d'adresse e-mail, de téléphone ni de pièce d'identité. Ne rien écrire ici qui soit privé.
- Une personne par tuile, prénoms officiels complets.
- Chaque fiche a ses sources, officielles le plus possible. Ce qui n'est pas prouvé est marqué comme piste (`hypothese`, ou `"piste": true` dans une histoire).
- Pour chaque ancêtre ajouté, chercher d'office des histoires et anecdotes sourcées (presse, registres, études). Ne jamais en inventer. Chercher systématiquement dans la presse ancienne (Gallica) et les études historiques, pour les frères et sœurs aussi.
- Ne jamais ouvrir des dizaines de pages d’un site à la suite depuis le navigateur de Stéphane : Overblog l’a bloqué le 01/01/2027. Peu de pages, espacées.
- Site lisible par la famille sans compte, style Material 3 Expressive, clair et sombre, ordinateur et téléphone. Sans librairie ni étape de build.
- Textes du site en français, apostrophe typographique ’.
- Un acte prouve ce qu'il dit, pas plus. L'acte de mariage d'un enfant cite ses parents : ce n'est pas leur mariage.

## Modifier et publier

1. `git pull`
2. Modifier `famille.json` (indentation de 2, UTF-8, retour à la ligne final). En Python : `json.dumps(d, ensure_ascii=False, indent=2) + '\n'`.
3. `node alleger.mjs`, qui refait `arbre.json`, les pages d'aperçu WhatsApp (dossier `p/`, à publier aussi) et `fichiers.json` (lecture sans connexion). Le lancer **en dernier, après tout changement** : données, code (après `npm run formater`), style ou peinture. Scène d'ouverture d'un chapitre changée : `python3 outils/apercus.py 1848`. Nouveau portrait : `python3 outils/apercus.py`, avant `alleger.mjs`. Nouveau lieu : compléter `lieux.json`. Puis, juste avant de publier, `git fetch` et `node version.mjs`, qui refait `version.json` (v0.9.0 → v0.9.1). Pour une nouveauté sur le site : `node version.mjs mineure` (→ v0.10.0). La v1.0.0 se décide avec Stéphane. En cas de conflit sur ce fichier : garder l'un des deux, puis relancer la commande.
4. `python3 tests/tout.py` : tout doit être « ok ». Code modifié : `npm run verifier` (types) et `npm run formater`. Un seul contrôle : `python3 tests/tout.py donnees` (rapide, sans navigateur). Il faut `playwright` pour Python et Chrome (variable `CHROME` s'il n'est pas trouvé).
5. Commit, push sur `main`, puis attendre la fin du déploiement dans les Actions GitHub.

Pièges connus :
- `js/preuve.js` sert à la page **et** à `alleger.mjs` (Node) : ne jamais y toucher au document.
- Nouveau module dans `js/` : s'il sert au premier affichage, l'ajouter aux `modulepreload` d'`index.html` (contrôlé par `tests/donnees.py`). Sinon, le charger à la demande (`js/differe.js`), et ne jamais l'importer avec un `import` classique depuis un module du départ.
- Un module ne fait rien à l'import : il exporte une fonction `initialiser…`, appelée par `js/main.js` une fois l'arbre chargé, ou par `js/differe.js`.
- Le style de base et de l'en-tête est dans `index.html`, pour que la page s'affiche sans attendre `style.css`, chargé juste après l'en-tête.
- Le site doit marcher sur un iPhone resté à iOS 16 (Safari 16) : pas de `Map.groupBy` (voir `regrouper` dans `js/dom.js`), ni de méthodes d’itérateur ou de `Set` récentes. Contrôlé par `tests/appareils.py`.
- GitHub Pages garde les fichiers 10 minutes en cache : après une publication, recharger sans cache avant de conclure à un bug.
- L'adresse d'une fiche vient du nom : `#stephane/reine-menerville`, avec l'année de naissance pour des homonymes (`js/adresse.js`). Corriger un nom change son lien, et un ancien lien mène alors au départ. Une date corrigée ne casse rien.
- Chaque fiche, vue ou famille ouverte passe par `ecrireAdresse()`, qui l'ajoute à l'historique du bouton Retour. L'appeler avant de faire défiler la page.
- La liste des lieux (`#cl`) change de place entre la carte et le panneau de droite : `actualiserPanneau()` doit passer avant toute mesure de la carte.

## État des recherches

Le site liste lui-même ce qui manque : vue Liste, « Ce qu'il reste à trouver » et « Sans acte pour l'instant ».

Fait : La Désirade de 1754 à 1900 (frères et sœurs) ; Bretagne relue ; Angers ; une grande partie de Beautiran ; Portets (1702, 1715, 1718) ; Saint-François de Guadeloupe de 1697 à 1788 (relevés vérifiés sur les actes après 1755) ; Le Moule de 1739 à 1763, en partie ; les Saintes, Trois-Rivières et Vieux-Fort avant 1758 ; Capesterre-Belle-Eau avant 1792 ; Capesterre de Marie-Galante de 1703 à 1734 ; Goyave de 1767 à 1777 ; Basse-Terre de 1686 à 1716 ; Port-Louis de 1726 à 1739 ; Anse-Bertrand de 1738 à 1771.

Portraits : deux trouvés, d’après des cartes du combattant. Ce qui a été cherché et ce qui reste est dans `recherches/portraits.md`.

### Actes à chercher

| Acte | Où | Remarque |
|---|---|---|
| Mariage Jean Baptiste Fayette × Marie Cheze, 12/02/1731 | Vollore (AD 63) | |
| Mariage Antoine Fayette × Louise Béal, 17/01/1765 | Olmet (AD 63) | |
| Baptême Guillaume Fayette, 01/12/1765 | Courpière (AD 63) | |
| Sépulture Antoine Fayette, 28/08/1791 | Courpière (AD 63) | |
| Baptême Antoine Fayette, vers 1732 | Vollore ou environs (AD 63) | |
| Baptêmes Marie Madelaine Fauchon (1705-1715) et Anne Roussel (1700-1708) | paroisses inconnues | peu de chances |

Déjà cherchés sans succès : sépulture de François Ricou (27/08/1768, Angers).

Autres pistes : listes de passagers, pour comprendre les départs vers la Guadeloupe (voir l'étape 2 du plan « Récit »). Aucun document n'explique encore ces départs.

### Cas difficiles : prévenir Stéphane

Il veut être prévenu pour passer sur un modèle plus puissant quand un acte reste illisible ou que des indices se contredisent. S'arrêter, décrire le point qui bloque, donner la cote et la vue. Cas connus :

- **Mariage de Jean Baptiste Robert et de Catherine Desbonnes** (24/09/1725, Capesterre de Marie-Galante, Geneanet 360437, vues 2 et 3) : l’acte dit « François Robert » et oublie le nom de l’épouse. Arguments dans `recherches/marie-galante.md`.
- **Jeanne Duval, morte en 1786** : la sœur de Catherine Duval, ou une homonyme dite « mulâtresse » ? Une sœur, pas un ancêtre. Voir `recherches/saint-francois.md`, « À trancher ».
- **Filiation de Bernard Saint-Auret.** Mieux étayée le 02/01/2027, toujours pas prouvée. Son acte de mariage nomme pour mère « Jeanne Daman ». Marguerite Videau est fille d'Amand Videau et de Jeanne de Puch (baptême du 27/08/1690, 1 Mi EC 211-R2, Geneanet 2287923, vue 119), et « d'Aman » sert de surnom à des Videau (R3, vue 140) : « Jeanne d'Aman » serait sa grand-mère, ou sa tante Jeanne Barreire, femme d'Amand fils (1716). Détail et reste à lire : `recherches/beautiran.md`.
  - **Acte illisible** : mariage d'un Jean « St Orens » à Portets, début 1715 (1 Mi EC 72-R1, Geneanet 2402786, vue 24, page de gauche, premier acte). Le nom de l'épouse est effacé sur l'image : voir l'original aux Archives de la Gironde.
  - Non tranché : Antoine Sentorens, mort le 31/12/1721 (R3, vue 85), a pour mère Marguerite Baillargeau. Aucun autre enfant de ce couple de 1713 à 1731, mais des pages sont tachées.
  - Non tranché : Jean « St Orens », baptisé à Portets en 1702, aurait eu 13 ans à la naissance d'Élisabeth en 1715. Le Jean mort à Beautiran le 11/06/1763 avait environ 60 ans.

## Prochaines étapes

1. Frères et sœurs (`fratries.json`, voir `README.md`). L'affichage est fait. Reste à chercher les familles, une zone par conversation : La Désirade est faite (méthode, relevé et sources de presse dans `recherches/desirade.md`). Savigny est bien avancée (registres, relevé et reste à faire dans `recherches/savigny.md`). Côté Line, Gagnac-sur-Cère, Hure, Langon et Saint-Seurin à Bordeaux sont commencés (`recherches/line.md`, « Lot et Gironde, avant 1813 ») ; Bordeaux, Bessens, Verdun-sur-Garonne (Savenès), le Pergain-Taillac et Astaffort sont avancés ; le reste à faire est dans `recherches/line.md` (Bordeaux et Brest : restes ; Castres est faite, Montredon commencé). Avoine est faite (`recherches/savigny.md`). Côté Stéphane, le tronc ancien vient des descendances de l'arbre `bretoncreole` ; le détail et le reste à faire sont dans `recherches/stephane.md`. Les Ménerville aux Abymes, avec les Ignan, Brigit et Bellon, sont avancés (`recherches/abymes.md`). Beautiran est bien avancé (`recherches/beautiran.md`). Saint-François est lu de 1697 à 1754 (`recherches/saint-francois.md`). Les Saintes, Trois-Rivières et Vieux-Fort sont lus (`recherches/saintes.md`). Capesterre-Belle-Eau est lue de 1639 à 1791 (`recherches/capesterre.md`). Marie-Galante et Goyave : `recherches/marie-galante.md`. Basse-Terre : `recherches/basse-terre.md`. Port-Louis et Anse-Bertrand : `recherches/grande-terre.md`. Relever aussi parrains, marraines et témoins utiles. Les familles faites ont `recherche.complete` à `true`.
2. Actes de la liste ci-dessus.
3. Plan « Récit », ci-dessous.

## Plan « Récit » (demandé par Stéphane le 01/01/2027)

Faire les étapes dans l'ordre. **S'arrêter après chacune et attendre son accord.**

Une autre conversation cherche les frères et sœurs et modifie `famille.json` et `fratries.json` : `git pull` avant chaque modification et avant chaque publication, et ne pas toucher à ses données.

Avancement :

- [x] 0. Noter le plan ici
- [x] 1. Maquette du chapitre « 1848 » : style et cinq boutons sur une ligne validés par Stéphane le 01/01/2027. Chapitre publié sur le site à sa demande (vue `#stephane-recit`, tests dans `tests/recit.py`)
- [ ] 2. Voyages vers la Guadeloupe : départs de Bordeaux 1749-1756 lus, le reste attend (visionneuse de la Gironde en panne), voir « Registres lus »
- [x] 3. Événements historiques dans les fiches : 19 événements dans `evenements.json`, règle dans `README.md`, tests dans `tests/epoque.py`
- [ ] 4. Le récit complet : plan validé par Stéphane le 01/01/2027, un chapitre à la fois, captures montrées avant chaque publication. Détail à l'étape 4
- [ ] 5. Version à imprimer : livret fait (`js/livret.js`, tests dans `tests/livret.py`), sans le récit, à ajouter quand il sera complet

À chaque publication : tests du dépôt « ok », nouveaux tests pour les nouvelles vues, déploiement vérifié. Mesurer que le premier affichage ne ralentit pas : la nouvelle vue se charge à la demande (`js/differe.js`).

### Étape 1 : maquette du chapitre « 1848 »

Une nouvelle vue « Récit » raconte l'histoire de chaque famille, en chapitres courts à faire défiler. D'abord la maquette d'un seul chapitre, **sans rien publier** : 1848, quand Reine et Ambroise Ménerville deviennent libres et reçoivent un nom.

- Même style que le site, clair et sombre, ordinateur et téléphone.
- Chaque prénom est un lien vers sa fiche.
- Graphique « les vies en parallèle » : une barre par ancêtre, traversée par les grands événements. Les dates approximatives se voient comme telles.
- Textes courts et simples. Uniquement des faits sourcés. Les pistes restent marquées comme pistes.
- L'arbre compte des personnes esclaves et des propriétaires d'esclaves : dire les deux, avec les actes.
- Proposer comment placer un 5e bouton de vue sur téléphone.
- Montrer des captures ordinateur et téléphone.

### Étape 2 : voyages vers la Guadeloupe

Chercher les dates de traversée, d'abord dans les sources gratuites :

- Archives de la Gironde, Amirauté de Guyenne, passagers 1713-1787, série 6B (registres 6B45 à 6B58). La visionneuse était en panne fin décembre 2026.
- Archives nationales d'outre-mer, listes de passagers, COL F5B.
- Relevé de Jean-Marie Lore, Nantes vers les Antilles, 1694-1743.

| Ordre | Personne | Origine | Traversée | Remarque |
|---|---|---|---|---|
| 1 | Bernard Saint-Auret | Beautiran | avant février 1757 | aussi Sentourens, Sentorens, St Orens, Cinturau |
| 2 | Pierre Bernard | Beautiran | avant juin 1757 | a-t-il voyagé avec Bernard Saint-Auret ? |
| 3 | Pierre Martineau | Bordeaux | avant octobre 1738 | |
| 4 | Jean Baptiste Robert | Bordeaux | avant mars 1727 | à Marie-Galante ; sans doute dès septembre 1725. |
| 5 | Louis Poullin | Mesquer | avant 1739 | peut-être par Nantes |
| 6 | René Joachim Desamis | Grand'Landes | avant juin 1727 | baptême d'un fils à Capesterre |
| 7 | André François Ricou | Angers | avant 1771 | |
| 8 | Guillaume Fayette | Courpière | entre 1785 et 1811 | |
| 9 | Charles Lezeau | Laleu, près de La Rochelle | avant 1801 | |

- Attention aux homonymes : sans village ou âge concordant, c'est une piste.
- Filae a un relevé payant : ne rien payer, dire seulement si cela vaut le coup.
- Noter ci-dessous ce qui a été lu, même sans résultat.

#### Registres lus (01/01/2027)

**Aucune traversée prouvée.** Une piste pour Pierre Bernard (1749), rien pour Bernard Saint-Auret.

| Source | État |
|---|---|
| Gironde, 6B45 à 6B58 | Visionneuse toujours en panne (6B52, 1754-1763, essayé). Pas de registre entre 1784 et 1786 |
| ANOM, COL F5B 39, embarquements de Bordeaux 1749-1758, 410 vues (`ark:/61561/666105.1748321`) | **Lu de janvier 1749 à avril 1757** (vues 3 à 377). **L’année 1750 manque** : on passe de la vue 76 (31/12/1749) à la vue 78 (09/01/1751). Deux lignes restent à relire : bas de la vue 27 et bas de la vue 41. Copie de 1819, environ 15 noms par vue, dans l'ordre des départs : nom, souvent le métier, navire, date, destination. Ni âge ni village |
| ANOM, COL F5B 56 (1714-1829) et 57 (La Rochelle) | Pas ouverts. Le port du 56 est à vérifier, sans doute Nantes |
| Loré, Nantes vers les Antilles 1694-1743 (1988, 1 218 passagers) | Imprimé, pas trouvé en ligne |
| Filae, relevés de Bordeaux par les Amitiés généalogiques bordelaises | Recherche gratuite : nom, année de naissance, département d'origine et destination visibles. Date et commune payantes |

Ce que donne F5B 39 :

- **Piste, Pierre Bernard** : vue 50, « Bernard Pierre, soldat », parti le 1er septembre 1749 sur L’Assomption pour la Martinique. Le nôtre avait 21 ans. Ni âge ni village dans le registre, et le nom est courant : homonyme possible.
- Piste faible : vue 255, « Bernard, tailleur », sans prénom, parti le 13 mai 1754 sur Le Cerf pour la Martinique. Le père de Pierre Bernard était tailleur à Beautiran.
- Bernard Saint-Auret : ni son nom ni une variante. Il n'est pas sur L’Assomption avec le soldat Pierre Bernard : rien ne montre un voyage ensemble.

Recherches dans Filae, « Embarquements 1713-1787 » (fait d'après les 6B45 à 6B58) :

- Sentourens et variantes (`S*tor*ns`, `S*orens`) : rien. `S*tor*ns` : rien non plus dans « Passagers 1671-1756 ». Bernard + `Sai*` : 6 réponses, aucune ne convient. Bernard + `Sen*`, `San*`, `Cen*`, `Cin*` : rien.
- Pierre Bernard : 9 réponses, aucune ne convient. Le seul Girondin est né vers 1703. Trois fiches d'un Pierre né vers 1727 sont d'origine martiniquaise.
- Martineau : 10 réponses, aucun Pierre. Jean Baptiste Robert : un Girondin, né vers 1741, trop jeune.
- Louis Poul…, Desami…, L…zeau : rien. Ricou : une Marie. Fayet… : pas de Guillaume.
- « Passagers 1671-1756 » : Pierre Bernard, Pierre Martineau et Jean Robert cherchés, rien qui convienne.

Une absence ne prouve rien : nom mal lu, départ comme matelot ou par un autre port.

À faire, dans l'ordre : les 6B quand la visionneuse remarche (d'abord 1750, absent de F5B 39, et septembre 1749 pour l'âge et le village du soldat Pierre Bernard), puis F5B 56 et 57. Le site des ANOM bloque si on va trop vite (erreur 429) et chaque vue met plus de 6 secondes à venir : aller lentement.

### Étape 3 : événements historiques dans les fiches

Un ou deux par personne au maximum, discrets dans la frise de vie, avec l'âge. Seulement si l'événement a touché la personne ou son lieu de vie, avec une source. Rien pour les personnes vivantes.

Cherché sans source assez précise, donc absent : La Désirade prise par les Anglais en 1759 ; les Vendéens à Chinon en juin 1793 et la guerre de 1914-1918 à Savigny ; rien cherché pour Castres, Brest, Astaffort, Pergain-Taillac ni Verdun-sur-Garonne. Le choléra arrive à La Désirade le 17 novembre 1865 (Cuzent, 1867, page 75) : il ne s'affiche pas pour un décès plus tôt.

### Le récit devient une histoire suivie (plan validé par Stéphane le 02/01/2027)

Une vraie histoire de famille, lue d’une traite. Ce plan remplace la liste de l’étape 4 pour la suite ; la liste garde les sources et les notes de chaque chapitre.

**Un chapitre à la fois**, deux arrêts : le texte complet avant de peindre, puis toutes les scènes et une vidéo ordinateur et téléphone avant de publier. Une ou deux personnes au centre, un moment précis au début, une question ouverte, chaque scène change quelque chose, une fin forte, phrases courtes, 5 à 11 scènes. Les listes, les témoins sans rôle et les détails d’archives restent dans les fiches. Ni dialogue, ni pensée, ni émotion inventés. Graphiques et tableaux sortent du récit : signaler ce qui n’est pas dans les fiches avant de couper.

Famille de Stéphane : *comment ceux qui possédaient et ceux qui étaient possédés ont-ils fini par avoir les mêmes petits-enfants ?* Le lien avec Reine et Julie est probable, pas prouvé : le dire une seule fois.

- [x] 1664, Cécile (4 ans) et Grasse (5 ans, esclave) : publié le 02/01/2027
- [ ] 1757 (remplace 1739 et 1754) : Bernard Saint-Auret, qui ne sait pas écrire, épouse Marie Jeanne Foy, petite-fille de Cécile. 1739 reste en ligne jusqu’à la publication de 1881. Les anciens liens partagés doivent mener au bon chapitre
- [ ] 1794, resserré sur Luce, « citoyenne » en février 1802, et sa fille Lucile
- [ ] 1848, coupé de moitié : Reine et Julie ; une seule scène pour le contrat de mariage et le prix de dix personnes
- [ ] 1865, resserré sur Soulange
- [ ] 1881, nouveau : au mariage de François Ménerville, Ambroise et Fanchon sont « propriétaires »
- [ ] Épilogue, nouveau : Annoncia et Jeannot, rien sur les vivants

Famille de Line : *comment ceux qui partent toujours ont-ils rencontré ceux qui ne partent jamais ?*

- [ ] 1806 (Jeanne), 1856 réécrit (Marie Babouard, la crue), 1868 raccourci, 1898 réécrit (Pilar), 1917 (Rose, fin sur la photo d’Adrien), 1944 (Christiane ; Line lit le texte avant tout le monde), épilogue. Ordre de lecture, épilogues à la fin

Peindre pour le téléphone : il ne montre que le milieu droit de la peinture. Visages entre x = 590 et 1345 sur 1680 (725 et 1588 sur 1960 pour une scène large), au-dessus de y = 780, et pas plus haut que y = 150. Contrôler chaque case sur 390 x 844 et 1440 x 900.

**Barre des chapitres** (demandée par Stéphane le 02/01/2027) : toujours à l’écran, puce colorée sur le chapitre lu, flèches s’il en reste sur le côté (`js/recit.js`, `.som` dans `recit.css`). Sur téléphone, le titre s’efface en descendant et la rangée des vues reste en haut (`js/entete.js`, style dans `index.html`).

### Étape 4 : le récit complet

Plan validé le 01/01/2027. Un module `js/recit-ANNEE.js` par chapitre.

Famille de Stéphane :

- [x] 1664, les premiers inscrits (`recit-1664.js`) : validé par Stéphane, publié le 02/01/2027. Notes dans `recherches/stephane.md`. Population totale de l’île (11 347 habitants, dont 6 323 esclaves) vue seulement dans un extrait de recherche : à ajouter si une source s’ouvre
- [x] 1739, traverser l'océan (`recit-1739.js`, figures dans `recit-traversees.js`) : validé par Stéphane, publié le 02/01/2027. Aucune traversée n'est prouvée : le chapitre donne la dernière trace avant et la première après. À compléter quand l'étape 2 avancera
- Pour la famille de Stéphane, à garder en tête : La Désirade n’a pas de curé en octobre 1774, janvier 1776 et juin 1784, et trois couples d’ancêtres traversent jusqu’à Saint-François pour se marier (fiche de Mathieu Robert). François Ricou est orphelin avant 3 ans (1785-1787).
- [x] 1754, une île de cousins (`recit-1754.js`) : ton et longueur validés par Stéphane, publié le 01/01/2027
- [x] 1794, la liberté reprise (`recit-1794.js`) : validé par Stéphane, publié le 02/01/2027. Sources et reste à faire dans `recherches/desirade.md`, « 1794-1802 »
- [x] 1848, avec Julie Natendal et ses enfants, en piste
- [x] 1865, la barque du 17 novembre (`recit-1865.js`) : validé par Stéphane, publié le 01/01/2027. Voir « Décès de 1865 »
- [ ] Jusqu'aux grands-parents de Stéphane

Famille de Line :

- [x] Savigny, entre Loire et Vienne (`recit-1856.js`, graphique dans `recit-signatures.js`) : validé par Stéphane, publié le 01/01/2027. Les 14 mariages lus sont dans `NOCES`. À ajouter si la page s'ouvre : en 1827, les habitants de Bertignolles écrivent au ministre contre les digues (Inventaire du patrimoine, patrimoine.regioncentre.fr, dossier 3d0f1137), vu seulement dans un extrait de recherche
- [x] Antoine, mort à Huningue (`recit-1806.js`) : validé par Stéphane, publié le 01/01/2027. Les 41 actes lus et ce qui reste à chercher sont dans `recherches/huningue.md`
- [x] Du champ au magasin (`recit-1868.js`) : validé par Stéphane, publié le 01/01/2027. Passage « Béziers » ajouté le 02/01/2027 avec l’accord de Stéphane : deux fils morts petits, condamnation de 1898, départ à Toulouse (`recherches/line.md`). Ses quatre cases n’ont pas encore de peinture : à faire quand les scènes du chapitre seront refaites
- [x] Bordeaux, ville d'arrivée (`recit-1898.js`, carte dans `recit-arrivees.js`) : validé par Stéphane, publié le 01/01/2027. Aucune date d'arrivée connue, seulement la première trace. Geneanet bloque le navigateur en ligne de Claude (01/01/2027) : les actes n'ont pas été relus, le texte suit les fiches **Lu depuis, à ajouter au chapitre (02/01/2027)** : Jean Pierre Trémoulet est à Bordeaux dès janvier 1780, tourneur près du Palais Gallien, et Antoinette Noël, de Hure, est la petite-fille d’un chirurgien. Jeanne « Martin » s’appelle Moutin à Gagnac : si le nom est changé dans `famille.json`, changer aussi `js/recit-arrivees.js` (`recherches/line.md`)
- [x] 1917, quinze jours de juillet (`recit-1917.js`, graphique dans `recit-guerre.js`) : validé par Stéphane, publié le 01/01/2027. Campagnes lues dans les fiches militaires, notes dans `recherches/savigny.md` et `recherches/line.md`. Reste à trouver : la fiche militaire de Julien Bocheron (Bordeaux, classe 1912)
- [x] 1944, les absents (`recit-1944.js`, carte dans `recit-train.js`) : validé par Stéphane, publié le 02/01/2027. Accord de Line donné le 01/01/2027 (dit par Stéphane). Toujours rien sur les personnes vivantes. Notes dans `recherches/line.md`

#### Décès de 1865 à La Désirade

Lu le 01/01/2027, registre Geneanet 363781 : vues 8, 9, 14, 74, 77, 78, 83, 108 à 111. Deux cahiers : n° 1 à 51, puis n° 1 à 251 à partir du 24 novembre. Aucun acte lu ne dit la cause de la mort.

Source nouvelle : Gilbert Cuzent, *Épidémie de la Guadeloupe (1865-1866)*, 1867, pages 75 à 79 (https://wellcomecollection.org/works/w5wv5bed/items?canvas=87). Son texte date le début du 17 novembre, son tableau du 18. Page 75 aussi : le brigadier de gendarmerie Lejeune, et quatre cases brûlées faute de bras. Récompenses de l’épidémie (Annuaire de 1869) : six médailles à La Désirade, dont sœur Élise Brière, de Saint-Paul de Chartres (https://famillesdeladesirade.over-blog.com/2024/05/medailles-et-mentions-honorables-accordees-par-suite-de-l-epidemie-cholerique-de-1865-1866.html).

Reporté dans `famille.json` et `fratries.json` le 01/01/2027 : Jean Baptiste Poullin (n° 27), Léo Poullin (n° 32), Médard Robin (n° 130), Jean Zéphir Lezeau (n° 146), Marie Joseph Fayette (n° 164). Ce dernier acte nomme son père **Gabriel** Fayette au lieu de Guillaume : noté comme piste dans sa fiche.

Enfants morts jeunes : pas de graphique pour l'instant, trop peu de fratries complètes (20 sur 104, et 8 sur 58 côté Line). Pas de durée de vie moyenne des ancêtres : elle serait trompeuse, car tous ont vécu assez longtemps pour avoir un enfant.

#### Roman graphique (demandé par Stéphane le 02/01/2027)

Le récit prend la forme de planches peintes, pour les douze chapitres. 1739 : validé par Stéphane, publié le 02/01/2027. Les onze autres ont été faits d'un coup, à sa demande, sans changer les faits : validés et publiés le 02/01/2027 ; 1848 raconte en plus Julie Natendal et ses quatre enfants, en piste. Captures et vidéo montrées avant chaque publication.

- Cases de tailles variées (`planche` dans `js/recit-peintures.js`), une ou deux phrases par cartouche, arrondis et police du site. Un chapitre s'ouvre avec `debutPeint`, sur la scène `ouv`.
- Anciennes peintures : quand elles montrent des personnes, tout le texte va en haut (`haut`) : en bas, il les cacherait sur téléphone. Le reste va dans une case unie. Une figure étroite se met à côté de son texte (`section.large.acote`).
- Bulles : seulement les mots lus dans un acte, jamais de dialogue inventé.
- **Nouvelles images (retour de Stéphane du 02/01/2027)** : les silhouettes noires de dos ne lui plaisent pas. Il veut de vrais personnages de face, des objets qu'on reconnaît, une parallaxe plus forte, dans l'esprit de l'intro de Divinity: Original Sin 2 (peinture numérique, clair-obscur, sans copier ce jeu). 1848 : les treize scènes refaites, validées par Stéphane et publiées le 02/01/2027. 1865 : treize scènes refaites (`s1865.py`, `js/scenes-1865.js`), validées et publiées le 02/01/2027. 1794 : neuf scènes refaites (`s1794.py`, `js/scenes-1794.js`), et décors de La Désirade et de Pointe-à-Pitre refaits en 1848 et 1865 d’après `outils/images/lieux.md` : validés et publiés le 02/01/2027. 1754 : huit scènes refaites (`s1754.py`, `js/scenes-1754.js`), validées et publiées le 02/01/2027. 1664 : onze scènes (`s1664.py`, `js/scenes-1664.js`), publiées le 02/01/2027. Les sept autres chapitres restent en silhouettes, à refaire un par un avec son accord.
- **Images les plus factuelles possible** (demandé par Stéphane) : avant de peindre, relever dans les actes qui est là et son âge, et chercher une source de l'époque pour les vêtements et les lieux. Rien d'inventé qui passe pour un fait : si on ne sait rien d'une personne nommée, la laisser floue ou hors cadre. Chaque scène dit dans ses sources ce qui vient des documents et ce qui est imaginé (`vrai`). Pas de visage inventé pour les proches que la famille a connus (1944).
- **Chaque élément à sa place, dans chaque image** (demandé par Stéphane le 02/01/2027, systématique) : plantes, cases, relief, bateaux, objets et vêtements doivent être ceux du lieu et de l’époque. Avant de peindre, lire la fiche du lieu dans `outils/images/lieux.md`, ou la créer avec ses sources. Après, contrôler l’image élément par élément avant de la garder.
- **Couleur de peau** (précisé par Stéphane le 02/01/2027) : les personnes esclaves sont peintes noires. Pour les autres, se fier aux actes, sinon à la lignée, et dire dans `vrai` que c’est déduit. Lignée inconnue : visages variés, ou personne laissée floue. Pour La Désirade, le recensement de 1796 donne la couleur de chacun : voir `recherches/desirade.md`.
- Images faites avec Comfy Desktop sur le PC de Stéphane (modèle Z-Image Turbo, 1344 x 1008), chaque groupe seul sur fond gris uni, puis `outils/images/detourer.py` et un fichier de scènes (`s1848.py`), qui donne les listes à mettre dans `js/scenes-1848.js`, lues par le chapitre (`calques`). Le texte se pose en bas, jamais sur un visage.
- Costumes de l'époque (tricorne au XVIIIe siècle, chapeau de paille dans les années 1860). Guadeloupe, esclaves et nouveaux libres : Félix Longin, *Voyage à la Guadeloupe*, 1848, p. 224-225 (Wikisource).
- Les nouveaux libres des Abymes de l'automne 1848 passent devant Jean Baptiste Zénon, deuxième adjoint (signature lue en 1E36_001, vue 89). Rien trouvé sur lui, ni son origine ni son âge.
- Sources repliées sous chaque planche. Sur grand écran, la fiche s'efface pendant la lecture et se pose par-dessus quand on touche un prénom.
- Peintures : `outils/peintures/` (Python, numpy, opencv, pillow), plans séparés en `.webp` pour l'effet de profondeur. Décors et costumes dans `decors.py`, un fichier de scènes par chapitre (`c1848.py`) : `cd images/1848 && PYTHONPATH=../../outils/peintures python3 ../../outils/peintures/c1848.py ouv mairie`. Dessins originaux, aucune image reprise ailleurs.
- Esclavage, guerre et déportation : rien de violent à l'image, des lieux vides ou des silhouettes de dos.
- Tests : `tests/planches.py`.

Les fiches renvoient au chapitre qui parle de la personne : bouton « Dans le récit », trouvé d'après les noms cliquables du texte (`chapitresDe` dans `recit.js`).

### Étape 5 : version à imprimer

Un livret par famille, lisible en noir et blanc : couverture, éventail, ancêtres par génération avec leurs sources, puis les histoires à la suite (une page par ancêtre en ferait plus de 100). Le PDF vient de l'impression du navigateur, sans librairie. Boutons dans la vue Liste. Reste à faire : y ajouter le récit.
