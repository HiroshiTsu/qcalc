# 式の中で、だれが名前に値を与えたか（refactor/names-scope-230、QCalc実装2、2026-12-24、2.3.0 用）

- 基点：fix/names-one-230 f7a5435d。計画：handoff/plan/names-230.md の段 4。動きは変えていない。
- 中身
  - core/src/scope.ts（新）の `scopeOf`：和・積分・微分の変数と where の名前、dt の t、関数の引数、自分の変数を、式ごとに 1 回だけ読む。tree.ts の `tokens` の中にあった物を移した。
  - `whereGives`（tree.ts）：where が値を与える名前。write.ts の 3 か所、words.ts、asks.ts、tree.ts の `inside` が同じ物を聞く。
  - `argsOf`・`inBrackets`（names.ts）：引数の並び。`own`（symbols.ts）：自分の変数か（vars.ts・tree.ts・記号の所に別々にあった）。
  - write.ts の `bodyTree`：自分の関数の中身を木で読む所を 1 つに（3 か所）。
- 重なりを減らした所：symbols.ts の記号の表で、同じ理由の文を 10 言語ごと何度も書いていた 5 種を 1 回ずつに。`aliases: []` と `why: null` は、ない物には書かない（140 個）。組み立てた後の表は、前と 1 文字も違わない（183 個、JSON で比べた）。
- 大きさ：497,616 → 490,842 バイト。上限を 499,000 → 494,000 に下げた。

## 残した物
- vars.ts の `decidedNames`・`unitsOfValues` は、語に分ける前に要るので文から読むまま。where の頭を探す所がこの 2 つに残る。
- write.ts の `define` は、引数の区切りをそのまま残すので `argsOf` を使わない。forms.ts の `bodyOf` は、かっこの入れ子を数えるので（RF18）そのまま。

## 試験（流した物だけ）
- 前と後の core を、67,887 の式 × 自分の変数の組 5 つ（339,435 回）で比べた。木、エンジンへの文、文字と読み方の知らせ、定義：違い 0。
- core 463/463、check.yml の node --test 126/126、変異 scope.ts 9/9。still-read・same-doors・accepted・words-said・own-units・names-put・given-letters は悪い 0。
- 画面：names230 5/5、notenames210 3/3、defineletters221 8/8、owndefs221 5/5、answerforms221 9/9、symkeys220 10/10、symangle221 9/9。
- tests/refactor の history-review-220 は b20 でも落ちる（b21 に直しがある）。
- 未実施：write.ts・tree.ts の変異試験、CI、全体試験、実機、20 万桁の回帰試験。
