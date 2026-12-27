package android.content;
import java.util.HashMap;
import java.util.Map;
/** A stand-in for the tests of tests/java: what it carries. */
public class Intent {
    public final Map<String, Object> extras = new HashMap<>();
    public Intent setClassName(Context c, String name) { return this; }
    public Intent putExtra(String k, String v) { extras.put(k, v); return this; }
    public Intent putExtra(String k, long v) { extras.put(k, v); return this; }
}
