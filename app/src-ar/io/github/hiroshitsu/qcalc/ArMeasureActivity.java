package io.github.hiroshitsu.qcalc;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Insets;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.hardware.display.DisplayManager;
import android.opengl.GLES11Ext;
import android.opengl.GLES20;
import android.opengl.GLSurfaceView;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.TypedValue;
import android.view.Display;
import android.view.Gravity;
import android.view.Surface;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import com.google.ar.core.Anchor;
import com.google.ar.core.ArCoreApk;
import com.google.ar.core.Camera;
import com.google.ar.core.Config;
import com.google.ar.core.Coordinates2d;
import com.google.ar.core.DepthPoint;
import com.google.ar.core.Frame;
import com.google.ar.core.HitResult;
import com.google.ar.core.Plane;
import com.google.ar.core.Point;
import com.google.ar.core.Pose;
import com.google.ar.core.Session;
import com.google.ar.core.Trackable;
import com.google.ar.core.TrackingFailureReason;
import com.google.ar.core.TrackingState;
import com.google.ar.core.exceptions.CameraNotAvailableException;
import com.google.ar.core.exceptions.UnavailableApkTooOldException;
import com.google.ar.core.exceptions.UnavailableArcoreNotInstalledException;
import com.google.ar.core.exceptions.UnavailableDeviceNotCompatibleException;
import com.google.ar.core.exceptions.UnavailableSdkTooOldException;
import com.google.ar.core.exceptions.UnavailableUserDeclinedInstallationException;

import org.json.JSONException;
import org.json.JSONObject;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ConcurrentLinkedQueue;

import javax.microedition.khronos.egl.EGLConfig;
import javax.microedition.khronos.opengles.GL10;

/**
 * (2.0.0, item 33) Measuring with the camera (ARCore): the distance between 2 points, a height, the area of a floor, the width, depth
 * and height of a box. Opened by the page (MainActivity.arStart, after the camera permission was given there) with what to measure,
 * the units, the decimal sign and the texts in the app's language ("setup", JSON); it gives back the values in metres ("result", JSON),
 * which the page shows with the volume and the weight. The camera's pictures are only drawn on the screen: nothing is saved or sent by
 * QCalc. ARCore (Google Play Services for AR) works out where the phone is from them on the phone; no Cloud Anchors, no Geospatial.
 * The points are aimed at with the ring in the middle of the screen and set with "+": ARCore's hit test there (a plane, a point with
 * a surface, or a point of depth). A top is where the ray through the middle passes the vertical line of the point below (ArGeom).
 */
public class ArMeasureActivity extends Activity implements GLSurfaceView.Renderer, DisplayManager.DisplayListener {
    static final String EXTRA_SETUP = "setup";
    static final String EXTRA_RESULT = "result";
    private static final int ADD = 1, UNDO = 2;
    private static final byte FIXED = 0, LIVE = 1, GUIDE = 2;
    private static final int MAX_POINTS = 64;

    // what the page asked for
    private String mode = "dist";
    private boolean imperial;
    private char dec = '.';
    private JSONObject texts = new JSONObject();
    // ((2.1.0, feature/ar-filament, D-026) what the page's setting asks to draw with ("filament", or "gles": OpenGL ES 2.0 as up to
    // 2.0.x), and whether to show the frames per second in the corner (for the check on a phone, D-017)
    private boolean wantFilament = true, showFps;

    private GLSurfaceView gl;
    // ((2.1.0, feature/ar-filament) the camera's picture drawn by Filament instead (on the main thread), when the build has it and it starts
    private Backdrop backdrop;
    private TextView tech;
    private String techBase = "ARCore · OpenGL ES 2.0";
    private Overlay overlay;
    private TextView hintView, valueView, undoBtn, addBtn, doneBtn;
    private LinearLayout topBar, bottomBar;
    private DisplayManager displays;

    private volatile Session session;
    private boolean installRequested, ended, resumed;
    private final ConcurrentLinkedQueue<Integer> actions = new ConcurrentLinkedQueue<>();

    // the GL thread
    private int texId = -1, prog, aPos, aTex, uTex, errors;
    private boolean textureSet;
    private final float[] quad = { -1, -1, 1, -1, -1, 1, 1, 1 };
    private final float[] quadTex = new float[8];
    private FloatBuffer quadBuf, texBuf;
    private final float[] proj = new float[16], view = new float[16];
    private final ArrayList<Anchor> anchors = new ArrayList<>();
    private boolean topFixed, planeSeen;
    private double topH = Double.NaN;
    private String flash;
    private long flashUntil;
    private String lastHint = "", lastValue = "";
    private boolean lastReady, lastAny;

    // between the threads
    private volatile int viewW, viewH, rotation;
    private volatile boolean geometryChanged = true;
    private volatile String readyJson;
    private volatile int count;

    // ((2.1.0, feature/ar-filament) the frames per second, on the thread that draws: drawn, new pictures of the camera, the work of a frame
    private long fpsFrom, fpsWork, lastCamTs;
    private int fpsLoops, fpsDrawn, fpsCam;
    private final float[] quadNdc = { -1, -1, 1, -1, -1, 1, 1, 1 }, cornersUv = new float[8];

