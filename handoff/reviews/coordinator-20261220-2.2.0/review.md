# 2.2.0 の見直し（レビュー担当、12-20 05:4x、オーナーの依頼「徹底見直しをして、レビュー、修正をお願いします」）

- 範囲：release/2.1.1（99d4fe8）..integration/2.2.0（454acbd）。bridge/qalc-engine.cc、core/src（numbers・result・codec・history・engine・async・settings・clock・symbols・legacy）、app/assets/app.js の差分（約 1,300 行）、i18n の 8 言語、cas.js。ECC の手順（場所・起きる場面・今の防ぎで止まらない理由）。
- 確かめ方：差分を読んだ。qalc-core.js（integration の版）を node で動かして readSymbols・readings・stopSymbol を試した。数の 3 桁区切り（groupLike）は、2.1.1 の正規表現と 20 万個の乱数の文字列で比べて一致。エンジンは手元にないので、エンジンの答えは未確認（直す人が engine-x86-211 で確かめる）。
- 良い所：SAN-01 の watchdog（ロックの下で wd_error、write_line で解除）、fitsShown の down・up、codec の saveChecked・restoreSafely、toolAnswer、GROUP3 の置き換え（2 乗の時間なし）、log・0⁰・≈ の扱いは D-058 の訂正どおり。

## 指摘

### [HIGH] H1 名前の中のギリシャ文字まで未知数にして、物理定数が読めなくなる
- 場所：core/src/symbols.ts greekAt・greekLetters（LETTER_RUN は「_」で切れる）、page/app/0090-elements-2.js normalizeExpr。
- 起きる場面：ε_0 → \ε_0、μ_0 → \μ_0、μ_B → \μ_B、λ_C → \λ_C、σ_t → \σ_t、m_μ → m_\μ、sin2θ_W → sin2\θ_W（qalc-core.js で確認）。どれも libqalculate の定数の名前（variables.xml の asu:ε_0 ほか）で、2.1.1 では計算できた。入力欄に打った時、自分の公式（physOwn）、物理の道具の行を履歴から直す・計算し直す時（0480-tools-1.js の式は ε_0 を使う）に壊れる。読み方の行も「ε は文字（未知数）」と出る。x_α のような利用者の名前も x_\α になる。
- 今の防ぎで止まらない理由：test-readings220 の RD02 は単独の α・β と 5 μs・2 Ω だけで、「_」の付いた名前の試験がない。symbols.test.ts にもない。
- 直し方：「_」とつながった文字（名前の一部：ε_0、m_μ、x_α）は読み替えない。名前の続き（[\p{L}\p{N}_]）を 1 つの run として見て、「_」を含む run の中のギリシャ文字は残す。
- 試験の案：ε_0 ≈ 8.854187817E−12 F/m、μ_0、μ_B、m_μ、λ_C、sin2θ_W が 2.1.1 と同じ答え。x_α = 5 の後 x_α + 1 = 6。読み方の行に出ない。

### [MEDIUM] M1 変数・関数の画面で、ギリシャ文字の名前が \α になる
- 場所：page/app/0380-user-definitions.js 205・206 行（save('define_var', { name: normalizeExpr(vName.value) …）。
- 起きる場面：名前に α を入れて追加すると、name が "\α" でエンジンに送られる（readSymbols('α') = '\α'）。名前として通らないか、意図しない名前になる。D-058 で「ギリシャ文字は文字」と決めたので、名前に使えるべき。
- 直し方：名前の欄には readSymbols を通さない（normalizeJa・toInternal だけ）。値と関数の式はそのまま normalizeExpr。
- 試験の案：画面で α = 5 を追加 → α + 1 = 6、θ を引数に使う関数の定義。

### [MEDIUM] M2 「このアプリについて」の説明文の訳が 8 言語で消えた
- 場所：app/assets/i18n-{de,es,fr,it,pt-BR,id,ko,zh-TW}.js（refactor/i18n-orphans で外した 17 件の 1 つ）、page/app/0530-about.js 53〜56 行。
- 起きる場面：tr('All calculations are done by <b>libqalculate</b> … Qalculate!.<br><br>' + 'Expressions are written …') のように、英語が 2 つの文字列の足し算。孤児を数える core/tools/ratchet.mjs が足し算をつながないので、使っている訳を孤児と見て消した。8 言語で英語の段落が出る。
- 今の防ぎで止まらない理由：ratchet の lit は 1 つの文字列だけを集める。足し算の tr は page/app で今これ 1 か所（python で数えた）。
- 直し方：8 言語の訳を 2.1.1 から戻す。ratchet.mjs の孤児の数え方で、tr・trf の引数の文字列の足し算をつなぐ（または 0530 を 1 つの文字列にする）。足し算の tr が孤児にならない試験を ratchet-guard に足す。
- 試験の案：ドイツ語で「このアプリについて」の段落がドイツ語。

### [LOW] L1 readings() の位置が、引用符の中の同じ文字列を指すことがある
- 場所：core/src/symbols.ts readings、const from = src.indexOf(s)。
- 起きる場面："β = 5" β = 5 のように、引用符の中と外に同じ部分があると、先頭の定義の位置（kept の defAt）を取り違える。readSymbols は at を足していく形で正しい。
- 直し方：readSymbols と同じく、split の順に位置を足す。

## 統合の前に確かめること（D-061 の残り、まだ不具合ではない）
- θ(x)・δ(x)・φ(n) を文字 × かっこに（今の greekAt はかっこの前の θ δ φ を関数のまま残す）。ζ(s)・ψ(x)・β(a, b) を関数に。RD02 の期待値を変える時は理由を残す。
- 2.0 以前から上げた人の 2.1 の行：refactor/i18n-orphans で外した 2.1 のカードの訳（8 言語）を git から戻す。

## 改善の案（低）
- ギリシャ文字の未知数（\α）は cas.js の toGiac が受け付けない（"\" と ASCII でない文字で null）。laplace(sin(ω t), t, s) のような Giac だけの計算に α・ω などを使えない。2.1.1 でも ASCII の文字だけだったので後退ではない。Giac に渡す時に ASCII の名前（alpha など）に置き換えて戻す案。

## 件数と判定

| CRITICAL | HIGH | MEDIUM | LOW |
|---|---|---|---|
| 0 | 1 | 2 | 1 |

判定：WARNING（H1 は 2.1.1 で動いた物理定数が動かなくなる後退なので、2.2.0 の前に直す。M1・M2 も 2.2.0 で直す）。
