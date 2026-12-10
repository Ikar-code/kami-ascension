# KAMI: Ascension

Un god game de croissance dans un village japonais féodal, en encre noir et blanc avec un accent vermillon. Le joueur est un dieu local : il gagne la foi des villageois en jouant des cartes qui bénissent, protègent ou punissent.

Le document de conception complet est dans [`docs/`](docs/Document_de_conception_KAMI_Ascension.docx).

## Où en est le projet

| Étape | Contenu | État |
|-------|---------|------|
| 0 | Maquette visuelle en HTML et CSS | **faite** (dossier `maquette/`) |
| 1 | Boucle de base : village, 10 villageois, croyance par seconde, 3 cartes de bénédiction | à faire |
| 2 | Bandits, cartes de protection et de châtiment, grades | à faire |
| 3 | Yokai, transfert de foi, zones bleu glacé | à faire |
| 4 | Palier Vallée, bête sacrée, villages ennemis, guerres saintes | à faire |
| 5 | Kami rival, temple bouddhiste, deuxième et troisième bêtes, palier Archipel | à faire |

## Voir la maquette

Aucune installation : ouvre `maquette/index.html` dans un navigateur. Pour la mettre en ligne, active GitHub Pages sur la branche `main` (dossier racine) : la page d'accueil redirige vers la maquette.

| Page | Contenu |
|------|---------|
| `index.html` | Menu principal, avec l'affiche |
| `jeu.html` | Écran de jeu : village, interface, main de 3 cartes jouable. Boutons *Hameau / Vallée* pour comparer deux paliers. Vitesse ×10 et ×60 pour voir la croyance monter |
| `cartes.html` | Les 8 cartes de départ, leurs 3 états, l'anatomie d'une carte, les 5 bêtes sacrées |
| `palier.html` | Écran de choix d'une carte parmi 3, et de choix d'une bête sacrée |
| `charte.html` | Couleurs, typographie, géométrie sacrée, règles de style |

## Structure

```
maquette/
  css/      kami.css (palette, cartes, boutons), jeu.css, menu.css, pages.css
  js/       cartes-data.js (les cartes et leurs illustrations), cartes.js, scene.js (village en SVG), jeu.js, fx.js
  assets/   affiche.jpg, polices (licence OFL)
docs/       document de conception
```

Les cartes sont décrites dans `maquette/js/cartes-data.js` : pour changer un coût ou un texte, c'est le seul fichier à modifier.

## Limites de la maquette

Ce n'est pas le moteur du jeu. La simulation de `jeu.js` sert seulement à sentir le rythme : croyance par seconde (formule du document), cartes jouables, trop chères ou en recharge. Les effets des cartes ne modifient pas encore les villageois.
