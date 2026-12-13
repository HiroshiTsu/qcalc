# Giac への道の誤答を直す（fix/cas-wrong、B-10 段階 1 の CAS 部分、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/cas-wrong（integration/2.0.1-codex d140884 から）。integration、release、main には入れていない。
指示：D-032（ChatGPT の第 1 回 H05〜H09、M01）、D-033（第 2 回 A10、A11）、12-13 16:06 の指示役の 3 件（H05、H06、H07 を実エンジンで再現）、
12-13 16:33 の保留（fix/anti-giac の "anti" の道も H08 で 1 回の確定に 1 回の保存に）、オーナーの承認（12-13：エンジンに unstore を足す）。
D-031 のうち、区間の中の極（fix/interior-pole、未プッシュだった 1a1d7f0）と、i や小数のある不定積分（fix/anti-giac c834651、保留中）は、
このブランチに入れた（同じ casTry と ans の保存を直すので、別々に統合すると H08 の直しが二度要る）。

## 直したこと（B-10 の表）

| ID | 重要度 | 再現（実エンジン・模擬・実機） | 原因 | 直したこと | 変えたファイル | 前後の試験結果 | コミット | 未実施 | 残るリスク |
|---|---|---|---|---|---|---|---|---|---|
| H05 | 高 | 実（試験用サーバー、Giac prod）：integrate(ln(1+x)/x,0,1)+sin(y) が π²/12、+1・2×・+5 は答えなし | cas.js の rulesCall が式の最初の integrate(…) だけを qcalc_defint(…) にし、残りを捨てた | 式の中の定積分（引数 4 つ）を 1 つずつ qcalc_defint(…) にし、残りはそのまま。規則の答えに文字があれば出さない（規則は数だけを扱い、文字は検算できない） | cas.js、app.js | test-caswrong210 CW01：前 ×、後 ○（+1 → π²/12 + 1、2× → π²/6、2 つの和 → π²/6、+ sin(y) → 「積分を求められませんでした」） | e49d268、a8c888d | 実機 | 規則の答えに文字がある正しい式（sin(y) を足した式）は答えなし（前は誤答） |
| H07 | 高 | 実：integrate(1/x,1,-1) が Giac の「0」で、検算も通った | casDefinite が区間の中の点を a、b の順で探し、b < a の時に 0 を見つけなかった。さらに Giac は発散する積分にも主値 0 を返す | casDefinite は逆の区間を小さい端から分け、答えを −(和) と比べる。エンジンが ∞ を出さない integrate(…) は、Giac に聞く前に区間の中の極を調べ（casPoleFail、D-031）、あれば「発散します（x = 0 が区間の中の極）」 | app.js | CW02：前 ×、後 ○（∫₁⁻¹、∫₋₁¹ 1/x dx は発散、∫₂⁰ x² dx = −8/3、∫₋₁¹ 1/x² dx = +∞ は前と同じ） | a8c888d、6ef53e0、8e04145 | 実機 | 極の判定は Giac の singular() に頼る（見つけられない特異点は B-7 の検算に任せる） |
| H06 | 高 | 実：度の設定で integrate(ln(sin(x)),0,pi/2) が Giac の −π·ln 2/2（ラジアンの積分）、laplace(sin(t)) が 1/(s²+1) | Giac はいつもラジアンで計算する。ページは角度の設定を Giac に渡していなかった | 度・グラードの時、三角関数（sin、arctan、sec など。sinh は除く）のある式を Giac に渡さず、Giac の答えに三角関数があっても出さない。エンジンにも答えがなければ「計算できませんでした（記号計算（Giac）はラジアンで計算します。角度をラジアンにしてください）」（10 言語） | app.js | CW03、CW04：前 ×、後 ○（ラジアンは前と同じ） | a8c888d | 実機 | 度のエンジン自身の誤答（∫₀^∞ 1/(1+x²) dx が「90」、∫₀² が arctan(2) ≈ 63.43）は libqalculate の側で、直していない（12-13 に報告済み） |
| A11 | 高 | 模（ChatGPT の extra.cjs：要求の角度が [rad, deg]、答え x ≈ −1.976…）。実エンジンの画面では同じ表示になり再現しなかった（CI06 は前も ○） | 履歴の編集で exactAgain と fixIntegral が「今の設定」で厳密な形を聞き直していた | exactAgain(r, expr, opts)、fixIntegral(r, expr, opts) は、その答えを出した時の設定を使う（呼ぶ所 4 か所） | app.js | 模：前 [rad, deg] → 後 [rad, rad]。test-casinput210 CI06：前 ○、後 ○ | d476b20 | 実機 | なし |
| H08 | 高 | 実：7 の後に ∫₀¹ x⁴(1−x)⁵ dx で ans2 が 0.000793…（同じ行の小数）。fix/anti-giac の ∫√(1−x²) dx も同じ | エンジンが自分の答えを ans に保存した後、Giac の答えでもう一度保存した（1 回の確定で 2 回）。答えのない時も ans が 1 つずれた | Giac の答えがエンジンの答えに代わる時は、保存せず set_ans で置き換える（'replace'。＝、厳密な形の聞き直し、"anti"）。行が残らない時は、エンジンの unstore（オーナー承認）で保存の前に戻す。古いエンジンには set_ans で最後の行の値 | app.js、bridge/qalc-engine.cc、app/jniLibs/arm64-v8a/libqalcengine.so | test-ansonce210：前 1/6、後 6/6 | 8e04145、0c2724f、d476b20 | 実機 | なし（unstore は 1 段だけ戻す。2 回目は unstored:false で set_ans に落ちる） |
| A02 | 高 | 実 | IT 道具の保存行が ans2 の参照先をずらす（経路は H08 と別） | このブランチの上の fix/ans-tool-lines で直した（ansNos と h.ansAt。記録は ans-tool-lines.md） | — | — | — | — | — |
| H09 | 高 | 実：laplace(1 2*t,t,s) → 12/s²、sum(x,1,n,x,22) の 22 を捨てる | cas.js の toGiac が空白の数を連結し、余分な引数と不正な変数を捨てていた | 変数の引数が名前でなければ、引数が多すぎれば、「1 2」や数でない「.」があれば、Giac に聞かない（integrate、limit、sum、product、laplace、ilaplace、partfrac） | cas.js | test-casinput210 CI01、CI02：前 ×、後 ○ | 80da83b | 実機 | なし |
| A10 | 高 | 実：laplace(√pi*t,t,s) → i·√p/s² | √ の後の名前を 1 文字ずつ読んでいた | √ の後は名前全体を読む（定数か 1 文字なら受け、pi は π。長い名前や関数名は Giac に聞かない） | cas.js | CI05：前 ×、後 ○（√(π)/s²） | ce97b59 | 実機 | なし |
| M01 | 中 | 実：partfrac(.,x) の後、＝ がずっと「計算中」 | 変換の例外で commitWork が途中で止まり、committing が戻らなかった | 単独の「.」は Giac に聞かない（H09 と同じ）。commit() は例外を受け、状態を戻して「計算できませんでした：内部でエラーが起きました。次の計算はできます」（10 言語） | cas.js、app.js | CI03、CI04：前 ×、後 ○（その後の 2 + 3 × 4 = 14） | 80da83b、8e04145 | 実機 | なし |

