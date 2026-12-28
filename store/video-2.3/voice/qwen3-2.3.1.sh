#!/bin/bash
# The narration of the film of 2.3.1 with one command, on the owner's computer (Fedora, RTX 4060, ~/qcalc-voice and ~/tts-qwen3 of 2.0):
#   cd ~/qcalc-tts && git fetch --depth 1 origin store/voice-2.3.1 && git show FETCH_HEAD:store/video-2.3/voice/qwen3-2.3.1.sh | bash
# Some languages only: … | bash -s ja,en-US        Stopped (Ctrl + C, the computer turned off): the same command goes on where it was.
# Without a language it makes the 10 languages of Qwen3-TTS; Indonesian is made by gemini-2.3.1.sh.
# No sudo, nothing is installed and nothing is deleted; the branch of ~/qcalc-tts stays as it is.
set -euo pipefail
WORK=$HOME/qcalc-voice; PY=$HOME/tts-qwen3/bin/python; TOOLS=$WORK/2.3.1/tools
say() { printf '\n%s\n' "$*"; }
[ -x "$PY" ] || { say "Python of Qwen3-TTS is not there: $PY. この行を Claude に送ってください。"; exit 1; }
[ -f "$WORK/tts/voices/qwen3-female.wav" ] || { say "2.0 の声の見本がありません：$WORK/tts/voices/qwen3-female.wav。この行を Claude に送ってください。"; exit 1; }
cd "$HOME/qcalc-tts"; git rev-parse -q --verify FETCH_HEAD >/dev/null
mkdir -p "$TOOLS"; git archive FETCH_HEAD store/video-2.3/voice $(git ls-tree -r --name-only FETCH_HEAD store/video-2.3 | grep '/subtitles\.srt$') | tar -x -C "$TOOLS"
say "声を作ります。1 行ごとに長さが出ます。止めても、同じコマンドで続きから始まります。"
"$PY" "$TOOLS/store/video-2.3/voice/make_voice.py" "$WORK" "$@" </dev/null
say "できました。$WORK/2.3.1/listen.html で聞けます。よければ、$WORK/voice-2.3.1-<言語>.zip を Claude のチャットに添付してください。"
