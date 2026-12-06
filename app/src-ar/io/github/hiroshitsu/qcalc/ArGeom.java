package io.github.hiroshitsu.qcalc;

import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.List;
import java.util.Locale;

/**
 * (2.0.0, item 33) The arithmetic of AR measuring (ArMeasureActivity), plain Java so that it is tested without a phone
 * (tests/ar/ArGeomTest.java): the matrices of the camera (4 × 4, column by column, as OpenGL and ARCore give them), a point
 * of the world on the screen, the ray through the middle of the screen, the height above a point on the floor where that ray
 * passes its vertical line, the floor's area and the depth of a box seen from above, and the values as they are shown
 * ("≈ 1.23 m", "3 ft 4 in"). ARCore's world is in metres with y up (along gravity).
 */
final class ArGeom {
    private ArGeom() {
    }

    // ---- matrices (column-major: m[col * 4 + row])
    static float[] mulMM(float[] a, float[] b) {
        float[] r = new float[16];
        for (int c = 0; c < 4; c++)
            for (int row = 0; row < 4; row++) {
                float s = 0;
                for (int k = 0; k < 4; k++) s += a[k * 4 + row] * b[c * 4 + k];
                r[c * 4 + row] = s;
            }
        return r;
    }

    static double[] mulMV(float[] m, double x, double y, double z, double w) {
        double[] r = new double[4];
        for (int row = 0; row < 4; row++) r[row] = m[row] * x + m[4 + row] * y + m[8 + row] * z + m[12 + row] * w;
        return r;
    }

