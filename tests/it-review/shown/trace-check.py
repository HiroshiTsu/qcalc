import json, sys, collections
q = json.load(open(sys.argv[1])); a = json.load(open(sys.argv[2])); bad = 0; kinds = collections.Counter(); show = int(sys.argv[3]) if len(sys.argv) > 3 else 4
def num(t):
    try: return float(t.replace('−', '-'))
    except Exception: return None
def same(w, t):
    if w == t: return True
    if isinstance(w, list) and len(w) == 2 and w[0] == 'R': x = num(t); return x is not None and (abs(x - w[1]) <= 6e-10 * abs(w[1]) or abs(x - w[1]) < 1e-300)
    if isinstance(w, str) and '(' in w: pass
    return False
for i, (x, y) in enumerate(zip(q, a)):
    w = x['want']; why = None
    if 'throw' in y: why = 'refused: ' + y['throw']
    elif 'err' in w:
        kinds['err ' + w['err'][0]] += 1
        if not y['err'] or y['err'][0] != w['err'][1]: why = 'an error was due %s: %s' % (w['err'], y['err'] or y.get('v'))
    elif 'stopped' in w: kinds['stopped'] += 1; why = None if y['stopped'] else 'should stop'
    else:
        kinds['value'] += 1
        if y['err']: why = 'error: %s' % y['err']
        elif y['stopped'] or not same(w['v'], y['v']): why = 'value %s, shown %s' % (w['v'], y['v'])
        elif 'out' in w and w['out'] != y.get('printed'): why = 'printed %s, shown %s' % (str(w['out'])[:80], str(y.get('printed'))[:80])
        elif y['steps'] != w['steps']: why = 'steps %d, shown %d' % (w['steps'], y['steps'])
    if not why:
        for j, (r, s) in enumerate(zip(w['rows'], y['rows'])):
            if r[0] != s[0] or r[2] != s[2]: why = 'row %d: line %s/%s depth %s/%s' % (j, r[0], s[0], r[2], s[2]); break
            for k in set(r[3]) | set(s[3]):
                if not same(r[3].get(k), s[3].get(k)) : why = 'row %d, %s: %s, shown %s' % (j, k, r[3].get(k), s[3].get(k)); break
            if why: break
            if isinstance(r[1], str) and not same(r[1], s[1]): why = 'row %d result %s, shown %s' % (j, r[1], s[1]); break
    if why:
        bad += 1; kinds[why.split(':')[0][:24]] += 1
        if bad <= show:
            L = x['src'].split('\n'); j = int(why.split()[1].rstrip(',:')) if why.startswith('row') else len(y.get('rows', [])) - 1; ns = [r[0] for r in y.get('rows', [])[max(0, j - 1):j + 1]] if 'rows' in y else [int(why.split('Line ')[1].split(':')[0])] if 'Line ' in why else []
            print('==', i, why, '|', x['call'][:80]); [print('   ', n, L[n-1].strip()) for n in dict.fromkeys(ns) if n]
print(len(q), 'programs,', bad, 'differ', dict(kinds))
