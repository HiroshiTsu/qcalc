# it：Google Play の文（案、2026-12-26、D-193、QCalc実装2）

| 欄 | 文 | 文字数 |
|---|---|---|
| アプリ名（今のまま） | QCalc Calcolatrice scientifica | 30 / 30 |
| 短い説明 A | Calcolatrice scientifica passo passo, con grafici e fino a 200.000 cifre (Pro) | 78 / 80 |
| 短い説明 B | Calcolatrice scientifica passo passo per scuola, lavoro e casa. Senza internet | 78 / 80 |
| 短い説明 C | Calcolatrice scientifica passo passo, con binario, esadecimale e sottoreti IP | 77 / 80 |
| 説明 | 下 | 3995 / 4000 |

## 説明

```
QCalc è una calcolatrice scientifica per lo studio, il lavoro e i conti di ogni giorno. Svolge passo passo frazioni, equazioni, derivate e integrali, disegna grafici e converte unità e valute. Calcola fino a 200.000 cifre (QCalc Pro). Funziona senza internet e senza pubblicità.

■ Per la scuola e l’università
• Frazioni esatte: 1/3 + 1/4 = 7/12, con i passaggi
• Radici e trigonometria senza arrotondare: √8 + √18 = 5√2, sin 30° = 1/2
• Equazioni: x² − 5x + 6 = 0 dà x = 2 e x = 3
• Derivate e integrali: la derivata di x³ è 3x²; l’integrale di x² da 0 a 3 è 9
• 46 formule di fisica ed esercizi con suggerimenti
Per le medie, le superiori e l’università.

■ Per il lavoro
• Aggiungi l’IVA: 850 + 22% = 1037. Ogni risultato ha un numero: scrivi #1 × 12 per continuare dal primo
• Ore lavorate, prestiti con il piano delle rate, punto di pareggio e statistica con regressione
• Correggi una riga della cronologia e quelle che ne dipendono vengono ricalcolate

■ Per chi lavora nell’IT
• Sottoreti: dividi 10.20.0.0/22 per 400, 200, 50 e 2 host, con gli intervalli di indirizzi
• Disponibilità del 99,95%: al massimo 4 h 22 min 48 s di fermo all’anno
• Binario, esadecimale, operazioni sui bit e virgola mobile: 0,1 è 0x3DCCCCCD a 32 bit
• 27 strumenti: tabelle di verità, espressioni regolari, algoritmi animati e altro

■ Fino a 200.000 cifre
• √2 o π con le cifre che vuoi: fino a 1.000 gratis, fino a 200.000 con QCalc Pro

■ Per tutti i giorni
• Sconti: 80 − 25% = 60
• Dividi il conto, confronta i prezzi unitari e calcola date, età e risparmi
• Convertitore di unità: 27 pollici sono 68,58 cm
• Convertitore di valute: euro, dollaro, sterlina, franco svizzero e altre
• Modalità Semplice, con soli 20 tasti grandi

■ Funzioni
• Potenze, radici, logaritmi, trigonometria in gradi o radianti, fattoriali e numeri complessi
• Algebra e analisi: sistemi di equazioni, limiti, sommatorie, equazioni differenziali, matrici fino a 30 × 30, determinanti e vettori
• Grafici di funzioni in 2D: zeri, tangenti, massimi e minimi, area sotto la curva
• Geometria: area, volume e peso delle figure, con formule
• Cronologia come un foglio di calcolo: cerca, fissa, annota e somma le righe
• Misura distanze e altezze con la fotocamera (AR, con ARCore)
• Tema chiaro o scuro e widget; app e manuale in 10 lingue

■ QCalc Pro
Un acquisto unico aggiunge: grafici 3D, disegni e modelli CAD (DXF, SVG, STL, OBJ, PLY, STEP e IGES), calcoli fino a 200.000 cifre, RPN, temi di colore, esportazione della cronologia, tabelle CSV, altre note di calcolo e la loro modalità tabella, curve di regressione, margine e dimensione della posizione per le azioni, le tue formule di fisica, esercizi da stampare, fondi dei serbatoi, solidi da un profilo, file STL, GIF animate, misurazione AR di pavimenti e scatole, più di 10 righe alla volta negli strumenti di informatica e le funzioni Pro delle versioni future. I grafici 3D e lo strumento CAD si possono provare una volta. Nessun abbonamento; tutto il resto è gratis.

■ Privacy
QCalc non raccoglie dati e non invia nulla allo sviluppatore. Internet serve solo ad aggiornare i tassi di cambio; l’acquisto di QCalc Pro è gestito da Google Play. Solo se usi la misura AR, Google Play Services per AR tratta dati secondo le Norme sulla privacy di Google.

■ Open source
QCalc è software libero con licenza GNU GPL versione 2 o successiva. Codice sorgente: https://github.com/HiroshiTsu/qcalc
Calcola con libqalculate, il motore di Qalculate!, di Hanna Knutsson e altri (https://qalculate.github.io/); parte del calcolo simbolico usa Giac (GNU GPL 3 o successiva). QCalc non è un’app ufficiale di Qalculate! e il suo autore non ha legami con i suoi sviluppatori. I file STEP e IGES si leggono con occt-import-js e Open CASCADE Technology (GNU LGPL 2.1).

■ Requisiti
Android 7.0 o successivo, ARM a 64 bit (arm64).

I risultati sono indicativi: non usarli per commercio, certificazioni, progetti, costruzioni o tasse. Verifica le cose importanti con un metodo ufficiale.
```

