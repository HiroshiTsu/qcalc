# integration/2.2.0（2.2.0・versionCode 56 の統合、D-056）

- 担当：Claude（QCalc実装）。頼み：レビュー担当 12-19 18:07（D-056、オーナーの決定 12-19 18:01・18:05）。
- 基点：release/2.1.1 の 99d4fe8（公開した 2.1.1、アイコン E）。
- 段ごとに、入れたブランチ、試験、未実施をここに書く。版の番号（2.2.0 / 56）は最後の段で変える。

## 段 ①〜③（12-19）

| 段 | ブランチ | 記録 | このブランチで流した試験 |
|---|---|---|---|
| ① 20 万桁でかたまる | fix/hp200k-freeze（a2b1743 ほか） | handoff/integration/fix-hp200k-freeze.md | test-hp200k 6/6 |
| ② D-053 | fix/tool-unit-buttons（24538b2 ほか） | handoff/integration/fix-tool-unit-buttons.md | test-unitbuttons220 6/6 |
| ③ 評価の頼み方・最初の例・Pro の画面 | feature/retention-2612（9bc5584 と、QCalc実装2 の独立レビューへの対応 791ffce） | handoff/integration/feature-retention-2612.md、handoff/reviews/claude2-20261219-retention-2612/ | test-retention212 ja・en 6/6 |

- 合わせた後に流した試験：GitHub の check の手順を全部（型の確かめ、コアの作り直しと比べ、コアの試験、price-split、price-split-sizes、engineform-long、long-answer、regex-scan、regex-same、review-rules、build-core-guard、check6-strict。mutate-core はコアを変えていないので流していない）。すべて終了コード 0。
- 衝突：.github/workflows/check.yml だけ（①と③が同じ所に手順を足した）。両方を残した。
- 試験のエンジン：devtools/engine-x86-211（release/2.1.1 の bridge/qalc-engine.cc から 12-19 に作った PC 用。前の devtools/engine-x86 は 12-12 の古いもので、set_ans の試験が落ちる）。

## 段 ④〜⑤ と D-056 の残り（12-19〜12-20）

レビュー担当 12-19 21:55（D-056「リファクタリングの全部を 2.2.0 に」）と 22:11（使われない 3 つの関数を消す承認）による。段ごとの記録は handoff/integration/ のそれぞれのファイル。

| 段 | ブランチ（integration への合流） | 記録 |
|---|---|---|
| it.js の構文 | fix/it-syntax-level（5395691） | （コミットの説明） |
| R1 土台 | refactor/r1-foundation（d08782b） | refactor-r1-foundation.md |
| R2 数・答え・履歴 | refactor/r2-core（9f1d0c4）、fix/r2-safestore（69a2c7a、03e0654） | refactor-r2-core.md、fix-r2-safestore.md |
| R3 エンジンの門・非同期 | refactor/r3-gate（c37c2e3） | refactor-r3-gate.md |
| R4 app.js を部品に | refactor/r4-split（c0b1698） | refactor-r4-split.md |
| 【４】使われない関数 | refactor/r5-unused-list（c350b8f）、refactor/remove-unused（f341c5c） | handoff/refactor/unused-request.md |
| QRF-26・27・30 | fix/result-rounding（6224d4e） | fix-result-rounding.md |
| R5 Clock | refactor/clock（13ba977） | refactor-clock.md |
| 【５】J6-05 | feature/regression-residuals（8c2d8d1） | feature-regression-residuals.md |
| 【１】FieldPolicy | refactor/field-policy（9a1fe18）、fix/field-policy-rules（9ce4dbb） | refactor-field-policy.md |
| 【１】Codec | refactor/codec-tools（df4e41e）、fix/codec-tools-rules（0d7e0bf） | refactor-codec-tools.md |
| 【１】EngineGate | refactor/engine-gate-tools（6ab0fc1）、fix/engine-gate-tools（96ca04b） | refactor-engine-gate-tools.md |
| 【２】型 | refactor/page-types（fd1e973） | refactor-page-types.md |
| 【２】訳 | refactor/i18n-orphans（25d9f36） | refactor-i18n-orphans.md |
| 【２】C++ のサニタイザー | refactor/cpp-sanitizers（c62a175） | refactor-cpp-sanitizers.md |
| D-054 S1（QCalc実装2） | feature/symbols-d054（2273c77、8f73932） | feature-symbols-d054.md |
| 【３】名前空間 QC | refactor/parts-qc（e075e74） | refactor-parts-qc.md |
| 引き継ぎ | refactor/notes-impl2（727d77a） | notes-qcalc-impl-2.2.0.md |

