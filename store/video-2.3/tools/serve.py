#!/usr/bin/env python3
"""The test server of the app (tests/server/dev_server.py) with the rates that come with the app where the engine reads them, as RatesFiles.java puts them on the telephone (the time of a file is
the day of its rates, 0:00 UTC). Without it the screens show the older rates that the engine was built with.   Usage: python3 serve.py <tree of the app> <port>      (DEV_*: as dev_server.py)"""
import calendar, json, os, runpy, shutil, subprocess, sys, time
TREE, PORT = sys.argv[1:3]; R = os.path.join(TREE, 'app/assets/rates'); FILES = ('eurofxref-daily.xml', 'btc.json', 'rates.json')
DAY = calendar.timegm(time.strptime(json.load(open(os.path.join(R, 'rates.json')))['date'], '%Y-%m-%d')); popen = subprocess.Popen
class Popen(popen):
    def __init__(self, *a, **k):
        d = (k.get('env') or {}).get('QALCULATE_USER_DIR')
        if d and (k['env'].get('HOME') or '') in d and not os.path.exists(os.path.join(d, FILES[2])):
            os.makedirs(d, exist_ok=True)
            for n in FILES: shutil.copyfile(os.path.join(R, n), os.path.join(d, n)); os.utime(os.path.join(d, n), (DAY, DAY))
        super().__init__(*a, **k)
subprocess.Popen = Popen; sys.argv = ['dev_server.py', PORT]; sys.path.insert(0, os.path.join(TREE, 'tests/server')); os.chdir(TREE)
runpy.run_path(os.path.join(TREE, 'tests/server/dev_server.py'), run_name='__main__')
