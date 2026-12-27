package android.content;
import java.io.File;
import java.util.HashMap;
import java.util.Map;
/** A stand-in for the tests of tests/java: the folders of a test and preferences kept in memory. */
public class Context {
    public static final int MODE_PRIVATE = 0;
    private final File dir;
    private final Map<String, SharedPreferences> prefs = new HashMap<>();
    public Context(File dir) { this.dir = dir; }
    public Context getApplicationContext() { return this; }
    public String getPackageName() { return "io.github.hiroshitsu.qcalc"; }
    public File getFilesDir() { return dir; }
    public android.content.res.AssetManager getAssets() { return new android.content.res.AssetManager(new File(dir, "assets")); }
    public File getCacheDir() { return new File(dir, "cache"); }
    public android.content.pm.ApplicationInfo getApplicationInfo() {
        android.content.pm.ApplicationInfo i = new android.content.pm.ApplicationInfo();
        i.nativeLibraryDir = new File(dir, "lib").getPath();
        i.dataDir = dir.getPath();
        return i;
    }
    public synchronized SharedPreferences getSharedPreferences(String name, int mode) { return prefs.computeIfAbsent(name, k -> new SharedPreferences()); }
    public <T> T getSystemService(Class<T> c) { return null; }
}
