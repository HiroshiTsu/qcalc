# QCalc 統合指示書 第2版

## 2.0.x の安定化と次世代版の開発（Claude・Codex・ChatGPT 共同）

- 2026-12-12 21:17 の変更：Codex に予定していた作業（トラック C、handoff/agents/codex.md の C-1〜C-4）は、オーナーの指示で Claude「QCalc実装」が担当します（handoff/agents/qcalc-impl.md）。「QCalc実装」は Claude の開発チャット（旧名「Qalculate Android版」）で、この指示書の「開発チャット」と同じです。2.0.1 の作業（A-1・A-2）を終えてから、リファクタリングに移ります。Codex には、指示役が新しく書くまで作業を割り当てません。

- 2026-12-12 22:46・22:48 の変更（D-013、D-014、D-006）：次の版は、2.0.1 の修正とリファクタリングに加えて、新しいライブラリ（Giac、MathLive、MathJax 4、Filament。Vulkan は Filament の中で使う）を入れ終えてから公開します。2.0.1 の修正だけを先には出しません。全体試験は最後に 1 回だけです。記号計算は Giac を入れ、SymPy は試験の答え合わせだけに使い、SymEngine は入れません。版の番号は 2.1.0 にします（D-015、オーナーが決定）。

- 改訂：2026年12月12日（第1版：2026年12月9日、オーナーと ChatGPT で検討）
- 指示役：Claude「別エージェントへの作業振り分け」（以下「指示役」）
- 対象：https://github.com/HiroshiTsu/qcalc（基点は integration/2.0.1-codex）
- 第1版の要件（第1版の §3、§5〜§13、§21）は、この版でも有効です。この版は、12 月 12 日時点の実際のソース・試験結果・最新の技術情報に合わせて、状況・技術の選び方・担当・順番を直したものです。

---

## 0. 第1版からの主な変更

1. 作業を 3 つのトラックに分けました。2.0.x の安定化（A）を最優先にし、次世代版（B）は調査と試作（PoC）から始めます。リファクタリング（C）は両方の土台です（§2）。
2. 12 月 12 日までに済んだ作業を記録しました。済んだ作業は繰り返しません（§3）。
3. 実際のソースで技術構成を確かめ、第1版の表を直しました（§4）。たとえば、AR は WebView ではなくネイティブの画面で、CAD はすべて三角形メッシュで測っています。
4. 候補技術の最新版・ライセンス・Android 16 の高度な保護（デバイス保護）との関係を調べ直しました（§6）。
5. 第1版の案から、次の点を変えました（§7）。
   - 3D：数学のグラフは独自の WebGL 2.0 を育てます。Filament は、まずネイティブの AR 画面と「リアル表示」から試します。
   - 記号計算：Giac を第一候補に加えます。SymPy は製品に入れず、試験の答え合わせ（基準）に使います。
   - 高精度：同梱の FLINT（旧 Arb）で「保証できる桁数」を出します。新しいライブラリは要りません。
   - 重い計算エンジンは、今の libqalculate と同じく別プロセスで動かします。
6. エージェントごとの作業指示書を handoff/agents/ に置きました（§12）。決めたことは handoff/plan/decisions.md に記録します。

---

## 1. 情報の置き場所（GitHub を共通の基盤にする）

チャットにだけ残した情報は、ほかのエージェントから見えません。結果と判断は、必ず次の場所に書いてコミットします。