## 途中の確認：版 2.2.0（56）の準備と、d1d73db での試験（12-20）

**これは最後の試験ではありません。** D-060【５】（12-20 02:5x）で、最後の試験と AAB は、D-054 の S2〜S4 と D-060【１】〜【４】が全部入った後に 1 回だけと決まりました（D-056・D-013）。下の結果は途中の確認として残します。

- feature/release-2.2.0-prep：version.properties を 2.2.0 / 56 に変えた。15 言語のリリースノートは store/release-notes-2.2.0.txt（205〜495 文字、スクリプトで数えた）。store/listing-en.md に貼り方を書いた。
- 試験（途中の確認。最後の試験はこの後に 1 回だけ）：

| 試験 | 対象 | 結果 |
|---|---|---|
| 20 万桁（tests/phase4/precision.sh、qemu-aarch64） | アプリのエンジン（app/jniLibs、a4a20f2 と比べる） | PASS 200000 digits。答えは 3 回とも同じ。時間は 1.9〜2.1 秒、メモリは 31 MB |
| 800 問（tests/cas-eval、spike/cas-eval の run-eval.js と grade.py） | integration 727d77a のページと、PC のエンジン（devtools/engine-x86-211）・Giac | **800/800 correct**、ページの誤り 0。問題集の式で 761 correct・21 form（因数分解の問題で、因数分解を打っていない）・18 none（連立方程式で、打つ式がない）。その 39 問を、2.1.0・2.1.1 と同じほかの式（handoff/poc/cas-eval/other-candidates.json：「(…) to factors」と solve([…], [x, y])）で流して全部 correct。800 問で 678 秒＋39 問で 27 秒。時間切れ 0、いちばん遅い答えは 2.0 秒。エンジンの最大 16.1 MB、Giac は 15.8 MB。2.1.1 の答えのファイルはこの作業場にないので、答えの文字の比べはしていない（判定は 2.1.1 と同じ 800/800） |
| エンジンのサニタイザー | bridge/qalc-engine.cc | 報告 0（refactor-cpp-sanitizers.md） |
| CI と同じ手順（28 段） | integration d1d73db（版を上げた後） | fails=0（12-20、TZ=UTC） |
| 全体試験（GitHub の full-test.yml） | — | オーナーが GitHub で流す（まだ） |
| 実機（SH-M26、Android 16、デバイス保護 ON） | — | オーナー（まだ） |

- AAB（途中で作ったもの。**使わない**）：D-060 が届く前の 02:44 に、d1d73db から devtools/build-220.sh で作った。D-060【５】で「まだ作らない」と決まったので、オーナーには渡さず、アップロードにも使わない。確かめたこと（ビルドの手順を確かめるため、記録だけ残す）：
  - QCalc-2.2.0-billing-unsigned.aab：27,608,427 バイト、SHA-256 156391365596bde1c76e3d3eda9d348966007a9a46ff2eeb083a2894c6a004c6。bundletool 1.17.2 validate 合格（終了 0）。manifest は versionCode 56、versionName 2.2.0、package io.github.hiroshitsu.qcalc。app.js・qalc-core.js・qc-num.js・index.html・i18n-de.js・style.css は d1d73db の木と同じ（SHA-256）。ネイティブのライブラリは 6 つ（2.1.1 と同じ）。
  - QCalc-2.2.0-play-debug.apk（試験用）：32,876,463 バイト、SHA-256 52a372f31573bf179a83b31cbc9b8f10474ba5b4a6a668822ddf9319a3bec0b7。tests/phase2/apk.py 合格（スクリプトの中身と読み込みの順番）。
  - mapping.txt：5,228,765 バイト、SHA-256 a4eacff59b1d22d7e268ec7e93f6879581858ce2934a38c54b69dec8e6af28ed（2.1.1 と同じ。Java は変わっていない）。