## 短い説明

案 A（D-195 で決定）：「関数電卓：分数と方程式を途中の式つきで、グラフと単位」。

## 検索の言葉

calcolatrice scientifica、passo passo、frazioni、equazioni、derivate、integrali、grafici、convertitore di unità / valute、compiti。

## 日本語訳（元の文と違う所）

構成と意味は es-419 と同じ。IVA 22 %（850 + 22% = 1037）、27 インチ = 68,58 cm、通貨はユーロから。
Pro・プライバシー・オープンソース・必要な端末・注意の文は、どの言語も同じ意味。

## 12-27 の書き足し（IT・20 万桁・自然な言い方）

- **短い説明 A を替えた（D-206）**：「途中の式つきの関数電卓、グラフ、最大 20 万桁（Pro）」。C（D-202）：「途中の式つきの関数電卓：2 進、16 進、IP のサブネット」。
- 足した段：「IT エンジニアに」（サブネット 10.20.0.0/22、稼働率 99.95 %、0.1 = 0x3DCCCCCD、道具 27 個）、「最大 20 万桁」（1000 桁まで無料、超えると QCalc Pro）。最初の段落と QCalc Pro の段にも 20 万桁。
- 言い方の直し（D-205）：「分数を解く」→ 計算する、番号の行、履歴の行、Pro の段の始め、「動く GIF」→ GIF アニメーションなど。
- 上限 4000 字のため外した物：タンクの容量、時速 60 マイル、学校の段の長い文、ライセンスの案内の 1 文、図形の絵など。

## 例の答え（2.3.0、730dbd4f に打った）

| 打った式 | 画面の答え |
|---|---|
| `1/3 + 1/4` | ✓ #1 registrata = 12 7  uguale 7 fratto 12 ≈ 0,583 333 333 333 333 |
| `sqrt(8) + sqrt(18)` | #2 =5× 2  uguale 5 per radice quadrata di 2 ≈ 7,071 067 811 865 48 |
| `sin(30°)` | #3 = 2 1  =0,5 uguale 1 fratto 2 uguale 0,5 |
| `solve(x^2 - 5x + 6 = 0)` | #4 = [3 2] |
| `diff(x^3)` | #5 =3x 2 uguale 3 x al quadrato |
| `integrate(x^2; 0; 3)` | #6 = 9 |
| `850 + 22%` | #7 = 1037 |
| `80 - 25%` | #8 = 60 |
| `27 in to cm` | #9 = 68,58 cm lunghezza · SI: 0,6858 m |
| `#1 × 12` | #12 = 7 |
