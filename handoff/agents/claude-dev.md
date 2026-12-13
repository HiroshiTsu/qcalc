# Claude 開発チャット（QCalc実装、旧名 Qalculate Android版）への作業指示書

- 最終更新：2026-12-12（指示役）
- 基点：integration/2.0.1-codex（c68b3a9 以降）
- 12-12 22:46・22:48 の変更：次の版は、A の修正と C のリファクタリングに加えて、新しいライブラリ（Giac、MathLive、MathJax 4、Filament）を入れ終えてから公開します（D-013、D-014）。順番は A → C → B（PoC を通ったものから feature/ で作り直して integration へ）→ 最後に A-2 の全体試験を 1 回 → A-3。記号計算は Giac（D-006）。SymPy は PC の答え合わせだけ、SymEngine は入れません。

## 最初に読むもの

1. AGENTS.md、CLAUDE.md
2. handoff/plan/next-gen-plan.md の §2（トラック）、§3（済んだ作業）、§8（PoC）、§10（関門）
3. handoff/integration/next-tasks.md、handoff/plan/decisions.md

## 今の作業（トラック A、最優先）

### A-1 保存の世代の逆転（P1）の修正：依頼済み（12-12）

- ブランチ：fix/state-generation（integration/2.0.1-codex から）
- 中身と試験：handoff/integration/next-tasks.md の 1
- 今の保存データ（世代のない JSON）を世代 0 として必ず読めること

### A-2 全体の検証（最後に 1 回だけ）

- 全体試験（約 3,000 項目）は、保存の世代の修正、リファクタリング、ChatGPT のパッチ、新しいライブラリ（D-013）の全部を integration にまとめた後、AAB を作る直前に 1 回だけ流す（オーナーの指示、12-12 22:09、決定 D-011）。途中では、変えた所に関係する試験と 20 万桁の試験だけを流す。
- 中身：全体試験、APK と AAB（2.1.0 / 54、D-015）、20 万桁の実計算。指示役が integration にまとめてから依頼する。
- 結果は handoff/integration/ に書く。流していない試験は「未実施」
- 12-12 に途中まで流した全体試験（P1 の版）は、その結果を記録として残す（最後の 1 回の代わりにはしない）

### A-3 リリースの準備（関門 G3 の後）

- 条件：A-1・A-2 の合格、ChatGPT のレビュー（R-1・R-2）、オーナーの SH-M26 の実機試験、オーナーの承認
- AAB はコミットの写し（git archive）から作り、鍵は入れない。リリースノートは 10 言語、それぞれ 500 字以内
- release/2.1.0 は、オーナーの承認を得てから作る

## 12-12 の統合の後に残ったこと（handoff/integration/merge-20261212.md）

- A-1、fix/ans-input、fix/ans-precision、C-1 は integration に入った（12-12）。
- MEDIUM-1：20 万桁の人は、起動のたびに ans を計算し直すので、最初の計算が待たされる（e^π は PC で 4.9 秒）。実機の数字を待たずに fix/ans-restore で直す（D-017）。条件：起動し直した後の最初の 1+1 が PC で 1 秒以内、正確な形は正確なまま（√2、1/3、e^π の後の ln(ans) = π）、ans の桁は行の桁。正確な形のない 20 万桁の行（ln 2）で ans が戻らない問題も一緒に直す（Number を通さない）。
- B-1（PoC-0）の実機の測定は、2.1.0 のリリース版を Play のテストのトラックで確かめる時に一緒に行う（D-017）。測定のページは spike/ap-baseline に残し、製品には入れない。
- LOW-3：test-render3d.js の peaks（R03）が環境によってゆれる。描き終わったことを確かめてから撮るように直す（B-6・B-5 の前に）。
- LOW-1：リリースの手順（A-3）に「古いコードを出し直す時も、保存の世代の読み方を入れる」を書く。
- C-4（measure.sh の測り直し）は始めてよい。C-2 の分け方には指示役が合意した（merge-20261212.md の最後）。

## A-1 の後（トラック C のリファクタリング）

