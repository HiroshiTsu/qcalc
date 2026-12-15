# app.js の純粋な関数の一覧と、分ける順番の提案（C-2）

- 担当：Claude「QCalc実装」（開発チャット）。2026-12-12。指示書 [handoff/agents/qcalc-impl.md](../agents/qcalc-impl.md) の C-2。
- 対象：refactor/math3d の app.js（integration/2.0.1-codex 5705a19 に C-1 の math3d.js の分割を加えたもの。30,744 行）。
- **コードは動かしていない。** 分けるのは、この一覧に指示役とオーナーが合意してから。

## 1. 調べ方

- [app-js-modules.cjs](app-js-modules.cjs) が app.js を構文として読み（acorn。PC で使うだけで、アプリには入れない）、app.js の外側の関数と、その中の
  start() の直下にある関数と定数を 1 つずつ調べた。
- **純粋**とは、使っている名前が次だけのもの：
  - 同じ引数で同じ答えを返す言語の組み込み（Math、Number、String、JSON、BigInt など）。Date、Intl、Math.random、performance.now は
    純粋としない（時刻、端末の地域、乱数）。
  - app.js の同じ階層にある、純粋な関数か、読み込みのときに値が決まり、そのあと変わらない定数。
- **text**：純粋だが、tr()・trf()・LANG・JA（ページを開いたときに決まる言語）だけを使うもの。分けるときは engine-bridge.js と同じく
  tr を引数に取る形（createX(tr)）にする。
- 純粋でないもの：document、window、localStorage、$、el、Bridge、history、S（設定）、Q3（3D の状態）などを使うもの。あとから
  代入し直す名前、その場で中身を変えるオブジェクト（x.y = …、push、Object.assign(x, …) など）も純粋としない。名前だけで判断する
  （同じ名前の局所変数も数える）ので、一覧は「純粋でない」の側に寄せてある。
- 限界：this や、文字列で作った名前で呼ぶ所は見ていない。引数のオブジェクトを書き換える関数も、外の状態に触らなければ純粋に数えた
  （分けても動作は変わらない）。

## 2. 結果

| 種類 | 数 | 行数 |
|---|---|---|
| 純粋な関数 | 275 | 2,786 |
| 純粋な関数（text：言語だけに依る） | 73 | 1,027 |
| 純粋な定数（表など） | 219 | 556 |
| 純粋な定数（text） | 29 | 393 |
| 純粋でない関数（一覧には載せない） | 984 | |

全部の一覧は [app-js-modules.tsv](app-js-modules.tsv) にある。各行は次の 11 列：

1. 名前
2. 種類
3. 純粋か text か
4. 行
5. 行数
6. 節（app.js の「// ---- 」の見出し）
7. 使っている app.js の名前
8. 使っている所の数
9. 使っている所の例
10. 名前が出てくる試験

試験の列は文字の一致で探したので、短い名前（own、r6、around、short、fact など）は、試験の中の別の関数と重なっている。名前で直接試して
いるのは、今は math3d.js の 8 つ（tests/phase2/rotation.cjs、tests/refactor/math3d.cjs）だけ。ほかの関数は、画面の試験（tests/ui）を
通して間接的に試されている。

### 節ごとの純粋な関数（多い順）

| 節 | 関数 | 行数 | 主なもの |
|---|---|---|---|
| 3D plot | 51 | 999 | 形と網目（newMesh、revolve、extrude、earClip、profileOutline、liquidMesh、rimModel、gridNormals、standingLiquid、lyingLiquid、meshToTris）、色（viridis、hexRgb、hslRgb、mixRgb）、ラスタ化（rasterTri、triBuf、boxBlur、lampMap、lampLit）、縁（specRims、guessRims、rimJobs） |
| elements | 67 | 502 | 数と式の文字の処理（approxDecimal、halfUlp、applyUnc、settlePM、roundSig、decAgree、bigDecimal、insertText、wrapValue、legacyInsertText、firstPart、topArgs、splitTop、parseMatrix、matrixRows、splitMatrices、unitsTeX、engineForm、prettyExpr） |
| tools | 33 | 547 | 練習問題と学習カード（prMake、prMakeIT、prAnswerIT、prHintIT、IT_FIELDS、LEARN_CARDS、PHYS、physParse） |
| statistics | 26 | 232 | 統計と分布（statMedian、statOne、statLine、statR2、statPoly、statLgamma、DISTS、distPdf、distMoments、distRange、distExpr、distDiscreteQuantile、niceTicks、binStep）、CSV の読み込み（importCsvRows、importParse） |
| STL for 3D printers | 12 | 113 | meshNew、meshRevolve、meshLoft、meshDone、meshVolume、meshCheck、stlText、polySimplify |
| volume (3D graph) | 12 | 108 | 領域の式（encParts、encEdge、encSum、encNumeric、encText） |
| sliders | 11 | 146 | 曲線の自己交差（selfCrossings、crossesItself、overlapShare、closedCurve）、目盛り（niceStep、gridValues） |
| shapes | 10 | 81 | タンクの鏡板（headGeo、tankHeadPic、tankPic、geoProblem） |
| solids of revolution | 9 | 238 | curveSolidShape（204 行）、halfAnglePieces |
| next steps and details | 9 | 97 | 表と途中式（detailRows、stepSplit、stepRaw、stepNum） |

