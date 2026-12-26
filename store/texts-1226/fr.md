# fr：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc – Calculatrice graphique | 30 / 30 |
| 短い説明 A | Calculatrice scientifique : fractions et équations pas à pas, courbes, unités | 77 / 80 |
| 短い説明 B | Calculatrice scientifique pas à pas pour les cours, le travail et la maison | 75 / 80 |
| 説明 | 下 | 3996 / 4000 |

## 説明

```
QCalc est une calculatrice scientifique pour les études, le travail et les calculs de tous les jours. Elle résout fractions, équations, dérivées et intégrales pas à pas, trace des courbes et convertit unités et monnaies. Les calculs fonctionnent hors ligne, sans publicité.

■ Pour les cours
• Fractions exactes : 1/3 + 1/4 = 7/12, avec les étapes
• Racines et trigonométrie sans arrondi : √8 + √18 = 5√2, sin 30° = 1/2
• Équations : x² − 5x + 6 = 0 donne x = 2 et x = 3
• Dérivées et intégrales : la dérivée de x³ est 3x² ; l’intégrale de x² de 0 à 3 est 9
• 46 formules de physique et exercices sur trois niveaux, avec indices
Du collège aux études d’ingénieur, pour vérifier ses devoirs et comprendre chaque étape.

■ Pour le travail
• Ajoutez la TVA : 850 + 20% = 1020. Chaque résultat a un numéro : tapez #1 × 12 pour repartir du premier
• Volume d’une cuve (diamètre 1,2 m, hauteur 1,5 m) : ≈ 1696,46 L
• Heures travaillées, prêts avec échéancier, seuil de rentabilité et statistiques avec régression
• Corrigez une ligne de l’historique : celles qui en dépendent sont recalculées

■ Pour tous les jours
• Remises : 80 − 25% = 60
• Partage de l’addition, prix à l’unité, dates, âges et épargne
• Convertisseur d’unités : 27 pouces font 68,58 cm ; 60 mph font 96,56064 km/h
• Convertisseur de monnaies : euro, dollar, livre, franc suisse, etc.
• Mode Simple, à vingt grandes touches

■ Tout ce que vous pouvez faire
• Puissances, racines, logarithmes, trigonométrie (degrés ou radians), factorielles, nombres complexes
• Algèbre et analyse : systèmes d’équations, limites, sommes, équations différentielles, matrices jusqu’à 30 × 30, déterminants et vecteurs
• Courbes de fonctions en 2D : zéros, tangentes, maximums et minimums, aire sous la courbe
• Géométrie : aire, volume et poids des figures, avec formules
• Historique façon tableur : recherchez, épinglez, annotez, additionnez
• Informatique pas à pas : binaire et hexadécimal, tables de vérité, tableaux de Karnaugh, sous-réseaux IP, expressions régulières… en 27 outils
• Distances et hauteurs mesurées avec la caméra (AR, téléphones ARCore)
• Jusqu’à 1000 chiffres, thème clair ou sombre, widget
• Appli et manuel en 10 langues

■ QCalc Pro
Un achat unique ajoute : courbes en 3D, plans et modèles CAO (DXF, SVG, STL, OBJ, PLY, STEP et IGES), plus de 1000 chiffres, RPN, thèmes de couleurs, export de l’historique, tableaux CSV, autres notes de calcul et leur mode tableau, courbes de régression, marge et taille de position (actions), vos formules de physique, exercices à imprimer, fonds de cuve, solides à partir d’un profil, fichiers STL, GIF animés, mesure AR des sols et des boîtes, plus de 10 lignes à la fois dans les calculs d’informatique et les fonctions Pro des futures versions. Les courbes en 3D et l’outil CAO s’essaient une fois. Pas d’abonnement ; tout le reste est gratuit.

■ Confidentialité
QCalc ne collecte aucune donnée et n’envoie rien au développeur. Internet ne sert qu’à mettre à jour les taux de change ; Google Play gère l’achat de Pro. Seule la mesure AR fait appel aux Services Google Play pour la RA, qui traitent des données selon les règles de confidentialité de Google.

■ Open source
QCalc est un logiciel libre sous GNU GPL version 2 ou ultérieure. Code source : https://github.com/HiroshiTsu/qcalc
Il calcule avec libqalculate, le moteur de Qalculate!, de Hanna Knutsson et d’autres (https://qalculate.github.io/) ; une partie du calcul symbolique utilise Giac (GNU GPL 3 ou ultérieure). Ce n’est pas une appli officielle de Qalculate! ; son auteur n’a pas de lien avec ses développeurs. Les fichiers STEP et IGES sont lus avec occt-import-js et Open CASCADE Technology (GNU LGPL 2.1). Voir « Licences open source » dans l’appli.

■ Configuration
Android 7.0 ou ultérieur, ARM 64 bits (arm64).

Les résultats sont donnés à titre indicatif : ne les utilisez pas pour le commerce, la certification, la conception, la construction ou les impôts. Vérifiez l’important avec une méthode officielle.
```

## 短い説明

案 A（D-195 で決定）：「関数電卓：分数と方程式を途中の式つきで、曲線（グラフ）、単位」。

## 検索の言葉

calculatrice scientifique（名前は「graphique」なので、短い説明の頭に）、pas à pas、fractions、équations、dérivées、intégrales、courbes、convertisseur d’unités / de monnaies、devoirs。

## 日本語訳（元の文と違う所）

構成と意味は es-419 と同じ。TVA 20 %（850 + 20% = 1020）、27 インチ = 68,58 cm、通貨はユーロから。長くなるので、いくつかの行を短くした（意味は落としていない）。
Pro・プライバシー・オープンソース・必要な端末・注意の文は、どの言語も同じ意味。

## 例の答え（2.3.0、730dbd4f に打った）

| 打った式 | 画面の答え |
|---|---|
| `1/3 + 1/4` | ✓ #1 enregistré = 12 7  égale 7 sur 12 ≈ 0,583 333 333 333 333 |
| `sqrt(8) + sqrt(18)` | #2 =5× 2  égale 5 fois racine carrée de 2 ≈ 7,071 067 811 865 48 |
| `sin(30°)` | #3 = 2 1  =0,5 égale 1 sur 2 égale 0,5 |
| `solve(x^2 - 5x + 6 = 0)` | #4 = [3 2] |
| `diff(x^3)` | #5 =3x 2 égale 3 x au carré |
| `integrate(x^2; 0; 3)` | #6 = 9 |
| `850 + 20%` | #7 = 1020 |
| `80 - 25%` | #8 = 60 |
| `27 in to cm` | #9 = 68,58 cm longueur · SI : 0,6858 m |
| `pi × (0,6 m)^2 × 1,5 m to L` | #10 ≈ 1696,460 032 938 49 L volume · SI : ≈ 1,696 460 033 m³ |
| `60 mph to km/h` | #11 = 96,560 64 km/h vitesse · SI : 26,8224 m/s |
| `#1 × 12` | #12 = 7 |
