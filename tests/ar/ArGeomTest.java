package io.github.hiroshitsu.qcalc;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

/**
 * (2.0.0, item 33) The arithmetic of AR measuring (app/src-ar/…/ArGeom.java), without a phone. Run from the top of the repository:
 *   javac -d /tmp/argeom app/src-ar/io/github/hiroshitsu/qcalc/ArGeom.java tests/ar/ArGeomTest.java && java -cp /tmp/argeom io.github.hiroshitsu.qcalc.ArGeomTest
 * AG01 the inverse of a matrix, AG02 a point on the screen and the ray through its middle, AG03 a segment cut behind the camera,
 * AG04 the height on the vertical line (against a search of the nearest point), AG05 the floor's area, length around and crossing
 * sides, AG06 the depth of a box, AG07 the values as shown (metric, imperial, the decimal comma).
 */
public class ArGeomTest {
    static int pass, fail;

    static void ok(String id, boolean c, String what) {
        System.out.println((c ? "PASS " : "FAIL ") + id + "  " + what);
        if (c) pass++; else fail++;
    }

    static boolean near(double a, double b, double tol) {
        return Math.abs(a - b) <= tol;
    }

    // the view matrix of a camera at eye looking at c, y up (as android.opengl.Matrix.setLookAtM)
    static float[] lookAt(double[] eye, double[] c) {
        double fx = c[0] - eye[0], fy = c[1] - eye[1], fz = c[2] - eye[2], l = Math.sqrt(fx * fx + fy * fy + fz * fz);
        fx /= l; fy /= l; fz /= l;
        double sx = fy * 0 - fz * 1, sy = fz * 0 - fx * 0, sz = fx * 1 - fy * 0; // f × up
        l = Math.sqrt(sx * sx + sy * sy + sz * sz); sx /= l; sy /= l; sz /= l;
        double ux = sy * fz - sz * fy, uy = sz * fx - sx * fz, uz = sx * fy - sy * fx;
        float[] m = new float[16];
        m[0] = (float) sx; m[1] = (float) ux; m[2] = (float) -fx;
        m[4] = (float) sy; m[5] = (float) uy; m[6] = (float) -fy;
        m[8] = (float) sz; m[9] = (float) uz; m[10] = (float) -fz;
        m[12] = (float) -(sx * eye[0] + sy * eye[1] + sz * eye[2]);
        m[13] = (float) -(ux * eye[0] + uy * eye[1] + uz * eye[2]);
        m[14] = (float) (fx * eye[0] + fy * eye[1] + fz * eye[2]);
        m[15] = 1;
        return m;
    }

    static float[] perspective(double fovy, double aspect, double n, double f) {
        double t = 1 / Math.tan(Math.toRadians(fovy) / 2);
        float[] m = new float[16];
        m[0] = (float) (t / aspect); m[5] = (float) t; m[10] = (float) ((f + n) / (n - f)); m[11] = -1; m[14] = (float) (2 * f * n / (n - f));
        return m;
    }

    static float[] p(double x, double y, double z) {
        return new float[] { (float) x, (float) y, (float) z };
    }

