# release/2.1.0（2.1.0 / 54、Claude 開発チャット、2026-12-14）

担当：Claude（開発チャット「QCalc実装」）。指示：レビュー担当 12-14 14:40（D-040：2.1.0 を今週中に公開、実機 SH-M26 の確認は省略）、14:48 と 14:51（試験で見つかった不具合は、その場で fix/ のブランチで直してから入れる）。
基点：integration/2.0.1-codex **3482914**（第 6 回のレビューまですべて統合済み）。release/2.1.0 は main に入れていない。

## 1. ブランチ

| コミット | 内容 |
|---|---|
| 54627ab | 開発用の WORK-IN-PROGRESS.md と ui-review/ を外す（公開しない、AGENTS.md） |
| 6efb9ca | version.properties：2.1.0 / 54 |
| 2bf7cb9 | store/release-notes-2.1.0.txt（10 言語）。**AAB と APK はこのコミットから作った** |
| 76dc4e6 | この記録（途中） |
| 8561f1b | fix/run-all-args（下の「全体試験で見つけて直したもの」）。試験の道具だけで、アプリのファイルは 2bf7cb9 と同じ |

## 2. 全体試験（PENDING）

## 3. 開発用 800 問

| 版 | 問題集 | 結果 |
|---|---|---|
| release/2.1.0（6efb9ca、アプリのファイルは 3482914 と同じ） | handoff/reviews/problems/development-800.json と、D-031 で直した打つ式（39 問：因数分解 21、連立方程式 18。前回 fix/limit-sides の 800/800 と同じ打つ式） | **正答 800、誤答 0、未解答 0**（ページのエラー 0、692.8 秒） |

- 道具：spike/cas-eval の tests/cas-eval/run-eval.js と grade.py（採点だけ PC の SymPy 1.14.0・mpmath 1.3.0。製品には入れない、D-014）。試験用サーバーは x86 のエンジン（qalc-engine）と Giac（giac-engine-x86_64）。
- 評価だけに使う 200 問は使っていない（D-039：指示役が流す）。

## 4. 20 万桁の回帰

全体試験の段階の試験として流した（run_all.py、アプリと同じ arm64 のエンジンを qemu-aarch64-static で）。

| 試験 | 結果 |
|---|---|
| tests/phase4/precision.sh（√2 を 200,000 桁、独立の整数平方根と全桁を比べる） | **合格**（14 秒） |
| tests/phase2/precision.py（特殊関数、丸め、巨大整数、解析、ans・エンジンの再起動の 20 万桁、多言語の保存） | **6 合格、0 不合格**（10 秒） |

## 5. AAB と試験用 APK

作り方：2bf7cb9 の写し（git archive）で、Gradle 9.9.3（AGP、compileSdk 37、JDK 21、Android SDK）の `bundleRelease assembleDebug -Pqcalc.billing=true`（2.0.1 と同じ手順）。アップロード鍵は使っていない（署名はオーナー）。

| ファイル | 大きさ | SHA-256 | 確かめたこと |
|---|---|---|---|
| QCalc-2.1.0-billing-unsigned.aab | 27,566,443 バイト | c786cbcccb29d5c793510929b0b74196d2e6960505ee27ccf86007826df73c46 | bundletool 1.17.2 validate 合格（終了 0）。manifest：io.github.hiroshitsu.qcalc、versionCode 54、versionName 2.1.0、minSdk 24、targetSdk 36、compileSdk 37、extractNativeLibs true。権限は INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA、com.android.vending.BILLING（と AndroidX の DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION）。ネイティブは arm64-v8a だけ：libqalcengine.so、libgiacengine.so、libfilament-jni.so、libgltfio-jni.so、libarcore_sdk_c.so、libarcore_sdk_jni.so |
| QCalc-2.1.0-play-debug.apk（試験用） | 32,827,080 バイト | 383a13e6d12c403c5ee2ae6439f59f2208bc676f0ad7fc8e625295e4e0c5d996 | Gradle のデバッグ鍵で署名（…qcalc.debug、2.1.0-debug）。tests/phase2/apk.py 合格（スクリプトの中身と読み込みの順） |
| mapping.txt（R8） | 5,228,765 バイト | a4eacff59b1d22d7e268ec7e93f6879581858ce2934a38c54b69dec8e6af28ed | Play に上げる時の難読化の対応表 |

- 2.0.1 の AAB（15.6 MB）より大きいのは、Giac（libgiacengine.so、約 12.9 MB）、Filament と gltfio、MathLive・MathJax 4 の分。

## 6. リリースノート

store/release-notes-2.1.0.txt。言語のタグは 2.0.0 と同じ 12（en-US、en-GB、ja-JP、de-DE、es-ES、fr-FR、fr-CA、ko-KR、zh-TW、it-IT、pt-BR、id）。各 500 文字以内（数えた：en-US 494、en-GB 495、ja-JP 251、de-DE 457、es-ES 470、fr-FR・fr-CA 488、ko-KR 289、zh-TW 214、it-IT 468、pt-BR 466、id 451）。内容は説明書の「New in 2.1」と新しい機能のカード（記号計算、教科書入力、統計）と、第 4〜6 回のレビューの直し（丸めて出した値、履歴の CSV、バックアップの表示桁数）。

## 7. 未実施

- 実機（SH-M26、Android 16、デバイス保護 ON）：D-040 で省略。
- アップロード鍵での署名と Play へのアップロード：オーナーが行う。
- 評価だけに使う 200 問：指示役が流す。
- handoff/integration/audit.cjs（run_all.py の --audit：比べる 3 つの木を用意していない）。