    // ---- the texts of the page (English when one is missing)
    private static final String[][] DEFAULTS = {
            { "title_dist", "Distance" }, { "title_height", "Height" }, { "title_area", "Floor area" }, { "title_box", "Box" },
            { "find", "Move the phone slowly to find the floor and surfaces" }, { "light", "Too dark: add more light" },
            { "fast", "Moving too fast: move the phone slowly" },
            { "features", "Aim at a part with more pattern (plain, shiny or dark surfaces are hard to find)" },
            { "nosurf", "No surface found here: aim at the floor or a part with pattern" },
            { "same", "That point is too close to the last one" }, { "aimtop", "Aim at the top: the line goes up from the point below" },
            { "d1", "Aim at the first point and tap +" }, { "d2", "Aim at the second point and tap +" },
            { "h1", "Aim at the bottom, where it stands on the floor, and tap +" }, { "h2", "Raise the phone to aim at the top and tap +" },
            { "a1", "Aim at a corner of the floor and tap +" }, { "a2", "Aim at the next corner and tap +" },
            { "a3", "Next corner and +, or ✓ when all the corners are in" },
            { "b1", "Aim at a bottom corner of the box and tap +" }, { "b2", "Aim at the next bottom corner (the width) and tap +" },
            { "b3", "Aim at the far side of the bottom (the depth) and tap +" }, { "b4", "Raise the phone to aim at the top of the box and tap +" },
            { "ready", "Tap ✓ to use the values, or ↶ to undo" },
            { "cross", "The sides cross: set the corners in order around the floor (↶ undoes)" },
            { "need3", "Three corners or more are needed" }, { "notyet", "Not finished yet" },
            { "add", "Add a point" }, { "undo", "Undo" }, { "done", "Use the values" }, { "close", "Close" },
            { "w", "W" }, { "d", "D" }, { "h", "H" }, { "around", "around {0}" }, { "approx", "Approximate values" },
            { "tech_more", "Measured with ARCore, drawn with OpenGL ES 2.0. The full list: Settings › Technologies in use" },
            { "tech_more_fil", "Measured with ARCore, drawn with Filament (OpenGL ES). The full list: Settings › Technologies in use" } };

