# The lines of prog-random.js worked out with Python's whole numbers: the answer and the band (HEX, DEC, OCT, BIN, and its words) in the width and the sign of its chips
import sys, json, re
n = bad = none = 0
for l in sys.stdin:
    o = json.loads(l)
    if 'errors' in o: print('PAGE ERRORS', o); bad += 1; continue
    v = eval(o['py']); b = o['b']; n += 1
    w = int(re.sub(r'\D', '', b['chips'][1])); sg = b['chips'][2] == 'signed'; u = v % (1 << w); d = u - (1 << w) if sg and u >> (w - 1) else u
    lo, hi = (-(1 << (w - 1)), (1 << (w - 1)) - 1) if sg else (0, (1 << w) - 1); num = lambda t: t.replace(',', '').replace('\u2212', '-').replace(' ', '').replace('\n', '')
    want = [format(u, '0%dX' % (w // 4)), str(d), format(u, 'o'), format(u, '0%db' % w)]; got = [num(b['v'].get(k, '')) for k in ('HEX', 'DEC', 'OCT', 'BIN')]
    m = re.match(r'= ([\u2212\d,]+)$', o['shown'].strip()); ans = num(m.group(1)) if m else None
    why = [] if got == want else ['band %s want %s' % (got, want)]
    if ans is None: none += 1
    elif ans != str(v): why.append('answer %s want %s' % (ans, v))
    if bool(b['note']) != (not lo <= v <= hi) and not why: why.append('note %r of %s' % (b['note'], v))
    if why: bad += 1; print('NOT THE SAME', o['t'], b['chips'], o['shown'][:80], why)
print(json.dumps({'asked': n, 'wrong': bad, 'answer shown another way': none})); sys.exit(1 if bad else 0)
