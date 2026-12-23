# fix/sum-in-function-221（2.2.1、QCalc実装4）

基点：fix/mutants-221（ec9c090f）に束 b16（274bc854）を取り込んだ物。

- **NG-555（高、2.2.0 より悪い、束 b16）**：`f(n) := sum(k^2, k, 1, n)` のあと `f(3)` が「k は知らない」で答えなし（2.2.0 は 14）。`product(k, k, 1, n)` なども同じ。against-old --texts defs で見つけた。
- 原因：NG-725 の直し（関数の中の和・積分の変数は、その式の物）が、引数の n を和の変数と読んだ。`sum(f, k, 1, n)` の並びを決める所に、n が関数の引数だと伝えていなかった。
- 直し：core/src/write.ts の putIn の 1 か所で、引数の名前を伝える。
- 試験：core/test/given.test.ts の GV12。和・積・積分・極限を中に持つ関数 16 通りを 2.2.0 とエンジンで比べ、理由のない違い 0。against-old --texts defs は全部（7,631 件、半分は NG-555 を直す前）流し、NG-555 のほかに理由のない違いは 0。
- 防げた所：against-old の defs にこの式はあったが、全体試験でしか流れない。
