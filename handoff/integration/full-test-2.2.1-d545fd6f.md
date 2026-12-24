# 2.2.1 の全体試験（d545fd6f、段 0〜5 と K7〜K10 が全部入った木）（QCalc実装、2026-12-22）

- 依頼：レビュー担当 12-22 05:3x（計画の最後の作業、全体試験を 1 回）。
- 対象：integration/2.2.1 の d545fd6f（版 2.2.1・versionCode 57）。
  - 計算エンジン（電話）0eec1f13…、Giac（電話）0f071089…（K9 と同じ）。
  - PC のエンジン：計算エンジン b45b432a、Giac ebefdfd8（K9 の bridge から作ったもの。d545fd6f の bridge は K9 と同じ）。
- 試験用のサーバー（tests/server/dev_server.py）：
  - 8787：PC の計算エンジンと Giac。
  - 8788：lossy_engine と電話の計算エンジン（qemu）。
  - 8789：8788 に Giac を足した。
  - 8790（流し直しだけ）：slow_engine と電話の計算エンジン（I3 のため。tests/ci/invariants.sh と同じ）。
- 試験の作りの直し：fix/full-test-harness-221（fd40a3c4 と、その後のコミット）。製品のコードは変えていない。

## 結果（全部合格。試験の作りを直して流し直したものを含む）

| 段 | 結果 |
|---|---|
| サニタイザー（tests/sanitize：ASan・UBSan・LSan） | メモリ 0、未定義 0、リーク 0（88 の依頼）。refcheck 690/693（前からの 3 件） |
| エンジンの段（run_all --only phase、15 job） | 73 合格・0 失敗（下の 1 を直して流し直した）。20 万桁 PASS（current 1.73 s、31.4 MB） |
| engine-defs（電話のエンジン、qemu） | 32/32 |
| giac-store（電話の Giac、qemu） | 4/4 |
| 800 問（run-eval、8787） | 800/800 correct（39 問の別の式を合わせて）、675.0 s、ページの誤り 0。エンジン 19,968 KB、Giac 12,020 KB |
| ε0・μ0 の 3 問 | 8.9875518 km/μF、400 nT、299.792458 km/ms |
| 画面の試験（run_all --only ui、212 job、2 本ずつ） | 1 回目 1,575 合格・7 失敗（11 job）。下の 2〜4 を直して 11 job を流し直し：110 合格・0 失敗。合わせて 1,655 合格・0 失敗 |

- 800 問の比べ：答え・判定・メッセージ・Giac・検算は、780b83fe の回（run-800-merged）と同じ。
  - input の違い 273 件は、どれも片方が空（答えを読む時刻の揺れ。780b83fe の回と同じ）。

## 試験の作りで止まったもの（製品の不具合ではない）

1. エンジンの段の 3 本（P1-bridge、P3-storage、SG-state-gen）：「QalcCore is not defined」。
   - 段 3（K4）から、ページの Bridge と保存は QalcCore.fresh・QalcCore.persist を使う。この 3 本は app.js の一部を vm で動かし、qalc-core.js を読んでいなかった。
   - CI の check には入っていない（全体試験だけ）ので、780b83fe の後は誰も流していなかった。
   - 直し：fd40a3c4（core を先に読む。ページと同じ順）。P1-bridge 2/2、P3-storage 3/3、SG-state-gen 28/28。
   - P1-ui は、root では Chromium のサンドボックスが動かないので、前回と同じくふつうの利用者（nixbld1、--user）で流した：10/10。
2. 画面の 6 本（I1、I2-display、I4、K8、review8graph、I3）：すぐ止まった（0 件）。
   - サーバーを BASE で受け取る試験で、run_all は BASE を渡していなかった（自分の 8877 に行った）。
   - 直し：run_all が BASE を渡す。I3 は遅いエンジンが要るので --slow（なければ流さない）。
   - 流し直し：I1 20/20（I1-E5 の Giac は GIAC_BASE=8787）、I2-display 6/6、I3 9/9、I4 10/10、K8 6/6、review8graph 10/10。
   - I1〜I4・K8 は、CI の invariants（4 つの形）でも d545fd6f で合格している。
3. 画面の 4 本（notememos210、notepaste210、reuse200 の RU03・RU04、vtable122 の VT11）：計算メモの保存を、段 3 の前の形（memos がすぐ下）で読んでいた。
   - 段 3 から、計算メモは { kept: 1, nf, t: メモ } で保存する（notecsv210 は読み方を直してあった）。RU04 の詳しい出力には、t の中にメモがあった。
   - 直し：中の t を読む。流し直し：notememos210 4/4、notepaste210 6/6、reuse200 9/9、vtable122（ja 15/15、en 15/15）。
4. vtable122-en：「Target crashed」。
   - 同じ時に手元で流していた mutate（T2b の lex.ts）の 1 つの変異がメモリーを 4.7 GB 使い、OOM でブラウザーも止まった。全体試験の側の原因ではない。流し直して 15/15。

## 流していないもの

- 実機。AAB は作っていない（R1・T1・R2・T2b などの直しが入った後に作る：レビュー担当 05:42【２】・06:37【２】）。
