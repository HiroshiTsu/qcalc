# refactor/r3-gate（R3 エンジンと非同期、2.2.0、12-19、QCalc実装）

- 担当：QCalc実装。基点：integration/2.2.0 69a2c7a。D-056 ④、refactor-design.md 第 7 版 §6.1 の R3。
- 読み方（R2 と同じ）：仕組みは全部入れ、危ない所から移す。残りは一覧にしてラチェットで数える。
- 担当解除：この記録と push で R3 を終える。

## 入れたもの

| コミット | 中身 | 種類 |
|---|---|---|
| a0ba6e4 | core/src/engine.ts（EngineGate：settlePM・pmRight をそのまま移した、raiseDigits：settleLoss の「4 × P + 20 で最大 3 回、時間の中で」の繰り返し。エンジンは渡す：試験では偽物）、core/src/async.ts（latest：依頼の世代、once：一度だけ読み込み、失敗したら次に読み直す）。r3.test.ts：偽のエンジン（2 回目に見つかる、遅い、止められた、≈ 0、毎回桁を失う、ちょうど 200 ms 残り）、古い関数の写しと 3,000 の乱数の文字で比べる、latest・once。変異の試験 533 件（見逃し 0、同じ動き 43 は理由つき）。build-core はモジュールの名前が 1 語でないと止める（engine-gate.ts は名前空間にできないので engine.ts にした） | core（ページは変えない） |
| 33239c5 | app.js：settlePM・pmRight を QalcCore.engine に、settleLoss の繰り返しを QalcCore.engine.raiseDigits に、6 つの script の読み込み（cas、it、ar、cad、realview、tech）を QalcCore.async.once に、simpleTool と詳しく（openDetails）の世代を QalcCore.async.latest に。resultNumbers の Number は `num-ok: approx`（グラフに描く点と範囲、分布の 6 桁の表示。値として残さない） | 移すだけ |
| 3e834e5・539a11f・RG12 | ラチェットに latest（app.js で手で数える世代：名前か性質が seq で終わるものへの ++ と += 1）39。numbers 1,189 → 1,185 | 道具 |

動きを変えるコミットはない（違いは 1 つ：maxPrecision() を繰り返しの初めに 1 回読む。計算の途中で Pro の状態は変わらないので同じ）。

## 関門

| # | 条件 | 結果 |
|---|---|---|
| 1 | 網 | price-split 1,345 件同じ、history-csv 7/7、r2-fixes 5/5（integration に入れた後） |
| 2 | 独立した期待値 | settlePM・pmRight を 2.2.0 の写しと 3,000 の乱数の文字（1〜400 桁、1 より小さい数、指数、4000 桁の境目）で比べて同じ |
| 3 | 重大な変異 | 533 件：490 見つけた、43 同じ動き、見逃し 0 |
| 4・5 | 800 問・20 万桁 | 答えの確かめ（settleLoss）を移したので、仕上げで 800 問と precision.sh を流す。test-ansprec201 15/15、test-intervalanswer210 7/7、test-hp200k 6/6、long-answer 8/8 |
| 7 | 全体試験 | オーナーが GitHub で（D-051） |
| 8 | CI 相当 | 下（integration に入れた後） |

## 影響範囲の試験（D-050、PC の模擬、engine-x86-211、サーバー 8914）

| 変えた関数 | 試験 | 結果 |
|---|---|---|
| settleLoss・settlePM・pmRight | test-ansprec201 15、test-intervalanswer210 7、test-hp200k 6 | 28/28 |
| casLoad（Giac） | test-casfirst210 7、test-cascheck210 8 | 15/15 |
| loadIT0・loadCAD0・loadAR0・loadReal・loadTech | test-sets200 9、test-cad200 6、test-ar200 8、test-realview210 9、test-tech210 10 | 42/42 |
| simpleTool の世代 | test-unitbuttons220 6、test-priceshown210（下） | 6/6 |
| openDetails の世代 | 1/3 の「詳しく」：Exact = 1/3、Scientific（R3 と integration で同じ文、/home/claude/work220/details-check.cjs、記録だけ） | 同じ |
| test-priceshown210 | R3 の枝（69a2c7a の上）では PS03 で書き出しを待って時間切れ。R2 の SS-01 の誤りで、R3 の変更ではない（integration 69a2c7a でも同じに落ちた）。fix/r2-safestore の SS-02 で直し、R3 を integration に入れた後に流す | 下 |

## 残課題（次の版以降）

- EngineGate に移していない問い合わせ：道具がエンジンに聞く所（exactText、casTry の中の確かめ、道具ごとの Bridge.send）。答えの確かめ（±の幅、桁不足、≈ 0）は settleLoss の道だけ。
- 手で数える世代 39 か所（ラチェットの latest）、ほかの読み込み（toolTexts、sugLoading の一覧）。
- Clock（時刻を外から渡す）。
