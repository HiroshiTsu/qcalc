# Google Play の画像（1.19：テーマ）

QCalc 1.19.0（feature/1.19.0、versionCode 46。AAB の f0237d2 と同じ app/assets。12-03 に撮り直し）の画面を、テーマ「B ブラック＆ゴールド」にして store/tools/shots-theme.js で撮ったスマホの画像です（2026-12-02、本人の 12-02 21:33 の頼み ④）。数字や答えは、どれもこの版のアプリが実際に出したものです（履歴は 1 枚目の画像と同じ例、入力欄は 1/3 + 1/4）。

- 大きさと見出しは、今のスマホの画像（screenshots-1.16）と同じです：1080 × 1920、大きな見出し 1 行と小さな説明 1 行、アプリの画面は 393 × 873（CSS px）を 720 × 1600 で。背景だけ、テーマに合わせて黒と金にしました（ほかの暗い画像は青）。
- 見出しは「高級テーマ（QCalc Pro）」の意味です（store/tools/captions.json の "theme"）。「無料」「Free」「No.1」「新しい」は使っていません。
- キーの上の小さい文字（a/b、y z t、学ぶ）も写っています。es と fr はアプリと同じ短い語（Lección、Leçon）です。
- 小数点：de・es・fr・fr-CA はコンマ、ほかは点（その地域の電話で撮ったのと同じ）。
- 履歴の上の端で切れる行はありません（12-03 の撮り直し）。履歴はいちばん下までスクロールしているので、上で切れる項目（#1・#2）は描かず、#4 の下の「次の一手」のボタンの行（詳しく・ほかの単位に換算…）も出していません。そのため #3 の積分と #4 が丸ごと見え、表示の上は 34 px（zh-TW は 19 px）空いています。数字と答えは前と同じです。

## ファイル

| 掲載情報の言語 | ファイル |
|---|---|
| ja-JP | screenshots-1.19/ja/phone-theme-black.png |
| en-US | screenshots-1.19/en/phone-theme-black.png |
| en-GB・en-AU | screenshots-1.19/en-GB/phone-theme-black.png |
| de-DE | screenshots-1.19/de/phone-theme-black.png |
| es-ES | screenshots-1.19/es/phone-theme-black.png |
| es-419 | screenshots-1.19/es-419/phone-theme-black.png |
| fr-FR | screenshots-1.19/fr/phone-theme-black.png |
| fr-CA | screenshots-1.19/fr-CA/phone-theme-black.png |
| ko-KR | screenshots-1.19/ko/phone-theme-black.png |
| zh-TW・zh-HK | screenshots-1.19/zh-TW/phone-theme-black.png |

どれも 1080 × 1920 の PNG です。

## 置く場所（案。Play Console での入れ替えは本人と一緒に）

スマホの画像は 8 枚までで、今は 8 枚使っています（screenshots-1.16/README.md）。案：この画像を 2 枚目に入れ、8 枚目（7 言語・ライトとダーク・ネットなしで動く）を外す。2 枚目以降は 1 つずつ後ろへずれます。テーマは 1.19 のいちばんの新しいことで、Pro の特典でもあるので、早い位置に置くのがよいと考えます。どこに入れるかは本人が決めます。

## 作り直し方

テストのサーバー（1.19.0 の app/assets と本物のエンジン）を立て、

```
node store/tools/shots-theme.js http://127.0.0.1:8790/            # 10 の組すべて
node store/tools/shots-theme.js http://127.0.0.1:8790/ ja,en       # 一部だけ
```

テーマが使われていない（Pro でない、など）か、キーの上の小さい文字が 5 つより少ないときは、画像を作らずに知らせます。
