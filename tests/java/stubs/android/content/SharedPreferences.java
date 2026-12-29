package android.content;
import java.util.concurrent.ConcurrentHashMap;
/** A stand-in: strings in memory, and what has reached the disk: with commit() at once, with apply() later (written()); crash(): the app ends, and only the disk is left. */
public class SharedPreferences {
    final ConcurrentHashMap<String, String> m = new ConcurrentHashMap<>();
    private final java.util.HashMap<String, String> disk = new java.util.HashMap<>();
    public synchronized void written() { disk.clear(); disk.putAll(m); }
    public synchronized void crash() { m.clear(); m.putAll(disk); }
    public String getString(String k, String d) { String v = m.get(k); return v != null ? v : d; }
    public boolean getBoolean(String k, boolean d) { String v = m.get(k); return v != null ? v.equals("true") : d; }
    public Editor edit() { return new Editor(); }
    public class Editor {
        public Editor putString(String k, String v) { if (v == null) m.remove(k); else m.put(k, v); return this; }
        public Editor putBoolean(String k, boolean v) { return putString(k, String.valueOf(v)); }
        public void apply() { }
        public boolean commit() { written(); return true; }
    }
}
