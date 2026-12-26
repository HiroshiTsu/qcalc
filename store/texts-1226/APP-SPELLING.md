# アプリの画面の文のつづり（2.3.0、730dbd4f。誤りの一覧。直していない）

見方：`python3 spell.py --app <アプリの木> <言語>`（辞書）と、決まった形の点検（同じ語が 2 回、空白 2 つ、`¿` `¡`、フランス語の `: ; ? !` の前の空白、`'` と `’`、かっこの数）。文は 1 言語 約 7,900。

## 誤り

| 言語 | 文の ID | 今 | 正しい形 | 重さ |
|---|---|---|---|---|
| it | t.retro.0bd923、t.the-look-of-the-whole.428f1c | Rétro、rétro（フランス語のつづり） | Retrò、retrò | 低 |
| de | t.regret-table-best-of-each.2f0859 | Bedauerntabelle | Bedauernstabelle | 低 |
| fr（10 文） | t.check-the-range-a-is-not-a.52aeb2、t.check-the-range-b-is-not-a.1f9bcb、t.whole-numbers-up-to.fd30dd、t.update-exchange-rates.bd38d9、t.wood-about-0-5-g-cm-typical.b3f7f0、t.google-play-went-through-the.3ffe96、t.this-build-has-no-in-app.36fc9b、t.google-play-did-not-take-the.369b52、t.give-the-free-trial-of-3d.0207fc ほか 1 | `'`（ほかの 1,493 文は `’`） | `’` | 低（見た目） |
| it（2 文） | t.check-the-range-a-is-not-a.52aeb2、t.check-the-range-b-is-not-a.1f9bcb | `l'intervallo` | `l’intervallo` | 低（見た目） |
| fr | t.wi-fi-20-dbm.a64625、t.parseval-x-x-n.c46362 | `Wi-Fi:`、`Parseval:` | コロンの前に空白 | 低（見た目） |

## 直すかどうかを決める物

- **英語**：イギリスのつづり（centre、metre、litre、colour、aluminium、travelled）とアメリカのつづりが混ざっている。既定の掲載情報はアメリカ英語。どちらかにそろえるなら、画面の英語の文だけを変える（文の ID は変えない）。
- **de**：`um um sie zu drehen`（3 文：t.the-region-of-the-line-is.b76661、t.tap-an-axis-to-turn-around.be72e7、t.3d-among-the-round-buttons.74f1db）は、文法は正しいが、誤りに見える。

## 誤りが見つからなかった言語

- es、pt-BR、id：辞書にない語（es 872、pt-BR 730、id 1,351）を見た。数式・記号・略語・外来語・活用形だった。es は全部、pt-BR はほかの言語と重ならない 31 語、id は同じく 424 語を見た。ほかの言語と重なる語は、略語や人の名前が多いので、1 語ずつは見ていない。
- de・fr・it も、ほかの言語と重ならない語（210・33・96）だけを見た。

## 点検できていない物

- **ko**：この道具の辞書（phunspell の ko_KR）は「가격」のような普通の語も知らないと答える（ハングルだけの 5,590 語）ので、使えない。別の読み方が要る。
- **zh-TW、ja**：辞書がない。
- 辞書にある語の使い間違い（esta と está など）、文法、国ごとの言い方は、画面の文では読み直していない。es の画面は中南米とスペインで 1 つの文を使っている。
