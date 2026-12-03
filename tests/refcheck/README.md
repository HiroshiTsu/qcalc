# refcheck — QCalc's answers compared with mpmath

**English** | [日本語](#日本語)

The other tests of the engine compare it with itself (Arb with the upstream qalc, results kept from before). This one
compares QCalc's answers with an independent reference, [mpmath](https://mpmath.org/), worked out at a precision well
above QCalc's, so that an error of libqalculate itself is found too. mpmath is used only here, not by the app.

| File | What it is |
| --- | --- |
| `cases.py` | The cases: 420 written by hand (arithmetic, fractions, powers and roots; trigonometry in radians, degrees and gradians; exponentials and logarithms; gamma, zeta, erf, Bessel and other special functions; constants; integrals and sums; units; very large and very small numbers; 50, 120, 300 and 1000 digits; the rules; complex numbers) and 280 random ones from a seed (200 at 15 digits, 50 at 50 digits, 30 in degrees) |
| `refcheck.py` | The comparison, and the run with the engine alone |
| `app-shown.js` | The run through the app's page (Playwright): what the app sends to the engine, its reply, and what the history shows |
| `reviewed.py` | The discrepancies that were looked at, with their category |

## How a case is judged

- Every digit QCalc shows must be right: the shown number may differ from the reference rounded to the same last digit by 1 in that digit at most.
- An approximate answer (≈) with fewer digits than the precision setting must agree with the reference rounded to the precision (QCalc leaves out the zeros at the end). Otherwise it is "fewer digits", which is right only for a constant known to fewer digits (CODATA uncertainty).
- An answer shown as exact (=) must be equal to the reference.
- An exact form (1/3, 2 × √(2), π² − 4, the formulas drawn with KaTeX) is turned into its value and compared.
- An expression whose answer depends on a rule (−2^2, 6÷2(1+2), log with one argument …) is compared under QCalc's rule, which is libqalculate's; the case also checks QCalc's reading (`parsed`).
- A case without a value (1/0) must not show one.

A discrepancy is one of: **libqalculate** (an error of the engine's library or its data), **display** (QCalc's own code: the app or the bridge), **reference** (the reference here is not the right comparison), **rule** (QCalc's rule gives another answer than the reference's reading), **limit** (QCalc does not work it out, and shows no wrong value). The ones looked at are in `reviewed.py`; a new one makes the run fail. The engine and the patches are not changed for a discrepancy without the owner.

## Running it

```sh
# the engine alone: app/jniLibs/arm64-v8a/libqalcengine.so (the file the app ships), under qemu-aarch64-static on a computer
# that is not arm64 (Ubuntu: apt install qemu-user-static), with the options the app sends by default (about 25 s)
python3 tests/refcheck/refcheck.py engine --out /tmp/refcheck
# through the app's page: the page served with the engine behind it (the test tools' dev server), then
python3 tests/refcheck/refcheck.py shown --list > /tmp/cases.json
node tests/refcheck/app-shown.js --url http://127.0.0.1:8820/ --cases /tmp/cases.json --out /tmp/shown.json
python3 tests/refcheck/refcheck.py shown /tmp/shown.json --out /tmp/refcheck
# the same with a decimal comma (1,5 and ; are typed, the answers read back): --lang de --numfmt comma
```

Times (12-02, the engine under qemu): the engine alone 25 s for 693 cases (20 s of it is one integral stopped by the time
limit); the app in English 207 s for 700 cases; the app in German with the decimal comma 125 s for the 390 cases written
by hand.

`--seed N` changes the random cases (the seed is written in the report), `--only D,L01` runs some of them. The report is
`refcheck-engine.md` / `refcheck-shown.md` (and the same as JSON). Needs Python 3 with mpmath (`pip install mpmath`).

## 日本語

ほかのエンジンの試験は、エンジンどうしを比べています（Arb と本家の qalc、前に保存した結果）。この試験は、QCalc の答えを独立した基準 [mpmath](https://mpmath.org/)（QCalc よりずっと高い精度で計算）と比べるので、libqalculate そのものの誤りも見つかります。mpmath はこの試験だけで使い、アプリには入れません。

| ファイル | 中身 |
| --- | --- |
| `cases.py` | 式：手で書いた 420 個（四則・分数・べき・根、度・ラジアン・グラードの三角関数、指数・対数、ガンマ・ゼータ・erf・ベッセルなどの特殊関数、定数、積分と和、単位換算、とても大きい数と小さい数、50・120・300・1000 桁、決まり、複素数）と、種から作る乱数の 280 個（15 桁 200、50 桁 50、度 30） |
| `refcheck.py` | 比べる部分と、エンジンだけで流す部分 |
| `app-shown.js` | アプリの画面（Playwright）で流す部分：アプリがエンジンに送った式、エンジンの答え、履歴に出た表示 |
| `reviewed.py` | 調べた食い違いと、その分類 |

## 比べ方

- 表示した桁はすべて正しいこと：基準を同じ桁で丸めた値と、最後の桁の差が 1 まで。
- 近似（≈）の答えの桁が精度の設定より少ないときは、基準を精度の桁で丸めた値と合うこと（QCalc は末尾の 0 を出さない）。合わなければ「桁が足りない」。物理定数のように値の不確かさで桁が少ないものだけは正しい。
- 厳密（=）と出した答えは、基準と等しいこと。
- 正確な形（1/3、2 × √(2)、π² − 4、KaTeX で描いた式）は値に直して比べる。
- 決まりで答えが変わる式（−2^2、6÷2(1+2)、引数 1 つの log など）は QCalc の決まり（libqalculate の決まり）で比べ、読み方（`parsed`）も確かめる。
- 値のない式（1/0）では値を出さないこと。

流し方は上の「Running it」と同じです（`--lang de --numfmt comma` で、小数点のコンマ・引数の ; で打ち、表示を読み直します）。時間（12-02、エンジンは qemu）：エンジンだけ 693 件 25 秒（うち 20 秒は時間切れの積分 1 つ）、アプリ英語 700 件 207 秒、アプリのドイツ語・小数点のコンマ 390 件 125 秒。

食い違いは、**libqalculate**（エンジンのライブラリやそのデータの誤り）、**display**（QCalc 自身のコード：アプリか橋）、**reference**（基準の側の問題）、**rule**（決まりの違い）、**limit**（QCalc が計算できない。誤った値は出さない）に分けます。調べたものは `reviewed.py` にあり、新しい食い違いがあると試験は失敗します。食い違いのためにエンジンやパッチを直すのは、本人と相談してからです。
