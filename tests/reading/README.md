# 読み方の突き合わせ（F-1、2.2.1）

乱数で作った式を 3 つの読み方で計算し、値が同じかを比べる。計画：handoff/plan/refactor-prevention-221.md の付録 F。

1. **計算**：打った式 → normalizeExpr・engineForm → 計算エンジン。
2. **数式の表示**（drawn）：打った式 → QMath.toTeX（mathview.js）→ QalcLatex.toExpr（mltex.js）→ 計算エンジン。
3. **道具の f(x)**（tool）：fxParse（it.js）。x は 3 点。
4. **画面が先に計算しない形**（asked）：gcd か lcm のある式を、engineForm を通さずにエンジンに聞く。画面の置き換えが答えを変えないことを見る（GC-1、2.2.1）。

```
node tests/reading/reading-cross.cjs --n 3000 --seed 5     # 種を変えて流す
node tests/reading/reading-cross.cjs --expr "1/2 x^2"      # 1 つの式
```

- 違いは、いちばん短い式にして出す。終了コード 0 は「新しい違いがなく、比べた式が十分にある」ときだけ。
- 読めないと断るのは違いに数えない（refused）。
- `known.json`：直さない（決めを待つ）違いの形と理由。形はできるだけ狭く書く。計算の側を直したら、その行を消す。
- **式を読む関数を新しく作ったら、READERS に足す。**
- **読み方を決めたら、先に `decided.cjs` に 1 行足す**（打った式、値、決定の番号）。値は、かっこを全部付けた式を JavaScript で計算したもの。乱数の式の前に、いつも全部を比べる。読み手がみな同じ関数（core/src/forms.ts）を通るので、そろって誤ると突き合わせでは見つからないため。
- 見ない所：単位、行列、積分・微分・極限（例の試験 tests/mathview、tests/refactor/mathview-221.cjs が見る）、小数点「,」。
- 道具は JavaScript の数で計算するので、途中が実数でない所と、大きい数の sin などは比べない。

## 式の木から正しい値を出す試験（tree-oracle.cjs、2.2.1）

上の突き合わせは画面の読み手どうしを比べるので、みな同じように間違える式は見つからない。こちらは、正しい値を画面の読み方を通さずに出す。

1. `tree-write.cjs`：式の木を乱数で作り、人が打ついろいろな書き方で書く（空白、書かない掛け算、^ と ²、|…|、√、!、%、mod・rem、「.」「,」、「,」「;」、全角、関数 189 の名前）。
2. `tree-oracle.py`：木だけを受け取り、mpmath（40 桁、有理数は正確なまま）で値を出す。文字の式は渡さない。PC の試験だけで使い、アプリには入れない。
3. `tree-oracle.cjs`：書いた式を画面の読み方とエンジンに通し、値を比べる。

```
node tests/reading/tree-oracle.cjs --n 50000 --seed 21            # 約 2 分半
node tests/reading/tree-oracle.cjs --n 20000 --seed 5 --refused   # 断った式と、知らせのある違いも出す
```

- 失敗は「違う答えで、読み違えたという知らせがない」式。いちばん小さい木にして出す。断った式、答えが数にならない式、知らせのある違いは数えるだけ。
- `tree-known.json`：担当に渡して、まだ直っていない物。**直したら、その行を消す**（消さないと、同じ形の別の誤りを隠す）。
- 決まりのない形は書かない（`Undecided`）。**読み方を決めたら、decided.cjs の後に tree-write.cjs も直す。** 今、作らない形：かっこに入れた % の足し引き（`2 - (3%)`）、% で始まる和に % を足す形、かっこのない関数の後の ÷ と ! と ^、割り算の後の空白の掛け算、縦棒の組み方が 2 通りある式（`|2|-3|+1|`）、`min²`・`lb²`（単位）。
- 角度はラジアン（`--kind deg` は度）、x は 1.7。
- **入口**（`--door`、`tree-doors.cjs`）：同じ木と正しい値を、アプリのほかの入口でも比べる。画面のコード（`Bridge.send` まで全部）とアプリのエンジンを、そのまま通す。
  `calc`（入力欄と =）、`textbook`（教科書ふうの入力。木を MathLive の LaTeX に書く、`tree-latex.cjs`）、`tool`（道具の f(x)）、`graph`、`table`（値の表の欄に打った式）、`refs`（1 行目の答えを #n・ans で使う）、`giac`（Giac に渡す式）。
- mpmath がないときは、理由を書いてすぐに終わる（終了コード 2）。日付と読む形（`8281-9-2`）は作らない。
- **種類**（`--kind`、`tree-kinds.cjs`）：`deg`（度）、`base`（16 進・2 進・8 進）、`complex`、`matrix`、`unit`。入口は calc だけ（deg は refs も）。