D-031 の 2 件（このブランチに入れた）：

| 項目 | 直したこと | 前後 | コミット |
|---|---|---|---|
| 区間の中の極（B-9 interior_pole） | 「発散します（x = 1/3 が区間の中の極）」（10 言語）。除ける点（sin x / x）、積分できる点（1/√|x − 1|、ln|x|）、値が +∞（1/x²）、区間の外の極は前と同じ | test-interiorpole210：前 2/5、後 5/5 | 6ef53e0（元は fix/interior-pole 1a1d7f0） |
| i や小数のある不定積分（B-9 I07） | handoff/integration/anti-giac.md のとおり。＝ の道は H08 の 'replace' | test-antigiac210：前 3/6、後 6/6 | ffc246b（元は fix/anti-giac bf8afed）、記録 c834651 |

## エンジンの変更（bridge/qalc-engine.cc、オーナー承認）

- store_ans の前に ans〜ans5 を残し（g_prev_ans、g_prev_ok）、新しいコマンド unstore で戻す（返事は unstored: true/false）。set_ans は残した値を消す。
- 計算と桁には触れていない。arm64 の libqalcengine.so は zig で作り直した（13,314,488 バイト、SHA-256 7825912e2cfc9502…）。d140884 のソースから同じ
  手順で作ると、コミットされていた a0dcbfc6… と同じになる（作り方が同じことを確かめた）。qemu で、5、7、答えのない積分、unstore → [ans, ans2] = [7, 5]、
  2 回目の unstore は unstored:false。

