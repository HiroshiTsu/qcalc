# fr：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc – Calculatrice graphique | 30 / 30 |
| 短い説明 A | Calculatrice scientifique pas à pas, courbes, jusqu’à 200 000 chiffres (Pro) | 76 / 80 |
| 短い説明 B | Calculatrice scientifique pas à pas pour les cours, le travail et la maison | 75 / 80 |
| 短い説明 C | Calculatrice scientifique pas à pas : courbes, binaire et sous-réseaux IP | 73 / 80 |
| 説明 | 下 | 3981 / 4000 |

## 説明

```
QCalc est une calculatrice scientifique pour les études, le travail et le quotidien. Elle détaille pas à pas fractions, équations, dérivées et intégrales, trace des courbes et convertit unités et monnaies. Jusqu’à 200 000 chiffres (plus de 1 000 avec QCalc Pro), hors ligne et sans publicité.

■ Pour les cours
• Fractions exactes : 1/3 + 1/4 = 7/12, avec les étapes
• Racines et trigonométrie sans arrondi : √8 + √18 = 5√2, sin 30° = 1/2
• Équations : x² − 5x + 6 = 0 donne x = 2 et x = 3
• Dérivées et intégrales : la dérivée de x³ est 3x² ; l’intégrale de x² de 0 à 3 est 9
• 46 formules de physique et exercices avec indices

■ Pour le travail
• Ajoutez la TVA : 850 + 20% = 1020. Chaque résultat a un numéro : tapez #1 × 12 pour repartir du premier
• Heures travaillées, prêts avec échéancier, seuil de rentabilité et statistiques avec régression
• Corrigez une ligne : celles qui l’utilisent sont recalculées

■ Pour l’informatique
• Sous-réseaux : découpez 10.20.0.0/22 pour 400, 200, 50 et 2 machines
• Disponibilité de 99,95% : au plus 4 h 22 min 48 s d’arrêt par an
• Binaire, hexadécimal, opérations sur les bits, virgule flottante : 0,1 vaut 0x3DCCCCCD sur 32 bits
• 27 outils : tables de vérité, expressions régulières, algorithmes animés…

■ Jusqu’à 200 000 chiffres
• √2 ou π : gratuit jusqu’à 1 000 chiffres ; de 1 000 à 200 000 avec QCalc Pro

■ Pour tous les jours
• Remises : 80 − 25% = 60
• Partage de l’addition, prix à l’unité, dates, âges et épargne
• Convertisseur d’unités : 27 pouces font 68,58 cm
• Convertisseur de monnaies : euro, dollar, livre, etc.
• Mode Simple, à vingt grandes touches

■ Fonctions
• Puissances, racines, logarithmes, trigonométrie (degrés ou radians), nombres complexes
• Algèbre et analyse : systèmes d’équations, limites, sommes, équations différentielles, matrices jusqu’à 30 × 30, déterminants et vecteurs
• Courbes de fonctions en 2D : zéros, tangentes, maximums et minimums, aire sous la courbe
• Géométrie : aire, volume et poids des figures
• Historique façon tableur : recherchez, épinglez, annotez, additionnez
• Distances et hauteurs mesurées avec la caméra (AR, avec ARCore)
• Thème clair ou sombre et widget ; appli et manuel en 10 langues

■ QCalc Pro
Un achat unique ajoute : courbes en 3D, plans et modèles CAO (DXF, SVG, STL, OBJ, PLY, STEP et IGES), jusqu’à 200 000 chiffres (1 000 gratuits), RPN, thèmes de couleurs, export de l’historique, tableaux CSV, autres notes de calcul et leur mode tableau, courbes de régression, marge et taille de position (actions), vos formules de physique, exercices à imprimer, fonds de cuve, solides à partir d’un profil, fichiers STL, GIF animés, mesure AR des sols et des boîtes, plus de 10 lignes à la fois dans les outils d’informatique et les fonctions Pro des futures versions. Les courbes en 3D et l’outil CAO s’essaient une fois. Pas d’abonnement ; tout le reste est gratuit.

■ Confidentialité
QCalc ne collecte aucune donnée et n’envoie rien au développeur. Internet ne sert qu’à mettre à jour les taux de change ; Google Play gère l’achat de Pro. Seule la mesure AR fait appel aux Services Google Play pour la RA, qui traitent des données selon les règles de confidentialité de Google.

■ Open source
QCalc est un logiciel libre sous GNU GPL version 2 ou ultérieure. Code source : https://github.com/HiroshiTsu/qcalc
Il calcule avec libqalculate, le moteur de Qalculate!, de Hanna Knutsson et d’autres (https://qalculate.github.io/) ; une partie du calcul symbolique utilise Giac (GNU GPL 3 ou ultérieure). Ce n’est pas une appli officielle de Qalculate! ; son auteur n’a pas de lien avec ses développeurs. Les fichiers STEP et IGES sont lus avec occt-import-js et Open CASCADE Technology (GNU LGPL 2.1).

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

## 12-27 の書き足し（IT・20 万桁・自然な言い方）

- **短い説明 A を替えた（D-206）**：「途中の式つきの関数電卓、グラフ、最大 20 万桁（Pro）」。C（D-202）：「途中の式つきの関数電卓：グラフ、2 進、IP のサブネット」。
- 足した段：「IT エンジニアに」（サブネット 10.20.0.0/22、稼働率 99.95 %、0.1 = 0x3DCCCCCD、道具 27 個）、「最大 20 万桁」（1000 桁まで無料、超えると QCalc Pro）。最初の段落と QCalc Pro の段にも 20 万桁。
- 言い方の直し（D-205）：「分数を解く」→ 計算する、番号の行、履歴の行、Pro の段の始め、「動く GIF」→ GIF アニメーションなど。
- 上限 4000 字のため外した物：タンクの容量、時速 60 マイル、学校の段の長い文、ライセンスの案内の 1 文、図形の絵など。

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
| `#1 × 12` | #12 = 7 |
