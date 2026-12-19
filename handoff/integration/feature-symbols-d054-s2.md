# D-054 S2 の予告と記録（QCalc実装2、2026-12-20）

- 担当：QCalc実装2。依頼：レビュー担当 12-20 05:22（オーナーの D-061）。基点：integration/2.2.0 1958cbdc（feature/symbols-d054 74db6e2d にマージ済み）。
- 段：D-061 ①〜③ と S2 を、この段で integration/2.2.0 に入れる。続けて S3（📖 学ぶの辞典、§7）、S4（10 言語、説明書）。どの段も、入れる前にこの形で予告する。

## この段で触る所（QCalc実装 へ）

| 場所 | すること |
| --- | --- |
| core/src/symbols.ts | D-061 ①（かっこの付いたギリシャ文字）、キーの ins の直し（trace、conj、identity、comb、perm）、useDefined（ユーザーの変数を core に渡す口） |
| page/app/0080-elements-1.js | 記号のキーのページ（タブ「記号」、分野ごと）、記号のカード（長押し）、最近とピン留め |
| page/app/0090-elements-2.js | normalizeExpr は definedVars を読まない（FP-D1）。core の useDefined で渡す |
| page/app/0100-giac-1.js | definedVars の宣言の後で useDefined を 1 回呼ぶ。読み方の表示に D-061 ① を足す |
| page/app/0170-catalogs.js | 名前の候補に記号を足す（findSymbols、16 ms） |
| page/app/0420-what-is-new.js | D-061 ②：2.0 以前から上げた人には 2.1 の 3 行も出す（2.1 の訳を戻す） |
| page/app/0520-settings.js | 置き換え（<= → ≤ など）のオンとオフ。値は S ではなく自分の保存のキー（ratchet の shared を増やさない） |
| app/assets/i18n-*.js | 新しい文の 8 言語の訳 |
| manual/src/*.txt | 「式の読み方」のギリシャ文字の行（D-061 ①）と、記号のキーの節（10 言語） |
| .github/workflows/check.yml | D-061 ③：変異の試験を別のジョブにして並べる（速い確認は 15 分のまま） |
| tests/ui/ | 新しい試験（記号のキー、候補、置き換え、カード） |

- 新しい保存のキー：qalc.symrecent、qalc.sympins、qalc.symfield、qalc.symreplace。S の項目は足さない。
- 文の ID（D-060【１】）：まだ integration にないので、tr('English', '日本語') のまま書く。ID の移し替えが先に入ったら、その形に合わせて直す。
  S2 が先に入ったら、移し替えの機械の対象に入る。
- start() の let は増やさない、部品をまたぐ名前（parts の cross）も増やさない（増える所は core か、その名前を持つ部品に書く）。

## D-061 ①〜③（12-20、QCalc実装2）

| 項目 | したこと | 試験 |
| --- | --- | --- |
| ① かっこの付いたギリシャ文字 | θ(x)・δ(x)・φ(n)・σ(n)・τ(n)・μ(n)・λ(x) は文字 × かっこ（\θ(x)）。ζ(s)・ζ(s, a) → zeta、ψ(x) → digamma、β(a, b) → beta（引数の数がちがえば文字 × かっこ）。名前の付いた文字（\ζ、aζ、ユーザーの変数）はそのまま。読み方：greek-fn（「ζ(2) は zeta(2) として計算しました」）、greek-times（「θ(1) は θ × (1)（文字 × かっこ）です。関数なら heaviside(1)」、σ τ μ λ は関数の名前なし）。core/src/symbols.ts greekCalls、topCommas（引数を 1 回で数える：ζ(ζ(…)) も線形） | core/test/symbols.test.ts（先に 4 件が落ちることを確かめた）。RD14（test-readings220）、RD11 に θ(1) + ζ(2) + σ(12) の 10 言語 |
| ② 2.0 以前から上げた人 | qalc.news が 2.1 より古い（2.0、1.22、なし）とき、2.2 のカードの下に「2.1 の新しい機能も」と 2.1 の 3 行（教科書入力・Giac・統計）と 2.1 の説明書へのリンク。訳は refactor/i18n-orphans で外した c0b1698c の 8 言語の訳を git から戻した（4 件）。「Also new in 2.1」は新しい訳 | test-news220 NW01（2.1 を見た人には足さない）、NW04（2.0・1.22・なし で 5 行）、NW06（ドイツ語・イタリア語・インドネシア語 360 px で 5 行が入る）、NW07（教科書入力の「試す」、2.1 のリンク） |
| ③ CI | check.yml の変異の試験を別のジョブ mutate にした（同じ固定の actions、読み取りだけ、15 分）。速い確認のジョブ check から外した | GitHub の結果は統合の後に書く |

期待値を変えた試験（理由：D-061 ①、オーナー 12-20 05:3x）：symbols.test.ts の θ(x)・φ (10)・δ(0)・θ (x)（そのまま → \θ(x) など）、readings の θ(1)・σ(12)・φ(10) + δ(0)、test-readings220 の RD02 から θ(1) = 1・φ(10) = 4 を外して RD14 に（θ(1) = θ、φ(10) = 10φ）。test-news220 の NW04・NW06（2 行 → 5 行）。

## 見直し（review/coordinator-220、12-20 05:4x）の H1・M1・L1

### H1（高、原因の種類：主 S、副 T）名前の中のギリシャ文字まで未知数にして、物理定数が読めなくなった

1. 発生原因：ε_0・μ_0・μ_B・λ_C・σ_t・m_μ・sin2θ_W・x_α を入力すると、normalizeExpr（0090）→ readSymbols（core/src/symbols.ts greekLetters）が文字の続き（LETTER_RUN、「_」と数字で切れる）ごとに見て、\ε_0 などにした。エンジンは "ε_0" という名前の未知数にした（ElectricConstant でなく）。
2. 根本原因：D-058 ② の決まり「単独のギリシャ文字は文字」を、名前の区切り（[\p{L}\p{N}_]）でなく文字の区切りで実装した。libqalculate の定数の名前（variables.xml）に「_」付きのギリシャ文字があることを確かめていなかった。
3. 既存の試験で見つからなかった理由：symbols.test.ts と test-readings220 は単独の α・β・θ と 5 μs・2 Ω だけで、「_」の付いた名前を入れていなかった（2.1.1 で動いた入力と比べる試験がなかった）。
4. 暫定対策：なし（恒久対策をそのまま入れた）。
5. 恒久対策：(a) greekLetters は名前の続き NAME_RUN（文字・数字・「_」）で見て、「_」を含む続きは読み替えない。ユーザーの変数の名前と同じ続き（αβ、θ1）も読み替えない。(b) 該当なし（入力の読み方の段）。(c) symbols.test.ts（15 件）と test-names220 NM01。
6. 横展開：greekCalls（D-061 ①）は前の文字が「_」なら見ない（μ_B(2)、x_ζ(2) を試験に入れた）。readings も同じ greekLetters を使う。
7. 再発防止試験：tests/ui/test-names220.js NM01（2.1.1 のページとエンジンと、答え・読み方・メッセージが同じ。直す前は落ちた）。対照：ε_0 μ_0 + α の α は未知数のまま。
8. 効果確認：下の「試験」。PC の模擬（tests/server/dev_server.py）。2.1.1 は release/2.1.1 99d4fe82 の app/assets と libqalcengine.so（arm64、qemu、製品と同じもの）を 2 つ目のサーバーで動かした。レビューの devtools/engine-x86-211 はこの環境になく、作り直していない。実機は未実施。
9. 残存リスク：「_」のない続き（ε0、θW）は今までどおり文字ごと。名前の続きにギリシャ文字と他のギリシャ文字（大文字・アクセント）が混ざると、そのまま。

### M1（中、原因の種類：主 S）変数・関数の画面で、ギリシャ文字の名前が \α になった

1. 発生原因：「自分の変数と関数」で名前 α を保存すると、0380 の save が normalizeExpr(vName.value) を通し、name "\α" で define_var を送った。保存されず、一覧にも出なかった。
2. 根本原因：normalizeExpr を式と名前の両方に使っていて、S1 で式だけに要る readSymbols を足したときに名前の欄の呼び出しを見直さなかった。
3. 既存の試験で見つからなかった理由：変数の画面でギリシャ文字の名前を保存する試験がなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) normalizeExpr(s, name)：name のとき readSymbols を通さない（2.1.1 と同じ）。0380 の変数と関数の名前の欄で使う（値と関数の式は今までどおり）。(b) 該当なし。(c) test-names220 NM02。
6. 横展開：normalizeExpr のほかの呼び出し（入力欄、履歴の編集、道具）は式なので readSymbols が要る。0380 の 95・96 行（値の変更）も式。
7. 再発防止試験：NM02（α を名前に保存、一覧に α、α + 1 = 6。入力欄で x_α = 5 のあと x_α + 1 = 6）。直す前は落ちた（一覧が空）。
8. 効果確認：下の「試験」。PC の模擬。
9. 残存リスク：関数の引数は x・y・z（画面の決まり）。関数の式の中のギリシャ文字は未知数（\θ）。

### L1（低、原因の種類：主 L）readings() の位置が、引用符の中の同じ文字列を指すことがあった

1. 発生原因：β = 'q'β で、2 つ目の β の位置を src.indexOf('β') = 0 と取り、先頭の定義の文字と取り違えて、読み方に出さなかった（readSymbols は \β にする）。
2. 根本原因：readings と readSymbols が引用符の外の部分の位置を別々の方法で数えていた。
3. 既存の試験で見つからなかった理由：引用符の後に先頭と同じ部分がある試験がなかった。
4〜5. 恒久対策：partsOf(src)（部分と位置と引用符かどうか）を作り、readSymbols と readings の両方で使う。試験：readings の ["β = 'q'β", 'greek:β']。
6. 横展開：stopSymbol は位置を使わない（outsideQuotes のまま）。
7〜9. symbols.test.ts で直す前に落ち、後に通る。残存リスクなし。

### 【４】2.1 の行の訳
D-061 ② のとおり、c0b1698c（refactor/i18n-orphans の前）の i18n-*.js から 4 件を git で取り出して戻した（新しく訳していない）。

（M2「このアプリについて」の訳は、レビュー担当から QCalc実装2 への依頼に入っていないので触っていない。）

### statsWith の移動（コードの移動だけ、動きは同じ）
D-061 ② の 2.1 の ∫ の行は、2.1 のカードと同じく「試す」で計算する（Giac の厳密な形 1/1260 は ＝ のときだけ出る）。そのために 0420 が commit（ほかの部品の名前）を使うと、部品をまたぐ名前（parts の cross）が 2,467 → 2,468 に上がる。statsWith（統計を表のデータで開く。呼ぶのは 0110・0130・0400）を 0420 から統計の部品 0470 の openStatsTool の前へそのまま移し、0420 が statTableOk を使わなくなった分で 2,467 に戻した。移す前と後（と 2.1.1）で同じ動きを、tests/ui/test-statswith220.js（新しく作った）で確かめた。

## 試験（12-20、流したもの）

| 試験 | 環境 | 結果 |
| --- | --- | --- |
| core/test/symbols.test.ts（node --test） | PC | 24/24（D-061 ①・H1・L1 の追加は、直す前に落ちることを確かめた） |
| CI の手順（check.yml の check ジョブ、変異の試験のほかすべて：typecheck、check:core、check:app、npm test、ratchet、types、function-map、parts ほか） | PC | すべて終了コード 0 |
| 変異の試験（symbols.ts だけ） | PC | 1 回目 223 個、生き残り 1（callPart の長さの境目）→ 境目の試験。2 回目、greekCalls の end === -1（閉じないかっこ。1 回目は時間の試験で偶然に死んだ）→ 閉じないかっこの試験。3 回目、outsideQuotes（stopSymbol だけが使っていた）→ stopSymbol も partsOf にして、引用符の後の止める記号の試験。**4 回目（eced720b）：220 個、殺した 219、同じ動き 1（一覧にある）、合格** |
| tests/ui/test-readings220.js | PC の模擬（tests/server/dev_server.py、製品の libqalcengine.so を qemu で） | 15/15 |
| tests/ui/test-news220.js（ja） | 同 | 8/8 |
| tests/ui/test-symbols220.js | 同 | 8/8 |
| tests/ui/test-names220.js（2.2.0 と 2.1.1 を比べる） | 同。2.1.1 は release/2.1.1（99d4fe82）の app/assets と libqalcengine.so を 2 つ目のサーバーで | 3/3。直す前の c75a1ba5 では NM01・NM02 が落ちた |
| tests/ui/test-statswith220.js | 同（2.1.1 でも流した） | 1/1（2.1.1 も 1/1） |

未実施：実機（AQUOS sense8）、全体試験（約 3,000 項目、最後に QCalc実装 が 1 回）、devtools/engine-x86-211（この環境にない。代わりに 2.1.1 の製品のエンジンを qemu で使った）。GitHub の CI は統合の後に書く。
