# fix/pilot-golden-tz：page-vm の試験の時間帯と時計（12-15、QCalc実装2）

- 担当：QCalc実装2。基点：fix/pilot-price-split-reading の f1afbd7（QCalc実装 の 31eed1b を含む）。対象：tests/lib/page-vm.cjs、tests/refactor/tz-independent.cjs（新規）、.github/workflows/check.yml。製品のコード（app/）は変えていない。
- 頼まれたこと（レビュー担当、12-15 14:56）：check（run 49472409877）が golden の保存 7 件の CSV の日時（期待 12:00、runner は 03:00）で落ちる。試験の中で時間帯と時刻を固定する。
- 着手したあとで、QCalc実装 が同じ直し（31eed1b：page-vm.cjs で TZ を Asia/Tokyo に固定し、効かなければ止める。記録 CI-TZ は handoff/quality/pilot-price-split.md）を push し、その check は GitHub で合格した（f1afbd7）。直しを二重にしないため、こちらは f1afbd7 の上に、足りない 2 点だけを足した。
- 統合：fix/pilot-price-split-reading に fast-forward で入る（f1afbd7 の子のコミットだけ）。

## 足したこと

| コミット | 内容 |
|---|---|
| bcb689e | 試験 tests/refactor/tz-independent.cjs：page-vm.cjs を使う試験の全部（tests/ を読んで見つける。足し忘れたら落ちる）と、vm の中の時計（Date.now、new Date、Date()、地方時の年月日・時刻・時差）を、7 つの時間帯（Asia/Tokyo、UTC、Pacific/Kiritimati（UTC+14）、Etc/GMT+12（UTC−12）、Asia/Kolkata（+05:30）、America/Los_Angeles、機械の既定）で、それぞれ別のプロセスで流す。全部が終了コード 0 のときだけ合格 |
| fc1da3b | page-vm.cjs：Date() を new なしで呼ぶと、固定の時刻ではなく本当の今の時刻を返していた。固定の時刻の文字を返す |
| 9e0a247 | check.yml に tz-independent.cjs の段を足す（CI の check は UTC の 1 つの時間帯でしか流れないため。手元で約 20 秒） |

## 不具合の記録（9 項目）

### CI-TZ-2（低、原因の種類：主 T）試験の時計が Date() で漏れる、時間帯の試験が 1 つの時間帯だけ

1. 発生原因：tests/lib/page-vm.cjs の固定の時計は、Date() を new なしで呼ぶと元の Date() を呼び、本当の今の時刻の文字を返した。CI の check は UTC だけで、手元はいつも TZ=Asia/Tokyo（この作業環境はコマンドに TZ を付ける）なので、時間帯に頼る試験はそれぞれ片方でしか落ちない。
2. 根本原因：時計を固定したときに、関数として呼ぶ形を確かめる試験がなかった。時間帯を固定した直し（31eed1b）の回帰試験が CI になかった。
3. 見つからなかった理由：M4（1 つの環境だけ）。今の golden は Date() の文字を使っていないので、答えには出ていない（今は無害）。
4. 暫定対策：なし（今の答えは変わらない）。
5. 恒久対策：(a) Date() も固定の時刻（fc1da3b）。(b) 時間帯が固定できなければ page-vm.cjs が止まる（31eed1b、QCalc実装）。(c) tz-independent.cjs を check で毎回（9e0a247）。
6. 横展開：Node の試験で時刻を使うもの（tests/refactor、tests/review6、tests/lib、core）を grep した。check6-strict.cjs は Date.UTC の固定の値だけ、core の単体と大きさの試験は時間の計測（Date.now の差）だけで、時間帯に頼らない。check6-strict を TZ=UTC で流して合格。ブラウザの試験は全体試験の側（ci/full-test、handoff/integration/ci-full-test.md）。
7. 再発防止試験：tz-independent.cjs。874ed51（31eed1b より前）では 21 回のうち 13 回が落ちる（golden の 7 件が日本時間以外の 6 つの時間帯で、時計の確かめが 7 回）。f1afbd7 では 7 回（Date()）。直した後は 21 回とも通る。正常な対照：Asia/Tokyo の golden と、どの時間帯でも price-split-sizes.cjs は直す前から通る。
8. 効果確認：手元（x86_64、Node 22）で tz-independent.cjs 21/21。TZ=UTC で price-split.cjs（1,345 件 全部同じ）、price-split-sizes.cjs（99 件）、check6-strict.cjs が終了コード 0。874ed51 の上の同じ直しでは TZ=UTC で check の全部の段（typecheck、check:core、単体、網、大きさ、ビルドの見張り 12/12、突然変異 311 件 残り 0、check6-strict）も通った。GitHub の上の check：run 49476903552（a302375、ubuntu-24.04、UTC）で全部の段が合格（足した段「every time zone」も含む）。
9. 残存リスク：Intl.DateTimeFormat を使う page のコードが入ったときは、時間帯の名前の表示が Node の ICU の版で変わりうる（今は使っていない）。

## 流していない試験

- ブラウザ、800 問、20 万桁：未実施（変えたのは Node の試験の仕組みだけで、app/ とエンジンは変えていない。D-050）。
