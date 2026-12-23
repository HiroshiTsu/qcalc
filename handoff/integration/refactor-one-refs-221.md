# refactor/one-refs-221（R15）：#n と ans を解く所を 1 か所に（12-23、QCalc実装5、2.2.2 用）

基点は fix/kept-values-221 68b361af（束 tt a9df03a9 を含む）。

## 何を変えたか
#n と ans を行の答えに置き換える作りが 4 つ（expandHistRefs、ansGone の後の withAns、editRefs、refsAt）あり、その一部だけを使った入口が残りを忘れていた（MM-1・2、FM-2、DL-a、QRF-53・56、RW-1）。
- `resolveRefs(式, { h, own, uses }, 桁)`（page/app/0120）が 1 か所で行う：#n → 行の値（rowValue）、ans → その行を作った時の ans の行（なければ断る）、RPN の近似の小数の幅（unc）、使った近似の行の一覧（approx、桁の知らせに使う）。
- 新しい行（h なし）の ans は、全部の桁を持つエンジンの ans のまま送る。前の答えがなければここで断る（noAnsYet）。`ansPutIn` は、最初の返事の後に聞き直す式と Giac のために、ans も値に置き換える。
- withAns・refsAt は消した。expandHistRefs は「#n だけ、番号 own より上」の短い名前として残した。
- 解いていない # は Bridge.send の門（RG-1）が同じ関数で解くか、断る。`5 # 3` の # は「後ろは覚え書き」という決まりなので、そのまま（読み方は core/src/tree.ts）。
- 動きを変えないコミット：2a9f6ea7。動きを変えるコミット：その後の物。

動きの違い（不具合の直しのほか）：ans に近似の値を使った行を直した時・計算し直した時も、「#n は 15 桁で計算したので…」の知らせの対象になる（今までは #n だけ）。

## 不具合の記録

### NG-604（中、原因の種類：主 S、副 E）laplace(ans × t)、∫₀^∞ sin(ans x)/x dx、Σ 1/n^ans が、#1 ならできるのに ans だと断られる
1. 発生原因：Giac へ行く式に ans がそのまま残り、cas.js が「Giac にない名前」として断る。2.2.0 も同じ。
2. 根本原因：ans はエンジンの物、#n は画面が解く物、と分かれていて、Giac の入口では誰も ans を解いていなかった。
3. 見つからなかった理由：Giac の試験は #n と文字だけで、同じ式を #1 と ans の両方で比べる試験がなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) Giac の入口（casTry）で ansPutIn。(b) 前の答えがない時は、送る前に断る。(c) OR02・OR05。
6. 横展開：道具（統計・計算メモ）と「桁数を変えて計算し直す」も casTry を通るので同じ。
7. 再発防止試験：tests/ui/test-oneref221.js（対照 OR03）。
8. 効果確認：2.2.0 と直す前は断られ、後は #1 と同じ答え。模擬の画面、実エンジン（qemu）と Giac。実機は未確認。
9. 残存リスク：ans が近似の小数（1.414±5E-4）なら、#n と同じく Giac は使わない。

### NG-605（中、主 S）2 の後の ans × ∫₀¹ x⁹⁰ ln(1 + x) dx が「1380 桁まで上げても、確かな桁が残りませんでした」
1. 発生原因：＝ の返事で、エンジンの ans は「桁をなくした答え」に変わる。桁を上げる計算し直し（settleLoss）は同じ文字の ans を送るので、別の値で計算していた。2.2.0 も同じ。
2. 根本原因：ans は時によって違う物を指すのに、計算の途中で聞き直す式を決めていなかった。
3. 見つからなかった理由：桁落ちの試験は数だけの式だった。
4. 暫定対策：なし。
5. 恒久対策：(a) ＝ の最初に ans を値に置き換えた式を作り、聞き直しは全部それを使う（settleLoss、fixIntegral、casPlainReply、withNotes）。(b) 直す前も、間違った値は出ず断っていた。(c) OR01。
6. 横展開：先出しは ans を変えないので、そのまま。
7. 再発防止試験：OR01（#1 と ans で、次の行の値まで同じ）。
8. 効果確認：直す前は断られ、後は 0.0151139090732678。
9. 残存リスク：語の中の ans（ansπ）は値を入れられないので、今までどおり。

## 流した試験
- npm test 309・0。tests/refactor 全部（一覧の物）：不合格 0。
- 画面 26 本：oneref221（新、6）、ansafter210、ansinput201、ansonce210、anstool210、antigiac210、cascheck210、casfirst210、casrules210、casverify210、caswrong210、giac210、giaceverywhere210、giacown221、giacstop210、giacstore221、intervalanswer210、roundedrefs221、answerforms221、refine221、refsgate221、mem-refs221、memkeys221、rpn122、histtable220：不合格 0。**ansprec201 は最後まで流れない**（e^π の 20 万桁が、この PC の qemu では 20 秒の制限を超える）。
- oneref221 を CI（tests/ci/ui-walk.sh）に足した。
- 流していない：実機、全体試験、この枝での 20 万桁の前後比べ（値の読み方は変えていない）。
