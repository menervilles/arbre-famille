# Arbre de famille : reprise du travail

Arbres généalogiques de Stéphane (Menerville, Saint-Auret, Guadeloupe) et de Line (Castera).
Site : https://menervilles.github.io/arbre-famille/ (GitHub Pages, branche `main`).
Le format des données et le rôle de chaque module sont décrits dans `README.md`.

## Règles

- Répondre en français, simple et court, en tutoyant.
- **Dépôt public.** Personnes vivantes : prénom(s) et initiale du nom, sans date, lieu ni histoire (`masque: true`). Jamais d'adresse e-mail, de téléphone ni de pièce d'identité. Ne rien écrire ici qui soit privé.
- Une personne par tuile, prénoms officiels complets.
- Chaque fiche a ses sources, officielles le plus possible. Ce qui n'est pas prouvé est marqué comme piste (`hypothese`, ou `"piste": true` dans une histoire).
- Pour chaque ancêtre ajouté, chercher d'office des histoires et anecdotes sourcées (presse, registres, études). Ne jamais en inventer.
- Site lisible par la famille sans compte, style Material 3 Expressive, clair et sombre, ordinateur et téléphone. Sans librairie ni étape de build.
- Textes du site en français, apostrophe typographique ’.
- Un acte prouve ce qu'il dit, pas plus. L'acte de mariage d'un enfant cite ses parents : ce n'est pas leur mariage.

## Modifier et publier

1. `git pull`
2. Modifier `famille.json` (indentation de 2, UTF-8, retour à la ligne final). En Python : `json.dumps(d, ensure_ascii=False, indent=2) + '\n'`.
3. `node alleger.mjs`, qui refait `arbre.json`. Nouveau lieu : compléter `lieux.json`.
4. `python3 tests/tout.py` : tout doit être « ok ». Code modifié : `npm run verifier` (types) et `npm run formater`. Un seul contrôle : `python3 tests/tout.py donnees` (rapide, sans navigateur). Il faut `playwright` pour Python et Chrome (variable `CHROME` s'il n'est pas trouvé).
5. Commit, push sur `main`, puis attendre la fin du déploiement dans les Actions GitHub.

Pièges connus :
- `js/preuve.js` sert à la page **et** à `alleger.mjs` (Node) : ne jamais y toucher au document.
- Nouveau module dans `js/` : s'il sert au premier affichage, l'ajouter aux `modulepreload` d'`index.html` (contrôlé par `tests/donnees.py`). Sinon, le charger à la demande (`js/differe.js`), et ne jamais l'importer avec un `import` classique depuis un module du départ.
- Un module ne fait rien à l'import : il exporte une fonction `initialiser…`, appelée par `js/main.js` une fois l'arbre chargé, ou par `js/differe.js`.
- Le style de base et de l'en-tête est dans `index.html`, pour que la page s'affiche sans attendre `style.css`, chargé juste après l'en-tête.
- GitHub Pages garde les fichiers 10 minutes en cache : après une publication, recharger sans cache avant de conclure à un bug.
- La liste des lieux (`#cl`) change de place entre la carte et le panneau de droite : `actualiserPanneau()` doit passer avant toute mesure de la carte.

## État des recherches

Le site liste lui-même ce qui manque : vue Liste, « Ce qu'il reste à trouver » et « Sans acte pour l'instant ».

Fait : La Désirade de 1804 à 1878 et de 1889 à 1900 (frères et sœurs) ; Bretagne relue ; Angers ; une grande partie de Beautiran ; Portets (1702, 1715, 1718).

### Actes à chercher

| Acte | Où | Remarque |
|---|---|---|
| Mariage Jean Baptiste Fayette × Marie Cheze, 12/02/1731 | Vollore (AD 63) | |
| Mariage Antoine Fayette × Louise Béal, 17/01/1765 | Olmet (AD 63) | |
| Baptême Guillaume Fayette, 01/12/1765 | Courpière (AD 63) | |
| Sépulture Antoine Fayette, 28/08/1791 | Courpière (AD 63) | |
| Baptême Antoine Fayette, vers 1732 | Vollore ou environs (AD 63) | |
| Baptême Marie Magdeleine Elisabeth Gollin, 1747 à 1756 | La Désirade ou Saint-François (ANOM) | mariée en 1769, naissance « vers 1755 » douteuse |
| Baptême Marie Françoise Devarieux, 1755 à 1766 | La Désirade ou Saint-François (ANOM) | mariée en 1778, naissance « vers 1766 » douteuse |
| Baptêmes Marie Madelaine Fauchon (1705-1715) et Anne Roussel (1700-1708) | paroisses inconnues | peu de chances |

Déjà cherchés sans succès : sépulture de François Ricou (27/08/1768, Angers) ; mariage Jean Sentourens × Marguerite Videau, vers 1714 ; mariage Bernard Bernard × Marie Grégoire, Beautiran, 1690 (l'année manque dans le registre en ligne, la date vient d'un arbre).

Autres pistes : listes de passagers de Bordeaux, pour comprendre les départs vers la Guadeloupe (Bernard Saint-Auret, Pierre Bernard, Pierre Martineau, Jean Baptiste Robert). Aucun document n'explique encore ces départs.

### Cas difficiles : prévenir Stéphane

Il veut être prévenu pour passer sur un modèle plus puissant quand un acte reste illisible ou que des indices se contredisent. S'arrêter, décrire le point qui bloque, donner la cote et la vue. Cas connu :

- **Filiation de Bernard Saint-Auret.** Son acte de mariage nomme une autre mère, Jeanne Daman. Jean « St Orens », baptisé à Portets le 09/02/1702, aurait eu 13 ans en 1715, à la naissance d'Élisabeth Sentourens.
  - Sépulture d'Antoine Sentorens, Beautiran, 31/12/1721 (1 Mi EC 211-R3, vue 85) : mère nommée Marguerite Baillargeau, pas Videau. À son baptême (04/12/1721, vue 83), nom de la mère illisible ; parrain : Jean Sentorens, son grand-père, tailleur d'habits à Portets. Erreur du vicaire ou deuxième couple : non tranché.
  - Le Jean mort à Beautiran le 11/06/1763 avait environ 60 ans selon l'étude de David Quénéhervé, donc né vers 1703 : âge faux, ou autre Jean.
  - Même registre, vues 86 à 120 (janvier 1722 à juillet 1725) parcourues rapidement : aucun autre baptême Sentorens vu avant celui de Bernard. Haut de la vue 86 illisible.
  - Reste à lire : vues 121 à 176 (1725-1731). Un enfant Sentorens × Baillargeau né à moins de neuf mois d'un enfant Videau prouverait deux couples.

## Prochaines étapes

1. Frères et sœurs (`fratries.json`, voir `README.md`). L'affichage est fait. Reste à chercher les familles, une zone par conversation : La Désirade (19e siècle fait ; restent 1879 à 1888 et 1754 à 1803, méthode et relevé dans `recherches/desirade.md`), puis Saint-François et le reste de la Guadeloupe, puis côté Line Savigny, Bordeaux, le Tarn-et-Garonne et Castres, enfin Angers et Beautiran. Relever aussi parrains, marraines et témoins utiles. Les familles faites ont `recherche.complete` à `true`.
2. Actes de la liste ci-dessus.