- handoff/agents/qcalc-impl.md の C-1〜C-4（Codex に予定していた作業）。次の版（2.0.1）に一緒に入れ、最後の全体試験で確かめる。

## C の後（トラック B：PoC と新しいライブラリ、次の版に入れる）

順番：B-1 → B-3（Giac）→ B-4（MathLive、MathJax 4）→ B-5（Filament）。B-2 と B-6 は余裕があれば次の版、なければその次（next-gen-plan.md §8）。

PoC の基準を通ったら、設計を短く handoff/poc/<名前>/ に書き、feature/<名前> で製品用に作り直して、関門 G2（関係する試験、20 万桁の回帰試験、指示役のレビュー）を通してから integration に入れます。基準を満たせない時は、作り直さずに測定値を報告してください。入れ方か外すかはオーナーが決めます（D-013）。

どの PoC も、spike/<名前> のブランチで作り、結果を handoff/poc/<名前>/README.md に書きます。書くこと：目的、版と端末、手順、測定値（回数と中央値）、採用の基準との比較、採否の案、残った問題。採用の基準と中止の基準は next-gen-plan.md の §8 のとおりです。

### B-1 PoC-0 デバイス保護 ON の基準測定（spike/ap-baseline）

- 測定用の隠しページを持つ試験用の版を作る（製品版には入れない）。
- 測る項目：KaTeX で 1,000 式を表示する時間、JavaScript の計算の速さ、STEP の見本（occt-import-js、WebAssembly）の読み込み時間、3D の見本（球、トーラス、回転体、液体の入った容器、透明の重なり）の WebGL 2 の FPS、WebView に navigator.gpu があるか・requestAdapter が成功するか、メモリ（Java 側の Debug.getMemoryInfo）。
- SH-M26 への入れ方（Play の内部テストか、ほかの方法か）と versionCode の扱いは、最初にオーナーと決める。製品版の番号を無駄にしない。
- オーナーが測った値を handoff/poc/ap-baseline/ にまとめる。

### B-2 PoC-4 保証できる桁数（spike/certified-digits）

- bridge/qalc-engine.cc に、試作用の要求を足し、同梱の FLINT（arb、acb）で √2、π、e、exp、log、sin、Γ、ζ を指定の精度で計算して、値と誤差の半径から「保証できる桁数」を返す。
- libqalculate の答えと比べ、PC の mpmath（もっと高い精度）でも答え合わせをする。100 桁から 200,000 桁まで（100、1,000、1 万、5 万、10 万、20 万）の時間とメモリを測る。
- 数値は文字列で受け渡しする（Number に変換しない）。

### B-3 PoC-3 記号計算 Giac（spike/cas-giac → feature/cas-giac。オーナーが採用を承認、D-006）

- Giac を NDK で arm64 向けに作り、今の GMP・MPFR を共有して、qalc-engine と同じように別プロセスの実行ファイルとして動かす（1 行ずつの JSON、時間切れ、見張り）。
- ChatGPT が作る問題集（handoff/poc/problem-sets/、作業 R-5）で、libqalculate と Giac の正答・誤答・解けない数を比べる。答え合わせには PC の SymPy と mpmath を使う。
- 時間、メモリ、APK の増え方を測る。SymEngine は入れないので比べなくてよい（D-006）。
- どの計算を Giac に渡すかは、問題集の結果から案を出す。数値の答えは libqalculate の高い精度で出す。Giac の答えを数値にする時も、JavaScript の Number を通さない。
- ライセンス（GPL v3）の扱いを README に書く。

### B-4 PoC-1・2 数式の入力と表示（spike/mathlive、spike/math-display）

- MathLive を「教科書入力」として試す。仮想キーボードは使わず、QCalc のキーから操作する。LaTeX から QCalc の式への変換を自前で作り、libqalculate の解釈と往復で比べる。
- 表示は KaTeX のまま、MathJax 4 を必要な時だけ読み込む案と、MathLive の静的表示を比べる（TalkBack、長い式の改行、表示の時間、容量）。

### B-5 PoC-5・6 Filament（spike/ar-filament、spike/filament-viewer）

