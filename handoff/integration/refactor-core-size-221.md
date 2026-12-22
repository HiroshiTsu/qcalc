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
