# refactor/parts-cross-220：部品をまたぐ名前を 5 つ減らす（移すだけ）

- 担当：QCalc実装2（12-20 14:xx）。基点：integration/2.2.0 の ec095be5。
- 理由：fix/qrf-52-78（ChatGPT の 2 回目のレビューの私の分と HV）で、部品をまたぐ名前が 5 つ増える（0070 が hasHistoryRoom、0150 が bigGet・forgetWorked・fieldSteps、0400 が selUnc）。parts の ratchet（cross 2,467）を上げないため、先に別のブランチで 5 つ減らす（AGENTS.md：動作変更とコード移動は分ける、リファクタリングは refactor/）。
- 中身：1 つの部品だけが使う名前を、その部品へそのまま移した（コメントも一緒に）。
  - NUMFMT_SAMPLE（0050）、ANGLE_LABEL・APPROX_LABEL（0060）→ 0520 の先頭
  - TRY3D_LINE（0060）→ 0540 の先頭
  - CONV_HIDE（0170）→ 0470 の先頭
- 確かめたこと：宣言した部品の中では使っていない（名前が宣言の 1 か所だけ）。移した先では、起動の時に読む所（0520 の SETTINGS）より前に置いた。
- 試験：CI の check の全段（手元、39 段）exit 0。cross 2,467 → 2,462、lets 133 のまま。アプリのエンジン（qemu）で画面を開き、ドイツ語で 2+3 = 5、角度と近似のチップの文字、ページの例外なし。
- parts-limits.json は変えていない（減った 5 は fix/qrf-52-78 の分。合わせて 2,467 のまま）。
- 流していない：実機、全体試験、UI の試験の全部。