- AR 画面（ArMeasureActivity、OpenGL ES 2.0）を Filament で描く版を作り、SceneView とも比べる。測定値（tests/ar の ArGeomTest）、FPS、容量、対応端末を比べる。
- WebView から glTF を渡して、立体・CAD をネイティブで「リアル表示」する画面を試す。寸法が変わらないことを確かめる。

### B-6 PoC-7 独自 WebGL 2.0 の画質改善（spike/webgl2-pbr）

- QCalc実装の math3d.js の分割（C-1）と描画の前後比較（C-3）が入ってから始める。
- 環境光（IBL）、トーンマッピング（ACES、AgX）、影（PCSS）、FXAA を試す。depth peeling を保ち、数学的な形が変わらないこと。

### B-7〜B-9 の順番（D-024、全部 2.1.0）

B-4 → LOW-5・LOW-6 → B-7 → B-5（Filament）→ B-8 → B-9（ChatGPT の R-8 の問題集がそろってから）。検算で合わない答えは出さず、検算の方法がない答えは今までどおり出す（「Giac で計算」の表示のまま）。

### B-7 PoC-10 Giac だけの答えの検算（feature/cas-verify、next-gen-plan.md §5.2、D-024）

- Giac だけが答えた時（only、fallback、first でエンジンが答えない時）に、Giac で検算する。
  - 不定積分：simplify(diff(F, x) − f) が 0。0 にならない時は、高い精度の数値でいくつかの点を確かめる（定義域と分岐に気をつける）。
  - 定積分：エンジンの数値積分と比べる（今もしている。エンジンが数値を出せない時の扱いも決める）。
  - 方程式：解を代入して確かめる。解が全部そろっているかは別に扱う。
  - 微分方程式：残差と初期条件。固有値：det(A − λI) = 0、固有ベクトル：A·v = λv。
- 合わない答えは出さない（D-018 と同じ）。検算できない時の扱いと「検算済み」の表示は、オーナーの決定（D-024）に従う。
- ChatGPT の R-9（handoff/reviews/chatgpt-20261213-cas-rules.md の D「検算規則」）を読む。残差が 0 でも解が欠けていることがある（x² = 4 に {2}）、定義域の外の解（ln x + ln(x − 1) = ln 6 の −2）、固有値の重複度、微分方程式の零解・独立な定数・初期条件、積分の区間の中の特異点と主値の区別。内部の状態は verified・contradicted・unknown に分け、contradicted だけを出さない。
- 指示役の確認（12-13）：ln x + ln(x − 1) = ln 6 は、今のエンジンは解けずに残し、Giac は list[3] を返す（−2 を出さない）。
- 91 問と refcheck で、誤答 0 のまま正答が減らないこと。

### B-8 PoC-11 一般的な解き方（spike/cas-rules、D-024）

- D09・D12 の答えを書き込むことはしない。Giac の今の変換を先に調べ、足りない時だけ、適用の条件を持つ一般的な変形を足す（項別積分と収束、対称性と倍角、ベータ関数の微分）。
- 式と条件と反例は ChatGPT の R-9（handoff/reviews/chatgpt-20261213-cas-rules.md）にある。指示役が 10 本の式を mpmath（40〜60 桁）で確かめ、全部合った（12-13）。
- 元の問題、似た問題、条件を満たさない反例で試す。近似値を厳密な答えとして扱わない。

### B-9 PoC-12 1,000 問の評価（spike/cas-eval、D-024）

- 問題集は ChatGPT の R-8 の開発用 800 問（handoff/reviews/problems/）を使う。評価だけに使う 200 問は指示役が管理し、開発チャットには渡さない（D-025）。最後の評価は、実装が固まった版で指示役が行う。
- 正答率（全部の問題が分母）、誤答率、未解答率、解の完全性、時間、メモリを別々に書く。SymPy と mpmath は PC での答え合わせだけ。

### B-10 ChatGPT 徹底レビューの 14 件（H01〜H09、M01〜M05、D-032。最優先）

