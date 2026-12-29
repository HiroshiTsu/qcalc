#!/usr/bin/env python3
"""A stand-in for the engines' programs (libqalcengine.so, libgiacengine.so) for EngineTest.java: each request it gets is written to
requests.log in its folder. "slow" in an expression: no answer for 3 s; "die": it ends; "restart": the answer says so; "store": the event of
a new ans follows (store_C, store_2C: with the constant of an integral, and a coulomb beside it); set_ans of "bad": not taken."""
import json, os, sys, time
log = open('requests.log', 'a')
for line in sys.stdin:
    r = json.loads(line)
    e = str(r.get('expr', ''))
    log.write(r['cmd'] + ' ' + e + ('' if r['cmd'] != 'set_ans' or r.get('opts', {}).get('whole_words') is True else ' (not through the gate: whole_words)') + '\n'); log.flush()
    if 'slow' in e: time.sleep(3)
    if 'die' in e: sys.exit(1)
    out = '{"id":%s,"ok":true' % json.dumps(r['id'])
    if r['cmd'] == 'set_ans': out += ',"set":%s' % ('false' if e == 'bad' else 'true')
    if 'restart' in e: out += ',"restart":true'
    if e == 'store_C': print('{"event":"ans","value":"(1/3)*x^3+C","input":"x³ / 3 + \'C\'"}', flush=True)
    elif e == 'store_2C': print('{"event":"ans","value":"(3/2)*x^2*C+C","input":"1.5x² C + \'C\'"}', flush=True)
    elif 'store' in e: print('{"event":"ans","value":"%s"}' % e, flush=True)
    print(out + ',"result":"%s"}' % e, flush=True)
