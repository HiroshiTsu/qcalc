# 紹介動画の声（2.3.1、D-229）

2.0 と同じ女性の声（Qwen3-TTS、x-vector だけの方式、声の見本 `~/qcalc-voice/tts/voices/qwen3-female.wav`）で、11 本の動画に説明を付ける。

## 本人の PC で声を作る（Fedora、RTX 4060）

```sh
cd ~/qcalc-tts && git fetch --depth 1 origin store/voice-2.3.1 && git show FETCH_HEAD:store/video-2.3/voice/qwen3-2.3.1.sh | bash
```

- 途中で止めても、同じコマンドで続きから作る。sudo は使わず、何も入れず、何も消さない。
- 言語を選ぶ時は、終わりを `| bash -s ja,en-US` にする。
- できる物：`~/qcalc-voice/2.3.1/listen.html`（聞く所）と `~/qcalc-voice/voice-2.3.1-<言語>.zip`（Claude に添付する物）。
- `LONG OR ODD` は、場面に収まらないか、文の長さと合わない行。5 回まで自動で作り直した後に残った物だけが出る。

## 動画に合わせる

```sh
unzip voice-2.3.1-ja.zip -d /tmp/voice
python3 store/video-2.3/voice/add_voice.py /tmp/voice/ja ja store/video-2.3/ja/video-long.mp4 /tmp/ja.mp4
```

絵は作り直さずに写す。字幕ファイルはそのまま。声が次の行にかかる時（1.12 倍まで速くしても入らない時）、行が足りない時、文が今の `texts.json` と違う時は、行の名前を出して止まり、何も書かない。

## 中身

- `texts.json` 声の文（日本語と英語の案。オーナーの「よい」の後に、ほかの 9 言語を足す）
- `readings.json` 数・単位・式の読み方（形は 2.0 の tts-readings.json と同じ）
- `check.py` 文の長さの見込みと、場面の時間を比べる。`seconds.json` も書く
- `make_voice.py`、`qwen3-2.3.1.sh` 声を作る。`add_voice.py` 動画に合わせる。`test_voice.py` 試験（声の代わりに音を使う）
- `publish.sh` 本人の PC が取る小さな枝 store/voice-2.3.1 を作る（動画の枝は 500 MB あるため）

## 残っている事

- **インドネシア語**：Qwen3-TTS に無い。2.0 と同じ Gemini（store/video-2.0 の `store/tools/video_voice.py id --engine gemini --synth-only`）で作るか、字幕だけにする。
- 65 の最後の画面で動画を撮り直してから、声を合わせる。場面の時刻は同じ。
- 動画の説明欄に「ナレーションは音声合成（Qwen3-TTS）です。」を 11 言語で足す。
- 声そのものは、まだ 1 行も作っていない。長さは見込みで、確かめたのは音の代わりを使った試験だけ。
