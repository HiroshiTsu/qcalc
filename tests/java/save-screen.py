# (2.3.1, WA-5) The saving of a file as MainActivity does it, taken out of its source to run on a computer: the members it uses, what
# saveFile does once the picker may open, what onActivityResult does with the answer, and what onSaveInstanceState and onCreate keep and
# read. Around them stand-ins: a picker, an address, a page that collects its events, and work on threads that the test starts itself
# (SaveTest.java), so that "late" is what the test says it is.
# Usage: python3 -I tests/java/save-screen.py <MainActivity.java> > SaveScreen.java        It stops (exit 1) when a part is not found.
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()

def need(m, what):
    if not m: sys.exit('save-screen.py: not found in MainActivity: ' + what)
    return m

def member(name):  # a field of one line, or a method or a field with a body
    m = re.search(r'^    (?:@\w+\n    )?(?:private|static)[^\n;={(]*\b' + name + r'\b(?: = [^\n]*?)?;\n', s, re.M) or \
        re.search(r'^    (?:private|static)[^\n;={]*\b' + name + r'\b[^\n;]*\{\n.*?\n    \};?\n', s, re.M | re.S)
    return m.group(0) if m else ''

names = ['MAX_SAVE', 'NOT_SAVED', 'NOTHING', 'pendingSave', 'PENDING_SAVE', 'saveLock', 'saveGen', 'saves', 'keptSaves', 'saveId', 'arSetup', 'opened',
         'keepPendingSave', 'dropPendingSaveLater', 'readPendingSave', 'dropPendingSave', 'closeSaveLater', 'sweepSaves', 'inBackground']
parts = [member(n) for n in names]
for n, p in zip(names, parts):
    if n in ('MAX_SAVE', 'NOT_SAVED', 'NOTHING', 'pendingSave', 'opened', 'inBackground'): need(p, n)
start = need(re.search(r'public void saveFile\(.*?\n( {20}if \(opened\) return;.*?)\n {16}\}\n {12}\}\);', s, re.S), 'saveFile').group(1)
result = need(re.search(r'if \(requestCode != REQUEST_SAVE\) return;\n(.*?)\n    \}\n', s, re.S), 'onActivityResult').group(1)
keep = need(re.search(r'super\.onSaveInstanceState\(outState\);\n(.*?)\n    \}\n', s, re.S), 'onSaveInstanceState').group(1)
back = '\n'.join(re.findall(r'^ *if \(savedInstanceState != null\) \w+ = savedInstanceState\.getString\(.*$', s, re.M))
sweep = 'sweepSaves();' if member('sweepSaves') else ''
need(re.search(r'sweepSaves\(\);', s) if sweep else True, 'the call of sweepSaves')
print('''package io.github.hiroshitsu.qcalc;

import java.io.*;
import java.nio.charset.Charset;
import java.util.*;

/** Made by tests/java/save-screen.py from MainActivity.java. */
class SaveScreen {
    static final String TAG = "QCalc";
    static final int RESULT_OK = -1, REQUEST_SAVE = 1;
    static class Bundle extends HashMap<String, String> {
        void putString(String k, String v) { put(k, v); }
        String getString(String k) { return get(k); }
    }
    static class Uri { final File to; Uri(File f) { to = f; } }
    static class Intent { Uri data; Uri getData() { return data; } }
    static class Resolver { OutputStream openOutputStream(Uri u, String how) throws IOException { return new FileOutputStream(u.to); } }
    static class Log { static void w(String t, String m, Throwable e) { } }
    /** The threads: what waits to run, in order. */
    static final List<Runnable> WORK = new ArrayList<Runnable>();
    static class Background {
        static void start(String name, final Runnable work, final Runnable failed) {
            WORK.add(new Runnable() { public void run() { try { work.run(); } catch (RuntimeException | OutOfMemoryError e) { failed.run(); } } });
        }
    }
    static void runAll() { while (!WORK.isEmpty()) WORK.remove(0).run(); }
    static File cache;
    static boolean noPicker;
    final List<String> page = new ArrayList<String>();
    File getCacheDir() { return cache; }
    SaveScreen getApplicationContext() { return this; }
    Resolver getContentResolver() { return new Resolver(); }
    void givePageEvent(String json) { page.add(json); }
    void sendEvent(String json) { page.add(json); }
    void openForResult(Intent i, int request) { if (noPicker) throw new RuntimeException("no picker"); opened = true; }
    /** The app's process ended: nothing that was in memory is left. */
    static void processEnds() { WORK.clear(); ''' + ('saves = null; ' if member('saves') else '') + '''}

    // ---- from MainActivity
''' + ''.join(parts) + '''
    SaveScreen(final Bundle savedInstanceState) {
''' + back + '\n        ' + sweep + '''
    }
    void save(final String text) {
        final Intent i = new Intent();
''' + start + '''
    }
    void answer(int resultCode, Intent data) {
        opened = false;
''' + result + '''
    }
    Bundle state() {
        Bundle outState = new Bundle();
''' + keep + '''
        return outState;
    }
}''')
