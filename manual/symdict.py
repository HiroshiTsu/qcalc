#!/usr/bin/env python3
# The dictionary of symbols (D-054 S3): manual/symbols/dict.json → app/assets/symdict/<lang>.js, one script a language, loaded by the page
# when the dictionary of Learn is opened (not at the start). A language without its texts is not written: the page then loads English.
# Usage: python3 -I manual/symdict.py           write the files
#        python3 -I manual/symdict.py --check   exit 1 when a file is not what dict.json gives
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']

def build():
    d = json.load(open(os.path.join(ROOT, 'manual', 'symbols', 'dict.json'), encoding='utf-8'))
    out = {}
    for lang in LANGS:
        has = any(lang in v.get('summary', {}) for v in d['symbols'].values())
        if not has:
            continue
        t = lambda x: (x or {}).get(lang) or (x or {}).get('en') or ''
        data = {'f': {f: t(v) for f, v in d['fields'].items()},
                's': {i: [t(v.get('summary')), t(v.get('trap')), v.get('related', []), [[x['input'], x['expect']] + ([x['angle']] if x.get('angle') else []) for x in v.get('examples', [])]]
                      for i, v in d['symbols'].items()}}
        js = ('// made by manual/symdict.py from manual/symbols/dict.json: do not edit\n'
              'window.QCSymDict = window.QCSymDict || {};\n'
              'window.QCSymDict[' + json.dumps(lang) + '] = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
        out[lang] = js
    return out

if __name__ == '__main__':
    files = build()
    folder = os.path.join(ROOT, 'app', 'assets', 'symdict')
    if '--check' in sys.argv:
        bad = [l for l, js in files.items() if not os.path.exists(os.path.join(folder, l + '.js')) or open(os.path.join(folder, l + '.js'), encoding='utf-8').read() != js]
        print(json.dumps({'check': 'differs' if bad else 'same', 'langs': list(files), 'differs': bad}))
        sys.exit(1 if bad else 0)
    os.makedirs(folder, exist_ok=True)
    for l, js in files.items():
        open(os.path.join(folder, l + '.js'), 'w', encoding='utf-8').write(js)
    print(json.dumps({'written': list(files), 'bytes': {l: len(js.encode('utf-8')) for l, js in files.items()}}))
