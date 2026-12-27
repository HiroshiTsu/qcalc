# fix/engine-final-231 と fix/last-3-231：最後の `.so` と、決めた 2 つ（2.3.1、D-197）

- 担当：QCalc実装3。基点：feature/names-231 の d57eb4a9。e0e80e8a を取り込み済み。

| `.so` | 大きさ | 中身 | 枝 |
|---|---|---|---|
| 1391cda1 | 13,500,432 バイト | LM-1 ＋ RV-2 ＋ RV-1 | fix/engine-final-231（合流済み） |
| **805d8bec** | 13,503,632 バイト | 上の全部 ＋ グレイの直し | fix/last-3-231 |

libqalculate のパッチは limits だけが変わった（RV-2。review-7-231-lm1.diff のとおり）。グレイの直しは bridge だけ。

## 1. 直した物

### MX-1（中、原因の種類：主 S）教科書入力の 1½ を、知らせなしで 0.5 と読む

1. 発生原因：`1\frac12` を 1 × 1/2 と計算し、何も言わない。LaTeX の式を貼った時も同じ。
2. 根本原因：「並べて書いた物は掛け算」の決まりを、帯分数の書き方にも当てていた。ふつうの欄の `1 1/2` は聞いて止まるが、教科書入力は別の口で、その決まりを通らない。
3. 見つからなかった理由：教科書入力の試験は、欄の文と値が合うかだけを見ていた。人がどう読むかは見ていなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) 読み方は変えない（決定）。欄の文を `1 (1/2)` と空白つきにし、`1(1/2)` とかっこを付けて打った物と分ける。(b) 整数のすぐ後に、1 より小さい分数がある時、「1 × 1/2 と読みました（帯分数は 1 + 1/2）」と 1 行出す（core の asks.ts notices）。入力中、＝ の後、履歴の行に出る。計算メモ（表）も同じ関数を使うが、画面では見ていない（未確認）。(c) 下の試験。
6. 横展開：貼り付けた LaTeX、定義（`v := 1\frac12`）、where の値、単位つき（`2\frac12 km`）、べき。`3\frac54`（1 より大きい分数）、`x\frac12`、`1.5\frac12`、`1·½` では出さない。
7. 再発防止試験：asks.test.ts AS-D197、test-last3-231.js の LT01・LT02（10 言語、360 px）。直す前は不合格。mathlive210 の ML04 は、知らせが出ることも見るように直した。
8. 効果確認：本物の画面（PC 用のエンジン）。実機は未実施。
9. 残存リスク：知らせを読まない人には、0.5 のまま伝わる。

### GY-1（低、原因の種類：主 E）速さの 2 乗が Gy になる

1. 発生原因：`(5 m/s)²` = 25 Gy、`4186 J/(kg °C) × 5 K` = 20.93 kGy、`5 J/kg` = 5 Gy。値は正しい。
2. 根本原因：libqalculate は、答えを次元の同じ SI の組み立て単位にまとめる。m²/s² と J/kg はグレイと同じ次元。
3. 見つからなかった理由：試験は値だけを比べ、単位の選び方を見ていなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) 式に線量（Gy・Sv・rem・rad）がなければ、Gy を m²/s² か J/kg に戻す。J・W・cal などが入っていれば J/kg（1,000 から kJ/kg、100 万から MJ/kg）、なければ m²/s²。ans・変数・自分の関数の中も見る。(b) 「to Gy」と、線量を打った式は今までどおり。(c) 下の試験。
6. 横展開：行列、where、定義、方程式の答え、`(5 m/s)⁴`（625 m⁴/s⁴）、「いつも正確」、SI の設定、起動し直した後の ans。画面で直すとこれらが漏れるので、bridge で直した。
7. 再発防止試験：tests/engine/dose-unasked.cjs（44。前のエンジンでは 32 が不合格）、test-last3-231.js の LT03。accepted.tsv は 6 行を読んで直した（全部がこの直しの物）。
8. 効果確認：805d8bec を qemu で。実機は未実施。
9. 残存リスク：`1/(5 m/s)²` は「40 g/J」のまま（同じ型。放射線の単位ではないので、今回は変えていない）。

## 2. 流した試験

| 試験 | 1391cda1 | 805d8bec |
|---|---|---|
| **20 万桁の 18 式を、2.3.0（28dbfcef）と比べる**（whole-words-digits.cjs --against） | 違い 0 | 違い 0 |
| limits.py（値の分かる 75 ＋ でたらめ 300） | 誤り 0 | 誤り 0 |
| ほかのエンジンの試験（steps、whole-words、error-keeps-nothing、ans-given-back、ans-in-itself、great-answers、listed-units、engine-fixes、engine-defs、no-end、powers、integrals、complex、factgcd、large、solutions、sici、builtin、cancel、20 万桁の whole_words、accepted、dose-unasked は 805d8bec だけ） | 全部合格 | 全部合格 |
| サニタイザー（ASan・UBSan：limits、tests/sanitize/run.sh。805d8bec は dose-unasked・error-keeps-nothing も） | 報告 0 | 報告 0 |

fix/last-3-231 の画面と core：npm test 651、ratchet・parts、check.yml の refactor・review6・core/tools の段（ratchet-guard と mutate を除く）、読みの試験（tree-oracle の textbook 4,000・unit 4,000、manual-answers、still-read、engine-read など）、画面の試験 28 本（教科書入力、単位、知らせ）が合格。画面の試験は PC 用のエンジンで流した。

- since-230.cjs（2.3.0 と比べる）は、一覧にない違いが 441。AN-1（`arcsin(0.5) + 30°` など）の物は 1 つずつ読み、全部、意図した変更だった。残りは試験の文が増えた物と、ほかの枝の変更で、読み終えていない。一覧は直していない。
- 終わっていない：against-old.cjs（2.2.0 と比べる。手元のメモリー不足で止まった）、modeslook230（途中で止めた）。
- 流していない：全体試験、実機、AAB、ratchet-guard（200 秒で終わらない）、mutate の全部（新しい行だけ、手元で変異を作って全部落ちた）。
