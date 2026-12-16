# Les jardins du canal

Ouvrir [la visite WebGPU](https://daamhaam.github.io/hapikara/jardins/Jardins.html) ou [la galerie et les mesures](https://daamhaam.github.io/hapikara/jardins/). La version d’origine est conservée à la racine du site.

## Visite

« Traverser le canal » suit une courbe de 49 mètres pendant 30 secondes. Une commande de déplacement ou de regard rend la main. Les touches 3, 7, 8 et 9 rappellent respectivement le pont, les lotus, la frise et la vue en sens inverse. Les mêmes choix sont dans le menu. Le paramètre rive de l’URL accepte 0 à 3 dans cet ordre, puis 4 pour Ouest, 5 pour Félouque et 6 pour Est. Les réglages lv=0, lv=1 et lv=2 sélectionnent la qualité détaillée, équilibrée et légère.

## Périmètre

Les frises suivent les quais des canaux et de l’anneau extérieur. Les massifs suivent la normale des berges et la pente des rampes. Les abords des escaliers, des ponts et de la porte immergée sont réservés au passage. Les ponts intérieurs utilisent des voussoirs qui épousent leur tablier. Les villas et les bassins reçoivent aussi des fleurs en volume. Le canal du premier pont garde sa composition manuelle. Les palmes, le ciel, les matériaux des quais et les réglages de l’eau sont communs au reste de la visite expérimentale. Le générateur utilise des maillages partagés, avec une version simplifiée et moins de plantes sur mobile. Les images de la galerie servent de références visuelles. La visite reste autonome.

## Reconstruction

Depuis la racine du dépôt avec Node.js 24 et Git disponibles, lancer une première fois `npm ci --prefix source`, puis `node jardins/build.mjs`. Le script extrait le code de base de la révision 298177f dans un dossier temporaire, applique Essai.patch, exécute les contrôles du moteur, compile Jardins.html puis produit Mesure-Jardins.html avec le survol de mesure. Le script requiert un historique contenant cette révision. Les versions originales restent intactes.

Pour modifier les sources dans une copie propre de la révision de base, appliquer `git apply jardins/Essai.patch` depuis la racine. Après modification, régénérer le fichier avec `git diff 298177f -- source > jardins/Essai.patch` et relancer la reconstruction. Conserver les changements de la visite expérimentale dans le dossier jardins.

Le survol de mesure dure 60 secondes et utilise la même trajectoire pour les deux versions à 1 920 × 1 200. Pour comparer les résultats, utiliser le même navigateur et garder l’onglet visible. La traversée guidée de 30 secondes sert à examiner visuellement le canal.
