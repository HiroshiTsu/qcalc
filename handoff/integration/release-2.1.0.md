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

## 2. 全体試験（tests/server/run_all.py）

結果：**185 ジョブ、1,384 項目すべて合格、不合格 0**（アプリの不具合は見つからなかった）。ジョブごとの結果は [release-2.1.0-runs.tsv](release-2.1.0-runs.tsv)（run 1＝run_all.py、2＝サーバーを起動し直したあとの残り、3＝模擬サーバーつきの test-intervalanswer210）。

| 部分 | ジョブ | 項目 | 結果 |
|---|---|---|---|
| 段階の試験（P1 エンジン・Bridge・画面 10・保存・AR、P2 精度・3D の回転・時間、P3 Bridge・保存、P4 測定・20 万桁、state-gen、refcheck） | 15 | 73 | 全部合格 |
| 画面の試験 tests/ui（158 本。言語を取る 12 本は ja と en の 2 回） | 170 | 1,311 | 全部合格 |

- 試験用サーバーは x86 のエンジン（qalc-engine）と Giac（giac-engine-x86_64）。段階の試験はアプリと同じ arm64 のエンジンを qemu-aarch64-static で（P1-ui は Chromium の砂場を保つため、一般のユーザー nixbld1 で）。
- 開発用 800 問（3.）と 20 万桁（4.）も合格。
- 「約 3,000 項目」との違い：2.0.0 までの数え方には、12-12 になくなったリポジトリの外の試験が入っていた（state-generation.md）。今回はリポジトリの中の試験すべてと 800 問で、1,384 ＋ 800 ＝ 2,184 項目。

### 全体試験で見つけて直したもの

| 見つけたこと | 原因 | 直したこと | 流し直した試験と結果 |
|---|---|---|---|
| test-intervalanswer210 が ja・en の 2 回とも、約 3,240 秒止まったまま時間切れ（6 合格、ジョブは失敗） | **試験の道具**：run_all.py は、3 つめの引数を読む試験をすべて「言語を取る試験」として ja・en を渡していた。この試験の 3 つめと 4 つめの引数は模擬サーバー（tests/server/lossy_engine.py）の URL で、「ja」を URL として開こうとして待ち続けた。アプリの不具合ではない | fix/run-all-args（8561f1b、release/2.1.0 に早送りで入れた）：言語を取るのは LANG・LANGS・ONLY に 3 つめの引数を入れる試験だけ。test-intervalanswer210 には --sim・--simg で模擬サーバーを渡す（なければ URL だけ）。lossy_engine.py の使い方を、絶対パスで書くように直した（相対パスでは、サーバーがエンジンを各セッションのフォルダで起動するため見つからず、ページがエンジンを待ち続けた） | 走らせ方の確認（作られるコマンド：intervalanswer に 2 つの URL、言語の試験に ja・en）。test-intervalanswer210 を本物のエンジンと 2 つの模擬サーバー（Giac なし・あり）で：**10/10**（IA07〜IA09 の模擬も合格） |
| 画面の試験の途中で、試験用サーバーが止まった（その後の 48 ジョブが接続できずに失敗） | **作業環境**：裏で動かすコマンドの上限（2 時間）で、サーバーが止められた。アプリと試験の不具合ではない | サーバーを起動し直し、止まる前に合格していなかった 48 ジョブ（test-review201 から最後まで）をもう一度流した | **48 ジョブ、377 項目すべて合格** |

直したのは試験の道具だけ（アプリのファイル、エンジン、Giac、20 万桁、精度に触れない）なので、全体試験と 20 万桁・800 問は流し直していない（直した範囲は 1 つ）。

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

### アップロード鍵（12-14 18:29 から）

- 前のアップロード鍵（signing/qcalc-upload.jks、別名 upload、証明書の SHA-256 73:16:7B:03:1C:34:CC:0D:09:D2:A9:E1:D7:D1:E8:41:34:22:03:20:48:2A:B8:4B:80:0D:DB:0F:95:D2:E3:38）は、1.11.0 から 2.0.0 まで開発チャットの作業環境で署名に使っていた。12-12 に作業環境が作り直されたときに消えた（作業環境を全部探して、ない。Google ドライブにもない）。オーナーの手元にも見つからない（12-14 18:23）。
- オーナーの承認（12-14 18:29）で、新しいアップロード鍵を作った：別名 upload、RSA 4,096 ビット、SHA256withRSA、PKCS12、有効期限 2056-12-06、所有者 CN=QCalc upload key, O=HiroshiTsu。証明書の SHA-256 は 70:CD:7D:F9:7E:F5:81:C0:8C:62:2F:8A:59:24:72:F0:67:BE:9A:6E:C8:7A:7A:20:12:F7:06:FE:88:AF:74:44。パスワードは 32 文字の乱数で、画面にも記録にも出していない。鍵、パスワード、証明書（upload_certificate.pem、SHA-256 55033b6b70dcec4b5b5abac862946c5e8a7a173652df9734aab09a29d8c98f80）はオーナーにファイルで送った。リポジトリには入れていない。
- 新しい鍵で署名した AAB：QCalc-2.1.0-billing.aab、27,612,652 バイト、SHA-256 c8c9a5445913a36e6549d37e33dbeed1d3d052ae6245cd7431b9f32bafa8e176（上の未署名の AAB c786cbcc… に jarsigner -digestalg SHA-256 -sigalg SHA256withRSA で署名しただけ）。jarsigner -verify 合格、keytool -printcert の SHA-256 は新しい鍵と同じ、bundletool validate 合格、manifest は versionCode 54・versionName 2.1.0。
- Play に上げる前に、オーナーが Play Console の「Play アプリ署名」で、アップロード鍵のリセットを upload_certificate.pem で申し込み、Google の承認を待つ（承認までは、新しい鍵の AAB は受け付けられない）。アプリの署名の鍵（Google が持つ）は変わらない。

## 6. リリースノート

store/release-notes-2.1.0.txt。言語のタグは 2.0.0 と同じ 12（en-US、en-GB、ja-JP、de-DE、es-ES、fr-FR、fr-CA、ko-KR、zh-TW、it-IT、pt-BR、id）。各 500 文字以内（数えた：en-US 494、en-GB 495、ja-JP 251、de-DE 457、es-ES 470、fr-FR・fr-CA 488、ko-KR 289、zh-TW 214、it-IT 468、pt-BR 466、id 451）。内容は説明書の「New in 2.1」と新しい機能のカード（記号計算、教科書入力、統計）と、第 4〜6 回のレビューの直し（丸めて出した値、履歴の CSV、バックアップの表示桁数）。

## 7. 未実施

- 実機（SH-M26、Android 16、デバイス保護 ON）：D-040 で省略。
- アップロード鍵のリセットの申し込みと Play へのアップロード：オーナーが行う（署名は 12-14 に新しい鍵で済ませた。§5）。
- 評価だけに使う 200 問：指示役が流す。
- handoff/integration/audit.cjs（run_all.py の --audit：比べる 3 つの木を用意していない）。
- build-apk.sh の試験用 APK（ARCore 入りの自前の署名）：Gradle のデバッグ APK を試験用とした（2.0.1 と同じ）。
