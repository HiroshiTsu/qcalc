#!/usr/bin/env python3
"""A stand-in for the engines' programs (libqalcengine.so, libgiacengine.so) for EngineTest.java: each request it gets is written to
requests.log in its folder. "slow" in an expression: no answer for 3 s; "die": it ends; "restart": the answer says so; "store": the event of
a new ans follows; set_ans of "bad": not taken."""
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
    if 'store' in e: print('{"event":"ans","value":"%s"}' % e, flush=True)
    print(out + ',"result":"%s"}' % e, flush=True)
