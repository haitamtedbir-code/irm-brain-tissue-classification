# Segmentation d'une IRM cérébrale T1

Présentation web du projet 5 : séparer trois tissus du cerveau (LCR, substance grise, substance blanche) par analyse d'histogramme, avec MeVisLab et Python.

![Carte en couleurs des trois tissus, coupe 65](assets/img/carte.png)

## Méthode

1. **Masque :** garder seulement le cerveau (seuil de 40 à 120, puis morphologie).
2. **Histogramme :** choisir deux limites, 40 et 83, pour séparer les trois tissus.
3. **Comparaison :** Otsu multiple et k-moyennes (k = 3).
4. **Évaluation :** volumes, coefficient de Dice et dessin à la main sur une zone de 40 × 40 pixels.

## Volumes obtenus (mL)

| Méthode | LCR | Substance grise | Substance blanche |
| --- | --- | --- | --- |
| Seuils | 54,37 | 838,44 | 544,68 |
| k-moyennes | 169,50 | 632,14 | 636,03 |
| Otsu multiple | 214,44 | 603,33 | 605,42 |

Le LCR est la classe la moins stable : son volume change presque d'un facteur 4 selon la méthode. La vérification manuelle porte sur une seule coupe ; elle mesure un accord, pas une vérité absolue.

Le détail des chiffres est dans [docs/sources.md](docs/sources.md).

## Ouvrir la présentation

**En ligne :** https://haitamtedbir-code.github.io/irm-brain-tissue-classification/

**Hors ligne :** télécharger le dépôt, puis ouvrir `index.html` dans Chrome ou Edge.

| Touche | Action |
| --- | --- |
| → ou espace | Avancer |
| ← | Revenir |
| F | Plein écran |
| P | Vue présentateur |
| G | Vue d'ensemble |
| H | Aide |

Sur un ordinateur peu puissant, ajouter `?lite` à l'adresse pour réduire les effets visuels.

## Auteurs

Haitam Tedbir et Malak Mounir