資料：handoff/reviews/chatgpt-20261213-qcalc/（報告書 handoff/reviews/chatgpt-20261213-qcalc.md、修正依頼 QCalc-Claude-20261213.txt、
README.md、修正候補 proposals/01〜06、再現試験 verification/、結果 results/）。指示役の再現：handoff/reviews/chatgpt-20261213-qcalc-check.md。

進め方：
- 直す前に、各 ID の再現試験を作って固定する（実エンジンで出るものは tests/ui か tests/refcheck、出せないものは模擬で、どちらかを明記）。
  直した後は、同じ条件で正常な例も含めて前後を比べる。
- ChatGPT の指摘は独立に確かめ直す。誤りだと考えるものは、技術的な根拠を書いて見送る。
- proposals/ の 6 本は参考。機械的に当てない（02・03 は fix/approx-setting と重なる。04 と 06 は暫定案）。最新のソースで、責務ごとのブランチで直す。
  必要なら設計を見直す（記号計算の入口を 1 つにする、復元と起動で同じ検証を使う、など。報告書の「構造の改善順」）。
- 既に直したものは直し直さない。同じ箇所を触るブランチは 1 つにまとめる。

順番：
1. 段階 1（実エンジンで再現した誤答。すぐ直す）：H05 式の後半が消える（式全体を評価できなければ部分の答えを保存しない）、
   H07 逆区間と区間の中の極（D-031 の「発散します」と一緒に。逆向きに収束する積分、除ける点、積分できる特異点を対照に）、
   H06 角度（RAD・DEG・GRA で主エンジンと Giac の解釈を合わせる。合わせられないなら DEG・GRA の三角関数は Giac に頼まない）、
   H08 1 回の確定で保存 1 回（7 → integrate(x^4*(1-x)^5,0,1) → ans2 = 7。中止・棄却は保存 0 回。ans〜ans5 と再編集も。
   fix/anti-giac の kind 'anti' の道も同じ問題がある：7 → integrate(sqrt(1-x^2)) → ans2 がエンジンの答えになる。fix/anti-giac は
   この直しの後に統合する。merge-20261213h.md）、
   H09 変換（「1 2」を 12 にしない、余分な引数を捨てない。暗黙の積と 10 言語の小数入力は壊さない）、
   M01 例外の後に計算できる（partfrac(.,x) や通信例外の直後、再起動せずに 2+3*4 = 14）。
2. 段階 2（データを失わない）：H01 退避に失敗したら変更しない（ネイティブの書き込み完了を確かめる。途中で強制終了しても元に戻せる）、
   H02 不完全なバックアップは置き換える前に止める（起動と復元で検証を共通に）、H03 書き出せるものは必ず読み戻せる
   （1 キー 4,000,000 文字と全体 16,777,216 バイトの前後、日本語のデータでも。旧版の正常なバックアップも読める）、
   H04 復元と Undo で履歴と ans を合わせる（末尾 5 → 末尾 9 の復元直後の ans+1 = 10、Undo 直後 = 6。空の履歴、末尾が道具、長い答えの扱いも決めて書く）。
3. 段階 3：M02 中止の後に遅れて届いた Giac の答えを履歴と ans に入れない、M03 固有値の重複（[[2,1],[1,2]] の [1,1] を通さない。
   高次で重複度が分からなければ検算済みにしない）、M04 内部の検算に表示の設定（小数 0 桁、HEX、分数）を持ち込まない
   （fix/approx-setting の残り）、M05 2⁵³ 以上の整数の検算点を任意精度の整数で作る。
4. その後に D-031 の残り（左右の極限、問題集の打つ式と 800 問の流し直し）、D-030（「新しいこと」のカードと説明書）。