## 試験（PC、試験用サーバー tests/server、Giac prod）

前＝integration d140884（エンジン qalc-engine-head：d140884 のソース。7107057 まで integration のコードは同じ）、後＝このブランチ
（エンジン qalc-engine：unstore あり）。

| 試験 | 前 | 後 |
|---|---|---|
| tests/ui/test-caswrong210.js（新しい：H05、H06、H07） | 1/5 | **5/5** |
| tests/ui/test-ansonce210.js（新しい：H08、"anti" の道、unstore） | 1/6 | **6/6** |
| tests/ui/test-casinput210.js（新しい：H09、M01、A10、A11、ドイツ語の小数コンマ） | 2/7（CI06 は前も ○） | **7/7** |
| tests/ui/test-interiorpole210.js（D-031 の極） | 2/5 | **5/5** |
| tests/ui/test-antigiac210.js（D-031 の I07） | 3/6 | **6/6** |
| tests/ui/test-casrules210.js（CR05 の期待値を極の文言に。下の注） | 7/8 | 8/8 |
| tests/ui/test-casverify210.js（CV10 の期待値を極の文言に） | 11/12 | 12/12 |
| tests/ui/test-approxsetting210.js（AS04 が極の文言も受ける） | — | 5/5 |
| tests/ui/test-stalemsg210.js（失敗する積分を ∫₀¹ ln(1 − 2x)/x dx に） | — | 4/4 |
| tests/ui/test-ansprec201.js | 15/15 | 15/15（1 回目は AP13 が × → 直した。下の注） |
| tests/ui：test-casfirst210、test-defint210、test-giac210、test-giaceverywhere210、test-mathdisplay210、test-variableexact210、test-ansinput201 | — | 7/7、7/7、16/16、9/9、13/13、6/6、8/8 |
| refcheck 700（表示する答え） | 700 件 | **700 件とも前と同じ**（214.4 秒） |
| 20 万桁（tests/phase4/precision.sh、qemu-aarch64） | — | **PASS 200000 digits**（a4a20f2 の基準と 3 回とも同じ出力。√2 は 2.2〜2.5 秒、最大 31.6 MiB） |
| 20 万桁（d140884 のエンジン a0dcbfc6… と比べる） | — | √2 と π（200,000 桁）、e^(1/3)（100,000 桁）が 1 バイトも違わない |

期待値を変えた試験（理由）：
- CR05（∫₀¹ ln(1 + x)/(x − ½) dx）、CV10・AS04（∫₀¹ 1/(x − ½) dx）は、½ に極があり発散する（½ の近くで ln(3/2)/(x − ½)、1/(x − ½)）。
  前は「積分を求められませんでした」「検算が通りませんでした」、今は「発散します（x = 1/2 が区間の中の極）」。答えを出さないのは同じ。D-031 の決定どおり。
- test-stalemsg210 の 4 つは「前の計算の『積分を求められませんでした』が残らないこと」を見る試験なので、失敗する積分を、今もその文言の
  ∫₀¹ ln(1 − 2x)/x dx（負の数の対数。CR05 と同じ）に替えた。