| 場所 | 中身 |
|---|---|
| AGENTS.md・CLAUDE.md | 全エージェント共通の決まり |
| handoff/plan/next-gen-plan.md | この指示書 |
| handoff/plan/decisions.md | 決めたことと理由（判断の記録） |
| handoff/agents/*.md | エージェントごとの作業指示書 |
| handoff/integration/ | 2.0.1 の統合の記録、試験結果、次の作業（next-tasks.md） |
| handoff/reviews/ | 独立したレビュー（ChatGPT など） |
| handoff/poc/<名前>/ | PoC の結果（測定値、条件、採否の案） |

---

## 2. 3 つのトラック

| トラック | 目的 | ブランチ | 主な担当 |
|---|---|---|---|
| A 2.0.x の安定化 | 修正（保存の世代 P1、#n と ans、ans の桁）を integration にまとめる。公開は B の後（D-013） | fix/、integration/、release/ | Claude 開発チャット、オーナー |
| B 次世代版 | PoC で確かめてから、承認済みのライブラリ（Giac、MathLive、MathJax 4、Filament）を入れる（D-013、D-014） | spike/<名前>（試作）、feature/<名前>（製品用）、plan/（設計） | Claude 開発チャット、ChatGPT、指示役 |
| C リファクタリング | 動作を変えずに分割し、試験しやすくする | refactor/<名前> | Claude「QCalc実装」 |

決まり：

- A が最優先（作業の順番）です。B と C は、A の修正が integration に入るまで、保存（app.js の store、StateStore.java）と Bridge（engine-bridge.js）に触れません。
- B の試作は spike/ に置きます。PoC の基準（§8）を通ったら、設計を短く書いて handoff/poc/ に置き、feature/<名前> で作り直し、関門 G2 を通してから integration に入れます。Giac、MathLive、MathJax 4、Filament の採用はオーナーが承認済みです（D-014）。基準を満たせない時は、測定値を付けてオーナーに報告し、決めてもらいます（D-013）。
- 次の版の公開は、A・B・C を integration にまとめ、全体試験を 1 回流した後です（D-011、D-013）。
- C は integration に入れる前に、試験と独立したレビュー（§10 の関門 G2）を通します。
- 公開中の 2.0.0（main d98bd38）と、2.0 の掲載情報・動画の作業には影響を与えません。

---

## 3. 済んだ作業（重複して行わない）

| 作業 | 担当 | 記録 | 状態 |
|---|---|---|---|
| 2.0.0 の公開（サイトとアプリ） | Claude、オーナー | main d98bd38 | 済み |
| 第1〜4段階：基準試験、品質、リファクタリング（通信の分離ほか）、性能測定、55 組のブランチ比較 | Codex | 最終 442dc9a、資料 7e8cc02（codex/integration-review） | 済み |
| Codex の 23 コミットを feature/2.0.1 に統合 | 指示役 | integration/2.0.1-codex 024ac18、handoff/integration/claude-integration.md | 済み、push 済み |
| 共通の決まり（名前、ライブラリ、担当、ブランチ） | 指示役 | AGENTS.md（b2b838f、296a6c5） | 済み |
| 次の作業の割り振り | 指示役 | handoff/integration/next-tasks.md（c68b3a9） | 済み |
| 3D 回転の分離案の再評価 | 指示役 | next-tasks.md | 済み。取り込まず、math3d.js への分割で扱う |
| 計算エンジンとの通信の分離（ChatGPT、chatgpt/refactoring 7418cb8、PR #14、main 向け・未マージ） | ChatGPT | PR #14 | 統合版にはこれを改良した版（タイマーの解放つき、Codex）が入っている。PR #14 は取り込まない（main に入れない） |
| 数式の表示・編集の共通化と回帰試験（5,141 件の比較）、通信の回帰試験（12 項目） | ChatGPT | refactor/chatgpt-patches（22215d6）、handoff/refactor/chatgpt-patches.md | 済み（12-12）。統合版に当たり、5,141 件の比較、通信の試験 13 項目、画面試験、20 万桁の試験が合格。次の版（2.0.1）に一緒に入れ、最後の全体試験で確かめる |
| 2.0 の掲載情報（画像・動画・カスタムの掲載情報） | 指示役、オーナー | Play Console、YouTube | 済み（タブレット画像は 12-12 に 5 つの掲載情報・13 言語へ入れ、審査に送信） |

統合候補（integration/2.0.1-codex）で流して合格した試験：

- tests/phase1/bridge.cjs、tests/phase3/bridge.cjs、tests/phase3/storage.cjs（3 件）
- tests/phase3/state.sh（初期、復元、全体、並行、最大 12,582,908 バイト、容量超え、壊れた UTF-8）
- tests/phase4/precision.sh：200,000 桁で基準と同じ sha256。1.63〜1.72 秒、最大メモリ約 31.5 MB
- tests/phase2/precision.py：特殊関数、丸め、√2・ans・再起動（20 万桁）、多言語の状態
- 画面試験：test-review201（英語・日本語とも 10/10）、test-boot200 7/7、test-reload200 6/6、test-cadpro200 6/6、英・日・独の起動でページのエラー 0
- 性能（5 回の中央値、統合前→統合後）：保存 66.24→66.62 ms、読み込み 73.09→64.03 ms（−12.4%）、JVM の RSS 132,956→111,704 KiB（−16.0%）

まだ流していない試験（合格ではありません）：

- 全体試験（約 3,000 項目）、APK と AAB のビルド、課金
- SH-M26（Android 16、デバイス保護 ON）の実機試験、WebView の長時間試験、電池の測定
- tests/phase1/ui.cjs、startup.cjs

作業中：

- 保存の世代の逆転（P1）の修正：12 月 12 日に開発チャットへ依頼（ブランチ fix/state-generation）

---

## 4. 今の技術構成（12 月 12 日に integration/2.0.1-codex で確認）

| 分野 | 実際の構成 | 第1版との違い |
|---|---|---|
| 画面 | Android WebView、HTML・CSS・JavaScript。app.js は 30,793 行、JavaScript 全体で約 11.2 万行。10 言語 | 言語数を追記 |
| 数式入力 | 独自のキーとフォーム、□ の箱のひな形（分数、積分など） | 同じ |
| 数式表示 | KaTeX 0.19.6（今の最新の安定版）と mathview.js | 版を追記 |
| 計算エンジン | libqalculate 5.13.2（最新）、GMP 6.3.0、MPFR 4.2.2、FLINT 3.6.0（旧 Arb を含む）、libxml2 2.15.4 を静的にリンクした arm64 の実行ファイル。別プロセスで動かし、1 行ずつの JSON を標準入出力でやり取りする。既定 30 秒の時間切れと見張りあり（Engine.java） | 別プロセスであることを追記 |
| 精度 | 最大 200,000 桁は QCalc Pro、無料は 1,000 桁（app.js の MAX_PRECISION、FREE_MAX_PRECISION） | 無料の上限を追記 |
| 途中式 | 1.18 から（無料）。app.js の stepJob ほか | 追記 |
| 2D | Canvas 2D | 同じ |
| 3D | 独自の WebGL 2.0（app.js 17,920 行目付近から）。MSAA、GGX、影、depth peeling（6 層、回転中は 4 層）、材質ごとの表現。WebGL 2 がなければ Canvas 2D | 行番号を更新 |
| CAD | DXF・SVG・STL・OBJ・PLY は自前の JavaScript（cad.js、cadp.js）。STEP・IGES は occt-import-js（WebAssembly、約 7.6 MB）。どれも三角形メッシュにしてから測る | 第1版の「Open CASCADE」は WASM 経由だけ。B-rep の正確な形は持っていない |
| AR | ARCore 1.57.0 のネイティブ画面（ArMeasureActivity、GLSurfaceView、OpenGL ES 2.0） | WebView ではない |
| 保存 | StateStore.java（一時ファイルから置き換える原子的な書き込み、400 万文字・12 MB の上限）と localStorage | 追記 |
| Android | minSdk 24（Android 7.0）、targetSdk 36、compileSdk 37.2、arm64-v8a のみ | 追記 |
| その他のライブラリ | Play Billing 9.1.0、In-App Review 2.0.2 | 追記 |
| 試験 | tests/phase1〜4、tests/ui、tests/ar、全体試験（約 3,000 項目） | 追記 |

注意：STEP・IGES の読み込みは WebAssembly を使っています。デバイス保護 ON での速さと動作を、実機で確かめる必要があります（§6.2）。

---

## 5. 絶対条件（第1版の §3 を引き継ぎ、補ったもの）

- Android 16 のデバイス保護（高度な保護）を ON にしたまま、主な機能が動くこと。利用者に保護の解除を求めないこと。WebGPU を必須にしないこと。
- 最大 200,000 桁（Pro）と 1,000 桁（無料）の計算を保つこと。数値を JavaScript の Number、FP32、FP64 に変換しないこと。エンジンとの受け渡しは文字列で行うこと。
- 既存の機能、計算の精度、10 言語、保存データ、無料と Pro の区分を保つこと。一度無料にした機能を Pro にしないこと。
- 2.0 の公開・掲載情報・動画の作業に影響を与えないこと。
- ライセンス：アプリは GPL v3 以降で配っています（MPFR が LGPL v3 以降のため）。MIT、BSD、Apache-2.0、LGPL のライブラリは組み込めます。GPL のエンジン（libqalculate、候補の Giac）は、今と同じく別プロセスで動かします（§14 のリスクを参照）。ソースの提供の案内は消しません。
- 計算はオフラインで行い、外部の AI やクラウドに頼らないこと。広告なしの方針を保つこと。
- 新しいライブラリ：製品のブランチ（integration、release、main）に入れるのは、オーナーの承認の後だけです。spike/ では、比較のために置いて構いません（決定 D-004）。

---

### 5.1 高精度計算の必須要件（2026-12-12、ChatGPT からの追加の指示）

現在の QCalc は最大 200,000 桁の高精度計算に対応しています。次世代版への技術刷新では、次を厳守します。右の欄は、この計画のどこで守るかです。

| 要件 | この計画での扱い |
|---|---|
| 最大 200,000 桁の計算精度を絶対に低下させない | §5、関門 G2・G3（20 万桁の試験） |
| libqalculate、GMP、MPFR、FLINT（旧 Arb）による既存の高精度計算の土台を維持し、強化する | 決定 D-002、§7.4 |
| SymPy や SymEngine は、既存のエンジンを補う目的で検討する | §7.3（Giac を含めて比較。置き換えはしない） |
| JavaScript の Number や GPU の浮動小数点数への変換による精度の損失を防ぐ | §5（数値は文字列で受け渡す）、§7.5（GPU は描画だけ） |
| 数式の入力、解析、計算結果、履歴、保存、再編集のすべてで精度を保つ | §7.7（履歴に原文・式・精度を持たせる）、PoC-1 の往復の比較 |
| 将来の 100 万桁以上の計算の実現性を調べる | PoC-4 に含める（時間、メモリ、保存の上限 400 万文字、受け渡しの上限を測る） |
| 速度、メモリ、誤差の保証、特殊関数の対応範囲を改善する | PoC-4（FLINT による保証桁数、特殊関数ごとの時間とメモリ） |
| Android 16 のデバイス保護 ON を保つ | §5、§6.2、PoC-0 |
| 既存版との回帰試験で、精度が落ちていないことを示す | 下の「20 万桁の回帰試験」 |

20 万桁の回帰試験（数値や表示に触れる変更のたびに流す）：

- tests/phase4/precision.sh：変更の前の版と後の版で、20 万桁の結果の sha256 が同じこと。
- tests/phase2/precision.py：特殊関数、丸め、√2・ans の保存と再起動（20 万桁）、多言語の状態。
- 桁数：100、1,000、1 万、5 万、10 万、20 万桁。PC の mpmath（もっと高い精度）や既知の値でも答え合わせをする（ChatGPT の作業 R-5 の基準値）。
- 結果は、流したものだけを書く。模擬の通信で桁数を保てたことと、実際の計算の精度は別に扱う。

### 5.2 数学解析の正しさ（2026-12-13、ChatGPT の提案 handoff/reviews/chatgpt-math-accuracy-20261213.md）

指示役が確かめたこと（12-13、Giac は integration の libgiacengine.so を qemu で）：

| 提案の項目 | 今の状態 |
|---|---|
| 91 問の結果（Giac 89 正しい・0 誤り・2 未解答、libqalculate 72・3・10・非対応 6） | 記録と一致（problems-prod.json） |
| D09 ∫₀¹ ln(1+x)/x dx = π²/12 | Giac も未解答（近似値 0.822467033424 だけ）。項別積分の先の和 Σ(−1)^(k+1)/k² は Giac が π²/6 − π²/12 と求める（形の整理は要る） |
| D12 ∫₀^(π/2) ln(sin x) dx = −π ln 2/2 | Giac も未解答（近似値 −1.08879254085 だけ）。∫₀^π ln(sin x)、∫₀^(π/2) ln(cos x) も未解答 |
| 2 つのエンジンの答えが違う時に数値で確かめ、合わない方は出さない | 実装済み（D-018、feature/cas-giac） |
| 定積分の答えを、エンジンの数値積分と比べる | 実装済み（エンジンが数値を出せた時だけ） |
| Giac だけが答えた時の検算（不定積分を微分して戻す、方程式に代入、微分方程式の残差と初期条件、固有値の det(A − λI) = 0） | 未実装。Giac に simplify(diff(F) − f) と subst があり、使える（試して 0 を返した） |
| 答えの状態の区別（厳密、近似、検算済み、未検証、部分解、解なし、発散、時間切れ、エンジン間の不一致） | 一部（= と ≈、「Giac で計算」、計算できなかった理由の文）。「検算済み」「未検証」の区別はない |
| FLINT のボール演算による誤差の保証 | 未実施（PoC-4、D-008 の提案のまま） |
| 1,000〜100,000 問の評価、使わない評価用の問題の分離 | 未実施（今は refcheck 693 式と 91 問） |

方針（提案を受けて。PoC-10〜12 は全部 2.1.0 に入れる、D-024。検算で合わない答えは出さず、検算の方法がない答えは今までどおり出す）：

- 答えだけを書き込む（ハードコード）ことはしない。D09・D12 は、適用の条件を持つ一般的な変形（項別積分と収束の確認、対称性と倍角、ベータ関数とその微分など）として作り、元の問題・似た問題・条件を満たさない反例で試す。近似値を厳密な答えとして扱わない。
- 2 つのエンジンの一致や、決まった相対誤差だけを「証明」として扱わない。誤差の範囲を示せない時は「保証済み」と書かない。検算できないことと誤りを分ける。
- SymPy と mpmath は PC での独立した答え合わせだけに使い、製品には入れない（D-014）。数値は文字列のまま扱う（§5.1）。

作業の単位（§8 の PoC-10〜12、handoff/agents/claude-dev.md の B-7〜B-9、chatgpt.md の R-8〜R-10）：

| 作業 | 中身 |
|---|---|
| PoC-10 検算（V-1） | Giac だけが答えた時に検算する。合わなければ出さない（D-018 と同じ）。検算できない時の扱いと、「検算済み」の表示はオーナーが決める |
| PoC-11 一般的な解き方（D09・D12） | spike/cas-rules。項別積分（収束の条件つき）、対称性・倍角、ベータ関数の微分。似た問題と反例を含む問題集で、正答・誤答・未解答を数える |
| PoC-12 大きな評価 | 91 問から 1,000 問へ（分野、難しさ、定義域、特異点、乱数の種を記録し、評価だけに使う問題を分ける）。1 万・10 万問は研究として後で |

ChatGPT の成果（12-13）：R-8 の 1,000 問（開発用 800 = 元の 91 + 新しい 709、評価だけに使う 200）、R-9 の解き方（handoff/reviews/chatgpt-20261213-cas-rules.md）、R-10 の参照側の確認（handoff/reviews/chatgpt-20261213-r8-r10.md）。評価だけに使う 200 問は、実装が固まるまで開発チャットに見せない（GitHub に置かず、評価担当の指示役が管理する。開発用の 800 問は handoff/reviews/problems/、D-025）。

## 6. 候補技術の最新状況（2026年12月12日に調査）

版とライセンスは、採用を決める日にもう一度、公式の情報で確かめます（ChatGPT の作業 R-3）。

### 6.1 一覧

| 技術 | 最新版（調査時） | ライセンス | Android での使い方 | QCalc にとっての評価 |
|---|---|---|---|---|
| KaTeX | 0.19.6（2026-12-31 に入れた） | MIT | WebView（同梱済み） | 速い。普段の表示はこのまま |
| MathJax | 4.1 系（4.1.1 は 2026-02） | Apache-2.0 | WebView | 長い式の改行、読み上げ（式の探索）が強い。採用（D-014）。容量が大きいので必要な時だけ読み込む案 |
| MathLive | 0.112.1（2026-12-30 に入れた） | MIT | WebView の Web コンポーネント | 教科書形式の入力に採用（D-014）。0.111.0 から Compute Engine に依存しない |
| Cortex Compute Engine | 0.5x 系 | MIT | WebView | MathJSON の処理。数値は JavaScript なので 20 万桁には使わない |
| libqalculate | 5.13.2 | GPL-2.0 以降 | 同梱済み（別プロセス） | 中心のエンジンとして続ける |
| FLINT（旧 Arb を含む） | 3.6.0（2026-06-29） | LGPL-3.0 以降 | 同梱済み | ボール演算で誤差の範囲を厳密に出せる。保証桁数に使う |
| Giac/Xcas | 2.0.0 系（2026-02） | GPL-3.0 以降 | C++。Android 向けの JNI ビルドの実績あり（GeoGebra、HP Prime のアプリ） | 記号積分、方程式、微分方程式、極限、級数などが広い。採用（D-006） |
| SymEngine | 0.15 系（Python 版、2026-10 のビルド） | MIT | C++（GMP、MPFR、FLINT を使える） | 式の操作は速いが、積分や方程式の範囲は狭い。入れない（Giac と役割が重なる、D-006） |
| SymPy | 1.14.0（2025-04） | BSD | Python が要る（Pyodide なら WebAssembly） | 製品には重い。PC の試験で答え合わせに使う |
| Filament | 1.71 系（1.71.6 は 2026-06） | Apache-2.0 | ネイティブ（Vulkan、OpenGL ES）。filament.js は WebGL 2 | PBR の画質が高い。採用（D-014）。まず AR とリアル表示に使う |
| SceneView（Android） | 4.x（2026） | Apache-2.0（要確認） | Filament と ARCore をまとめた Android の部品 | AR を Filament にする時の比較対象 |
| Vulkan | — | — | Android は Vulkan を中心にする方針（OpenGL ES も ANGLE で Vulkan の上に載る） | 自分では書かず、Filament の中で使う |
| WebGPU | Chrome 121 以降、Android 12 以降の Qualcomm・ARM の GPU | — | WebView | 任意。デバイス保護で止められる可能性がある（§6.2） |
| three.js WebGPURenderer | r17x 以降 | MIT | WebView。WebGL 2 へ自動で切り替わる | 独自の描画を置き換えることになるので勧めない |
| OpenCASCADE（ネイティブ） | — | LGPL-2.1（例外つき） | NDK | B-rep の正確な測定に必要。後の PoC |

### 6.2 Android 16 のデバイス保護（高度な保護）との関係

- Chrome では、デバイス保護を ON にすると、V8（JavaScript と WebAssembly のエンジン）の高い段の最適化コンパイラが止まります。JIT 全部が止まるのではなく、WebAssembly は下の段で動きます。
- 2026 年 3 月には、デバイス保護に Chrome の WebGPU を止める設定が試されていることが見つかっています。WebGPU は必須にしません。
- デバイス保護 ON では、Play 以外からのアプリのインストールが止められます。実機の試験版は、Play の内部テストで入れるのが確実です（端末での確認はオーナーと行う）。
- 上の 3 点は Chrome についての公式の説明です。アプリの中の WebView に同じ制限がかかるかは、公開の資料では確かめられませんでした。PoC-0 で、SH-M26 のデバイス保護 ON で測ります。
- ネイティブのコード（エンジン、候補の Giac・Filament）は、メモリの誤りがあると保護の強い端末（MTE 対応機）で止まる可能性があります。PoC では HWASan などで確かめます。

---

## 7. 技術の選び方（第1版からの変更と理由）

### 7.1 数式入力

- MathLive を「教科書入力」のモードとして試します。今の入力（キー、フォーム、□ のひな形、補完）は残します。
- MathLive の仮想キーボードは使わず、QCalc のキーから操作します（覚え直させないため）。
- 変換は「MathLive の LaTeX → 自前の変換 → QCalc の式（libqalculate の構文）」とします。意味の確認は、libqalculate が解釈した式を表示して往復で比べます。暗黙の掛け算、% 、単位、ロケールの小数点、引数の区切りは、付録の境目の例と全体試験で確かめます。
- Compute Engine は入れません。数学の処理が二重になり、20 万桁にも使えないためです。

### 7.2 数式表示

- 普段の表示は KaTeX 0.19.6 のままにします。
- MathJax 4 は、長い式の改行と読み上げ（TalkBack）が必要な場面だけ、遅れて読み込む案を試します。MathLive の静的な表示とも比べます。
- 2 つのライブラリを持つ場合は、容量、起動時間、メモリ、見た目の差を測ってから決めます。

### 7.3 数学解析（記号計算）

- libqalculate を中心のエンジンとして続けます。
- Giac を入れます（オーナーの承認、12-12 22:48、D-006）。理由：記号積分、方程式、不等式、微分方程式、極限、級数、グレブナー基底、ラプラス変換などの範囲が広く、C++ でネイティブに動き、GMP・MPFR を共有でき、Android での実績があり、GPL v3 なので今の QCalc と組み合わせられるためです。
- SymEngine は入れません。式の操作は速いものの、積分や方程式の範囲が狭く、Giac と役割が重なるためです。
- Giac は libqalculate と同じく別プロセスの実行ファイルにし、1 行ずつの JSON、時間切れ、見張りを付けます（D-007）。どの計算を Giac に渡すか（記号積分、方程式、微分方程式、極限、級数など）は、PoC-3 の問題集の結果から決めます。数値の答えは、これまでどおり libqalculate の高い精度で出します。
- SymPy は Python の実行環境が要り、容量と起動時間が大きいので製品には入れません。代わりに、PC での試験の答え合わせ（基準）に使います（mpmath と合わせて）。
- Maxima は Lisp の実行環境が要るので外します。
- 解けない問題は「解がない」と「エンジンが求められない」を分けて表示します（第1版 §9 のとおり）。

### 7.4 高精度計算（20 万桁）

- 新しいライブラリは要りません。同梱の FLINT（旧 Arb）のボール演算で、結果の誤差の範囲を求め、「保証できる桁数」を表示する機能を試します（PoC-4）。
- 表示桁数と内部の精度を分けて表示します。
- 50 万桁、100 万桁は研究として扱います。保存の上限（400 万文字）、結果の受け渡しの上限、メモリ、時間を実測してから判断します。

### 7.5 3D グラフィックス

- 数学のグラフ（曲面、回転体、積分の領域）は、今の独自 WebGL 2.0 を育てます。軸、目盛り、ラベル、寸法線、depth peeling の多層の透明表示が、画面（WebView）と一体になっているためです。改善の候補：環境光（IBL）、トーンマッピング（ACES、AgX）、影（PCF から PCSS へ）、FXAA。先に Claude「QCalc実装」が 3D の計算を math3d.js に分け、描画の前後比較を自動にします。
- Filament は、次の 2 か所から試します。
  1. AR 画面：もともとネイティブ（OpenGL ES 2.0）なので、置き換えの手間が最も小さい場所です。SceneView とも比べます。
  2. 立体・CAD の「リアル表示」：WebView から glTF を渡して、ネイティブの画面で見せます。
- Vulkan は Filament の中で使い、自分では書きません。
- WebGPU は最後に、任意の機能として検討します（PoC-0 で WebView に navigator.gpu があり、デバイス保護 ON でも使える場合だけ）。
- 第1版の「Filament と Vulkan を第一候補にして数学の描画まで置き換える」案は、画面との一体化と透明表示の作り直しが大きいため、PoC の結果を見るまで保留します。

### 7.6 CAD

- 今は、どの形式も三角形メッシュにしてから測っています。穴の径や面の面積を正確に測るには B-rep（正確な形）が要ります。
- 後の PoC で、ネイティブの OpenCASCADE（NDK）か、OpenCASCADE の WASM を自前のつなぎで使う方法を比べます。表示用のメッシュと、計算用の形は分けます。
- glTF・GLB の読み込みを追加の候補にします。

### 7.7 共通の数式データ

- 履歴の 1 件に「入力の原文、QCalc の式、構造（MathJSON に近い形）、精度と保証桁、厳密か近似か、単位」を持たせる案を設計します。数値は文字列で持ちます。
- 保存の形を変えるのは、保存の世代管理（P1）が入った後にします。

### 7.8 コードの構造

- app.js の分割（Claude「QCalc実装」）を先に進めます。動作を変えない分割と、機能の変更は別のブランチにします。
- TypeScript は全面的には使いません。分割が進んでから、JSDoc と型定義ファイルで少しずつ型を付けます。

---

## 8. 試作（PoC）の計画

採用と中止の基準を先に決めます。測った条件（端末、版、回数）を必ず書きます。目安：S は 1〜2 回の作業、M は 3〜5 回、L はそれ以上。

| ID | 内容 | 担当 | ブランチ | 採用の基準 | 中止の基準 | 目安 |
|---|---|---|---|---|---|---|
| PoC-0 | デバイス保護 ON の基準測定（JavaScript と WebAssembly の速さ、STEP の読み込み時間、WebGL 2 の FPS、WebGPU の有無、メモリ） | 開発チャットが測定用の版を作り、オーナーが SH-M26 で測る | spike/ap-baseline | （判断材料。採否なし） | — | S |
| PoC-1 | MathLive の教科書入力 | 開発チャット | spike/mathlive | 10 言語と TalkBack で使える。変換の往復が全体試験と境目の例で一致。入力の反応 100 ms 以内。増える容量を報告 | 意味が変わる例が直せない。デバイス保護 ON で遅い | M |
| PoC-2 | 表示（KaTeX、MathJax 4、MathLive の静的表示） | 開発チャット | spike/math-display | 読み上げと長い式の改行がよくなる。普段の表示の速さが落ちない | 容量や起動時間の増え方が大きすぎる | S〜M |
| PoC-3 | Giac | 開発チャット、答えの検証は ChatGPT | spike/cas-giac | 問題集で正答が増え、誤答がない。別プロセスで時間切れが効く。容量の増え方を報告 | 誤答がある。落ちる。容量が大きすぎる | L |
| PoC-4 | FLINT による保証桁数（100 万桁の実現性、特殊関数の対応範囲も測る） | 開発チャット | spike/certified-digits | 20 万桁の √2、π、e、exp、log、sin、Γ、ζ で保証桁が出て、既知の値と一致。時間の増え方が 20% 以内 | 保証桁が出せない関数が多い | M |
| PoC-5 | AR 画面の Filament 化（SceneView と比較） | 開発チャット | spike/ar-filament | 測定値が今と同じ（ArGeomTest）。FPS が今以上。容量の増え方を報告 | 測定値が変わる。対応端末が減る | M |
| PoC-6 | 立体・CAD のリアル表示（Filament、glTF の受け渡し） | 開発チャット | spike/filament-viewer | 寸法が変わらない。開くまで 1 秒以内 | 見た目の差が小さく、容量だけ増える | M |
| PoC-7 | 独自 WebGL 2.0 の画質改善 | 開発チャット（QCalc実装の math3d.js の後） | spike/webgl2-pbr | 前後比較で数学的な形が同じ。FPS の低下 10% 以内。depth peeling を保つ | 数学の見やすさが下がる | M |
| PoC-8 | CAD の B-rep（正確な測定） | 後で決める | spike/occt-brep | 穴の径・面積が CAD の値と一致 | 容量と手間に見合わない | L |
| PoC-9 | WebGPU（任意） | 後で決める | spike/webgpu | PoC-0 で使えると分かった時だけ | — | M |
| PoC-10 | Giac だけの答えの検算（§5.2） | 2.1.0（D-024） | feature/cas-verify | 検算で合わない答えを出さない。91 問と refcheck で誤答 0 のまま、正答を減らさない | 検算で正しい答えまで多く消える | M |
| PoC-11 | 一般的な解き方（D09・D12、§5.2） | 2.1.0（D-024） | spike/cas-rules | 似た問題と反例を含めて誤答 0、D09・D12 が厳密な答え | 条件の確かめが作れない | L |
| PoC-12 | 1,000 問の評価（§5.2） | 2.1.0（D-024） | spike/cas-eval | 正答率・誤答率・未解答率・時間・メモリを分けて記録 | — | M |

PoC の順番（D-013 で変更）：A の修正（保存の世代、#n と ans、ans の桁）と C のリファクタリング（C-1〜C-4）の後に、PoC-0 → PoC-3（Giac）→ PoC-1・2（MathLive、MathJax 4）→ PoC-5・6（Filament）の順で進め、通ったものから feature/ で作り直して integration に入れます。PoC-0 の結果によって、WebAssembly や WebGPU を使う案を見直します。

- 次の版に必ず入れるもの：PoC-3、1、2、5、6 のライブラリ（オーナーが承認済み）。
- 余裕があれば次の版、なければその次：PoC-4（保証できる桁数）、PoC-7（WebGL 2.0 の画質）。
- 後の版：PoC-8（B-rep）、PoC-9（WebGPU）。

---

## 9. 開発の順番（フェーズ）

| フェーズ | 中身 | 状況 |
|---|---|---|
| 0 現状の調査 | 技術構成（§4、済み）、全機能の一覧（未）、試験の一覧（一部済み、Codex） | 一部済み |
| 1 候補の調査 | §6（済み）。ChatGPT が版とライセンスを独立に確かめる | 一部済み |
| 2 PoC | §8。A の修正と C の後に始める（D-013） | 未着手 |
| 3 設計 | PoC の結果から、要件、基本設計、移行、試験計画を書く。オーナーの承認を得る | 未着手 |
| 4 段階的な実装 | 承認されたライブラリ（D-014）を、PoC を通った順に feature/ で作り、integration に入れる | 未着手 |
| 5 品質の確認 | §10 の関門 | 未着手 |
| 6 公開の準備 | マニュアル、掲載情報、動画、リリースノート | 未着手 |

節目：

1. M1：A の修正と C のリファクタリングを integration にまとめる（公開はしない）
2. M2：PoC-0、3、1・2、5・6 の結果（基準を満たさないものはオーナーに報告）
3. M3：承認済みのライブラリを feature/ で作り、integration に入れる
4. M4：全体試験を 1 回、APK・AAB、20 万桁、SH-M26 の実機試験、オーナーの承認、公開（版は 2.1.0、D-015）

---

## 10. 品質の関門

| 関門 | どこへ入れるか | 条件 |
|---|---|---|
| G1 | spike/ の結果を採用候補にする | handoff/poc/ に測定と条件、採否の案。ChatGPT のレビュー |
| G2 | fix/、refactor/、feature/ を integration に入れる | 関係する試験の合格、独立したレビュー（ChatGPT か指示役）、指示役の確認。数値や表示に触れる変更は §5.1 の 20 万桁の回帰試験も流す |
| G3 | integration から release/ を作る | 全体試験（約 3,000 項目）、APK と AAB、20 万桁の実計算、10 言語、SH-M26 のデバイス保護 ON の実機試験、オーナーの承認 |
| G4 | main に入れる | Play で公開した後、オーナーの承認。WORK-IN-PROGRESS.md と ui-review/ は外す |

- 流していない試験は「未実施」と書き、合格として扱いません。
- 性能の数字は、端末、版、回数、中央値かどうかを一緒に書きます。測っていない向上率は書きません。

---

## 11. 担当（役割分担）

| 担当 | 担当すること | 担当しないこと |
|---|---|---|
| オーナー（本人） | 承認（release、main、ライブラリの採用、Pro の区分）、実機の試験、Play Console、AAB のアップロード、ChatGPT と Codex への依頼の受け渡し | — |
| Claude 指示役（このチャット） | 振り分け、技術選定の案、進捗の管理、統合、レビュー、関門の確認、この指示書と判断の記録、ストアと告知の作業 | 大きな実装 |
| Claude 開発チャット（Qalculate Android版） | 2.0.1 の修正と全体試験と AAB、PoC の実装と測定、採用後の実装 | 外部サービスの設定 |
| Claude「QCalc実装」 | 動作を変えないリファクタリング（app.js の分割）、試験の自動化、性能の測定 | 機能の変更、保存と Bridge（P1 が終わるまで） |
| ChatGPT | 独立したコードレビュー、技術情報の確認（版、ライセンス、保護機能）、数学の検証（問題集と答え）、機能の一覧、PoC の報告のレビュー | コードの変更（頼まれた時を除く） |

第1版 §18 の専門の役割は、次のように受け持ちます。

| 第1版の役割 | 受け持つ担当 |
|---|---|
| プロジェクト管理 | 指示役 |
| 数学専門 | ChatGPT（検証）、開発チャット（実装） |
| 高精度計算専門 | 開発チャット（PoC-4）、ChatGPT（検証） |
| 数式 UI 専門 | 開発チャット（PoC-1・2） |
| 3D 専門 | 開発チャット（PoC-5〜7）、QCalc実装（math3d.js） |
| CAD 専門 | 開発チャット（PoC-6・8） |
| Android 専門 | 開発チャット、オーナー（実機） |
| 性能専門 | QCalc実装（測定の仕組み）、開発チャット（PoC の測定） |
| 品質管理 | 指示役（関門）、ChatGPT（独立レビュー） |
| ドキュメント | 指示役（計画と記録）、開発チャット（マニュアル） |

同じファイルを同時に変えないよう、作業の前に next-tasks.md と各指示書で担当のファイルを確かめます。

---

## 12. エージェントごとの作業指示書

- Claude 開発チャット：[handoff/agents/claude-dev.md](../agents/claude-dev.md)
- Claude「QCalc実装」：[handoff/agents/qcalc-impl.md](../agents/qcalc-impl.md)
- Codex：[handoff/agents/codex.md](../agents/codex.md)（当面は割り当てなし）
- ChatGPT：[handoff/agents/chatgpt.md](../agents/chatgpt.md)
- オーナー：[handoff/agents/owner.md](../agents/owner.md)
- 決めたことの記録：[handoff/plan/decisions.md](decisions.md)

---

## 13. 第1版の「最初の成果物 20 件」の状況

| # | 成果物 | 状況 | 担当 | 置き場所 |
|---|---|---|---|---|
| 1 | 全機能・技術構成の一覧 | 技術構成は済み。全機能は未 | ChatGPT（R-4） | §4、handoff/plan/features.md |
| 2 | 既存と提案の差分 | 未（1 の後） | ChatGPT | handoff/plan/features.md |
| 3 | 今と最新技術の比較 | 済み（初版） | 指示役、ChatGPT が確認 | §6 |
| 4 | 最新版とライセンスの一覧 | 済み（初版） | 同上 | §6.1 |
| 5 | デバイス保護との互換性 | 公開情報は済み。実機は未 | 開発チャット、オーナー（PoC-0） | §6.2、handoff/poc/ap-baseline/ |
| 6 | 20 万桁を保つ設計 | 方針は済み | 開発チャット（PoC-4） | §7.4 |
| 7 | 数式入力・表示の選定案 | 案は済み、PoC 待ち | 開発チャット（PoC-1・2） | §7.1、§7.2 |
| 8 | 数学解析エンジンの選定案 | 案は済み、PoC 待ち | 開発チャット、ChatGPT（PoC-3） | §7.3 |
| 9 | 3D の選定案 | 案は済み、PoC 待ち | 開発チャット、QCalc実装 | §7.5 |
| 10 | CAD・AR の改善案 | 案は済み | 開発チャット | §7.5、§7.6 |
| 11 | 共通の数式データの設計案 | 方針のみ | 指示役（フェーズ 3） | §7.7 |
| 12 | 全体の構成案 | 方針のみ | 指示役（フェーズ 3） | §7 |
| 13 | 競合との比較 | 未 | ChatGPT | handoff/plan/competitors.md |
| 14 | 性能・品質の測定計画 | 一部（Codex の measure.sh、precision.sh） | QCalc実装、開発チャット | tests/phase4/ |
| 15 | PoC の計画 | 済み | 指示役 | §8 |
| 16 | リスク分析 | 済み（初版） | 指示役 | §14 |
| 17 | 優先順位 | 済み | 指示役 | §2、§8 |
| 18 | 工数の見積もり | 目安のみ（S・M・L） | 指示役 | §8 |
| 19 | 段階的な移行計画 | 方針のみ | 指示役（フェーズ 3） | §9 |
| 20 | エージェントごとの作業指示書 | 済み | 指示役 | handoff/agents/ |

---

## 14. リスク

| リスク | 影響 | 対策 |
|---|---|---|
| デバイス保護が WebView の JavaScript・WebAssembly・WebGPU を制限する | CAD の読み込みや新しい表示が遅い・使えない | PoC-0 で実測。WebGPU は必須にしない。重い処理はネイティブも候補にする |
| 次の版の公開が数週間先になる（D-013） | 2.0.0 にある不具合（ans の桁、#n と ans）が利用者に残る | オーナーが承知で選んだ。データを失うなどの重大な不具合が新しく見つかった時は、修正だけの版を先に出すかをオーナーに聞く |
| アプリの容量が大きくなる（Giac、Filament、MathJax） | ダウンロード数が減る | 容量の上限を決めて測る。重い機能は Play の機能モジュール（必要な時にダウンロード）も検討 |
| GPL のエンジン（libqalculate、Giac）と、公開されていない Play Billing の組み合わせ | ライセンスの問題 | エンジンは別プロセスで動かす今の形を保つ。採用前にライセンスを確かめる（法律の判断が要る時は専門家に相談） |
| 20 万桁の精度が落ちる | 一番の特徴を失う | 20 万桁の試験を関門に入れる。数値は文字列で渡す |
| 保存の形を変えて、利用者のデータが読めなくなる | 履歴や設定を失う | P1 の後に、世代つきで移行する。古い形も読めるようにする |
| エージェントが同じファイルを同時に変える | 作業が壊れる | 担当のファイルを宣言する。保存と Bridge は P1 まで A だけが触る |
| 利用枠（Claude、Codex）の不足 | 作業が止まる | 結果をすぐ GitHub に書く。作業は小さく区切る |
| ネイティブのコードのメモリの誤り | 保護の強い端末で落ちる | HWASan などで試験する。別プロセスで見張る |

---

## 15. 利用量を抑える決まり

- 1 つの依頼は区切りごとに 1 通にまとめます。
- 全体試験（約 5 時間）は、全部の作業を integration にまとめた後、AAB を作る直前に 1 回だけ流し、途中では関係する試験と 20 万桁の試験だけを流します（決定 D-011）。保存の世代の修正、リファクタリング、ChatGPT のパッチ、新しいライブラリは次の版に一緒に入れます（D-013）。
- 調査の結果は handoff/ に書き、同じ調査を別のエージェントで繰り返しません。
- PoC は小さく作り、測る項目を先に決めます。
- 作業を止める時は、続きから再開できるように、状態と次の一歩を書いてからコミットします。

---

## 16. 出典（2026年12月12日に確認）

- Chrome のデバイス保護（V8 の最適化の停止、サイトの分離）：https://blog.google/security/advancing-protection-in-chrome-on/
- デバイス保護で WebGPU を止める設定の試験（2026年3月）：https://www.androidauthority.com/android-advanced-protection-mode-disable-chrome-webgpu-apk-teardown-3647502
- WebGPU の実装状況：https://github.com/gpuweb/gpuweb/wiki/Implementation-Status
- Android の WebGPU（Chrome 121）：https://developer.chrome.com/blog/new-in-webgpu-121
- MathLive の変更履歴：https://mathlive.io/mathfield/changelog/
- MathJax 4：https://docs.mathjax.org/en/latest/upgrading/whats-new-4.0.html
- KaTeX の版：https://katex.org/versions
- FLINT 3.6：https://groups.google.com/g/sage-devel/c/tlGQZqZB_KA 、https://flintlib.org/
- libqalculate（Debian の版）：https://tracker.debian.org/pkg/src:libqalculate
- Giac/Xcas：https://xcas.univ-grenoble-alpes.fr/en.html
- SymEngine（Arch の python-symengine）：https://archlinux.org/packages/extra/x86_64/python-symengine/
- SymPy：https://en.wikipedia.org/wiki/SymPy
- Filament：https://github.com/google/filament
- SceneView：https://github.com/sceneview/sceneview
- Android の Vulkan の方針（Vulkanised 2026）：https://vulkan.org/user/pages/09.events/vulkanised-2026/1200-Ian-Elliot-Vulkan%20on%20Android.pptx.pdf
- three.js WebGPURenderer：https://threejs.org/manual/en/webgpurenderer
- Arm MTE（Android NDK）：https://developer.android.com/ndk/guides/arm-mte
