# fix/r3-r4-k45（12-20、QCalc実装2）

- 担当：QCalc実装2（レビュー担当の 2 回目の見直し R-3・R-4、改善 K-4・K-5）。基点：integration/2.2.0 e38390d。

## R-3（LOW、原因の種類：主 T）確率の 6 つの記号の「書くための記号」の理由が、英語と日本語にしかなかった

1. 発生原因：台帳（core/src/symbols.ts）の probability・expectation・variance・mean-bar・normal-dist・binomial-dist の why が en・ja だけで、ドイツ語など 8 言語のカードでは「書くための記号：」の後が英語になった（48 の文）。
2. 根本原因：S4 で 8 言語を入れた時、名前・読み・辞典の本文（要約・注意・概要）は入れたが、台帳の why（S1 の 24 種のうち後から足した 6 つ）を見落とした。
3. 既存の試験で見つからなかった理由：S4 の試験（symdict.test.ts）は名前と読みだけを見た。textIn は黙って英語に戻す。ratchet はページの文だけを数える。
4. 暫定対策：なし。
5. 恒久対策：(a) 6 つの why に 8 言語の訳。(c) symdict.test.ts の S4 の試験が why も見る（直す前 48 件で落ちた）。レビュー担当の tests/names-languages.cjs（CI に入れるのは QCalc実装）も 0 件。
6. 横展開：台帳のほかの why（18 種）は 10 言語がある（同じ試験で確かめた）。
7. 再発防止試験：上の 2 つ。
8. 効果確認：core の試験 120/120、names-languages.cjs `{"missing":0}`。
9. 残存リスク：なし。
