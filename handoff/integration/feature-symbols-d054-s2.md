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