追加の 11 件（A01〜A11、D-033。資料 handoff/reviews/chatgpt-20261213-qcalc-additional/、指示役の再現は chatgpt-20261213-qcalc-check.md の後半）を
上の段階に入れる。25 件の状況は handoff/integration/review-tracker.md に、ブランチを上げるたびに書く。
- 段階 1 に加える（優先）：A02 IT 道具の行で ans2 がずれる（H08 と一緒に試験。配列の添字で逆算せず、ans を更新した行の ID を持つ。
  withAns、ansResolved、editDependents、再計算の失敗の伝わり方で同じ処理）、A11 履歴の編集で厳密な形だけ今の角度（H06 と一緒に試験。
  exactAgain と fixIntegral に最初の計算の設定を渡す。A11.patch は da6efc8 用の参考）、A03 道具の数の読み方（「1.5」を 15 と読まない。
  桁区切りが正しい時だけ除き、あいまいな書き方は直してもらう。億・万・千、1.234,50 も）、A10 √pi を p と i に分ける（H09 と同じ cas.js の変換。
  √x、√2、√π、∛ も）。
- 段階 2 に加える：A01 CSV の追加読込（最初に。参照を先の行の対応表で変換してから、参照先を含めて照合。同じ時刻に候補が複数なら推測で
  上書きしない。追加後 5 行、再取込で重複 0、最後の行の表示と再計算がどちらも 42）、A05 7 桁の番号（番号の発行、参照、CSV、バックアップで
  同じ上限。展開できない参照をエンジンに渡さない）、A06 道具の行は CSV の往復でもテキストのまま（旧 CSV も読める）。
- 段階 2b（段階 2 の後、段階 3 の前）：A04 小数点がコンマの時の区切り、A07 13 桁の金額、A08 元利均等の極端な利率（有限の値か確かめる。
  ゼロ金利の分岐は残す）、A09 範囲外の日付。
- 件数の外：fromGiac の 1.0E-12 と x+infinity（Giac が実際にこの形を返すか記録が取れたら判断）。
- A の報告は H・M と同じ表の形で、ID ごとに。仕様の判断が要るもの（A06 など）は案を書いて、オーナーに聞く。

合格の条件：
- 開発用 800 問を流し直し、今の正答 723・誤答 0 を基準に比べる。問題集の打つ式の変更による改善と、アプリの直しによる改善を分けて書く。
  誤答が 1 件でも出たら、上げる前に止めて原因を報告する。評価だけに使う 200 問は使わない。
- refcheck 700、関係する tests/ui、20 万桁（tests/phase4/precision.sh）、10 言語、無料版と Pro の境、保存データの互換、Android 16 のデバイス保護 ON を保つ。
- 全体試験（約 3,000 項目）は D-013 のとおり最後に 1 回。

報告：14 件すべてを 1 つの表で。列は「ID、重要度、再現の結果（実エンジン・模擬・実機を分ける）、原因、直したこと（または見送りの理由）、
変えたファイル、直す前と後の試験結果、コミット、未実施、残るリスク」。未実施を合格に数えない。

## 守ること

- main へのマージ、強制プッシュ、ブランチやファイルの削除はしない。
- 製品のブランチ（integration、release、main）に入れてよいライブラリは、ARCore、occt-import-js、Giac、MathLive、MathJax 4、Filament だけ（D-014）。どれも spike/ で PoC の基準を通し、関門 G2 を通ってから入れる。SymPy、SymEngine、Cortex Compute Engine、Pyodide は製品に入れない。そのほかは spike/ の比較だけ。
- Play Console・YouTube・GitHub の設定などの外部サービスは、オーナーと一緒に操作するので触らない。
- 作業用のブランチ（fix/、feature/、spike/）へのプッシュはよい。integration/ と release/ はオーナーの承認後。
- コミットは HiroshiTsu <HiroshiTsu@users.noreply.github.com> の名前で、署名なし（git -c commit.gpgsign=false）。Co-Authored-By と Claude-Session の行は付けない。
- 鍵（keystore）とパスワードはコミットも表示もしない。
- Android 16 のデバイス保護 ON で動かなくなる変更（保護の解除を求める処理など）は入れない。
- 流していない試験は「未実施」と書き、合格として扱わない。

## 報告の形

作業の区切りごとに、日本語で次を書きます：ブランチとコミット、変えたこと、流した試験と結果、流していない試験、測定値と条件、残った問題、次の一歩。
