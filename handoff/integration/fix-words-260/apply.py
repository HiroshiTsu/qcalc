"""Puts the texts of pending.tsv into the files (language, file, old, new, how many times). Nothing is written unless every line fits.

python3 -I handoff/integration/fix-words-260/apply.py           write
python3 -I handoff/integration/fix-words-260/apply.py --check   only say which lines do not fit
Then: npm run build:app, python3 manual/build.py, npm test
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.join(HERE, '..', '..', '..')
texts, bad, done = {}, 0, 0
for n, line in enumerate(open(os.path.join(HERE, 'pending.tsv'), encoding='utf8'), 1):
    lang, name, old, new, times = line.rstrip('\n').split('\t')
    if name not in texts:
        texts[name] = open(os.path.join(REPO, name), encoding='utf8', newline='').read()
    found = texts[name].count(old)
    if found != int(times):
        bad += 1
        print(f'line {n}: {name}: {found} times, not {times}: {old}')
        continue
    texts[name] = texts[name].replace(old, new)
    done += 1
print(f'{done} lines fit, {bad} do not')
if not bad and '--check' not in sys.argv:
    for name, text in texts.items():
        open(os.path.join(REPO, name), 'w', encoding='utf8', newline='').write(text)
    print('written')
sys.exit(1 if bad else 0)