    private String t(String k) {
        String v = texts.optString(k, "");
        if (!v.isEmpty() && v.length() <= 300) return v;
        for (String[] d : DEFAULTS) if (d[0].equals(k)) return d[1];
        return k;
    }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        try {
            String s = getIntent().getStringExtra(EXTRA_SETUP);
            JSONObject o = new JSONObject(s != null && s.length() <= 20000 ? s : "{}");
            String m = o.optString("mode", "dist");
            if (m.equals("dist") || m.equals("height") || m.equals("area") || m.equals("box")) mode = m;
            imperial = "imperial".equals(o.optString("units"));
            dec = ",".equals(o.optString("dec")) ? ',' : '.';
            JSONObject tt = o.optJSONObject("t");
            if (tt != null) texts = tt;
            wantFilament = !"gles".equals(o.optString("draw", "filament"));
            showFps = o.optBoolean("fps", false);
        } catch (JSONException e) {
            // (the defaults)
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        displays = (DisplayManager) getSystemService(DISPLAY_SERVICE);
        buildViews();
    }

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private TextView roundButton(String text, String label, int size, boolean light) {
        TextView b = new TextView(this);
        b.setText(text);
        b.setContentDescription(label);
        b.setGravity(Gravity.CENTER);
        b.setTextColor(light ? Color.BLACK : Color.WHITE);
        b.setTextSize(TypedValue.COMPLEX_UNIT_DIP, size * 0.45f);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable bg = new GradientDrawable();
        bg.setShape(GradientDrawable.OVAL);
        bg.setColor(light ? Color.WHITE : 0x99000000);
        bg.setStroke(dp(2), light ? 0x66000000 : Color.WHITE);
        b.setBackground(bg);
        b.setClickable(true);
        b.setFocusable(true);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(size), dp(size));
        lp.setMargins(dp(14), 0, dp(14), 0);
        b.setLayoutParams(lp);
        return b;
    }

    @SuppressWarnings("deprecation") // (the insets and the display of Android 7 to 10)
    private void buildViews() {
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        View bg = wantFilament ? startBackdrop() : null;
        if (bg != null) {
            techBase = "ARCore · " + backdrop.label();
            bg.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
            root.addView(bg, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        } else {
            gl = new GLSurfaceView(this);
            gl.setPreserveEGLContextOnPause(true);
            gl.setEGLContextClientVersion(2);
            gl.setEGLConfigChooser(8, 8, 8, 8, 16, 0);
            gl.setRenderer(this);
            gl.setRenderMode(GLSurfaceView.RENDERMODE_CONTINUOUSLY);
            gl.setWillNotDraw(false);
            gl.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
            root.addView(gl, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        }
        cancelResult(); // (Back as well as ✕)
        overlay = new Overlay(this);
        overlay.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        root.addView(overlay, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        // the top: Close, the title, the step to do, the value
        topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.VERTICAL);
        topBar.setBackgroundColor(0x8C000000);
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        TextView close = new TextView(this);
        close.setText("✕");
        close.setContentDescription(t("close"));
        close.setTextColor(Color.WHITE);
        close.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 22);
        close.setGravity(Gravity.CENTER);
        close.setClickable(true);
        close.setFocusable(true);
        close.setOnClickListener(v -> {
            cancelResult();
            ended = true;
            finish();
        });
        row.addView(close, new LinearLayout.LayoutParams(dp(48), dp(48)));
        TextView title = new TextView(this);
        title.setText("AR · " + t("title_" + mode) + "  (≈ " + t("approx") + ")");
        title.setTextColor(0xDDFFFFFF);
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        row.addView(title, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1));
        // ((2.1.0, feature/tech-status, the owner's request of 12-13 03:02) what this screen uses, small at the right end; a tap says more
        // (the list itself is in the app's page: Settings › Technologies in use). This screen makes no pictures to share
        tech = new TextView(this);
        tech.setText(techBase);
        tech.setTextColor(0xCCFFFFFF);
        tech.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
        tech.setGravity(Gravity.CENTER_VERTICAL | Gravity.END);
        tech.setPadding(dp(8), 0, dp(12), 0);
        final String more = t(backdrop != null ? "tech_more_fil" : "tech_more");
        tech.setContentDescription(more);
        tech.setClickable(true);
        tech.setFocusable(true);
        tech.setOnClickListener(v -> Toast.makeText(this, more, Toast.LENGTH_LONG).show());
        row.addView(tech, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(48)));
        topBar.addView(row);
        hintView = new TextView(this);
        hintView.setTextColor(Color.WHITE);
        hintView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        hintView.setPadding(dp(16), 0, dp(16), dp(6));
        hintView.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        topBar.addView(hintView);
        valueView = new TextView(this);
        valueView.setTextColor(Color.WHITE);
        valueView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        valueView.setTypeface(Typeface.DEFAULT_BOLD);
        valueView.setPadding(dp(16), 0, dp(16), dp(10));
        valueView.setVisibility(View.GONE);
        topBar.addView(valueView);
        FrameLayout.LayoutParams tl = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.TOP);
        root.addView(topBar, tl);

        // the bottom: Undo, +, Done
        bottomBar = new LinearLayout(this);
        bottomBar.setOrientation(LinearLayout.HORIZONTAL);
        bottomBar.setGravity(Gravity.CENTER);
        bottomBar.setPadding(0, dp(12), 0, dp(16));
        undoBtn = roundButton("↶", t("undo"), 56, false);
        addBtn = roundButton("+", t("add"), 76, true);
        doneBtn = roundButton("✓", t("done"), 56, false);
        doneBtn.setAlpha(0.45f);
        undoBtn.setAlpha(0.45f);
        undoBtn.setOnClickListener(v -> actions.add(UNDO));
        addBtn.setOnClickListener(v -> actions.add(ADD));
        doneBtn.setOnClickListener(v -> done());
        bottomBar.addView(undoBtn);
        bottomBar.addView(addBtn);
        bottomBar.addView(doneBtn);
        root.addView(bottomBar, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.BOTTOM));

        // edge to edge (Android 15 and later always): the bars keep clear of the system bars and the cutout
        root.setOnApplyWindowInsetsListener((v, in) -> {
            int l, top, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets s = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                l = s.left;
                top = s.top;
                r = s.right;
                b = s.bottom;
            } else {
                l = in.getSystemWindowInsetLeft();
                top = in.getSystemWindowInsetTop();
                r = in.getSystemWindowInsetRight();
                b = in.getSystemWindowInsetBottom();
            }
            topBar.setPadding(l, top, r, 0);
            bottomBar.setPadding(l, dp(12), r, dp(16) + b);
            return in;
        });
        setContentView(root);
    }

    private void done() {
        String r = readyJson;
        if (r != null) {
            ended = true;
            // ((2.1.0, feature/ar-filament) with what drew the screen, for the list "Technologies in use"
            try {
                r = new JSONObject(r).put("drawn", drawnBy()).toString();
            } catch (JSONException e) {
                // (as it is)
            }
            setResult(RESULT_OK, new Intent().putExtra(EXTRA_RESULT, r));
            finish();
            return;
        }
        Toast.makeText(this, "area".equals(mode) && count < 3 ? t("need3") : t("notyet"), Toast.LENGTH_SHORT).show();
    }

    private void endError(String code) {
        if (ended) return;
        ended = true;
        JSONObject o = new JSONObject();
        try {
            o.put("error", code);
            o.put("drawn", drawnBy());
        } catch (JSONException e) {
            // (cannot happen)
        }
        setResult(RESULT_OK, new Intent().putExtra(EXTRA_RESULT, o.toString()));
        finish();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (ended) return;
        // (asked by MainActivity before this screen opened; taken back meanwhile in the settings: say so)
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            endError("camera");
            return;
        }
        if (session == null) {
            try {
                // Google Play Services for AR installed or updated from Google Play when needed (its own screens), then back here
                if (ArCoreApk.getInstance().requestInstall(this, !installRequested) == ArCoreApk.InstallStatus.INSTALL_REQUESTED) {
                    installRequested = true;
                    return;
                }
                Session s = new Session(this);
                Config c = new Config(s);
                c.setPlaneFindingMode(Config.PlaneFindingMode.HORIZONTAL_AND_VERTICAL);
                c.setFocusMode(Config.FocusMode.AUTO);
                c.setUpdateMode(Config.UpdateMode.LATEST_CAMERA_IMAGE);
                c.setLightEstimationMode(Config.LightEstimationMode.DISABLED);
                c.setCloudAnchorMode(Config.CloudAnchorMode.DISABLED);
                if (s.isDepthModeSupported(Config.DepthMode.AUTOMATIC)) c.setDepthMode(Config.DepthMode.AUTOMATIC);
                s.configure(c);
                session = s;
            } catch (UnavailableUserDeclinedInstallationException e) {
                endError("declined");
                return;
            } catch (UnavailableDeviceNotCompatibleException e) {
                endError("unsupported");
                return;
            } catch (UnavailableApkTooOldException e) {
                endError("old");
                return;
            } catch (UnavailableSdkTooOldException e) {
                endError("sdk");
                return;
            } catch (UnavailableArcoreNotInstalledException e) {
                endError("notinstalled");
                return;
            } catch (Exception e) {
                endError("failed");
                return;
            }
        }
        try {
            session.resume();
        } catch (CameraNotAvailableException e) {
            endError("camera-busy");
            return;
        } catch (RuntimeException e) {
            endError("failed");
            return;
        }
        if (backdrop != null) backdrop.resume();
        else gl.onResume();
        resumed = true;
        displays.registerDisplayListener(this, null);
        updateRotation();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (resumed) {
            resumed = false;
            displays.unregisterDisplayListener(this);
        }
        // (the GL thread runs from setRenderer on: always stopped here, waiting for it, so that the session is not used after this)
        if (backdrop != null) backdrop.pause();
        else gl.onPause();
        Session s = session;
        if (s != null) {
            try {
                s.pause();
            } catch (RuntimeException e) {
                // (not resumed)
            }
        }
    }

    @Override
    protected void onDestroy() {
        Session s = session;
        session = null;
        if (s != null) s.close();
        // (after the session, which used its texture)
        if (backdrop != null) backdrop.destroy();
        super.onDestroy();
    }

    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        updateRotation();
    }

    @SuppressWarnings("deprecation") // (the insets and the display of Android 7 to 10)
    private void updateRotation() {
        Display d = Build.VERSION.SDK_INT >= 30 ? getDisplay() : getWindowManager().getDefaultDisplay();
        rotation = d != null ? d.getRotation() : Surface.ROTATION_0;
        geometryChanged = true;
    }

    @Override
    public void onDisplayAdded(int id) {
    }

    @Override
    public void onDisplayRemoved(int id) {
    }

    @Override
    public void onDisplayChanged(int id) {
        updateRotation();
    }

    // ---- the camera's picture behind everything (an external texture drawn over the screen, its corners from ARCore)
    private static final String VS = "attribute vec4 a_Position;\nattribute vec2 a_TexCoord;\nvarying vec2 v_TexCoord;\n"
            + "void main() {\n  gl_Position = a_Position;\n  v_TexCoord = a_TexCoord;\n}\n";
    private static final String FS = "#extension GL_OES_EGL_image_external : require\nprecision mediump float;\nvarying vec2 v_TexCoord;\n"
            + "uniform samplerExternalOES sTexture;\nvoid main() {\n  gl_FragColor = texture2D(sTexture, v_TexCoord);\n}\n";

    private static int shader(int kind, String src) {
        int s = GLES20.glCreateShader(kind);
        GLES20.glShaderSource(s, src);
        GLES20.glCompileShader(s);
        int[] ok = new int[1];
        GLES20.glGetShaderiv(s, GLES20.GL_COMPILE_STATUS, ok, 0);
        if (ok[0] == 0) {
            GLES20.glDeleteShader(s);
            return 0;
        }
        return s;
    }

    private static FloatBuffer floats(int n) {
        return ByteBuffer.allocateDirect(n * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
    }

    @Override
    public void onSurfaceCreated(GL10 unused, EGLConfig config) {
        GLES20.glClearColor(0, 0, 0, 1);
        int[] t = new int[1];
        GLES20.glGenTextures(1, t, 0);
        texId = t[0];
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, texId);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
        int v = shader(GLES20.GL_VERTEX_SHADER, VS), f = shader(GLES20.GL_FRAGMENT_SHADER, FS);
        prog = 0;
        if (v != 0 && f != 0) {
            int p = GLES20.glCreateProgram();
            GLES20.glAttachShader(p, v);
            GLES20.glAttachShader(p, f);
            GLES20.glLinkProgram(p);
            int[] ok = new int[1];
            GLES20.glGetProgramiv(p, GLES20.GL_LINK_STATUS, ok, 0);
            if (ok[0] != 0) prog = p;
        }
        if (prog == 0) {
            runOnUiThread(() -> endError("failed"));
            return;
        }
        aPos = GLES20.glGetAttribLocation(prog, "a_Position");
        aTex = GLES20.glGetAttribLocation(prog, "a_TexCoord");
        uTex = GLES20.glGetUniformLocation(prog, "sTexture");
        quadBuf = floats(8);
        quadBuf.put(quad).position(0);
        texBuf = floats(8);
        textureSet = false;
    }

    @Override
    public void onSurfaceChanged(GL10 unused, int w, int h) {
        GLES20.glViewport(0, 0, w, h);
        viewW = w;
        viewH = h;
        geometryChanged = true;
    }

    private void drawBackground(Frame frame) {
        if (frame.hasDisplayGeometryChanged()) {
            frame.transformCoordinates2d(Coordinates2d.OPENGL_NORMALIZED_DEVICE_COORDINATES, quad,
                    Coordinates2d.TEXTURE_NORMALIZED, quadTex);
            texBuf.put(quadTex).position(0);
        }
        if (frame.getTimestamp() == 0) return; // (no picture from the camera yet)
        GLES20.glDisable(GLES20.GL_DEPTH_TEST);
        GLES20.glDepthMask(false);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0);
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, texId);
        GLES20.glUseProgram(prog);
        GLES20.glUniform1i(uTex, 0);
        GLES20.glVertexAttribPointer(aPos, 2, GLES20.GL_FLOAT, false, 0, quadBuf);
        GLES20.glVertexAttribPointer(aTex, 2, GLES20.GL_FLOAT, false, 0, texBuf);
        GLES20.glEnableVertexAttribArray(aPos);
        GLES20.glEnableVertexAttribArray(aTex);
        GLES20.glDrawArrays(GLES20.GL_TRIANGLE_STRIP, 0, 4);
        GLES20.glDisableVertexAttribArray(aPos);
        GLES20.glDisableVertexAttribArray(aTex);
        GLES20.glDepthMask(true);
    }

    @Override
    public void onDrawFrame(GL10 unused) {
        long t0 = SystemClock.elapsedRealtimeNanos();
        GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT | GLES20.GL_DEPTH_BUFFER_BIT);
        Session s = session;
        if (s == null || prog == 0 || viewW == 0) return;
        Frame frame = step(s, texId);
        if (frame == null) return;
        drawBackground(frame);
        measure(frame);
        if (showFps) counted(frame.getTimestamp() != 0, frame.getTimestamp(), t0);
    }

    // ---- ((2.1.0, feature/ar-filament, D-026) Filament instead of OpenGL ES 2.0, and the frames per second
    /** Filament's view behind the marks, or null (then OpenGL ES 2.0): not in the build, no OpenGL ES 3, or it could not start. */
    private View startBackdrop() {
        try {
            backdrop = (Backdrop) Class.forName(Backdrop.CLASS).getDeclaredConstructor().newInstance();
            View v = backdrop.create(this, new Backdrop.Host() {
                @Override
                public void onFrame(long frameTimeNanos) {
                    long t0 = SystemClock.elapsedRealtimeNanos();
                    Session s = session;
                    if (s == null || viewW == 0 || backdrop == null || !backdrop.makeCurrent()) return;
                    Frame frame = step(s, backdrop.cameraTexture());
                    if (frame == null) return;
                    if (frame.hasDisplayGeometryChanged()) {
                        frame.transformCoordinates2d(Coordinates2d.OPENGL_NORMALIZED_DEVICE_COORDINATES, quadNdc, Coordinates2d.TEXTURE_NORMALIZED, cornersUv);
                        backdrop.setCorners(cornersUv);
                    }
                    boolean drew = backdrop.draw(frame.getTimestamp() != 0, frameTimeNanos);
                    measure(frame);
                    if (showFps) counted(drew, frame.getTimestamp(), t0);
                }

                @Override
                public void onSize(int w, int h) {
                    viewW = w;
                    viewH = h;
                    geometryChanged = true;
                }
            });
            if (v != null) return v;
        } catch (Throwable e) {
            // (not in this build, or it could not start: OpenGL ES 2.0)
        }
        if (backdrop != null) backdrop.destroy();
        backdrop = null;
        return null;
    }

    /** One more frame: once a second the frames per second in the corner (drawn, new pictures of the camera, the work of a frame). */
    private void counted(boolean drew, long camTs, long t0) {
        long now = SystemClock.elapsedRealtimeNanos();
        if (fpsFrom == 0) fpsFrom = now;
        fpsLoops++;
        fpsWork += now - t0;
        if (drew) fpsDrawn++;
        if (camTs != 0 && camTs != lastCamTs) {
            fpsCam++;
            lastCamTs = camTs;
        }
        if (now - fpsFrom < 1_000_000_000L) return;
        double sec = (now - fpsFrom) / 1e9;
        final String txt = String.format(Locale.ROOT, "%s · %.0f fps (%.0f) · %.1f ms", techBase, fpsDrawn / sec, fpsCam / sec, fpsWork / 1e6 / fpsLoops);
        runOnUiThread(() -> tech.setText(txt));
        fpsFrom = now;
        fpsLoops = fpsDrawn = fpsCam = 0;
        fpsWork = 0;
    }

    /**
     * ((2.1.0, feature/ar-filament) The result of a close without values (✕ or Back): a cancel, with what drew the screen, so that the list
     * "Technologies in use" shows it after a look at the AR screen too (MainActivity: Ar.event).
     */
    private void cancelResult() {
        try {
            setResult(RESULT_OK, new Intent().putExtra(EXTRA_RESULT, new JSONObject().put("cancelled", true).put("drawn", drawnBy()).toString()));
        } catch (JSONException e) {
            setResult(RESULT_CANCELED);
        }
    }

    /** What drew (for the page's list "Technologies in use"): "filament" or "gles". */
    private String drawnBy() {
        return backdrop != null ? "filament" : "gles";
    }

    /** ARCore's next frame (the camera's picture in the texture tex), or null when there is none this time. */
    private Frame step(Session s, int tex) {
        Frame frame;
        try {
            if (geometryChanged) {
                geometryChanged = false;
                s.setDisplayGeometry(rotation, viewW, viewH);
            }
            if (!textureSet) {
                s.setCameraTextureName(tex);
                textureSet = true;
            }
            frame = s.update();
            errors = 0;
        } catch (CameraNotAvailableException e) {
            runOnUiThread(() -> endError("camera-busy"));
            return null;
        } catch (RuntimeException e) {
            // (a frame missed; many in a row: ARCore cannot go on)
            if (++errors > 90) runOnUiThread(() -> endError("failed"));
            return null;
        }
        return frame;
    }

    /** The points, the value and the marks of a frame (after its picture was drawn). */
    private void measure(Frame frame) {
        Camera cam = frame.getCamera();
        boolean tracking = cam.getTrackingState() == TrackingState.TRACKING;
        if (!planeSeen) for (Plane p : frame.getUpdatedTrackables(Plane.class)) if (p.getTrackingState() == TrackingState.TRACKING) planeSeen = true;
        float[] vp = null;
        double[] ray = null;
        HitResult hit = null;
        if (tracking) {
            cam.getProjectionMatrix(proj, 0, 0.05f, 100f);
            cam.getViewMatrix(view, 0);
            vp = ArGeom.mulMM(proj, view);
            ray = ArGeom.centerRay(ArGeom.invert(vp));
            if (!needTop()) hit = bestHit(frame, cam);
        }
        double liveH = tracking && needTop() ? ArGeom.heightOnVertical(topBase(), ray) : Double.NaN;
        Integer a;
        while ((a = actions.poll()) != null) {
            if (a == UNDO) undo();
            else add(tracking, hit, liveH);
        }
        if (tracking && needTop()) liveH = ArGeom.heightOnVertical(topBase(), ray);
        count = anchors.size();
        String reason = tracking ? null : reasonOf(cam.getTrackingFailureReason());
        build(tracking ? vp : null, hit, liveH, tracking, reason);
    }

    /** The surface in the middle of the screen: a plane facing the phone, a point with a surface, or a point of depth (nearest first). */
    private HitResult bestHit(Frame frame, Camera cam) {
        List<HitResult> hits;
        try {
            hits = frame.hitTest(viewW / 2f, viewH / 2f);
        } catch (RuntimeException e) {
            return null;
        }
        Pose cp = cam.getPose();
        for (HitResult h : hits) {
            Trackable tr = h.getTrackable();
            if (tr instanceof Plane) {
                Plane p = (Plane) tr;
                Pose hp = h.getHitPose();
                float[] n = hp.getTransformedAxis(1, 1f);
                double toCam = (cp.tx() - hp.tx()) * n[0] + (cp.ty() - hp.ty()) * n[1] + (cp.tz() - hp.tz()) * n[2];
                if (p.getTrackingState() == TrackingState.TRACKING && p.isPoseInPolygon(hp) && toCam > 0) return h;
            } else if (tr instanceof Point) {
                if (((Point) tr).getOrientationMode() == Point.OrientationMode.ESTIMATED_SURFACE_NORMAL) return h;
            } else if (tr instanceof DepthPoint) {
                return h;
            }
        }
        return null;
    }

    private String reasonOf(TrackingFailureReason r) {
        if (r == TrackingFailureReason.INSUFFICIENT_LIGHT) return t("light");
        if (r == TrackingFailureReason.EXCESSIVE_MOTION) return t("fast");
        if (r == TrackingFailureReason.INSUFFICIENT_FEATURES) return t("features");
        return t("find");
    }

    // ---- the steps of each kind of measuring
    private boolean needTop() {
        int n = anchors.size();
        return !topFixed && ((mode.equals("height") && n == 1) || (mode.equals("box") && n == 3));
    }

    private boolean complete() {
        int n = anchors.size();
        switch (mode) {
            case "dist":
                return n == 2;
            case "area":
                return n >= MAX_POINTS;
            default:
                return topFixed;
        }
    }

    private float[] pos(int i) {
        return anchors.get(i).getPose().getTranslation();
    }

    /** The point below a top: the one point of a height; the second corner of a box, at the height of its bottom. */
    private float[] topBase() {
        if (mode.equals("height")) return pos(0);
        float[] a = pos(0), b = pos(1);
        return new float[] { b[0], (a[1] + b[1]) / 2, b[2] };
    }

    private void say(String msg) {
        flash = msg;
        flashUntil = SystemClock.elapsedRealtime() + 2200;
    }

    private void add(boolean tracking, HitResult hit, double liveH) {
        if (!tracking) {
            say(t("find"));
            return;
        }
        if (complete()) return;
        if (needTop()) {
            if (Double.isNaN(liveH) || Math.abs(liveH) < 0.01) {
                say(t("aimtop"));
                return;
            }
            topH = Math.abs(liveH);
            topFixed = true;
            return;
        }
        if (hit == null) {
            say(t("nosurf"));
            return;
        }
        float[] p = hit.getHitPose().getTranslation();
        int n = anchors.size();
        if (n > 0 && ArGeom.dist(pos(n - 1), p) < 0.01) {
            say(t("same"));
            return;
        }
        if (mode.equals("box") && n == 1 && ArGeom.horiz(pos(0), p) < 0.01) {
            say(t("same"));
            return;
        }
        if (mode.equals("box") && n == 2) {
            double[] dd = ArGeom.depthXZ(pos(0), pos(1), p);
            if (dd == null || dd[0] < 0.01) {
                say(t("same"));
                return;
            }
        }
        try {
            anchors.add(hit.createAnchor());
        } catch (RuntimeException e) {
            say(t("nosurf"));
        }
    }

    private void undo() {
        if (topFixed) {
            topFixed = false;
            topH = Double.NaN;
        } else if (!anchors.isEmpty()) {
            anchors.remove(anchors.size() - 1).detach();
        }
    }

    // ---- what is drawn over the picture, the step to do, the value, and the result once complete
    private String len(double m) {
        return ArGeom.len(m, imperial, dec);
    }

    private static float[] at(float[] p, double dx, double dy, double dz) {
        return new float[] { (float) (p[0] + dx), (float) (p[1] + dy), (float) (p[2] + dz) };
    }

    private void build(float[] vp, HitResult hit, double liveH, boolean tracking, String reason) {
        Scene sc = new Scene(vp, viewW, viewH);
        int n = anchors.size();
        List<float[]> P = new ArrayList<>();
        if (vp != null) for (int i = 0; i < n; i++) P.add(pos(i));
        float[] live = hit != null ? hit.getHitPose().getTranslation() : null;
        String hint, value = "", ready = null;
        JSONObject res = new JSONObject();
        try {
            res.put("mode", mode);
            switch (mode) {
                case "dist": {
                    hint = t(n == 0 ? "d1" : n == 1 ? "d2" : "ready");
                    if (vp != null && n >= 1) {
                        float[] b = n == 2 ? P.get(1) : live;
                        sc.pt(P.get(0), FIXED);
                        if (b != null) {
                            double d = ArGeom.dist(P.get(0), b);
                            sc.seg(P.get(0), b, n == 2 ? FIXED : LIVE, len(d));
                            sc.pt(b, n == 2 ? FIXED : LIVE);
                            value = "≈ " + len(d) + "    ↔ " + len(ArGeom.horiz(P.get(0), b)) + "  ↕ " + len(b[1] - P.get(0)[1]);
                            if (n == 2) {
                                res.put("len", r4(d)).put("hor", r4(ArGeom.horiz(P.get(0), b))).put("ver", r4(Math.abs(b[1] - P.get(0)[1])));
                                ready = res.toString();
                            }
                        }
                    }
                    break;
                }
                case "height": {
                    hint = t(n == 0 ? "h1" : topFixed ? "ready" : "h2");
                    if (vp != null && n == 1) {
                        float[] base = P.get(0);
                        double h = topFixed ? topH : liveH;
                        sc.pt(base, FIXED);
                        if (!Double.isNaN(h)) {
                            float[] top = at(base, 0, h, 0);
                            sc.seg(base, top, topFixed ? FIXED : LIVE, len(h));
                            sc.pt(top, topFixed ? FIXED : LIVE);
                            value = "≈ " + len(h);
                            if (topFixed) {
                                res.put("h", r4(Math.abs(h)));
                                ready = res.toString();
                            }
                        } else sc.seg(base, at(base, 0, 2.5, 0), GUIDE, null);
                    }
                    break;
                }
                case "area": {
                    hint = t(n == 0 ? "a1" : n < 3 ? "a2" : "a3");
                    if (vp != null) {
                        for (int i = 0; i < n; i++) {
                            sc.pt(P.get(i), FIXED);
                            if (i > 0) sc.seg(P.get(i - 1), P.get(i), FIXED, len(ArGeom.horiz(P.get(i - 1), P.get(i))));
                        }
                        List<float[]> poly = new ArrayList<>(P);
                        if (live != null && n >= 1 && n < MAX_POINTS) {
                            sc.seg(P.get(n - 1), live, LIVE, len(ArGeom.horiz(P.get(n - 1), live)));
                            sc.pt(live, LIVE);
                            poly.add(live);
                        }
                        if (poly.size() >= 3) {
                            sc.seg(poly.get(poly.size() - 1), P.get(0), GUIDE, null);
                            sc.poly(poly);
                            value = "≈ " + ArGeom.area(ArGeom.areaXZ(poly), imperial, dec) + "   " + t("around").replace("{0}", len(ArGeom.perimeterXZ(poly)));
                        }
                        if (n >= 3) {
                            if (ArGeom.crossesXZ(P)) hint = t("cross");
                            else {
                                res.put("area", r4(ArGeom.areaXZ(P))).put("per", r4(ArGeom.perimeterXZ(P))).put("n", n);
                                ready = res.toString();
                            }
                        }
                    }
                    break;
                }
                default: { // box
                    hint = t(n == 0 ? "b1" : n == 1 ? "b2" : n == 2 ? "b3" : topFixed ? "ready" : "b4");
                    if (vp != null && n >= 1) {
                        sc.pt(P.get(0), FIXED);
                        if (n == 1) {
                            if (live != null) {
                                sc.seg(P.get(0), live, LIVE, t("w") + " " + len(ArGeom.horiz(P.get(0), live)));
                                sc.pt(live, LIVE);
                                value = t("w") + " " + len(ArGeom.horiz(P.get(0), live));
                            }
                        } else {
                            float[] a1 = P.get(0), a2 = P.get(1);
                            double w = ArGeom.horiz(a1, a2), yb = (a1[1] + a2[1]) / 2.0;
                            float[] c0 = new float[] { a1[0], (float) yb, a1[2] }, c1 = new float[] { a2[0], (float) yb, a2[2] };
                            float[] far = n >= 3 ? P.get(2) : live;
                            double[] dd = far != null ? ArGeom.depthXZ(a1, a2, far) : null;
                            sc.pt(a2, FIXED);
                            sc.seg(c0, c1, FIXED, t("w") + " " + len(w));
                            value = t("w") + " " + len(w);
                            if (dd != null) {
                                byte k = n >= 3 ? FIXED : LIVE;
                                float[] c2 = at(c1, dd[0] * dd[1], 0, dd[0] * dd[2]), c3 = at(c0, dd[0] * dd[1], 0, dd[0] * dd[2]);
                                sc.seg(c1, c2, k, t("d") + " " + len(dd[0]));
                                sc.seg(c2, c3, k, null);
                                sc.seg(c3, c0, k, null);
                                if (n == 2) sc.pt(far, LIVE);
                                value += " × " + t("d") + " " + len(dd[0]);
                                if (n >= 3) {
                                    double h = topFixed ? topH : liveH;
                                    if (!Double.isNaN(h)) {
                                        byte kh = topFixed ? FIXED : LIVE;
                                        float[][] bot = { c0, c1, c2, c3 }, top = new float[4][];
                                        for (int i = 0; i < 4; i++) top[i] = at(bot[i], 0, h, 0);
                                        for (int i = 0; i < 4; i++) {
                                            sc.seg(bot[i], top[i], kh, i == 1 ? t("h") + " " + len(h) : null);
                                            sc.seg(top[i], top[(i + 1) % 4], kh, null);
                                        }
                                        double v = ArGeom.roundLen(w, imperial) * ArGeom.roundLen(dd[0], imperial) * ArGeom.roundLen(Math.abs(h), imperial);
                                        value += " × " + t("h") + " " + len(h) + "  ≈ " + ArGeom.volume(v, imperial, dec);
                                        if (topFixed) {
                                            res.put("w", r4(w)).put("d", r4(dd[0])).put("h", r4(Math.abs(h)));
                                            ready = res.toString();
                                        }
                                    } else sc.seg(c1, at(c1, 0, 1.5, 0), GUIDE, null);
                                }
                            }
                        }
                    }
                    break;
                }
            }
        } catch (JSONException e) {
            hint = t("find");
        }
        if (!tracking) {
            hint = reason;
            ready = readyJson; // (the values already complete stay usable)
        } else if (n == 0 && live == null && !planeSeen) hint = t("find");
        if (flash != null && SystemClock.elapsedRealtime() < flashUntil) hint = flash;
        sc.hit = hit != null || (tracking && needTop() && !Double.isNaN(liveH));
        sc.reticle = tracking && !complete() && !(topFixed && !mode.equals("area")) && !(mode.equals("dist") && n == 2);
        if (tracking) readyJson = ready;
        overlay.scene = sc;
        overlay.postInvalidate();
        final String h = hint == null ? "" : hint, v = value;
        final boolean r = readyJson != null, any = n > 0 || topFixed;
        if (!h.equals(lastHint) || !v.equals(lastValue) || r != lastReady || any != lastAny) {
            lastHint = h;
            lastValue = v;
            lastReady = r;
            lastAny = any;
            runOnUiThread(() -> {
                hintView.setText(h);
                valueView.setText(v);
                valueView.setVisibility(v.isEmpty() ? View.GONE : View.VISIBLE);
                doneBtn.setAlpha(r ? 1f : 0.45f);
                undoBtn.setAlpha(any ? 1f : 0.45f);
            });
        }
    }

    private static double r4(double x) {
        return Math.round(x * 10000) / 10000.0;
    }

    // ---- the drawing over the picture (in the view's pixels; made on the GL thread, drawn on the UI thread)
    static final class Scene {
        final float[] vp;
        final int w, h;
        final ArrayList<float[]> segs = new ArrayList<>();
        final ArrayList<Byte> segKind = new ArrayList<>();
        final ArrayList<String> segLabel = new ArrayList<>();
        final ArrayList<float[]> pts = new ArrayList<>();
        final ArrayList<Byte> ptKind = new ArrayList<>();
        float[] poly;
        boolean hit, reticle;

        Scene(float[] vp, int w, int h) {
            this.vp = vp;
            this.w = w;
            this.h = h;
        }

        void seg(float[] a, float[] b, byte kind, String label) {
            if (vp == null || a == null || b == null) return;
            float[] s = ArGeom.projectSegment(vp, a, b, w, h);
            if (s == null) return;
            segs.add(s);
            segKind.add(kind);
            segLabel.add(label);
        }

        void pt(float[] p, byte kind) {
            if (vp == null || p == null) return;
            float[] s = ArGeom.project(vp, p, w, h);
            if (s == null) return;
            pts.add(s);
            ptKind.add(kind);
        }

        void poly(List<float[]> p) {
            if (vp == null) return;
            float[] out = new float[p.size() * 2];
            for (int i = 0; i < p.size(); i++) {
                float[] s = ArGeom.project(vp, p.get(i), w, h);
                if (s == null) return;
                out[i * 2] = s[0];
                out[i * 2 + 1] = s[1];
            }
            poly = out;
        }
    }

    static final class Overlay extends View {
        volatile Scene scene;
        private final Paint line = new Paint(Paint.ANTI_ALIAS_FLAG), dash = new Paint(Paint.ANTI_ALIAS_FLAG), guide = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint shade = new Paint(Paint.ANTI_ALIAS_FLAG), fill = new Paint(Paint.ANTI_ALIAS_FLAG), dot = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint text = new Paint(Paint.ANTI_ALIAS_FLAG), pill = new Paint(Paint.ANTI_ALIAS_FLAG), ring = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final float d;
        private final Path path = new Path();
        private final RectF box = new RectF();
        private static final int ACCENT = 0xFF34D399;

        Overlay(android.content.Context c) {
            super(c);
            d = c.getResources().getDisplayMetrics().density;
            float sp = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, 1, c.getResources().getDisplayMetrics());
            line.setColor(Color.WHITE);
            line.setStyle(Paint.Style.STROKE);
            line.setStrokeWidth(3 * d);
            line.setStrokeCap(Paint.Cap.ROUND);
            dash.set(line);
            dash.setColor(ACCENT);
            dash.setPathEffect(new DashPathEffect(new float[] { 10 * d, 7 * d }, 0));
            guide.set(line);
            guide.setStrokeWidth(2 * d);
            guide.setColor(0xB3FFFFFF);
            guide.setPathEffect(new DashPathEffect(new float[] { 5 * d, 6 * d }, 0));
            shade.set(line);
            shade.setColor(0x73000000);
            shade.setStrokeWidth(6 * d);
            fill.setColor(0x40FFFFFF);
            fill.setStyle(Paint.Style.FILL);
            dot.setStyle(Paint.Style.FILL);
            text.setColor(Color.WHITE);
            text.setTextSize(14 * sp);
            text.setTypeface(Typeface.DEFAULT_BOLD);
            text.setTextAlign(Paint.Align.CENTER);
            pill.setColor(0xB3000000);
            pill.setStyle(Paint.Style.FILL);
            ring.setStyle(Paint.Style.STROKE);
            ring.setStrokeWidth(3 * d);
        }

        @Override
        protected void onDraw(Canvas c) {
            Scene s = scene;
            if (s == null) return;
            if (s.poly != null && s.poly.length >= 6) {
                path.reset();
                path.moveTo(s.poly[0], s.poly[1]);
                for (int i = 2; i < s.poly.length; i += 2) path.lineTo(s.poly[i], s.poly[i + 1]);
                path.close();
                c.drawPath(path, fill);
            }
            for (int i = 0; i < s.segs.size(); i++) {
                float[] g = s.segs.get(i);
                byte k = s.segKind.get(i);
                if (k != GUIDE) c.drawLine(g[0], g[1], g[2], g[3], shade);
                c.drawLine(g[0], g[1], g[2], g[3], k == FIXED ? line : k == LIVE ? dash : guide);
            }
            for (int i = 0; i < s.pts.size(); i++) {
                float[] p = s.pts.get(i);
                dot.setColor(0x80000000);
                c.drawCircle(p[0], p[1], 8 * d, dot);
                dot.setColor(s.ptKind.get(i) == FIXED ? Color.WHITE : ACCENT);
                c.drawCircle(p[0], p[1], 6 * d, dot);
            }
            Paint.FontMetrics fm = text.getFontMetrics();
            for (int i = 0; i < s.segs.size(); i++) {
                String l = s.segLabel.get(i);
                if (l == null) continue;
                float[] g = s.segs.get(i);
                float x = (g[0] + g[2]) / 2, y = (g[1] + g[3]) / 2;
                if (x < 0 || y < 0 || x > getWidth() || y > getHeight()) continue;
                float tw = text.measureText(l) / 2 + 8 * d, th = (fm.descent - fm.ascent) / 2 + 4 * d;
                box.set(x - tw, y - th, x + tw, y + th);
                c.drawRoundRect(box, th, th, pill);
                c.drawText(l, x, y - (fm.ascent + fm.descent) / 2, text);
            }
            if (s.reticle) {
                float cx = getWidth() / 2f, cy = getHeight() / 2f;
                ring.setColor(0x80000000);
                ring.setStrokeWidth(5 * d);
                c.drawCircle(cx, cy, 20 * d, ring);
                ring.setColor(s.hit ? ACCENT : 0xCCFFFFFF);
                ring.setStrokeWidth(3 * d);
                c.drawCircle(cx, cy, 20 * d, ring);
                dot.setColor(s.hit ? ACCENT : 0xCCFFFFFF);
                c.drawCircle(cx, cy, 3 * d, dot);
            }
        }
    }
}