途中で見つけて直したこと：
- AP13（√2、アプリを起動し直し、最初の ＝ がエラー（sqrt(）、ans^2）が undefined² になった。起動し直した後、ページは √2 の厳密な形を
  ans が使われるまで持っておく（ansLater）。エラーの答え（残さない）でページは ansLater を手放し、エンジンは unstore で ans を前に戻す
  （ansLater を渡す前なので未定義）。ansLaterGiven で、残さない答えが手放させた ansLater を持ち直す（8f984a2）。直した後 15/15。

## 開発用 800 問（spike/cas-eval の run-eval.js と grade.py。評価だけに使う 200 問は使っていない）

| 版 × 問題集 | 正答 | 誤答 | 近似だけ | 形が違う | 未解答 | 打つ式なし |
|---|---|---|---|---|---|---|
| 前（d140884）× 元の問題集（development-800.json） | 736 | **0** | 1 | 21 | 24 | 18 |
| 前（d140884）× 打つ式を直した問題集（development-800-qcalc.json、D-031） | 775 | **0** | 1 | 0 | 24 | 0 |
| 後（このブランチ）× 打つ式を直した問題集 | **794** | **0** | 0 | 0 | 6 | 0 |

- 問題集の打つ式の変更による改善：+39（因数分解 21 問の「形が違う」と、連立方程式 18 問の「打つ式なし」が正答に）。
- アプリの直しによる改善：+19（N17 区間の中の極 18 問が「発散します」で正答、I07 が Giac の不定積分で正答）。悪くなった問題は 0。
- 残る未解答 6 問は N22（左右の極限が違う：limit(2·|x|/x, 0, x) など。エンジンは「極限を求められませんでした」）。D-031 の残りの
  fix/limit-sides（未提出）で直す。
- 723（B-9 の後の D-029 の基準）から 736 になったのは、統合済みの fix/approx-setting と fix/variable-exact の分。
- 結果のファイル：前は scratchpad の s1b/grade800.json・grade800q.json、後は s2a/grade800q.json（spike/cas-eval に結果を上げる時に入れる）。

## 未実施

- 実機（SH-M26）。全体試験（最後に 1 回）。

## コミット

| コミット | 内容 |
|---|---|
| e49d268 | cas.js：式の中の定積分を 1 つずつ規則に（H05） |
| a8c888d | app.js：文字のある規則の答えを出さない（H05）、逆の区間（H07）、度・グラードで Giac に聞かない（H06） |
| 1b33e57 | tests/ui/test-caswrong210.js |
| 6ef53e0 | app.js：区間の中の極（D-031、元は fix/interior-pole 1a1d7f0）、tests/ui/test-interiorpole210.js |
| 80da83b | cas.js：不正な引数、余分な引数、「1 2」、数でない「.」は聞かない（H09、M01） |
| 8e04145 | app.js：極を先に調べる（H07）、1 行に 1 つの ans（H08）、例外で ＝ を止めない（M01） |
| 1992bb5 | tests/ui/test-ansonce210.js、test-casinput210.js |
| ffc246b | app.js：i や小数のある不定積分（D-031、元は fix/anti-giac bf8afed。＝ の道は 'replace'） |
| 0c2724f | エンジン：unstore（H08、オーナー承認） |
| d476b20 | app.js：ansAgain は unstore、厳密な形の聞き直しは答えの設定で（H08、A11） |
| ce97b59 | cas.js：√ の後は名前全体（A10） |
| ea60433 | 試験の更新（AO02 に "anti"、AO04 は unstore、CI05、CI06、ドイツ語の小数コンマ） |
| 56e4568 | fix/anti-giac の記録 c834651 の cherry-pick（anti-giac.md、作業記録の UI 改良の記録 34、写真 6 枚） |
| 85381bb、14fa583 | 試験の期待値：CR05、CV10（極の文言）、AS04、test-stalemsg210 |
| 8f984a2 | app.js：ansLaterGiven（AP13：unstore の後も起動し直し後の ans を持つ） |
| 44b45d2 と（この更新） | この記録、作業記録の UI 改良の記録 35、ui-review の写真 12 枚（cw、cwr）と 6 枚（ip）、対応表 |

担当解除：この作業の担当を外す（レビュー待ち）。
