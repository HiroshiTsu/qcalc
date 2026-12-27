# fix/more-5c-231：何も確かめずに合格する試験を無くす、GP-1（2.3.2、QCalc実装5、2026-12-28）

基点 fix/more-5b-231（9081aaff、next-232 = 33767293 を含む）。頼み：試験の引数の受け取りを 1 つに、確かめた数が 0 か少ない試験は不合格に、どの段でも流れていない試験を流すか理由を書く。もう 1 つは next-232 で落ちる test-staleshape222「Simple and Convert」。

## 1. 試験の仕組み

- **tests/lib/testrun.cjs**：画面の試験 394 本が受け取る番地・言語・項目の名前・`--` の指定を、ここだけで読む（ARGS.base・lang・langs・opt・flag・words）。終わりに自分で数を見て、次の時は終了コード 0 でも不合格にする。
  - PASS・FAIL の行も「N passed, M failed」も無い（SKIP だけも同じ）
  - tests/ci/min-checks.tsv の数より少ない
  - 渡された言葉を読んでいない（番地が要らない試験に番地、書き間違えた `--` の名前）
  - FAIL の行があるのに終了コード 0（`[known: …]` は除く）
- **tests/ci/counted.mjs**：画面を使わない試験を流して数える。check.yml の段は全部これを通る。node --test はファイルごとに数える（node は、試験の無いファイルも「合格」にする）。
- **tests/server/run_all.py**（全体試験）も同じ数え方（tests/ci/checks.py）。JS と Python が同じ数を出すことを tests/refactor/checks-count.cjs（CC01〜04）が見る。
- **tests/ci/min-checks.tsv**：試験ごとの最低の数。200 を超える物は、この時の数の 9 割。上げるのは `node tests/ci/min-checks.mjs --from summary.tsv`、下げるのは `--lower` を付けて理由をコミットに書く。
- **tests/ci/not-run.tsv**：どの段でも流さない台本と、その理由。
- **tests/refactor/tests-run.cjs**（TN01〜04）：流れてもいず、理由も無い台本があれば不合格。画面の試験が process.argv を自分で読んでも不合格。
- `QCALC_SLOW=3`：試験の「決まった時間だけ待つ」所を 3 倍待つ。遅い PC（エンジンが qemu）で落ちた時、これで通れば待ち時間の問題、通らなければ本物。

## 2. 何も確かめずに合格していた物

| 試験 | 起きていたこと | 直した後 |
|---|---|---|
| test-exprboxes230 | 番地を「画面の名前」と取り、画面を 1 つも開かずに合格 | 4 つの大きさを別の仕事に（各 6 分ほど）。1 つ目（411×891）は 55 の欄で 4 件合格 |
| test-graphvalues230 | 番地を「組の名前」と取り、値を 1 つも見ずに合格 | GV01〜GV06、7 件とも値は正しい |
| test-aria39 | 番地を言語と取っていた | 115 件合格 |
| test-langinput210・test-manual200 | 全部の言語を見る試験なのに、全体試験では ja と en だけ | 全部の言語で 1 回 |
| test-upgrade221 | 2.2.0 からの更新だけ | 2.2.1 と 2.3.0 からも |
| test-uiaudit221 | 画面が 0 でも「PASS … 0 screens」 | 0 は不合格 |
| still-read・giac-own-221・listing-230 | node --test に渡していたが node の試験ではない（終了コードしか見ていなかった） | 別の段で数える |

## 3. どの段でも流れていなかった試験

流すことにした物（全部合格）：reply-kinds-221、undo-221、tools-decimal、quantile-check（check.yml の普通の段）、evidence、gate-exit、set-ans.py、whole-words-digits（reading の段）、it-review の graph・num・pure、symbols/dict-examples（画面の段）、own-since（全体試験。84,063 件で違う意味 0）。

直して流せるようにした物：it-review の台本（qc-num.js と qc-one.js を読んでいなかった）、own-since（page-vm.cjs が、差し込む文の `$'` を置き換えの記号として扱っていた）。

不合格のため、読み方が決まるまで流さない物（not-run.tsv に理由）：
- **MN-1（低〜中、2.3.1 でも起きる）**：`5 gm` は 5 g、`5 gm^2` は 5 g·m²（meaning-one.cjs）。
- **MN-2（低〜中、2.3.1 でも起きる）**：`3 Th` を T·h と読む。2.3.0 はテラ時。`kkgfm` などの残りも同じ試験（written-names.cjs）。

残りは、測る道具、写真を撮る道具、目で読む比べ、SymPy・PC 版の Giac・Android の SDK が要る物など。

## 4. GP-1（中の下、2.3.2 の途中の版だけ。2.3.0・2.3.1 では起きない）

1. 起きること：320×640 で「換算」に切り替えると、履歴の横のつまみの高さが履歴と合わない（つまみ 136、履歴 160）。
2. 種類：表示の作り直しもれ。
3. 原因：qc-num.js の onSize は、1 つの箱に描き直しを 1 つしか持てなかった。履歴の箱に換算の画面（page/app/0470）も登録したので、つまみの登録が消えた。
4. 見つからなかった理由：換算の画面を足した時の試験は、つまみを見ていなかった。
5. 恒久対策：箱ごとに、登録した側の名前を付けて何個でも持つ。同じ側の 2 度目は置き換える。
6. 似た物：onSize を呼ぶ所を全部見た。同じ箱を 2 つの側が見るのは、履歴だけ。
7. 再発防止試験：test-histgrip230 HG10（直す前は不合格、後は 11 件合格）、test-staleshape222。
8. 影響：画面の高さだけ。計算と保存は変わらない。
9. 残り：なし。

test-staleshape222 の SS03「textbook display」も落ちることがあった。エンジンの立ち上がり（1〜2 秒）を待たずに最初の画面を写していた試験の側の問題で、答えが出てから写すようにした。2.3.1（fd2531b7）でも合格。

## 5. 期待値を変えた試験

どれも 2.3.2 の文の直し（項目 40・44）で、画面の文が変わったため。
- test-cadrev200 CR07「1 block or reference nested too deep or inside itself」、test-gfxmore200 GM02「数が 3 個必要です」、test-symkeys220 SK08「6 つ目のタブに」・SK10「was removed」、test-prog122 PG05「Does not fit in 32 bits: …」。
- 履歴のファイルを足すボタン「Add them at the end」は、1 行だと「Add it at the end」。9 本の試験が両方を押せるようにした。
- old-kept-221.json：表の刻みの形（qalc.shapes の step、QS-1）を足した。

待ち時間だけの直し：test-bits200、test-entry200、test-graphvalues230。test-gfxmore200 は、1 秒遅れて変わる読み上げ用の文を見ないようにした。

