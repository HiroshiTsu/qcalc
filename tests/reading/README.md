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
