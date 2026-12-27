"""How many checks a test did, read from what it writes: the same rules as tests/lib/checks.cjs (tests/refactor/checks-count.cjs gives both the same texts), and the rows of tests/ci/min-checks.tsv."""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SUMS = [re.compile(r'\b(\d+) passed, (\d+) failed\b'), re.compile(r'\bpassed (\d+),? failed (\d+)\b'), re.compile(r'\b(\d+) pass(?:es)?, (\d+) fail\b')]
NAMES = ['checks', 'compared', 'checked', 'asked', 'cases', 'steps', 'texts', 'expressions', 'requests', 'tests', 'answers', 'looked', 'patterns', 'names', 'symbols', 'languages', 'examples', 'read', 'typed', 'rows', 'units', 'made', 'found', 'right', 'mutants']
SAID = [re.compile(r'\b\d+/(\d+) (?:ok|right|correct)\b'), re.compile(r'^(?:refcheck \w+: )?(\d+) cases\b'), re.compile(r'\b(\d+) (?:looked at|lines read|translated texts)\b'), re.compile(r'^(?:#|ℹ) pass (\d+)$')]
ROW = re.compile(r'\| ok \|$|^[A-Z]\w* \{"pass":true\b')


def in_json(line):
    if not line.startswith('{'):
        return 0
    try:
        j = json.loads(line)
    except ValueError:
        return 0
    def of(v):
        if isinstance(v, dict):
            return sum(x for x in v.values() if isinstance(x, (int, float)) and not isinstance(x, bool))
        return v if isinstance(v, (int, float)) and not isinstance(v, bool) else 0
    return next((of(j[n]) for n in NAMES if of(j.get(n))), 0) or of(j.get('passed')) + of(j.get('failed'))


def count(text):
    """(checked, failed, skipped): the lines PASS and FAIL, or the sums "N passed, M failed" where those are more; else what a script says it compared."""
    p = f = sp = sf = skipped = said = 0
    for line in text.split('\n'):
        m = re.match(r'\s*(PASS|FAIL|SKIP)\b', line)
        if m:
            p += m[1] == 'PASS'; f += m[1] == 'FAIL'; skipped += m[1] == 'SKIP'
            continue
        m = next((m for m in (rx.search(line) for rx in SUMS) if m), None)
        if m:
            sp += int(m[1]); sf += int(m[2])
            continue
        m = next((m for m in (rx.search(line) for rx in SAID) if m), None)
        said += int(m[1]) if m else 1 if ROW.search(line) else in_json(line.strip())
    if sp + sf >= p + f and sp + sf:
        return sp + sf, sf, skipped
    return (p + f, f, skipped) if p + f else (said, 0, skipped)


def rows():
    out = {}
    with open(os.path.join(HERE, 'min-checks.tsv'), encoding='utf-8') as t:
        for line in t:
            m = re.match(r'([^#\t][^\t]*)\t(\d+|-)(?:\t|$)', line.rstrip('\n'))
            if m:
                out[m[1]] = m[2] if m[2] == '-' else int(m[2])
    return out


if __name__ == '__main__':  # (for tests/refactor/checks-count.cjs)
    print(json.dumps([count(t) for t in json.load(sys.stdin)]))
