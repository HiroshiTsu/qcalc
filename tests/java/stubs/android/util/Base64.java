package android.util;
/** A stand-in for the tests of tests/java. */
public final class Base64 {
    public static final int DEFAULT = 0, NO_WRAP = 2;
    private Base64() { }
    public static byte[] decode(String s, int flags) { return java.util.Base64.getDecoder().decode(s); }
}
