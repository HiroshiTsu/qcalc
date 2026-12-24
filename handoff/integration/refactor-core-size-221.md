# core の大きさと CI の混雑（2026-12-22、指示役・レビュー担当）

付録 D の統合（D-108）と一緒に入れた、動きを変えない 3 つ。

| 何を | なぜ | 確かめ方 |
|---|---|---|
| core/build-core.mjs：作る qalc-core.js に、core/src の説明文を入れない | UP-1 の直しで 289,377 / 290,000 バイトになり、次の人が足せなかった。18% が説明文で、起動のたびに読んでいた | 前と後の qalc-core.js を TypeScript の字句に分けて比べた：52,614 語が全部同じ。289,377 → 237,254 バイト。説明文は core/src に残る |
| 上限を 290,000 → 255,000 に下げる（core/test/budget.test.ts） | コードだけを数えるようになった | headroom：93% |
| .github/workflows/check.yml：記録（handoff/ の Markdown、ui-review/）だけの push では流さない | 5 つの枝で最大 15 分待った。記録だけの push が、前のコードの試験を取り消していた | handoff/refactor/ の一覧は今までどおり流す。統合は「コードのある最後のコミットの CI が合格で、その後は記録だけ」のとき |
| tests/ci/invariants.sh：試験の一覧を 1 行に 1 つ | 2 つの枝が試験を 1 つずつ足すと、必ず同じ行でぶつかった | bash -n、CI |

- 試験の期待値を変えた所：tests/refactor/build-core-guard.mjs の「説明文が残る」→「説明文が残らない」。理由は上の 1 行目。
- 合わせて直した所：0170 の updateArgHint は、角度を engineOpts() でなく設定 S から読む（同じ値。部品をまたぐ名前を増やさないため）。

## 追記（12-22 11:0x、指示役）：CI の 4 つの形、合わせるときの取りこぼし

5 つのチャットが同時に push し、1 つの枝の試験が 30 分以上待つようになった（push 1 回で 10 個の仕事、そのうち 4 個が 17〜20 分かかる I1〜I4 の 4 つの形）。

- I1〜I4 の 4 つの形（ふつう・de-lima・ja-tokyo・new）を全部流すのは、枝を合わせる所（integration/、review/integ…、release/、main）と pull request だけにした。直し 1 つの枝では、ふつうの形だけ。
- **integration に入る前に、必ず 4 つとも流れる**（確かめの枝 review/integ-221-*）。関門は弱くならない。
- test-failed-kept221（21 秒）を I1〜I4 の一覧に足した。test-toolopts221 は約 9 分（qemu）なので、全体試験で流す（指示役が手元で流し、4/4）。
- 指示役が、ぶつかりの印（<<<<<<<）の残ったファイルを手元で記録しかけた（push の前に気づいて戻した）。check に「印が残っていないこと」を足した。
- tests/ui/README.md は、両方の行を残す（.gitattributes の merge=union）。
