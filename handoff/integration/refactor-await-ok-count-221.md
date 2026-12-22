# refactor/await-ok-count-221：await-ok に await の数を書く（QCalc実装2、2026-12-22）

- 依頼：レビュー担当 12-22 09:14【４】（T2b-6 の再発防止）。
- 基点：fix/engine-uses-221 54d998be（applyHistEdit の数がこの直しで変わるため。先に入れるのは fix/engine-uses-221）。
- 触ったもの：core/tools/ratchet.mjs（awaitWrites と AWAIT_OK だけ。上限のファイルと APP_KINDS は変えていない）、tests/refactor/ratchet-guard.mjs、page/app の印の注釈。動きは変えていない（注釈を除いた app.js は前と同じ）。

## 決まり

- 関数の始まりの行の印は `// await-ok(3): 理由` と書く。3 は、その関数自身の await の数（中の関数の await は数えない。for await は数える）。
- 数が違うか、数がなければ awaitWrites に数える（上限 0 なので止まる）。場所と数は `node core/tools/ratchet.mjs --list awaitWrites app.js` に出る。
- 止まったら：足した await の後で書くものを読み、確かめを足してから、数を書き直す。数だけ直さない。
- 行の印（書く行に付ける `// await-ok: 理由`）は前と同じで、数はいらない。

## 試し（ratchet-guard、先に書いた）

- RG76〜RG80。決まりの前は RG76・RG79・RG80 が落ち、後は全部通る。RG49・RG54 は、印に数を書いた（理由：形が変わったため。期待する結果は同じ）。
- 今回の実例：applyHistEdit は ab9aecb1 で 7、T2b-2 の後の bba37362 で 8。印を 7 にすると ratchet が止まる。

## 読み直し

印は 16 個ではなく 27 個だった（ボタンや .then の中の無名関数も入れた数）。全部読み、数を書いた。

| 関数 | 数 | 読んだ結果 |
|---|---|---|
| rpnOp・rpnEnter・rpnSwap | 2・1・1 | rpnBusy で 1 つずつ。よい |
| MathJax の描画（0090 の mjChain） | 2 | 待つたびに要素と式を確かめる。よい |
| commit・commitWork | 1・11 | committing で 1 つずつ。欄は gen で確かめる。よい |
| refreshDefined | 1 | エンジンが順に答える。よい |
| applyHistEdit | 9 | **OV-1（中）を見つけた。下に書く** |
| drawSphere | 2 | 確かめがない。待つ間に 3D の欄に打つと消える（低、読んだだけで再現していない） |
| weightTap・lineSheet・消すボタン・importLines・表の貼り付け | 各 1 | 質問が開いている間はほかの操作ができない。よい |
| show3d | 2 | 1 つ目の後は図形を確かめる。2 つ目（目盛りの単位）の後はない。待つ間に図形を変えると、前の図形の 3D が開く（低、読んだだけ） |
| gif3d | 1 | gifBusy。よい |
| 測った値の体積（run） | 9 | 待つたびに M.gen か show(…, seq)。よい |
| 為替の更新 | 1 | ボタンが押せない間に待つ。よい |
| itCommit | 1 | 欄を gen で確かめる。よい |
| 設定を戻す 2 つ | 1・1 | 質問の後だけ。よい |
| readHistoryFile | 3 | 質問の後に書き、最後の 1 つは ans だけ。よい |
| resetAll・backupApply | 4・5 | 印の理由「動いている間は保存を止める」は違った（止めるのは最後）ので、注釈を直した。待つ間に足した行は、元に戻すに入らない（低、読んだだけ） |
| resetUndo | 1 | 同じく注釈を直した |
| backupExport | 2 | 質問の後に書くだけ。よい |
| startEngine | 1 | 起動のとき 1 回。よい |

- **OV-1（中、前からある。再現した）**：下の行を計算し直している間に、その行を自分で直すと、終わったときに古い式で上書きされる。
  - bq := 3、bq + 1、bq + 2 で bq を 5 に直し、3 行目の答えが遅い間（Giac など）に 3 行目を 100 + 1 に直すと、101 の後で bq + 2 = 7 に戻る。
  - fix/recalc-over-edit-221 で直す。

## 残り

- 1 つ消して 1 つ足すと数が同じになり、見えない。
- applyHistEdit などが呼ぶ関数が、待つ関数に変わったとき、await を書き忘れた場合は見えない（tsc の仕事）。

## 流したもの

- ratchet（上限は変えていない）・parts・types：通る。
- ratchet-guard：RG01・28・49・50・51・54・76〜80 の 11 件。全部は CI（guard）に任せた。
- 画面の試験は、動きが変わらないので流していない。
