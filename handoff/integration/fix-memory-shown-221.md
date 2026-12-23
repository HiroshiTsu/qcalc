# fix/memory-shown-221（NG-311、低、見せ方が 2.2.0 より悪い）

- 担当：QCalc実装2。基点：束 ww 2758d60e。対象：page/app/0410-memory-keys.js の showMemory だけ。残す値と MR は変えない。
- 問題：メモリーは 2.2.1 から厳密な値を残す（CW-1）。長い値は欄（24 文字）で切れ、分数の頭だけが見えた。例：25 を M−、1e-20 を M+ → `M = −2499999999999999999999/…`。2.2.0 は `M = −24.99999999999999999999`。
- 直し：16 文字より長い厳密な値は、小数を 1 度だけ聞いて見せる（≈ か =）。短い物（1/3、√(2)）はそのまま。アプリを開き直した時も同じ。
- 流したもの：tests/ui/test-memshown221.js（MS01〜04）、test-memkeys221.js、tests/refactor の memory-keys・mem-refs・failed-not-kept・k4-waits・undo-format、型の検査、ratchet、parts。
- 未実施：全体試験、実機。
