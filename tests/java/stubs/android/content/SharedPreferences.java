package android.content;
import java.util.concurrent.ConcurrentHashMap;
/** A stand-in: strings in memory. */
public class SharedPreferences {
    final ConcurrentHashMap<String, String> m = new ConcurrentHashMap<>();
    public String getString(String k, String d) { String v = m.get(k); return v != null ? v : d; }
    public boolean getBoolean(String k, boolean d) { String v = m.get(k); return v != null ? v.equals("true") : d; }
    public Editor edit() { return new Editor(); }
    public class Editor {
        public Editor putString(String k, String v) { if (v == null) m.remove(k); else m.put(k, v); return this; }
        public Editor putBoolean(String k, boolean v) { return putString(k, String.valueOf(v)); }
        public void apply() { }
    }
}
