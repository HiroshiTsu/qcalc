# The engine's plot and plot3d with a definition in an expression: is something defined? (tests/server/dev_server.py, real engine)
# python3 probe-engine-plot.py http://127.0.0.1:8877/
import json, sys, urllib.request
BASE = sys.argv[1].rstrip('/')
n = [0]
def ask(cmd, **kw):
    n[0] += 1
    req = dict(id=n[0], cmd=cmd, **kw)
    r = urllib.request.urlopen(urllib.request.Request(BASE + '/engine', data=json.dumps(req).encode(), headers={'Content-Type': 'application/json'}), timeout=120)
    return json.loads(r.read().decode())
calc = lambda e: ask('calc', expr=e, opts={}).get('result')
out = {}
out['before'] = {k: calc(k) for k in ('zq', 'zw', 'zv')}
ask('plot', exprs=['x + save(7, "zq")'], min='-1', max='1', steps=20, var='x', opts={})
ask('plot3d', exprs=['x + y + save(9, "zw")'], xmin='-1', xmax='1', ymin='-1', ymax='1', nx=5, ny=5, opts={})
ask('plot', exprs=['zv := x^2'], min='-1', max='2', steps=36, var='x', opts={})
out['preview of zt := 3 (calc)'] = ask('calc', expr='zt := 3', opts={}).get('deferred')
out['after'] = {k: calc(k) for k in ('zq', 'zw', 'zv', 'zt')}
print(json.dumps(out, ensure_ascii=False, indent=1))
