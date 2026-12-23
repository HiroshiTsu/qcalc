"""How the scripts of tests/engine start the engine: the one given, or the app's (app/jniLibs/arm64-v8a), run as it is on an arm64 computer (GitHub's has no qemu) and under
qemu (QEMU, qemu-aarch64-static) on another; a copy that may be started, as the file of the app may not."""
import os, platform, shutil, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def command(given=None):
    if given:
        return [given]
    exe = os.path.join(tempfile.mkdtemp(), 'qalc-engine')
    shutil.copyfile(os.path.join(ROOT, 'app/jniLibs/arm64-v8a/libqalcengine.so'), exe)
    os.chmod(exe, 0o700)
    return ([] if platform.machine() in ('aarch64', 'arm64') else [os.environ.get('QEMU', 'qemu-aarch64-static')]) + [exe]