大きな表（定数）：IT_MODE_NAMES（113 行）、EXAMPLES（95 行）、GL3D_FS（WebGL のシェーダー、71 行）、JA_NAMES（51 行）、
FUNC_JA（48 行）、TIPS（46 行）、SAMPLES2D・SAMPLES3D。

### 純粋でない主な理由（分けるなら引数で渡すもの）

Bridge（77 関数）、P（2D グラフの状態、64）、Date.now（44）、$（41）、el（35）、S（設定、31）、document（30）、NF（数の書き方の
設定、21）、performance.now（16）。S や NF だけで純粋でなくなっている関数は、値を引数で受ける形にすれば分けられる。ただし、
これは関数の形を変えることになるので、移動とは別のコミットにし、別に合意を取る。

## 3. 分ける順番の提案

試験のしやすさ、変更の少なさ、効果の大きさで並べた。どれも engine-bridge.js・math3d.js と同じ形にする：

- window.QalcX のファイルにする。
- index.html で app.js より前に同期で読み込む。tests/phase2/apk.py が async、defer、module を認めないため。
- app.js は、もとの場所で const { … } = window.QalcX; として受け取る。
- 移動のコミットと試験のコミットは分ける。動作の変更は入れない。
- 前後の試験：関数の文字が同じであること、同じ入力で同じ出力（ビット単位）であること、画面の試験、C-3 の描画の比較。

| 順 | ファイル（案） | 中身 | 規模（行数は一覧の値の合計） | 試験 | 理由 |
|---|---|---|---|---|---|
| 1 | math3d.js | 3D の回転と四元数の 8 関数 | 52 行 | rotation.cjs、tests/refactor/math3d.cjs、3D の画面試験 | **済み（C-1、refactor/math3d）** |
| 2 | mesh3d.js | 3D plot の形と網目の関数（newMesh、pp、lineSeg、curveSeg、arcSeg、earClip、revolve、profileOutline、scaleMesh、extrude、standingLiquid、lyingLiquid、meshToTris、liquidMesh、rimModel、gridNormals、parabolaSlope、joinedSolid、mirroredPairs、meetMirrored、withPairs、rimJobs、specRims、guessRims、pfSimplify、seamPath、modelData）と、それが使う定数 MV（28） | 約 740 行 | 見本の形の頂点・面の配列の前後比較（ビット単位）、体積と表面積、C-3、test-cad3d200 など | 一番大きく、純粋で試しやすい。PoC-7（WebGL 2.0 の画質）と PoC-5・6（Filament・glTF）で形を使い回せる |
| 3 | raster.js | 色とラスタ化（viridis、hexRgb、cssRgb、mixRgb、hslRgb、rgbCss、rasterTri、triBuf、boxBlur、lampMap、lampLit、lampInBox、smoothStep、matLook、glassPaint、VIRIDIS、LAMP、MATS。18） | 約 240 行 | C-3 の描画の比較（差が 0）、色の表 | 2D の描画の部分。C-3 ができてから |
| 4 | stats.js | 統計と分布（DISTS、distPdf ほか）、niceTicks、binStep、statPoly、statLgamma（15） | 約 140 行 | mpmath での答え合わせ（PC）、test-steps・統計の画面試験 | 数の正しさを関数の単位で試せるようになる |
| 5 | stl.js | STL の網目（meshNew〜stlText、polySimplify。12） | 約 110 行 | 見本の STL の文字が同じ、体積 | 小さく、出力をそのまま比べられる。2 の網目と重なる所がある（まとめるのは動作の変更なので、別に） |
| 6 | shapes2d.js | 回転体の断面（curveSolidShape、halfAnglePieces）、曲線の自己交差（selfCrossings ほか）、領域の式（encParts ほか）、タンク（headGeo ほか）。29 | 約 540 行 | 回転体・面積・体積の画面試験 | 2D の計算。3D の後で |
| 7 | numtext.js | 数と式の文字の処理（elements の 67 関数と定数。104） | 約 550 行 | 20 万桁の回帰試験、test-rpn200、test-prec200、refcheck | **fix/state-generation と fix/ans-input（insertText、legacyInsertText、setInput を変えている）が integration に入ってから**。20 万桁と精度の中心なので、最後に慎重に |
| 8 | practice.js（text） | 練習問題・学習カード・物理の公式（prMake、prMakeIT、IT_FIELDS、LEARN_CARDS、PHYS ほか）、例と表（EXAMPLES、TIPS、IT_MODE_NAMES、JA_NAMES、FUNC_JA）。26 | 約 840 行 | test-itmath200（450 問）、test-prac200、test-manual200 | tr を引数に取る形にする。量は多いが、データが中心 |

保存（store、StateStore.java）と Bridge（engine-bridge.js）は、fix/state-generation が integration に入るまで触らない。この一覧の
関数には、それらを使うものはない。

## 4. 次の一歩

- この一覧と順番に、指示役とオーナーが合意する。
- 合意したら、2（mesh3d.js）から、refactor/<名前> のブランチで 1 つずつ分ける。分ける前に、C-3 の描画の比較と、網目の前後比較の
  試験を先に作る。
