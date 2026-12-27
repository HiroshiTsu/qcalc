#!/usr/bin/env python3
"""The Java tests on what R8 makes of the code (2.3.1): the release build shrinks and inlines, tests/java/run.sh tests the code as it was compiled.
Stands in the place of `java` for run.sh: the classes of a test go through R8 with the app's own rules (app/proguard-rules.pro), the test's main kept, and the test runs on the result.
The stand-ins of Android go through R8 too, so this shows that the app's own code keeps its meaning, not that it runs on a phone.
Run: JAVA_HOME=(JDK 27) R8_JAR=(r8.jar) python3 tests/java/after-r8.py"""
import os, subprocess, sys, tempfile, zipfile
HERE = os.path.dirname(os.path.realpath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); JAVA = os.environ['JAVA_HOME'] + '/bin/java'
# (EngineTest makes the two engines by reflection, which the app does not)
RULES = '''
-keep class %s { public static void main(java.lang.String[]); }
-keepclassmembers,allowoptimization class io.github.hiroshitsu.qcalc.Engine, io.github.hiroshitsu.qcalc.GiacEngine { *; }
-dontwarn **
-dontnote **
'''


def main():
    a = sys.argv[1:]
    if not a:  # run.sh, with this file as its java
        with tempfile.TemporaryDirectory() as d:
            os.symlink(os.path.realpath(__file__), d + '/java')
            return subprocess.run(['bash', HERE + '/run.sh', ROOT], env=dict(os.environ, PATH=d + ':' + os.environ['JAVA_HOME'] + '/bin:' + os.environ['PATH'])).returncode
    i = a.index('-cp') if '-cp' in a else -1
    if i < 0 or not os.path.isdir(a[i + 1]):
        os.execv(JAVA, [JAVA] + a)
    classes, test = a[i + 1], a[i + 2]
    with tempfile.TemporaryDirectory() as t:
        with zipfile.ZipFile(t + '/in.jar', 'w') as z:
            for r, _, files in os.walk(classes):
                for f in files:
                    z.write(os.path.join(r, f), os.path.relpath(os.path.join(r, f), classes))
        with open(ROOT + '/app/proguard-rules.pro', encoding='utf-8') as f, open(t + '/rules.pro', 'w', encoding='utf-8') as out:
            out.write(f.read() + RULES % test)
        r = subprocess.run([JAVA, '-cp', os.environ['R8_JAR'], 'com.android.tools.r8.R8', '--release', '--classfile', '--lib', os.environ['JAVA_HOME'], '--pg-conf', t + '/rules.pro',
                            '--output', t + '/out.jar', t + '/in.jar'], capture_output=True, text=True)
        if r.returncode:
            print('FAIL R8', r.stderr[-1500:]); return 1
        n = [len([x for x in zipfile.ZipFile(t + p).namelist() if x.endswith('.class')]) for p in ('/in.jar', '/out.jar')]
        print('   (R8: %d classes, %d after it)' % tuple(n), flush=True)
        return subprocess.run([JAVA] + a[:i] + ['-cp', t + '/out.jar'] + a[i + 2:]).returncode


sys.exit(main())
