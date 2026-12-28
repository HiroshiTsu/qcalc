# fix/more-5d-232：全体試験の最後まで気付かない事を無くす（2.3.2、QCalc実装5、2026-12-28）

基点 feature/next-232（ab0baf8b）。61 の全体試験（52192806958）で、試験の側だけで 3 組が落ちた事への対策。

## 1. 組は、行の順番ではなく中身で分ける

- tests/lib/part.cjs の `inPart(文, 組, 組の数)` と `eachOf(文, いくつに 1 つ, どれから)`。文のハッシュで決まるので、行を足しても、ほかの行の組は変わらない。
- 順番で分けていた 17 の台本を全部替えた（screen-old・against-old の `--part`、`--every` の物も）。
- tests/refactor/parts-by-text.cjs（PT01〜03、check.yml）：順番で分ける台本があれば不合格。毎回全部の組を流す 2 本（everyscreen230・staleshape222）だけは、理由を書いて残した。
- 分け方が変わったので、段で流す組を全部流し直した（5 節）。新しい組に当たって分かった物は 4 節。

## 2. 答えが変わった式を、全体試験の前に出す：tests/reading/changed.cjs

    node tests/reading/changed.cjs [REF]      REF が無い時は tests/ci/last-full.txt（最後に全体試験が通ったコミット）

1. 試験・説明書・問題・表・people*.txt の約 42,000 の文を、REF の画面と今の画面に読ませる（エンジンは使わない。30 秒）。
2. 読み方が変わった文だけを、両方の版に計算させる。変わらない文も 40 に 1 つは計算して、答えの後の処理が変わった時に気付く。
3. **REASON**：答えが変わったのに、2.2.0・2.3.0 と比べた理由が表に無い文。1 つでもあれば不合格。REF の後に試験へ足された文も、2.2.0 と比べる。
4. **TEST**：その文か、アプリから消えた言葉を期待値に持つ試験の一覧（ファイルと行、前と今の答え）。不合格にはしない。流して確かめる物の一覧。

- 段：check.yml の job「changed」と、全体試験の最初の job「what this version changes」。ここで落ちたら、残りの 90 分は始めない（`changed` の選択を外すと、落ちても全部流す。`just` で組を選んだ時は飛ばす）。
- **全体試験が通ったら、そのコミットを tests/ci/last-full.txt の 1 行目に書く。**
- 確かめ：61（0d14c51f）を 60（fd2531b7）と比べると、4 分で、理由の無い文 20 と test-inch200.js:41（`5 furlong in fathom`）が出た。どちらも全体試験の最後で落ちた物。503db3e9 が足した 26 の行のうち 6 つは、2.2.0 と同じ答えなので出ない。
- この PC（2 コア、エンジンは qemu）で 4〜8 分。GitHub での時間は未確認。

## 3. 試験ごとの最低の数

- 前の枝で「`min-checks.mjs --from summary.tsv` で上げる」と書いたが、**全体試験の summary.tsv は列が違い、そのままでは 1 行も読めなかった**。列の名前で読むように直した。
- 全体試験の summary の job が、数を上げた min-checks.tsv を `full-test-summary` に入れる。通った後は、そのファイルを置きかえるだけでよい。
- 52132229608・52192806958 の記録は、この環境から読めない（artifact の置き場がネットワークの設定で止まる）。SOUDAN で頼んだ。

## 4. 見つけて直した物

- **2.3.2 の全体試験で落ちるはずだった 112 の文**：next-232 で答えが変わり、理由の表に無かった。1 つずつ、答えを別に計算して足した。worked.py が €・$・%・kcal_th・€/(kW·h) を読めるようにした。
- **EA-1（低、2.3.1 にもある）**：`4 h a year` を「4 時間を年に直す」と読んでいた（`4 hours a year` は 4 時間/年）。h・d・s・L・W・J・A の後の「a day / week / month / year …」も「〜あたり」と読む。試験 SK23c。
- **IN-2（低、61 だけ。next-232 には無い）**：`F m a b` を「b に直す」と読む。SOUDAN に書いた。
- x ≈ 1.79176 と x ≈ 1.791759 の 2 つだった重解が 1 つになった物は、同じ根と数える。
- words-known.cjs：新しい組に入った `MAU`（メガ天文単位。接頭語を取らない単位なので断るのが正しい）を、理由のある物に足した。
- `3 ∈ [1, 2, 3]` は画面では断る（[1, 2] は区間とも読めるので、そのままにした）。
- **KC-1（中、2.3.2 の途中だけ。2.3.0・2.3.1 では起きない）**：`500 kcal/day` の答えは「500 kcal_th/d」だが、`#1 × 3` は「kcal_th は知らない単位」と断っていた。打った単位のまま答える直しで出るようになった単位を、画面の読み手が知らなかった。
  1. 原因：線の入った名前（cal_th）は、接頭語の無い形だけを知っていた。2. 直し：unitcase.ts。3. 見つけた物：screen-old の新しい組。4. なぜ against-old で分からなかったか：値が変わって理由もある式は、次の行（#n × 3）を見ていなかった。5. 再発防止：against-old.cjs は、値に理由があっても、次の行が断られれば不合格にする。KN33。6. 似た物：変わった式の全部（約 3,800）をこの見方で流して、ほかに無い。7. 影響：#n・ans。保存した行は変わらない。8. ほかの単位は、式の一覧にある物だけを確かめた。9. 残り：なし。
- against-saved（2.2.0 が残した行）で落ちるはずだった 11 行：2.2.0 が「a」をアール、`\ln` を l × n と読んで残した物。断って知らせるのが正しいので、理由を書いた。changed.cjs は、レビュー担当の頼みのとおり、この見方も流す。
- 19f4a635 の試験の 3 ファイルを取り込んだ。通貨の見せ方が GitHub と手元で違う理由は**未確認**（両方とも QALC_CURRENCY=JPY で動かしている）。

## 5. 流した試験と、流していない試験（PC、エンジンは qemu）

- npm test 732 件、ratchet・typecheck・types、tests-run・checks-count・parts-by-text。
- 新しい分け方の組：unit-prefixes、names-target、spelled-units、answer-names、words-known（`--every 7` も）、cell-texts、gate-quantity、ans-given-back、function-forms、against-old の cells・units・joined・defs、screen-old の 1/5（1,358 の文）。どれも違い 0（4 節の直しの後）。
- changed.cjs：next-232 を 503db3e9 と比べて、理由の無い文 0。
- **流していない**：screen-old の 2/5〜5/5（全体試験でも流さない組）、against-old の表の `--set … --part 1/4`・`1/16` と `--saved --part 1/16` の新しい組、steps.cjs と gate-exit の `--every`。GitHub の全体試験と、新しい job「changed」。
