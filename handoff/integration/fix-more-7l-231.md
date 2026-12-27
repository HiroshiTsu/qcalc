# fix/more-7l-231（QCalc実装7、2026-12-28、2.3.2 向け）

- 基点：fix/more-6i-231 = 0b1ec9f5c。fix/more-7k-231 = 45daebab を合わせた。2.3.2 にはこの先端 1 つで、6d〜6i と 7k が入る。
- ぶつかった所の決め：「1 〜につき」（`10 dólares a hora`、`50 Euro im Monat`）と、お金の半端（`5 euro e 50` = 5.50）は 6i の読み方。断る決まり（stray）は 7k。7k の「単位の後の o・a を語の頭と見ない」は、6i の rate が代わりをするので入れていない。
- 試験の期待値を変えた物：WD2 の `5 euro e 50`・`5 euros y 50`・`50 Euro im Monat mal 12` は「断る」から「読む」（5.50、50 EUR/month × 12）へ。理由は上の決め。
