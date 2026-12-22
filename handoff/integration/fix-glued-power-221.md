# fix/glued-power-221：BG-1（高）文字のすぐ後の関数のべき

- 担当：QCalc実装2。基点：review/integ-221-t 074a426e。fix/drawing-221 の RD-6（`xsqrt²5`）を調べて見つけた。

1. 発生原因：forms.ts は、前に文字がある名前を「長い名前の一部」として見ていなかった。エンジンは x・e・i・π（と cos の前の z）をかける数として切り、`xln²(5)` を x·ln(2·5) と読む。
2. 影響範囲：普通の計算。`xln²(5)`、`πln²(5)`、`e^xln²(5)`、`xlog^2(5)`、`xsqrt²5`、`xgamma²(5)`、`xsqrt5e-2`、`xln sin x`。値が違う（「^ を無視した」という知らせは出る）。空白のある `x ln²(5)` と、sin・cos・tan のべきは前から正しい。公開中の版にもある。
3. 既存の試験で見つからなかった理由：突き合わせの式に、文字のすぐ後の関数はあったが、そのべきはなかった。core の試験は `xgamma²(3)` を「変えない例」としていた。
4. 変更内容：名前の前に置けるものを functions.ts の CALL_START に 1 つ書き、forms.ts の 4 か所と symbols.ts の 1 か所が使う。
5. 恒久対策：突き合わせの式に、文字のすぐ後の関数のべき（²、^2）を足した。
6. 変更したファイル：core/src の functions.ts・forms.ts・symbols.ts、qalc-core.js、core/test/forms.test.ts、tests/reading/reading-cross.cjs。
7. 再発防止試験：RF12（前の木で落ちる）。期待値を変えた 3 つ：`xgamma²(3)` と `xln^-1(2)` は「長い名前」ではなく x · gamma、x · ln^-1（1/ln か逆関数かを聞く）。`xsin^2 3` は、べきの後の引数として受け付ける。長い名前の例は `agamma²`・`axln^-1`・`axsin^2 3` に替えた。
8. 試験の結果：core 全部合格。変異は functions.ts 4/4、forms.ts 162/162。突き合わせは種 1〜4 の各 3,000 式で違い 0。typed-before（2.1.1 と、en、60,000 式）で決めていない違い 0。CI の check の段は合格。
9. 残る危険：`yln²(5)` は、エンジンが yL（ヨクトリットル）などの単位に切るので、別の値になる（`yln(5)` も同じ。前から）。

未実施：実機、200,000 桁の回帰試験、全体試験、画面での確認（エンジンに画面と同じ式を渡して確かめた）。
