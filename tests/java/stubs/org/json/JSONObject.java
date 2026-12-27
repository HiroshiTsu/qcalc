package org.json;
import java.util.LinkedHashMap;
import java.util.Map;
/** A stand-in for Android's org.json, as much as Engine and GiacEngine use of it: one flat object of texts, numbers, true and false. */
public class JSONObject {
    public static final Object NULL = new Object() { @Override public String toString() { return "null"; } };
    private final Map<String, Object> m = new LinkedHashMap<>();
    public JSONObject() { }
    public JSONObject(String s) {
        int[] i = { 0 };
        s = s.trim();
        if (!s.startsWith("{") || !s.endsWith("}")) throw new IllegalArgumentException("not an object");
        i[0] = 1;
        while (true) {
            while (s.charAt(i[0]) == ' ' || s.charAt(i[0]) == ',') i[0]++;
            if (s.charAt(i[0]) == '}') return;
            String k = text(s, i);
            while (s.charAt(i[0]) == ' ' || s.charAt(i[0]) == ':') i[0]++;
            if (s.charAt(i[0]) == '"') { m.put(k, text(s, i)); continue; }
            int e = i[0];
            while (",}".indexOf(s.charAt(e)) < 0) e++;
            String v = s.substring(i[0], e).trim();
            m.put(k, v.equals("null") ? NULL : v.equals("true") ? Boolean.TRUE : v.equals("false") ? Boolean.FALSE : (Object) Long.valueOf(v));
            i[0] = e;
        }
    }
    private static String text(String s, int[] i) {
        StringBuilder b = new StringBuilder();
        for (i[0]++; s.charAt(i[0]) != '"'; i[0]++) { if (s.charAt(i[0]) == '\\') i[0]++; b.append(s.charAt(i[0])); }
        i[0]++;
        return b.toString();
    }
    public int length() { return m.size(); }
    public Object opt(String k) { return m.get(k); }
    public long optLong(String k, long d) { Object v = m.get(k); return v instanceof Long ? (Long) v : d; }
    public String optString(String k, String d) { Object v = m.get(k); return v != null ? v.toString() : d; }
    public JSONArray optJSONArray(String k) { return null; }
    public JSONObject put(String k, Object v) { m.put(k, v); return this; }
    public JSONObject put(String k, int v) { return put(k, (Object) Long.valueOf(v)); }
    public JSONObject put(String k, boolean v) { return put(k, (Object) Boolean.valueOf(v)); }
    public static String quote(String s) { return '"' + s.replace("\\", "\\\\").replace("\"", "\\\"") + '"'; }
    @Override public String toString() {
        StringBuilder b = new StringBuilder("{");
        for (Map.Entry<String, Object> e : m.entrySet()) b.append(b.length() > 1 ? "," : "").append(quote(e.getKey())).append(':').append(e.getValue() instanceof String ? quote((String) e.getValue()) : e.getValue());
        return b.append('}').toString();
    }
}