    public static void main(String[] a) {
        Random r = new Random(33);
        // AG01
        boolean inv = true;
        for (int k = 0; k < 200; k++) {
            float[] m = new float[16];
            for (int i = 0; i < 16; i++) m[i] = (float) (r.nextDouble() * 4 - 2);
            float[] mi = ArGeom.invert(m);
            if (mi == null) continue;
            float[] id = ArGeom.mulMM(m, mi);
            for (int i = 0; i < 16; i++) if (!near(id[i], i % 5 == 0 ? 1 : 0, 2e-3)) inv = false;
        }
        float[] zero = new float[16];
        ok("AG01", inv && ArGeom.invert(zero) == null, "m × m⁻¹ = I for 200 matrices; a matrix without an inverse gives null");

        // AG02: a phone 1.5 m up, looking at a point on the floor 2 m ahead; a view 1080 × 2160
        int W = 1080, H = 2160;
        double[] eye = { 0, 1.5, 0 };
        float[] view = lookAt(eye, new double[] { 0, 0, -2 }), proj = perspective(60, (double) W / H, 0.05, 100), vp = ArGeom.mulMM(proj, view);
        float[] s0 = ArGeom.project(vp, p(0, 0, -2), W, H), s1 = ArGeom.project(vp, p(0, 0, 3), W, H);
        double[] ray = ArGeom.centerRay(ArGeom.invert(vp));
        double dl = Math.sqrt(4 + 2.25);
        ok("AG02", s0 != null && near(s0[0], W / 2.0, 0.5) && near(s0[1], H / 2.0, 0.5) && s1 == null && ray != null
                && near(ray[3], 0, 1e-4) && near(ray[4], -1.5 / dl, 1e-4) && near(ray[5], -2 / dl, 1e-4) && near(ray[1], 1.5, 0.06),
                "the point aimed at is in the middle (" + Arrays.toString(s0) + "); a point behind is not drawn; the middle ray goes from the phone to it");
        // AG03
        float[] seg = ArGeom.projectSegment(vp, p(0, 0, -2), p(0, 0, 2), W, H), seg2 = ArGeom.projectSegment(vp, p(0, 3, 2), p(0, 0.5, 3), W, H);
        ok("AG03", seg != null && near(seg[0], W / 2.0, 0.5) && near(seg[1], H / 2.0, 0.5) && Float.isFinite(seg[3]) && seg[3] > H && seg[3] < 1e6 && seg2 == null,
                "a segment going behind the phone is cut there (" + Arrays.toString(seg) + "); one all behind is not drawn");

        // AG04: something 1.0 m high at 2 m (its foot at (0, 0, -2)), aimed at; then at a place beside its line
        float[] base = p(0, 0, -2);
        double[] r1 = ArGeom.centerRay(ArGeom.invert(ArGeom.mulMM(proj, lookAt(eye, new double[] { 0, 1.0, -2 }))));
        double h1 = ArGeom.heightOnVertical(base, r1);
        double[] r2 = ArGeom.centerRay(ArGeom.invert(ArGeom.mulMM(proj, lookAt(new double[] { 0.4, 1.4, 0.3 }, new double[] { 0.15, 2.3, -2.2 }))));
        double h2 = ArGeom.heightOnVertical(base, r2);
        double best = Double.NaN, bd = 1e9; // (the nearest point found by a search along the line)
        for (int i = 0; i <= 400000; i++) {
            double s = i * 1e-5, wx = base[0] - r2[0], wy = base[1] + s - r2[1], wz = base[2] - r2[2], t = wx * r2[3] + wy * r2[4] + wz * r2[5];
            double ex = wx - t * r2[3], ey = wy - t * r2[4], ez = wz - t * r2[5], d2 = ex * ex + ey * ey + ez * ez;
            if (d2 < bd) { bd = d2; best = s; }
        }
        double[] up = { 0, 1.5, 0, 0, 1, 0 }, behind = { 0, 1.5, 0, 0, 0.6, 0.8 };
        ok("AG04", near(h1, 1.0, 1e-3) && near(h2, best, 2e-5) && Double.isNaN(ArGeom.heightOnVertical(base, up)) && Double.isNaN(ArGeom.heightOnVertical(base, behind)),
                "aimed at the top: " + h1 + " m (1.0); beside the line: " + h2 + " (search " + best + "); straight up, or the line behind: none");

        // AG05: a room 4 m × 3 m with a corner cut off (0.5 × 0.5), points not all at the same height
        List<float[]> room = new ArrayList<>(Arrays.asList(p(0, 0, 0), p(4, 0.01, 0), p(4, 0, -2.5), p(3.5, -0.01, -3), p(0, 0, -3)));
        List<float[]> bow = Arrays.asList(p(0, 0, 0), p(2, 0, -2), p(2, 0, 0), p(0, 0, -2));
        ok("AG05", near(ArGeom.areaXZ(room), 12 - 0.125, 1e-5) && near(ArGeom.perimeterXZ(room), 4 + 2.5 + Math.sqrt(0.5) + 3.5 + 3, 1e-5)
                && !ArGeom.crossesXZ(room) && ArGeom.crossesXZ(bow) && ArGeom.areaXZ(room.subList(0, 2)) == 0,
                "area 11.875 m², length around 13.707 m; sides that cross are found; two points give no area");

        // AG06: a box 0.62 × 0.41 seen from above, turned 30°
        double c = Math.cos(Math.PI / 6), sn = Math.sin(Math.PI / 6);
        float[] a1 = p(1, 0, 1), a2 = p(1 + 0.62 * c, 0, 1 - 0.62 * sn), far = p(1 + 0.3 * c - 0.41 * sn, 0, 1 - 0.3 * sn - 0.41 * c);
        double[] dd = ArGeom.depthXZ(a1, a2, far), dd2 = ArGeom.depthXZ(a1, a2, p(1 + 0.41 * sn, 0, 1 + 0.41 * c));
        ok("AG06", dd != null && near(dd[0], 0.41, 1e-5) && near(dd[1], -sn, 1e-5) && near(dd[2], -c, 1e-5) && near(ArGeom.horiz(a1, a2), 0.62, 1e-5)
                && dd2 != null && near(dd2[0], 0.41, 1e-5) && near(dd2[1], sn, 1e-5) && ArGeom.depthXZ(a1, a1, far) == null,
                "width 0.62 m, depth 0.41 m toward the far point on either side; one place twice gives none");

        // AG07
        String[][] L = { { ArGeom.len(0.456, false, '.'), "46 cm" }, { ArGeom.len(1.234, false, '.'), "1.23 m" }, { ArGeom.len(1.234, false, ','), "1,23 m" },
                { ArGeom.len(0.995, false, '.'), "1.00 m" }, { ArGeom.len(1.016, true, '.'), "3 ft 4 in" }, { ArGeom.len(0.19, true, '.'), "7.5 in" },
                { ArGeom.len(0.3048, true, '.'), "1 ft" }, { ArGeom.len(0.2794, true, ','), "11 in" }, { ArGeom.area(11.875, false, '.'), "11.9 m²" },
                { ArGeom.area(11.875, true, '.'), "128 ft²" }, { ArGeom.volume(0.62 * 0.41 * 0.35, false, '.'), "89.0 L" },
                { ArGeom.volume(1.5, false, ','), "1,50 m³" }, { ArGeom.volume(0.08897, true, '.'), "3.14 ft³" }, { ArGeom.sig3(1234.5, '.'), "1230" },
                { ArGeom.sig3(0.012345, '.'), "0.0123" }, { ArGeom.sig3(99.96, '.'), "100" } };
        boolean all = true;
        StringBuilder bad = new StringBuilder();
        for (String[] t : L) if (!t[0].equals(t[1])) { all = false; bad.append(t[0]).append(" ≠ ").append(t[1]).append("; "); }
        ok("AG07", all && near(ArGeom.roundLen(0.4562, false), 0.46, 1e-12) && near(ArGeom.roundLen(1.016, true), 40 * 0.0254, 1e-12),
                "46 cm, 1.23 m, 1,23 m, 3 ft 4 in, 7.5 in, 11.9 m², 128 ft², 89.0 L, 1,50 m³, 3.14 ft³ " + bad);

        System.out.println(pass + " passed, " + fail + " failed");
        if (fail > 0) System.exit(1);
    }
}
