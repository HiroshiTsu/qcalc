package android.util;
/** A stand-in for the tests of tests/java. */
public final class Log {
    private Log() { }
    public static int w(String tag, String text, Throwable t) { return 0; }
    public static int w(String t, String m) { return 0; }
}