- 最後の AAB は、全部が入った integration から作り直す。そのときの大きさと SHA-256 は、この記録の「最後の段」に書く。


## オーナーの決定 D-060（12-20 02:5x）

上の 4 つへの答え。

| | 決定 | 進め方 | 記録 |
|---|---|---|---|
| 【１】文の ID への移し替え | 2.2.0 に入れる（動きを変えない移し替えとして） | 10 言語の表示が前後で同じことを網で確かめる | 済み（d41acd4）：[refactor-i18n-ids.md](refactor-i18n-ids.md)。呼び出し 10,053 か所に ID、8 言語のキー 61,092 個を ID に。網（10,069 か所 × 10 言語）の違いは 0。CI に --check、その見張り、説明書の確認。**QCalc実装2 の feature/symbols-d054 は、記録の「ブランチを合わせる手順」で合わせる**（捨てる checkout で試した）。途中で見つけた前からの不具合（正規表現の look の 4 つの文に訳がない）は fix/regex-look-texts で直す |
| 【２】SAN-01 | 2.2.0 で直す。define_var・define_func（catalog・user_defs・delete_def も）を watchdog の対象にする。bridge で式の長さの上限を、ページの MAX_INPUT と同じ 2 万文字にする。ページは定義の返事に時間の上限を付ける | 先に落ちる試験（2 万文字の定義）を書く。エンジンを作り直したら、20 万桁とサニタイザーも流す | 済み：[fix-san01-definitions.md](fix-san01-definitions.md) |
| 【３】legacy の exprNum・exprIn（181 か所）を 0 に | 2.2.0 でする | 前後の答えを比べる網（golden net）を先に作る。移すだけのコミットと動きを変えるコミットを分け、答えが変わる所は理由と根拠を記録する | 済み：[refactor-expr-exact.md](refactor-expr-exact.md)。ページの呼び出しは 0。core の 2 つの関数とファイル legacy.ts の削除はオーナーの判断待ち（unused-request.md の 3 回目）。道具の表示の値も 10 進に（836b0c2）：[refactor-tools-decimal.md](refactor-tools-decimal.md)（ローン・積立・CAGR は JavaScript のまま。EX6 125 件、expr-values の pageDigits 82 → 17）。途中で見つけた道具の訳のない 35 文は [fix-tool-texts.md](fix-tool-texts.md)（aa35474） |
| 【４】QalcCore.legacy.boxNum | 消す | 消すだけのコミットと、影響範囲の試験 | 済み：[refactor-remove-boxnum.md](refactor-remove-boxnum.md) |
| 【５】最後の試験と AAB | 全部を合わせた後に 1 回だけ（D-056・D-013） | D-054 の S2〜S4（QCalc実装2）と【１】〜【４】が入った後に、800 問・20 万桁・サニタイザー・AAB を 1 回だけ。リリースノートに D-054 の入力と辞典を書き足す。全体試験（GitHub）はオーナーがその後に流す | — |

## オーナーに決めてもらうこと（2.2.0 の前）

1. 文の ID への移し替えを 2.2.0 に入れるか、次の版にするか（refactor-i18n-orphans.md）。
2. SAN-01：関数の定義に時間か長さの上限を付けるか。エンジンの変更（refactor-cpp-sanitizers.md）。
3. legacy の exprNum・exprIn（181 か所）を 0 にする作業を 2.2.0 でするか。道具の計算を 10 進に移すので、動きの変更が大きい。
4. QalcCore.legacy.boxNum を消してよいか（unused-request.md の 2 回目）。
