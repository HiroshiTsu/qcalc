# C-1 math3d.js、C-2 app.js の一覧、C-3 3D の描画の比較（Claude「QCalc実装」、2026-12-12）

- 担当：Claude「QCalc実装」（開発チャット）。指示書 [handoff/agents/qcalc-impl.md](../agents/qcalc-impl.md) の C-1〜C-3。
- ブランチ：refactor/math3d（integration/2.0.1-codex 5705a19 から）。integration、release、main には入れていない。
- 保存（store、StateStore.java）と Bridge（engine-bridge.js）には触れていない。
- 12-12 のオーナーの決定（D-011、D-013、D-015）：リファクタリングも次の版（2.1.0）に入れる。全体試験は全部を integration に
  まとめた後で 1 回だけ。途中で流すのは、変えた所に関係する試験と 20 万桁の試験だけ。

## C-1 3D の純粋な計算を math3d.js に分けた（動作は変えていない）

| ファイル | 変更 |
|---|---|
| app/assets/math3d.js（新規、61 行） | rotAzEl、rotMul、rotAxis、rotFix、flipZ、rotQuat、quatRot、quatSlerp の 8 つ。説明のコメントも含めて、app.js から文字を変えずに移した。window.QalcMath3d（engine-bridge.js と同じ形） |
| app/assets/app.js | 移した 52 行（5705a19 の 16042〜16093 行）を、`const { … } = window.QalcMath3d;` を含む 3 行にした。場所は同じ。それより前に、この 8 つを使うコードはない |
| app/assets/index.html | engine-bridge.js の次、app.js の前に `<script src="math3d.js"></script>` |
| tests/phase2/apk.py | APK の index.html のスクリプトの並びに、math3d.js が app.js の前にある形も認める（期待値の変更。理由：この移動。前の形もそのまま合格） |
| tests/refactor/math3d.cjs（新規） | 移した 8 つの文字が、移す前の app.js と同じこと。app.js がもう定義しておらず、8 つとも window.QalcMath3d から受け取ること。読み込みの順番。361 角度で同じ数（ビット単位）。逆の回転で単位行列に戻ること |

tests/phase2/app.js.patch（app.js の中で 3 つの関数の位置を動かすだけの案）は取り込んでいない（D-009）。

### 試験（変更の前と後）

| 試験 | 前（5705a19） | 後（refactor/math3d） |
|---|---|---|
| tests/phase2/rotation.cjs（361 角度） | 合格（前の app.js と前の app.js） | 合格（前の app.js と math3d.js） |
| tests/refactor/math3d.cjs（M01〜M04） | — | 4 合格 |
| tests/ui/test-render3d.js（C-3、8 つの見本） | 2 回撮って差 0（揺れなし） | 2 回撮って差 0。前の版と比べて、8 つとも差のある画素 0（--ref でその場で撮った前の版とも、--save で保存した前の版の画像とも） |
| 3D・CAD・起動の画面試験（13 本） | 94 合格、0 不合格 | 94 合格、0 不合格 |
| tests/phase4/precision.sh（20 万桁） | — | 合格（エンジンは変えていない） |

画面試験 13 本の内訳（前と後で同じ数）：

| 試験 | 合格 |
|---|---|
| test-cad200 | 6 |
| test-cad3d200 | 6 |
| test-cadfix200 | 9 |
| test-cadm200 | 8 |
| test-cadpro200 | 6 |
| test-cadrev200 | 8 |
| test-cadstep200 | 7 |
| test-gfx200 | 10 |
| test-gfxmore200 | 4 |
| test-measure200 | 7 |
| test-reload200 | 6 |
| test-boot200 | 7 |
| test-review201 | 10 |

環境：PC（Linux x86-64、2 CPU）、Chromium 158（Playwright）、WebGL 2（ANGLE、Mesa llvmpipe）、エンジンは同じソースから作った PC 用のもの
（fix/state-generation の資料を参照）、試験用サーバーは fix/state-generation の tests/server。

### 未実施

- APK を作っての tests/phase2/apk.py（この枝では APK を作っていない。全体試験の前に作る）。
- 実機（SH-M26）での 3D の表示。
- 全体試験（D-011：最後に 1 回）。

## C-2 app.js の純粋な関数の一覧（コードは動かしていない）

[handoff/plan/app-js-modules.md](../plan/app-js-modules.md) に書いた。

- 純粋な関数は 275、言語だけに依る関数は 73、定数は 248。
- 分ける順番の案は 8 段階：math3d（済み）→ mesh3d → raster → stats → stl → shapes2d → numtext → practice。
- numtext は、fix/state-generation と fix/ans-input が integration に入ってから行う。
- 分けるのは、指示役とオーナーの合意の後。

## C-3 3D の描画の前後比較（tests/ui/test-render3d.js）

- 見本は 8 つ：3D グラフの球・ドーナツ・山と谷、回転体のトーラス、液体の入ったタンク 2 つ（横置きの円筒、下向きの円錐。透明な面の重なり）、
  立体の円錐、CAD の見本の部品。
- 撮る条件は決めてある：412 × 900、倍率 1、明るい表示、英語、動きを減らす。それぞれ新しいページで撮る。
- 撮る時：0.5 秒おきに 2 回撮って同じになったら。ボタンのあとは、パネルの文字が 1 秒変わらなくなるまで待つ。トーラスは、体積
  （59.2176…）が出てから「3D で見る」を押す。押すのが早いと前の立体が映り、2 回の撮影が違った（43 % の画素）。
- 同じ版を 2 回撮って差が 0 であることを確かめてから比べる。結果は、差のある画素の割合と最大の差（0〜255）。
- 比べ方は 2 つ：
  - --ref：前の版をその場で撮る。
  - --save／--against：保存した画像と比べる。描画の方式（WebGL のレンダラー）と Chromium の版が同じときだけ比べる。基準を分けるため。
- 感度：視点を 0.002 rad 回した版では、球で 5.45 %（最大 117）、タンクで 9.98 %（最大 195）の画素が違うと出た。
- 基準画像はリポジトリに入れていない。環境ごとに違うので、比べる時に --save で作る。

## C-4

fix/state-generation が integration に入っていないので、まだ（12-12 23:00 の時点で integration は 02c42ff）。

## コミット

| コミット | 内容 |
|---|---|
| 4791f55 | math3d.js へ移動 |
| 92d67a1 | 試験：tests/refactor/math3d.cjs、apk.py |
| 9c6e16f | C-2 の一覧 |
| 90e4edf | C-3 の試験 |
| 4d9a715 | tests/ui/README.md |
| （この資料） | 結果 |
