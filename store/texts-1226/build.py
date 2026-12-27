#!/usr/bin/env python3
"""<listing>.md from text/<listing>.txt (what is pasted in Play Console), note/<listing>.md (the words, the Japanese translation) and answers.json. python3 build.py"""
import glob, json, os
from spell import LIMIT, parts
NAME = {'name': 'アプリ名', 'shortA': '短い説明 A', 'shortB': '短い説明 B', 'shortC': '短い説明 C', 'full': '説明'}
got = json.load(open('answers.json', encoding='utf-8'))
for f in sorted(glob.glob('text/*.txt')):
    k = os.path.basename(f)[:-4]; p = parts(f)
    o = ['# %s：Google Play の文（案、2026-12-26、D-193、QCalc実装2）' % k, '', '| 欄 | 文 | 文字数 |', '|---|---|---|']
    for x in ('name', 'shortA', 'shortB', 'shortC'):
        if x in p: o.append('| %s%s | %s | %d / %d |' % (NAME[x], '（今のまま）' if x == 'name' else '', p[x], len(p[x]), LIMIT[x]))
    o += ['| 説明 | 下 | %d / 4000 |' % len(p['full']), '', '## 説明', '', '```', p['full'], '```', '', open('note/%s.md' % k, encoding='utf-8').read().strip(), '']
    if k in got: o += ['## 例の答え（2.3.1、fd2531b7 に打った）', '', '| 打った式 | 画面の答え |', '|---|---|'] + ['| `%s` | %s |' % (t, a['entry'].split('Los tipos')[0].split('為替レート')[0].replace('⤢', '').replace('\u200b', '').strip().replace('|', '/')) for t, a in got[k].items()] + ['']
    open('%s.md' % k, 'w', encoding='utf-8').write('\n'.join(o))
