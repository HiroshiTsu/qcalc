# refactor/guards4-221（指示役、2026-12-22）：付録 C の T3（合わせると落ちるものを先に見つける）

- 依頼：オーナーの決定（12-22 06:1x、D-099 ③）。計画：handoff/plan/refactor-prevention-221.md の付録 C（plan/refactor-prevention-221 6f77efd5）。
- 基点：integration/2.2.1 d545fd6f。

## 直した型と、入れた仕組み

| 見つかったもの | 仕組み | 場所 |
|---|---|---|
| M1 段 4 の試験が英語の文字でボタンを探し、画面の言語と合わせると時間切れ | ratchet の新しい種類 testTexts：invariant の試験（lib-invariants.js を使う tests/ui/*.js）で、文字でボタンや欄を探す行を数える。今は 5（キーの記号 M+・=・∫）。増えたら止まる。`// text-ok:` の行は数えない | core/tools/ratchet.mjs、ratchet-limits.json |
| M2 CI の check が 15 分で止まった。mutate も 12 分 45 秒 | 各仕事の最後に headroom：上限の 70 % で警告、85 % で止める。mutate は 2 つに分けて並べて流す（--shard 1/2・2/2、どの変異も 1 回ずつ） | tests/ci/headroom.mjs、mutate-core.mjs、check.yml |
| M3 core が 2 本を合わせると予算を超えた | headroom --core：qalc-core.js を budget.test.ts の予算と比べ、95 % で警告（今 285,159 / 290,000 = 98.3 % なので警告が出る） | tests/ci/headroom.mjs |
| M1〜M4 は合わせて初めて見える | CI の新しい仕事 merged：fix/・feature/・refactor/ の枝を、runner の中だけで integration/2.2.1 と合わせ（push しない）、型・core・app.js・単体試験・ratchet・部品・関数の地図・文の id・ratchet-guard の id を流す。作り直す一覧と作った文字（function-map・parts・app.js・qalc-core.js）のぶつかりは作り直し、ほかのぶつかりは「合わせられない」で止まる。枝に integration がすでに入っていれば何もしない | tests/ci/merge-integration.sh、check.yml |
| M4 ratchet-guard の件数（63 → 69）を手で書き、枝ごとにぶつかった。ratchet の種類の一覧も 5 か所 | ratchet-guard は「id が 1 回ずつ」と「下限 FLOOR 69」で確かめる（件数を足すたびに書き直さない）。--ids は流さずにこの 2 つだけ。ratchet の種類は 1 つの表（APP_KINDS・KINDS・ZERO・NOT_WRITTEN）から作る | ratchet-guard.mjs、ratchet.mjs |

## 確かめたこと（手元）

- ratchet：表にまとめる前と後で、数（summary）は testTexts が増えたほかは同じ。--update で書く limits も、testTexts のほかは同じ（diff なし）。
- testTexts：test-i2-stats.js に `/Select lines/.test(q.textContent)` の行を足すと「testTexts tests: 6 > 5」で止まる。`// text-ok:` を付けると止まらない。
- ratchet-guard --ids：69 件、id はすべて 1 回。
- mutate-core --list：1,325 件、--shard 1/2 は 663、2/2 は 662。
- merge-integration.sh：refactor/k10-lang-221（2e3b22f0、基点 a777c3ff）で流した。integration/2.2.1 d545fd6f と合わせ、作り直す一覧のぶつかりだけを作り直して MERGED=1。合わせた木で check:app・check:core・parts --check・function-map --check が 0。
- headroom：600 秒前に始めた形で 67 %（そのまま）、800 秒前で 89 % → exit 1。--core で 98.3 % の警告。

## まだのもの

- T4（試験は試す木を引数で受ける）：QCalc実装 が R3 で段 4 の試験の作りを直している最中なので、その後に見張りを足す。
- merged の仕事の中身は「速い確かめ」だけ。invariants（本物のエンジンと言語の 4 通り）は入れていない（M1 の型は testTexts が止める）。
