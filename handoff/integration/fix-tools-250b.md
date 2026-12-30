# fix/tools-250b：2.5.0（67）の check で見つかった 3 つ（2026-12-30、実装8）

基点：feature/next-250 = 0c8dcaece。

| | 起きた事 | 原因 | 直し |
|---|---|---|---|
| ① TU02 | 端の近くの欄を触ると、下へ 4 px か上へ 8 px 動く | 9 番の showUnits ではなく、K-8（75f6e6aa3）の fpRoom（qc-keys.js）。全部見えている欄でも、端から 4 px 以内なら送っていた。showUnits の処理を外しても同じだけ動く | 欄が本当に切れている時だけ送る。式の欄（同じ関数の下の枝）も同じに直した |
| ①の同じ型 | 道具の一番下で、キーが隠れた後に同じ欄を触ると 27 px 動く | ブラウザーが自動で送りの位置を保つ動き（scroll anchoring）が、キーが戻る時に送り直した | 場所を自分で保つ道具の画面だけ、その動きを切った（.own-place） |
| ② sliders-drawn | 2ux+ などの 76 通りが描けない | 10 番（T-2）の slidersPut。打ちかけの式を、全部そのまま残していた。2.4.0 では描けた | ＋ − × ÷ で終わる式は、前の通り、それを除いて描く。指数や括弧の中が無い式（a x^、a sin( ）は、今まで通り知らせる（これは 2.4.0 で黙って a x や a を描いていた） |
| ③ WF13 | 範囲の誤りが .form-hint に出ない | 知らせは消えていない。10 番で図の上（.plot-says）に移り、同じ文を下に 2 回は出さない為 | 試験が .form-hint と .plot-says の両方を見る。期待値（true, true, false, true, false）は変えていない |

- 前に見つからなかった理由：① 9 番の試験は K-8 をまとめる前の枝で流し、まとめた後の並びでは流していなかった。② sliders-drawn を、slidersPut を変えた時に流していなかった（core の TR54 の期待値だけを変えた）。③ walkfix221 を流していなかった。
- 防ぎ方：TU02 に、画面の上と下の端に付いた欄と、キーが隠れた後に同じ欄を触る場合を足した（327 タップ、うち端 32）。TR54 に、演算子で終わる式を戻した。
- 同じ型を見た所：.form-hint でグラフの知らせを読む試験は、ほかに graphlow221・freshloop221・samples230。freshloop221 は合格。graphlow221 と samples230 は、この枝では結果を確かめていない。

## 流した物

- toolunits250 5、sliders-drawn（2,866 通り、誤り 0）、walkfix221 21。
- npm test 900、check:app、check:core、typecheck、check:types 199、ratchet、parts（cross 2442）、map、i18n-ids。
- graphsays250 6、freshloop221 6、toolfields221 4、lowkeys230 6、keyshide250 の 1・2・4〜8 と、3 の 4 分の 1。
- exprkeys230：EK10 と EK14 は、手元のブラウザーが途中で落ちて結果が出ていない。EK10 は、基点でも同じ様に落ちる（2 回ずつ）。EK14 は基点では流していない。ほかの項目は合格。**CI で見てほしい。**
- 流していない：全体試験、20 万桁の回帰、読み上げ、実機。
