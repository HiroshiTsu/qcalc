#!/usr/bin/env python3
"""Writes the texts of the QCalc videos from store/tools/video-plan.json (stage M3):

    store/video/<lang>/script.md       the narration, with the time of each line, for every video
    store/video/<lang>/storyboard.md   what is on the screen, second by second
    store/video/<lang>/promo.srt       subtitles of the Google Play promo (16:9)
    store/video/<lang>/youtube.srt     subtitles of the YouTube video (16:9)
    store/video/<lang>/short-*.srt     subtitles of the shorts (9:16)
    store/video/<lang>/youtube.md      title, description with chapters, tags, thumbnail of the YouTube video

and checks that each narration fits its segment at the pace of the language. The same timing is used
by store/tools/video_render.py to burn the subtitles into the videos.
Usage: python3 store/tools/video_plan.py      (Python standard library only)
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
STORE = os.path.dirname(TOOLS)
PLAN = json.load(open(os.path.join(TOOLS, 'video-plan.json'), encoding='utf-8'))
VER = PLAN.get('version', '1.12.0')  # (1.16: the texts go to store/video-1.16/, PLAN['out'])
OUT = PLAN.get('out', 'video')
MANUAL = 'https://hiroshitsu.github.io/qcalc/manual/'
SOURCE = 'https://github.com/HiroshiTsu/qcalc'
CONTACT = 'hiroshitsu.apps@gmail.com'
# (2.0, the review of 12-08 06:22: the description of the YouTube video has the link of Google Play only, no link of GitHub)
PLAY = 'https://play.google.com/store/apps/details?id=io.github.hiroshitsu.qcalc'

L10N = {
    'ja': {'promo': 'Google Play の宣伝動画（16:9、約 {d} 秒）', 'youtube': 'YouTube の紹介動画（16:9、{m}）', 'short': 'ショート動画 {n}（9:16、{d} 秒）',
           'time': '時刻', 'screen': '画面', 'text': '画面の見出し', 'say': 'ナレーション（字幕）', 'chapters': 'チャプター',
           'manual': '取扱説明書', 'source': 'ソースコード', 'contact': '不具合・要望', 'play': 'Google Play',
           'note': 'ナレーションは字幕と同じ文です。声は本人のパソコンで付けます：ja・en・de・es・fr・ko・zh-TW・it・pt-BR は Qwen3-TTS の女性の声（x-vector だけの方式、store/tools/TTS-QWEN3-ja.md）、id は Gemini の読み上げ（store/tools/TTS-GEMINI-ja.md）。',
           'pro': 'QCalc Pro の機能です'},
    'en': {'promo': 'Google Play promo video (16:9, about {d} s)', 'youtube': 'YouTube video (16:9, {m})', 'short': 'Short {n} (9:16, {d} s)',
           'time': 'Time', 'screen': 'Screen', 'text': 'Headline on screen', 'say': 'Narration (subtitle)', 'chapters': 'Chapters',
           'manual': 'User manual', 'source': 'Source code', 'contact': 'Bugs and ideas', 'play': 'Google Play',
           'note': 'The narration is the same as the subtitles. The voice is added on the owner\'s computer: Qwen3-TTS, the female voice (x-vector only), for ja, en, de, es, fr, ko, zh-TW, it and pt-BR (store/tools/TTS-QWEN3-ja.md), and the Gemini API for id (store/tools/TTS-GEMINI-ja.md).',
           'pro': 'QCalc Pro feature'},
}
SCENE_JA = {
    'rev': '2D グラフ（y = x と y = x²）で「描画」→「⟳ 3D」（すぐ 3D になり、立体が 0° から 360° まで伸びて、体積 V がグラフの上に大きく出る。QCalc Pro。1.12.0、BG20）→ 指で回す',
    'rev3d': '面を回した 2D グラフ（「⟳ 3D」→「← 2D に戻る」）で「3D で見る」（立体が 0° から 360° まで伸び、指で回す。QCalc Pro）',
    'type': '計算画面：60 mph to km/h（ja・en。ほかは 100 km/h to mph）、solve(x^2 − 5x + 6 = 0)、integrate(x^2 sin(x), 0, pi) を 1 文字ずつ打ち、そのたびに「=」',
    'exact': '計算画面：sqrt(8)、1/3 + 1/4、solve(x^2 = 2)。厳密な答え',
    'price': '道具 →「値段：割引と税」→ 最初の例',
    'loan': '道具 →「ローン」→ 最初の例 → 下の返済表まで',
    'convert': '道具 →「単位・通貨の換算」→ 5 を打つ（km → mi）→ 種類のボタン',
    'axis': '回転体を出した 2D グラフ（「⟳ 3D」→「← 2D に戻る」）で、y 軸をタップ（軸が変わる）→「方法を線で見せる」',
    'profile': '道具 →「輪郭から回転体」（QCalc Pro）→ 最初の例 →「3D で見る」',
    'tank': '道具 →「容器の液量」→ 横置きの円筒 直径 1 m・長さ 2 m・液面 0.3 m → 結果',
    'tank3d': '道具 →「容器の液量」→ 横置きの円筒・鏡板 半楕円 2:1、直径 1.2 m・長さ 2.4 m・液 30 %、L →「⟳ 3D」（タンクが伸び、液体が上がる。液面のそばに量と %、壁に量の目盛り）→ 指で液面を上へドラッグ（量が変わる）→ 指で回す（QCalc Pro。1.12.0、D6）',
    'notes': '道具 →「計算メモ」→ 最初の例（名前と合計）',
    'manual': '道具 →「値段」→「？」→ 取扱説明書のその節（アプリの中、ネットなし）',
    'end': '終わりのカード：アイコン、QCalc、その言語の 1 行（アプリの画面ではない）',
    # (1.16)
    'histtype': '計算画面：1280 × 3、980 × 2 を打ち、そのたびに「=」。履歴の行に #1・#2 の番号',
    'histsel': '同じ履歴：#1 の番号をタップ →「+」→ #2 の番号をタップ →「=」（#1 + #2）。履歴のボタン →「行を選んで合計・平均・コピー」→ 1 行目と 2 行目：合計・平均のバー →「表でコピー」',
    'hist': '計算画面：1280 × 3、980 × 2、行の番号のタップで #1 + #2。「行を選んで合計…」→ 2 行：合計・平均 →「表でコピー」',
    'margin': '道具 →「信用取引：維持率と追証」→ 最初の例 → 結果（維持率、追証の株価。QCalc Pro）',
    'possize': '道具 →「損切りから株数」→ 最初の例 → 結果（株数、損切りの損失、損益比。QCalc Pro）',
    'avgcost': '道具 →「平均取得単価」→ 最初の例 → 結果（平均取得単価、目標の平均にする株数。QCalc Pro）',
    'notestable': '道具 →「計算メモ」→「表」（QCalc Pro）→ 例（品目・数量・単価、列「金額 = 数量 × 単価」）：数量を変えると金額と合計が変わる →「詳しく」→「CSV で保存」',
    'notespaste': '道具 →「計算メモ」→ 新しいメモ →「表」（QCalc Pro）：表計算ソフトの表を最初のセルに貼る → セルに分かれ、1 行目が列の名前、合計と平均',
    'pastesum': '計算画面：表計算ソフトの列（1200、850、−300）を入力欄に貼る → シート →「＋でつないで合計」→ 1200 + 850 + (−300) = 1750',
    # (1.16.3, short-6-view and the promo's segment of 4 s)
    'wholeview': '計算画面：1280 × 3 と長い式（2,500,000 を年 1.5 %・120 か月で借りたときの毎月の返済額）が 2 行に。番号の下の ⤢ をタップ →「全体を見る」：2 本指で大きく →「式を直す」：120 を 180 に、答えがすぐ下に →「決定」：その行がその場で計算し直される',
    'wholeviewp': '宣伝動画の 4 秒用に、wholeview と同じ流れを約 6 秒で（⤢ →「全体を見る」→ 2 本指 →「式を直す」：120 を 180 に →「決定」まで。待ち時間を短く）',
    'typep': '計算画面：60 mph to km/h（ja・en。ほかは 100 km/h to mph）、solve(x^2 − 5x + 6 = 0)、integrate(x^2 sin(x), 0, pi) を 1 文字ずつ速めに打ち、そのたびに「=」（宣伝動画の 5〜6 秒用。信用取引・損切りからの株数の段落の代わり）',
    'wrapzoom': '計算画面（3 行、最後は 1 か月の支出の合計で長い）：履歴を 2 本指で広げる（履歴の文字 150%）→ 設定 →「折り返し」：80 文字で折り返す → 戻る：長い行が 1 行になり、指で横に動かす',
    # (2.0: the 8 store pictures of 2.0; "p" = the promo's shorter scene)
    'histp': '計算画面（履歴に 1980 × 3、450 × 12、1200 × 2）：行の番号のタップで #1 + #2 + #3 →「=」、続けて #4 + 10% →「=」（宣伝動画の最初の数秒）',
    'hist': '計算画面：1980 × 3、450 × 12、1200 × 2 を打ち、そのたびに「=」→ 行の番号のタップで #1 + #2 + #3 → #4 + 10% → 履歴のボタン →「行を選んで合計…」→ 1〜3 行目：合計・平均のバー',
    'subnetp': '「実務の IT 計算」（開いたところ）：例「ホスト数で VLSM」をタップ → 答え（サブネット 4 個、836 個のアドレス）、アドレスの帯と表',
    'subnet': '道具 →「実務の IT 計算」→ 例「ホスト数で VLSM」：サブネット 4 個・836 個のアドレス、帯と表',
    'circuitp': '「述語論理と論理回路」→「式から回路」（開いたところ）：スイッチ C・A・B をタップ（ランプと真理値表が変わる）',
    'circuit': '道具 →「述語論理と論理回路」→「式から回路」：Y = A・B + C̄ の回路と真理値表 → スイッチ C・A・B をタップ',
    'numrep': '道具 →「数値表現と誤差」→ 基数変換：0.1 を 2 進数 = 0.0(0011) → 例 255 → 16（FF）、1/3 → 3（0.1）→ 0.1 に戻る',
    'cadp': '「CAD の図面とモデル」で見本の板（DXF）を開いたところ：「円・円弧」→ 大きい穴をタップ：直径 32 mm・半径 16 mm・円周 ≈ 100.531 mm（QCalc Pro）',
    'cad': '道具 →「CAD の図面とモデル」→ 見本「板（DXF）」→「円・円弧」→ 大きい穴をタップ：直径・半径・円周（QCalc Pro）',
    'cad3d': '道具 →「CAD の図面とモデル」→ 見本「穴のある板（STEP）」：3D のモデル →「面」→ 大きい穴の壁をタップ：面の面積、穴 ⌀22 mm、深さ 10 mm（QCalc Pro。3D は遅いので 4 倍のスローで録って戻す）',
    'rulerp': '「画面の定規・分度器」（1 円玉の大きさのまま合わせたところ）：「分度器」→ 2 本目の腕を 60° から 135° へドラッグ',
    'ruler': '道具 →「画面の定規・分度器」→「大きさを合わせる」：「この大きさで合わせる」→ 定規 →「分度器」→ 2 本目の腕を 60° から 135° へドラッグ',
    'graph2d': 'グラフ → 2D：√(x) を打ち「描画」→「面積・長さ」→ 0 から 2：(4/3)√2 ≈ 1.88562、面積に色',
    'graph3dp': 'グラフ → 3D の sin(x) × cos(y)（−π〜π、描いたところ）：指で回す（QCalc Pro）',
    'graph3d': 'グラフ → 3D：sin(x) × cos(y) を打ち、x・y を −π〜π、「描画」→ 曲面を指で回す（QCalc Pro）',
    'unitsp': '計算画面（履歴に 60 mph to km/h、5 ft 11 in to cm、350 °F to °C）：2 TB to GiB、100 USD to その地域のお金 を打ち、そのたびに「=」',
    'units': '計算画面：60 mph to km/h、5 ft 11 in to cm、350 °F to °C、2 TB to GiB、100 USD to その地域のお金（ja JPY、ko KRW、zh-TW TWD、id IDR、pt-BR BRL、ほかは EUR）を打ち、そのたびに「=」',
    'stepsp': '計算画面（integrate(x × e^x) を計算したところ）：途中式のチップ →「全部見る」（部分積分）',
    'steps': '計算画面：integrate(x × e^x) を打ち「=」→ 途中式のチップ →「次の 1 行」を 2 回 →「全部見る」（部分積分、答え x e^x − e^x + C）',
    'langs': 'ダーク表示、履歴に 2 行（1/3 + 1/4、√2 × √8）：メニュー →「言語 / Language」：10 の言語',
}


def units(lang, text):
    pace, kind = PLAN['pace'][lang]
    n = len(text.replace(' ', '')) if kind == 'chars' else len(text.split())
    return n, n / pace


def cues(lang, segs):
    """The subtitle cues: (start, end, text) for every line, spread over its segment by length."""
    out, t0 = [], 0.0
    for s in segs:
        d = float(s['dur'])
        lines = s['lines']
        w = [max(1, units(lang, l)[0]) for l in lines]
        tot = sum(w)
        t = t0 + 0.15
        span = d - 0.3
        for l, wi in zip(lines, w):
            dd = span * wi / tot
            out.append((t, t + dd - 0.12, l))
            t += dd
        t0 += d
    return out


def ts(t):
    ms = int(round(t * 1000))
    return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


def mmss(t):
    t = int(round(t))
    return '%d:%02d' % (t // 60, t % 60)


def write_srt(path, cs):
    with open(path, 'w', encoding='utf-8') as f:
        for i, (a, b, l) in enumerate(cs, 1):
            f.write('%d\n%s --> %s\n%s\n\n' % (i, ts(a), ts(b), l))


def videos(lang):
    L = PLAN['langs'][lang]
    v = [('promo', 'promo', L['promo'])]
    if L.get('youtube'):
        v.append(('youtube', 'youtube', L['youtube']))
    for i, sh in enumerate(L['shorts'], 1):
        v.append((sh['name'], 'short', sh['segments']))
    return v


# (2.0) said in the description of a video with the narration: Qwen3-TTS for nine languages, Gemini for Indonesian
NARRATION = {
    'ja': 'ナレーションは音声合成（Qwen3-TTS）です。',
    'en': 'The narration is synthesized speech (Qwen3-TTS).',
    'de': 'Die Sprecherstimme ist synthetisch (Qwen3-TTS).',
    'es': 'La narración es voz sintetizada (Qwen3-TTS).',
    'fr': 'La narration est une voix de synthèse (Qwen3-TTS).',
    'ko': '내레이션은 합성 음성(Qwen3-TTS)입니다.',
    'zh-TW': '旁白為語音合成（Qwen3-TTS）。',
    'it': 'La narrazione è una voce sintetica (Qwen3-TTS).',
    'pt-BR': 'A narração é voz sintetizada (Qwen3-TTS).',
    'id': 'Narasi menggunakan suara sintetis (Gemini API).',
}


def main():
    problems = []
    for lang, L in PLAN['langs'].items():
        T = L10N['ja'] if lang == 'ja' else L10N['en']
        d = os.path.join(STORE, OUT, lang)
        os.makedirs(d, exist_ok=True)
        script, board = [], []
        title = 'QCalc ' + VER + ' — ' + ('動画の台本' if lang == 'ja' else 'video scripts') + ' (' + lang + ')'
        script += ['# ' + title, '', T['note'], '']
        board += ['# QCalc ' + VER + ' — ' + ('絵コンテ' if lang == 'ja' else 'storyboard') + ' (' + lang + ')', '',
                  ('画面はすべて実際のアプリ（作業環境の Chromium に出した app/assets と本物の計算エンジン）を録画したものです。終わりのカードだけがアプリの画面ではありません（どの動画もアプリの画面が 8 割以上）。'
                   if lang == 'ja' else 'Every screen is a recording of the real app (app/assets in Chromium with the real engine). Only the closing card is not the app (the app is more than 80 % of every video).'), '']
        n_short = 0
        for name, kind, segs in videos(lang):
            total = sum(float(s['dur']) for s in segs)
            if kind == 'promo':
                head = T['promo'].format(d=int(total))
            elif kind == 'youtube':
                head = T['youtube'].format(m=mmss(total))
            else:
                n_short += 1
                head = T['short'].format(n=n_short, d=int(total))
            cs = cues(lang, segs)
            write_srt(os.path.join(d, name + '.srt'), cs)
            # the script: the narration with times
            script += ['## ' + head + ' — ' + name + '.srt', '']
            t0 = 0.0
            ci = 0
            for s in segs:
                need = sum(units(lang, l)[1] for l in s['lines'])
                if need > float(s['dur']) - 0.3:
                    problems.append('%s %s %s: the narration needs %.1f s, the segment has %s s' % (lang, name, s['scene'], need, s['dur']))
                chap = (' 【' + s['chapter'] + '】') if s.get('chapter') else ''
                script.append('**%s–%s**%s' % (mmss(t0), mmss(t0 + float(s['dur'])), chap))
                for l in s['lines']:
                    a, b, _ = cs[ci]
                    ci += 1
                    script.append('- %s–%s %s' % (ts(a)[3:8], ts(b)[3:8], l))
                script.append('')
                t0 += float(s['dur'])
            # the storyboard: the screen, the headline and the label for every segment, second by second
            board += ['## ' + head, '', '| %s | %s | %s | %s |' % (T['time'], T['screen'], T['text'], T['say']), '|---|---|---|---|']
            t0 = 0.0
            for s in segs:
                screen = SCENE_JA[s['scene']] if lang == 'ja' else PLAN['scenes'][s['scene']]
                head_txt = ' / '.join(s['title']) if s['title'] else ' / '.join(L['end'])
                if s.get('tag'):
                    head_txt += '（' + s['tag'] + '）' if lang == 'ja' else ' (' + s['tag'] + ')'
                board.append('| %s–%s | %s | %s | %s |' % (mmss(t0), mmss(t0 + float(s['dur'])), screen, head_txt, ' '.join(s['lines'])))
                t0 += float(s['dur'])
            board.append('')
        open(os.path.join(d, 'script.md'), 'w', encoding='utf-8').write('\n'.join(script))
        open(os.path.join(d, 'storyboard.md'), 'w', encoding='utf-8').write('\n'.join(board))
        # youtube.md: title, description with the chapters, tags, thumbnail
        M = L['youtube_meta']
        chapters, t0 = [], 0.0
        for s in L.get('youtube') or []:
            if s.get('chapter'):
                chapters.append('%s %s' % (mmss(t0), s['chapter']))
            t0 += float(s['dur'])
        # ((2.0) the link of Google Play only: no manual on GitHub Pages, no source on GitHub)
        desc = [M['description'], ''] + ([T['chapters'] + ':' if lang != 'ja' else T['chapters'] + '：'] + chapters + [''] if chapters else []) + [
                T['play'] + ('：' if lang == 'ja' else ': ') + PLAY]
        tags = ', '.join(M['tags'])
        if len(M['title']) > 100:
            problems.append('%s youtube title has %d characters (limit 100)' % (lang, len(M['title'])))
        if len(tags) > 500:
            problems.append('%s youtube tags have %d characters (limit 500)' % (lang, len(tags)))
        y = ['# YouTube — QCalc (' + lang + ')', '',
             ('YouTube の Studio で動画を上げるときに貼り付けます（本人が行います。設定は store/launch-plan-ja.md）。'
              if lang == 'ja' else 'Paste these in YouTube Studio when uploading (done by the owner; settings in store/launch-plan-ja.md).'), '',
             '## ' + ('題名' if lang == 'ja' else 'Title') + ' (%d / 100)' % len(M['title']), '', M['title'], '',
             '## ' + ('説明' if lang == 'ja' else 'Description'), '', '```', '\n'.join(desc), '```', '',
             '## ' + ('タグ' if lang == 'ja' else 'Tags') + ' (%d / 500)' % len(tags), '', tags, '',
             '## ' + ('サムネイル' if lang == 'ja' else 'Thumbnail'), '', 'thumbnail.png (1280 × 720): ' + ' / '.join(M['thumb']), '',
             '## ' + ('字幕' if lang == 'ja' else 'Subtitles'), '', ('youtube.srt' if L.get('youtube') else 'promo.srt') + ' (' + lang + ')', '']
        if L.get('youtube'):
            # ((2.0, 12-08) the subtitles at the times of the voice, for the narrated videos: <video>-voice.srt, written from
            # the cues that store/tools/video_voice.py makes; the plain .srt are those of the silent videos)
            y[-2] = (('youtube-voice.srt（ナレーション付きの動画。声の時刻）、youtube.srt（声なしの動画）' if lang == 'ja'
                      else 'youtube-voice.srt (the narrated video: at the times of the voice), youtube.srt (the silent video)') + ' (' + lang + ')')
        if not L.get('youtube'):
            # (1.16) the promo is the video on YouTube (its link goes into Google Play); the shorts, with a title each
            y[2] = ('Google Play の宣伝動画（promo.mp4）を YouTube に上げるときに貼り付けます（本人が行います）。ショート動画の題名は下にあります。'
                    if lang == 'ja' else 'Paste these in YouTube Studio when uploading the promo (promo.mp4; done by the owner). The titles of the shorts are below.')
        # ((2.0) the line that says the voice is synthetic, for the videos with the narration (not the silent ones))
        y += ['## ' + ('ナレーションを入れた動画のとき' if lang == 'ja' else 'With the narration'), '',
              ('説明の「Google Play」の行の前に、次の 1 行を足します（声なしの動画には足しません）。' if lang == 'ja'
               else 'Add this line before the Google Play line of the description (not for the silent videos).'), '', '```', NARRATION[lang], '```', '']
        P = L.get('promo_meta')
        if P:
            # ((12-08 12:53) the promo on YouTube, unlisted, for the video of the Google Play listing: its title, description
            # (the line of the synthetic voice just before the Google Play line) and tags)
            pdesc = [P['description'], '', NARRATION[lang], T['play'] + ('：' if lang == 'ja' else ': ') + PLAY]
            ptags = ', '.join(P['tags'])
            if len(P['title']) > 100:
                problems.append('%s promo title has %d characters (limit 100)' % (lang, len(P['title'])))
            if len(ptags) > 500:
                problems.append('%s promo tags have %d characters (limit 500)' % (lang, len(ptags)))
            if len('\n'.join(pdesc)) > 5000:
                problems.append('%s promo description over 5000 characters' % lang)
            y += ['## ' + ('宣伝動画（promo.mp4）' if lang == 'ja' else 'The promo (promo.mp4)'), '',
                  ('Google Play の掲載情報の動画欄に使います。YouTube には限定公開で上げます（ナレーション付きの動画）。' if lang == 'ja'
                   else 'For the video of the Google Play listing; uploaded to YouTube as unlisted (the narrated video).'), '',
                  '### ' + ('題名' if lang == 'ja' else 'Title') + ' (%d / 100)' % len(P['title']), '', P['title'], '',
                  '### ' + ('説明' if lang == 'ja' else 'Description'), '', '```', '\n'.join(pdesc), '```', '',
                  '### ' + ('タグ' if lang == 'ja' else 'Tags') + ' (%d / 500)' % len(ptags), '', ptags, '',
                  '### ' + ('字幕' if lang == 'ja' else 'Subtitles'), '', 'promo-voice.srt (' + lang + ')', '']
        if True:  # ((2.0) the shorts with a title each, also when there is the long video)
            y += ['## ' + ('ショート動画' if lang == 'ja' else 'Shorts'), '']
            for sh in L['shorts']:
                st = sh.get('title') or (''.join(sh['segments'][0]['title']) if lang in ('ja', 'zh-TW') else ' '.join(sh['segments'][0]['title']))  # ((2.0) the plan's title of the short)
                st = st + ' | QCalc #Shorts'
                if len(st) > 100:
                    problems.append('%s %s title has %d characters (limit 100)' % (lang, sh['name'], len(st)))
                # ((12-08) the subtitles at the times of the voice for the narrated short; the plain .srt for the silent one)
                y += ['- ' + sh['name'] + '.mp4（' + sh['name'] + '-voice.srt）：' + st if lang == 'ja' else '- ' + sh['name'] + '.mp4 (' + sh['name'] + '-voice.srt): ' + st]
            y.append('')
        open(os.path.join(d, 'youtube.md'), 'w', encoding='utf-8').write('\n'.join(y))
        print(lang, 'ok')
    for p in problems:
        print('PROBLEM ' + p)
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
