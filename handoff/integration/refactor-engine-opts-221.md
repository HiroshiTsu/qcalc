# refactor/engine-opts-221：エンジンに聞く設定は、何のための答えかを名前で書く（D-126・D-130、2.2.1）

- 担当：QCalc実装3。基点：review/integ-221-u に fix/shape-digits-221 ecc30bd8 を足したもの。新しい文はない。画面の動きは変えていない。
- 防ぐ型：見せるための設定（小数の桁・進数・表記）で、値を聞く（OF-1・CV-4・HL-2・SH-1）。

| 名前 | 使う所 |
|---|---|
| engineOpts.value({ … }) | 先へ渡す値。すべての桁、10 進、ふつうの表記 |
| engineOpts.tool({ … }) | 桁の決まりを自分で持つ道具の答え。すべての桁、ほかは普段の設定 |
| engineOpts.shown({ … }) | 画面で読むだけの答えと、普段の行そのもの。計算の頼みには `// shown-only: 理由` を書く |

- 設定そのもの（engineOpts()）は、上の 3 つの中だけで使う。
- 見張り：core/tools/ratchet.mjs の bareOpts（0）。mixedOpts は .shown も見る。ratchet-guard は RG104・RG117 を直し、RG118〜RG120 を足した（107/107）。
- 66 か所を全部読んだ。値が丸まっていたのは 3 か所で、fix/shape-digits-221 で直した。ほかの「見せるだけ」の所は、理由を行に書いた。
- 試験：npm test、ratchet-guard 107/107、下の「流した試験」。
- 流した試験（どれも合格）：総当たり その 1（SWEEP=short）22/22、その 2 19/19、nextvalue 12/12、graph-area-221・graph-review8・k2-ask-commit。
