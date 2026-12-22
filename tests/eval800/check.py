#!/usr/bin/env python3
"""The answers of the 800 problems for development against the answers marked before (2.2.1, fix/full-test-ci-221).

The marks are made on the PC with grade.py, which needs SymPy (D-014: for the marking of tests only). The full test on GitHub has no
SymPy: it compares each answer with the one that was marked (answers.tsv). The same answer is as right as it was; another one is not
wrong, but nobody has marked it: the test fails and says which, and grade.py marks it on the PC.

  python3 -I tests/eval800/check.py run.json                      compare with answers.tsv; exit 0 only when all are the same
  python3 -I tests/eval800/check.py run.json --write grade.json   write answers.tsv from a run and its marks (every problem "correct", or
                                                                  the extra ones, whose answer is in the problem set)
Compared: the expression typed, the answer as the history keeps it and whether Giac gave it. What the check of Giac's answer said
(verified, unknown) is listed when it is another, not counted: the check has a time limit, and a slower computer may not end it (five
integrals of sin(x)^30 … ln(sin(x)) under qemu). Not the time.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TABLE = os.path.join(HERE, 'answers.tsv')
PROBLEMS = os.path.join(HERE, '..', '..', 'handoff', 'reviews', 'problems')
HEAD = 'id\tcandidate\tresult\tgiac\tcheck\n'


def load(name):
    return json.load(open(os.path.join(PROBLEMS, name), encoding='utf-8'))


run = json.load(open(sys.argv[1], encoding='utf-8'))
got = {r['id']: r for r in run['results']}
extra = {p['id']: p['expected']['engine_answer'] for p in load('development-extra-220.json')}
ids = [p['id'] for p in load('development-800.json')] + list(extra)
row = lambda r: tuple(str(x) for x in (r.get('candidate') or '', r.get('result') or '', 'giac' if r.get('giac') else '', r.get('check') or ''))
passed = failed = 0


def check(ok, line):
    global passed, failed
    passed += 1 if ok else 0
    failed += 0 if ok else 1
    print(('PASS ' if ok else 'FAIL ') + line)


if '--write' in sys.argv:
    marks = {g['id']: g['verdict'] for g in json.load(open(sys.argv[sys.argv.index('--write') + 1], encoding='utf-8'))}
    bad = [(i, marks.get(i)) for i in ids if i not in extra and marks.get(i) != 'correct'] + [(i, got.get(i)) for i in extra if (got.get(i) or {}).get('result') != extra[i]]
    bad += [(i, 'a tab or a line feed') for i in ids if i in got and any(c in x for x in row(got[i]) for c in '\t\n')]
    if bad:
        sys.exit('not written: %d not marked correct: %s' % (len(bad), json.dumps(bad[:20], ensure_ascii=False)))
    with open(TABLE, 'w', encoding='utf-8') as f:
        f.write(HEAD + ''.join('\t'.join((i,) + row(got[i])) + '\n' for i in ids))
    print('written: %d answers' % len(ids))
    sys.exit(0)

lines = open(TABLE, encoding='utf-8').read().split('\n')
want = {c[0]: tuple(c[1:]) for c in (l.split('\t') for l in lines[1:] if l)}
check(list(want) == ids, 'EV00 the table has every problem once, in their order (%d)' % len(ids))
for i in ids:
    r = got.get(i)
    if r is None:
        check(False, '%s not run' % i)
    elif row(r)[:3] != (want.get(i) or ())[:3]:
        check(False, '%s %s: %s; marked before: %s; the message: %s' % (i, r.get('candidate'), row(r)[1:], (want.get(i) or ())[1:], r.get('msg')))
    elif row(r) != want[i]:
        print('note %s %s: the check said %s; before: %s' % (i, r.get('candidate'), row(r)[3] or '(nothing)', want[i][3] or '(nothing)'))
same = sum(1 for i in ids if i in got and row(got[i])[:3] == (want.get(i) or ())[:3])
print('%d of %d answers are the ones marked' % (same, len(ids)))
check(not run['pageErrors'], 'EV02 no error of the page: %s' % json.dumps(run['pageErrors'][:5], ensure_ascii=False))
print('%d passed, %d failed' % (same + passed, failed))
sys.exit(1 if failed else 0)
