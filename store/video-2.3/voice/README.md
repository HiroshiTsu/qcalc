# 紹介動画の声（2.3.1、D-229）

2.0 と同じ女性の声（Qwen3-TTS、x-vector だけの方式、声の見本 `~/qcalc-voice/tts/voices/qwen3-female.wav`）で、11 本の動画に説明を付ける。インドネシア語だけは、2.0 と同じ Gemini の声（gemini-3.8-flash-tts、Sulafat）。

## 本人の PC で声を作る（Fedora、RTX 4060）

### 1. Qwen3-TTS の 10 言語（GPU を使う）

```sh
cd ~/qcalc-tts && git fetch --depth 1 origin store/voice-2.3.1 && git show FETCH_HEAD:store/video-2.3/voice/qwen3-2.3.1.sh | bash
```

- 途中で止めても、同じコマンドで続きから作る。sudo は使わず、何も入れず、何も消さない。
- 言語は ja、en-US、es-419、es-ES、pt-BR、de、fr、it、ko、zh-TW。選ぶ時は、終わりを `| bash -s ja,en-US` にする。
- できる物：`~/qcalc-voice/2.3.1/listen.html`（聞く所）と `~/qcalc-voice/voice-2.3.1-<言語>.zip`（Claude に添付する物）。
- `LONG OR ODD` は、場面に収まらないか、文の長さと合わない行。5 回まで自動で作り直した後に残った物だけが出る。

### 2. インドネシア語（Gemini、GPU は使わない）

```sh
cd ~/qcalc-tts && git fetch --depth 1 origin store/voice-2.3.1 && git show FETCH_HEAD:store/video-2.3/voice/gemini-2.3.1.sh | bash
```

- 途中で Gemini API のキーを聞くので、貼って Enter を押す。画面には何も出ない。**キーはチャットに貼らない。** キーは、ファイルにも履歴にも残らない。
- 使う回数は 4 回。場面に収まらない行があると作り直し、1 度の実行で多くて 7 回（無料枠は 1 日 10 回）。作った答えは残すので、もう一度実行しても回数は増えない。
- できる物：`~/qcalc-voice/voice-2.3.1-id.zip`。聞く所は 1 と同じ `listen.html`。

## 動画に合わせる

```sh
unzip voice-2.3.1-ja.zip -d /tmp/voice
python3 store/video-2.3/voice/add_voice.py /tmp/voice/ja ja store/video-2.3/ja/video-long.mp4 /tmp/ja.mp4
```

絵は作り直さずに写す。字幕ファイルはそのまま。声が次の行にかかる時（1.12 倍まで速くしても入らない時）、行が足りない時、文が今の `texts.json` と違う時は、行の名前を出して止まり、何も書かない。

## 中身

- `texts.json` 声の文、11 言語（日本語と英語はオーナーが「よい」と答えた文。ほかの 9 言語は同じ内容で、数はその言語の画面の物）
- `readings.json` 数・単位・式の読み方（形は 2.0 の tts-readings.json と同じ）
- `check.py` 文の長さの見込みと、場面の時間を比べる。`seconds.json` も書く
- `make_voice.py`、`qwen3-2.3.1.sh` 声を作る。`add_voice.py` 動画に合わせる。`test_voice.py` 試験（声の代わりに音を使う）
- `make_gemini.py`、`gemini-2.3.1.sh` インドネシア語の声を作る。`gemini_tts.py` は store/video-2.0 の物の写し（変えていない）
- `publish.sh` 本人の PC が取る小さな枝 store/voice-2.3.1 を作る（動画の枝は 500 MB あるため）

## 9 言語の文で、日本語・英語と少し違う所（場面の長さのため）

- 独 1・37：「wissenschaftlicher Taschenrechner」は 2.8 秒に入らないので「der wissenschaftliche Rechner」。独 21：ドイツの Pfund（500 g）と間違えないように「amerikanische Pfund」。
- 尼 23：元の値段（150.000、画面に出る）を言わず、割引・税・答えだけを言う。
- 26：4 時間 22 分 48 秒を「4 時間 22 分まで」と言うのは、日本語・英語と同じ。

## 残っている事

- 65 の最後の画面で動画を撮り直してから、声を合わせる。場面の時刻は同じ。
- 動画の説明欄に「ナレーションは音声合成（Qwen3-TTS）です。」を足す（インドネシア語は Gemini と書く）。
- 声そのものは、まだ 1 行も作っていない。長さは見込みで、確かめたのは音の代わりを使った試験だけ。