    /** The inverse of m, or null when it has none. */
    static float[] invert(float[] m) {
        double[] inv = new double[16];
        inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
        inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
        inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
        inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
        inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
        inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
        inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
        inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
        inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
        inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
        inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
        inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
        inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
        inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
        inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
        inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];
        double det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];
        if (!(Math.abs(det) > 1e-30)) return null;
        float[] r = new float[16];
        for (int i = 0; i < 16; i++) r[i] = (float) (inv[i] / det);
        return r;
    }

    // ---- the screen
    /** A point of the world on the screen (pixels of a view w × h, y down), with vp = projection × view; null behind the camera. */
    static float[] project(float[] vp, float[] p, int w, int h) {
        double[] c = mulMV(vp, p[0], p[1], p[2], 1);
        if (!(c[3] > 0.02)) return null; // (nearer than 2 cm in front, or behind)
        return new float[] { (float) ((c[0] / c[3] + 1) * 0.5 * w), (float) ((1 - c[1] / c[3]) * 0.5 * h) };
    }

    /** A segment of the world on the screen, cut where it goes behind the camera: {x0, y0, x1, y1}, or null when all of it is behind. */
    static float[] projectSegment(float[] vp, float[] a, float[] b, int w, int h) {
        double[] p = mulMV(vp, a[0], a[1], a[2], 1), q = mulMV(vp, b[0], b[1], b[2], 1);
        final double e = 0.05; // (cut 5 cm in front of the camera: the ends stay at sizes a canvas draws)
        if (p[3] < e && q[3] < e) return null;
        if (p[3] < e) p = lerp4(p, q, (e - p[3]) / (q[3] - p[3]));
        else if (q[3] < e) q = lerp4(q, p, (e - q[3]) / (p[3] - q[3]));
        return new float[] { (float) ((p[0] / p[3] + 1) * 0.5 * w), (float) ((1 - p[1] / p[3]) * 0.5 * h),
                (float) ((q[0] / q[3] + 1) * 0.5 * w), (float) ((1 - q[1] / q[3]) * 0.5 * h) };
    }

    private static double[] lerp4(double[] a, double[] b, double t) {
        return new double[] { a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t };
    }

    /** The ray through the middle of the screen: {ox, oy, oz, dx, dy, dz} (d of length 1), from the inverse of projection × view; null if none. */
    static double[] centerRay(float[] invVp) {
        if (invVp == null) return null;
        double[] n = mulMV(invVp, 0, 0, -1, 1), f = mulMV(invVp, 0, 0, 1, 1);
        if (Math.abs(n[3]) < 1e-12 || Math.abs(f[3]) < 1e-12) return null;
        double ox = n[0] / n[3], oy = n[1] / n[3], oz = n[2] / n[3];
        double dx = f[0] / f[3] - ox, dy = f[1] / f[3] - oy, dz = f[2] / f[3] - oz, l = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (!(l > 1e-9)) return null;
        return new double[] { ox, oy, oz, dx / l, dy / l, dz / l };
    }

    /**
     * The height above base where the ray passes nearest the vertical line through base (the top of something standing on the floor,
     * aimed at), in metres: NaN when the ray is almost vertical, the nearest place is behind the camera, or it is further than 50 m.
     */
    static double heightOnVertical(float[] base, double[] ray) {
        if (ray == null) return Double.NaN;
        double wx = base[0] - ray[0], wy = base[1] - ray[1], wz = base[2] - ray[2];
        double b = ray[4], den = 1 - b * b;
        if (den < 1e-4) return Double.NaN; // (the phone pointing straight up or down)
        double d = wy, e = ray[3] * wx + ray[4] * wy + ray[5] * wz;
        double s = (b * e - d) / den, t = (e - b * d) / den;
        if (!(t > 0.05) || Math.abs(s) > 50) return Double.NaN;
        return s;
    }

    // ---- lengths and areas (metres)
    static double dist(float[] a, float[] b) {
        double x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2];
        return Math.sqrt(x * x + y * y + z * z);
    }

    /** The distance seen from above (on the floor: x and z). */
    static double horiz(float[] a, float[] b) {
        return Math.hypot(b[0] - a[0], b[2] - a[2]);
    }

    /** The area of the outline seen from above (the shoelace formula on x and z). */
    static double areaXZ(List<float[]> p) {
        int n = p.size();
        if (n < 3) return 0;
        double s = 0;
        for (int i = 0; i < n; i++) {
            float[] a = p.get(i), b = p.get((i + 1) % n);
            s += (double) a[0] * b[2] - (double) b[0] * a[2];
        }
        return Math.abs(s) / 2;
    }

    /** The length around the outline seen from above. */
    static double perimeterXZ(List<float[]> p) {
        int n = p.size();
        if (n < 2) return 0;
        double s = 0;
        for (int i = 0; i < n; i++) s += horiz(p.get(i), p.get((i + 1) % n));
        return s;
    }

    /** Whether two sides of the outline cross (seen from above): its area would then be wrong. */
    static boolean crossesXZ(List<float[]> p) {
        int n = p.size();
        if (n < 4) return false;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) {
                if (j == i + 1 || (i == 0 && j == n - 1)) continue; // (sides next to each other)
                if (cross(p.get(i), p.get((i + 1) % n), p.get(j), p.get((j + 1) % n))) return true;
            }
        return false;
    }

    private static boolean cross(float[] a, float[] b, float[] c, float[] d) {
        double d1 = side(c, d, a), d2 = side(c, d, b), d3 = side(a, b, c), d4 = side(a, b, d);
        return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
    }

    private static double side(float[] a, float[] b, float[] c) {
        return ((double) b[0] - a[0]) * ((double) c[2] - a[2]) - ((double) b[2] - a[2]) * ((double) c[0] - a[0]);
    }

    /**
     * A box from above: a1, a2 two corners of its bottom (the width) and c a point on the far side of the bottom; the depth is how far c
     * is from the line a1 a2. Returns {depth, nx, nz}: (nx, nz) the direction, at a right angle to the width, toward c; null when a1 and
     * a2 are at the same place.
     */
    static double[] depthXZ(float[] a1, float[] a2, float[] c) {
        double ux = a2[0] - a1[0], uz = a2[2] - a1[2], l = Math.hypot(ux, uz);
        if (!(l > 1e-6)) return null;
        double nx = -uz / l, nz = ux / l, dd = (c[0] - a1[0]) * nx + (c[2] - a1[2]) * nz;
        if (dd < 0) {
            nx = -nx;
            nz = -nz;
            dd = -dd;
        }
        return new double[] { dd, nx, nz };
    }

    // ---- the values as shown (approximate: a length to the centimetre or the inch, an area or a volume to 3 digits)
    /** A length rounded as it is shown: to the centimetre, or (imperial) to the inch (half an inch under a foot), in metres. */
    static double roundLen(double m, boolean imperial) {
        if (!imperial) return Math.round(m * 100) / 100.0;
        double in = m / 0.0254;
        return (in < 12 ? Math.round(in * 2) / 2.0 : Math.round(in)) * 0.0254;
    }

    static String len(double m, boolean imperial, char dec) {
        if (Double.isNaN(m)) return "–";
        m = Math.abs(m);
        if (!imperial) {
            long cm = Math.round(m * 100);
            if (cm < 100) return cm + " cm";
            return fix(cm / 100.0, 2, dec) + " m";
        }
        double in = m / 0.0254;
        if (in < 12) {
            double h = Math.round(in * 2) / 2.0;
            return (h == Math.floor(h) ? String.valueOf((long) h) : fix(h, 1, dec)) + " in";
        }
        long t = Math.round(in), ft = t / 12, r = t % 12;
        return r == 0 ? ft + " ft" : ft + " ft " + r + " in";
    }

    static String area(double m2, boolean imperial, char dec) {
        return imperial ? sig3(m2 * 10.7639104167, dec) + " ft²" : sig3(m2, dec) + " m²";
    }

    static String volume(double m3, boolean imperial, char dec) {
        if (imperial) return sig3(m3 * 35.3146667215, dec) + " ft³";
        double l = m3 * 1000;
        return l >= 1000 ? sig3(m3, dec) + " m³" : sig3(l, dec) + " L";
    }

    /** x with 3 significant digits (no exponent: 1230, 12.3, 0.123), with the decimal sign dec. */
    static String sig3(double x, char dec) {
        if (Double.isNaN(x) || Double.isInfinite(x)) return "–";
        if (x == 0) return "0";
        BigDecimal b = new BigDecimal(x).round(new MathContext(3, RoundingMode.HALF_UP));
        if (b.precision() < 3) b = b.setScale(b.scale() + 3 - b.precision(), RoundingMode.UNNECESSARY); // (1.5 → 1.50: 3 digits shown)
        String s = b.toPlainString();
        return dec == '.' ? s : s.replace('.', dec);
    }

    static String fix(double x, int dp, char dec) {
        String s = String.format(Locale.ROOT, "%." + dp + "f", x);
        return dec == '.' ? s : s.replace('.', dec);
    }
}
