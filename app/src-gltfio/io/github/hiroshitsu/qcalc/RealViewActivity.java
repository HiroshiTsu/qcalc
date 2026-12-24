package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.util.TypedValue;
import android.view.Choreographer;
import android.view.Display;
import android.view.GestureDetector;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.ScaleGestureDetector;
import android.view.Surface;
import android.view.SurfaceView;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;

import com.google.android.filament.Box;
import com.google.android.filament.Camera;
import com.google.android.filament.Engine;
import com.google.android.filament.EntityManager;
import com.google.android.filament.Filament;
import com.google.android.filament.IndexBuffer;
import com.google.android.filament.IndirectLight;
import com.google.android.filament.LightManager;
import com.google.android.filament.Material;
import com.google.android.filament.MaterialInstance;
import com.google.android.filament.RenderableManager;
import com.google.android.filament.Renderer;
import com.google.android.filament.Scene;
import com.google.android.filament.Skybox;
import com.google.android.filament.SwapChain;
import com.google.android.filament.VertexBuffer;
import com.google.android.filament.Viewport;
import com.google.android.filament.android.DisplayHelper;
import com.google.android.filament.android.UiHelper;
import com.google.android.filament.gltfio.AssetLoader;
import com.google.android.filament.gltfio.FilamentAsset;
import com.google.android.filament.gltfio.Gltfio;
import com.google.android.filament.gltfio.ResourceLoader;
import com.google.android.filament.gltfio.UbershaderProvider;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.math.BigDecimal;
import java.math.MathContext;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.nio.ShortBuffer;
import java.util.Locale;

/**
 * (2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) "Realistic view": a model of the page's 3D view (a solid of "Shapes", a solid from
 * a profile, a file of the CAD tool) drawn by Filament 1.82.0 with gltfio: physically based materials, the sun with its shadows on a
 * floor, light from the sky, ambient occlusion and edges smoothed. Drawn with Vulkan when the page's setting asks for it and the phone has
 * Vulkan 1.1 or later and Filament can start it; otherwise with OpenGL ES. It runs in a process of its own (":real"), so that a failure of
 * the phone's graphics driver closes only this view.
 * The page writes the model as glTF (GLB) into the app's cache (MainActivity.realBegin/realPart/realOpen); it is drawn as it is (no
 * scaling: z up, as in the page's 3D view, the camera turns around it). The box Filament has for it comes back to the page with what drew
 * it, the time it took to open and the frames per second. One finger turns it, two fingers zoom, a double tap shows it whole again.
 * The label at the bottom right says what draws it (D-021), with the frames per second when the page's setting asks for them.
 */
public class RealViewActivity extends Activity implements Choreographer.FrameCallback, UiHelper.RendererCallback {
    static final String EXTRA_FILE = "file", EXTRA_SETUP = "setup", EXTRA_T0 = "t0", EXTRA_RESULT = "result";
    private static final String TAG = "QCalcReal";
    private static final String VERSION = "Filament 1.82.0";
    /** Vulkan 1.1 (major << 22 | minor << 12), the least Filament's Vulkan backend works with. */
    private static final int VULKAN_1_1 = 0x401000;

    // ---- the texts of the page (English when one is missing)
    private static final String[][] DEFAULTS = {
            { "close", "Close" },
            { "hint", "One finger turns it, two fingers zoom, a double tap shows it whole" },
            { "tech_more", "Drawn with Filament ({0}). The full list: Settings › Technologies in use" },
            { "failed", "The realistic view could not be opened" } };

    private Engine engine;
    private Renderer renderer;
    private Scene scene;
    private com.google.android.filament.View view;
    private Camera camera;
    private int cameraEntity, sun, floor;
    private IndirectLight ibl;
    private Skybox skybox;
    private UbershaderProvider materials;
    private AssetLoader assetLoader;
    private ResourceLoader resourceLoader;
    private FilamentAsset asset;
    private Material floorMat;
    private MaterialInstance floorMi;
    private VertexBuffer floorVb;
    private IndexBuffer floorIb;
    private SwapChain swap;
    private UiHelper ui;
    private DisplayHelper displayHelper;
    private SurfaceView surface;
    private TextView info, tech;
    private boolean running, ended;

    // what the page asked for: Vulkan or not, the frames per second or not, the decimal sign, the texts
    private boolean wantVulkan = true, showFps;
    private char dec = '.';
    private JSONObject texts = new JSONObject();
    // why Vulkan was not used when it was asked for: "nohw" (the phone has no Vulkan 1.1), "failed" (Filament could not start it)
    private String vulkanWhy = "";

    // the model: its box (center and half sizes, as Filament has them) and the camera around it (z up)
    private final float[] center = new float[3], half = new float[3];
    private double radius = 1, yaw = -0.6, pitch = 0.45, dist = 3, zoom = 1;
    private String title = "", unit = "";
    private long t0, loadedAt, shownAt;
    private boolean shown;
    private long fpsFrom;
    private int fpsFrames;
    private double fps = -1;

    private String t(String k) {
        String v = texts.optString(k, "");
        if (!v.isEmpty()) return v;
        for (String[] d : DEFAULTS) if (d[0].equals(k)) return d[1];
        return k;
    }

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        Intent in = getIntent();
        // (2.2.1, NG-231: made again by the system, it opens now, not when the page asked, minutes before)
        t0 = saved != null ? SystemClock.elapsedRealtime() : in.getLongExtra(EXTRA_T0, SystemClock.elapsedRealtime());
        try {
            String s = in.getStringExtra(EXTRA_SETUP);
            JSONObject o = new JSONObject(s != null && s.length() <= 4000 ? s : "{}");
            title = o.optString("title", "");
            unit = o.optString("unit", "");
            wantVulkan = o.optBoolean("vulkan", true);
            showFps = o.optBoolean("fps", false);
            dec = ",".equals(o.optString("dec")) ? ',' : '.';
            JSONObject tt = o.optJSONObject("t");
            if (tt != null) texts = tt;
        } catch (JSONException e) {
            // (the defaults)
        }
        File f = modelFile(in.getStringExtra(EXTRA_FILE));
        if (f == null) {
            end("nofile");
            return;
        }
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        surface = new SurfaceView(this);
        surface.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        root.addView(surface, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        int pad = dp(16);
        info = new TextView(this);
        info.setTextColor(Color.WHITE);
        info.setShadowLayer(4, 0, 0, Color.BLACK);
        info.setTypeface(Typeface.DEFAULT_BOLD);
        info.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        info.setPadding(pad, pad * 2, dp(64), pad);
        root.addView(info, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.TOP));
        TextView close = new TextView(this);
        close.setText("✕");
        close.setContentDescription(t("close"));
        close.setTextColor(Color.WHITE);
        close.setShadowLayer(4, 0, 0, Color.BLACK);
        close.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 24);
        close.setGravity(Gravity.CENTER);
        close.setClickable(true);
        close.setFocusable(true);
        close.setOnClickListener(v -> end(null));
        FrameLayout.LayoutParams cl = new FrameLayout.LayoutParams(dp(56), dp(56), Gravity.TOP | Gravity.END);
        cl.topMargin = pad;
        root.addView(close, cl);
        // ((D-021) what draws it, small at the bottom right; a tap says more (the list itself is in the app's page). This view makes no
        // pictures to share
        tech = new TextView(this);
        tech.setTextColor(0xCCFFFFFF);
        tech.setShadowLayer(4, 0, 0, Color.BLACK);
        tech.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
        tech.setGravity(Gravity.CENTER_VERTICAL | Gravity.END);
        tech.setPadding(dp(12), 0, dp(12), 0);
        tech.setClickable(true);
        tech.setFocusable(true);
        FrameLayout.LayoutParams tl = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(48), Gravity.BOTTOM | Gravity.END);
        tl.bottomMargin = dp(8);
        root.addView(tech, tl);
        setContentView(root);
        if (android.os.Build.VERSION.SDK_INT >= 33) {
            // (2.2.1, JV-5) Android 13 and later do not call onBackPressed() (android:enableOnBackInvokedCallback="true"): as MainActivity.
            // Until then "back" closed the view without what it measured (the times, the frames per second)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, () -> end(null));
        }
        try {
            start(f);
        } catch (Throwable e) {
            Log.w(TAG, "the viewer could not start", e);
            end("failed");
            return;
        }
        final String more = t("tech_more").replace("{0}", backendName());
        tech.setText(techText());
        tech.setContentDescription(more);
        tech.setOnClickListener(v -> Toast.makeText(this, more, Toast.LENGTH_LONG).show());
        showInfo();
        touch();
    }

    /** The model file the page wrote: only cache/real/model.glb of this app. */
    private File modelFile(String path) {
        try {
            File want = new File(new File(getCacheDir(), "real"), "model.glb").getCanonicalFile();
            if (path == null || !new File(path).getCanonicalFile().equals(want) || !want.isFile()) return null;
            return want;
        } catch (Exception e) {
            return null;
        }
    }

    private static ByteBuffer direct(byte[] b) {
        ByteBuffer d = ByteBuffer.allocateDirect(b.length).order(ByteOrder.nativeOrder());
        d.put(b).flip();
        return d;
    }

    private static byte[] read(InputStream in, long max) throws java.io.IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] b = new byte[65536];
        for (int n; (n = in.read(b)) > 0; ) {
            out.write(b, 0, n);
            if (out.size() > max) throw new java.io.IOException("too big");
        }
        return out.toByteArray();
    }

    /**
     * (D-027) Vulkan when it is asked for, the phone has Vulkan 1.1 or later and Filament can start it (it returns no engine when its
     * Vulkan loader, instance or device cannot be made: an exception here); otherwise OpenGL ES.
     */
    private Engine makeEngine() {
        if (wantVulkan) {
            if (!getPackageManager().hasSystemFeature(PackageManager.FEATURE_VULKAN_HARDWARE_VERSION, VULKAN_1_1)) {
                vulkanWhy = "nohw";
            } else {
                try {
                    return new Engine.Builder().backend(Engine.Backend.VULKAN).build();
                } catch (Throwable e) {
                    Log.w(TAG, "Vulkan could not start: OpenGL ES", e);
                    vulkanWhy = "failed";
                }
            }
        }
        return new Engine.Builder().backend(Engine.Backend.OPENGL).build();
    }

    private boolean vulkan() {
        return engine != null && engine.getBackend() == Engine.Backend.VULKAN;
    }

    private String backendName() {
        return vulkan() ? "Vulkan" : "OpenGL ES";
    }

    private void start(File f) throws Exception {
        Filament.init();
        Gltfio.init();
        engine = makeEngine();
        renderer = engine.createRenderer();
        scene = engine.createScene();
        view = engine.createView();
        cameraEntity = EntityManager.get().create();
        camera = engine.createCamera(cameraEntity);
        camera.setExposure(16f, 1f / 125f, 100f);
        view.setScene(scene);
        view.setCamera(camera);
        view.setAntiAliasing(com.google.android.filament.View.AntiAliasing.FXAA);
        com.google.android.filament.View.AmbientOcclusionOptions ao = view.getAmbientOcclusionOptions();
        ao.enabled = true;
        view.setAmbientOcclusionOptions(ao);
        view.setShadowingEnabled(true);

        // the light: the sun (with shadows) from above at the front left, and an even light from the sky
        sun = EntityManager.get().create();
        new LightManager.Builder(LightManager.Type.SUN).color(1f, 0.98f, 0.95f).intensity(100000f).direction(0.45f, 0.35f, -1f)
                .sunAngularRadius(1.9f).castShadows(true).build(engine, sun);
        scene.addEntity(sun);
        ibl = new IndirectLight.Builder().irradiance(1, new float[] { 0.65f, 0.68f, 0.72f }).intensity(30000f).build(engine);
        scene.setIndirectLight(ibl);
        skybox = new Skybox.Builder().color(0.80f, 0.82f, 0.85f, 1f).build(engine);
        scene.setSkybox(skybox);

        // the model
        byte[] glb;
        try (InputStream in = new FileInputStream(f)) {
            glb = read(in, Real.MAX);
        }
        materials = new UbershaderProvider(engine);
        assetLoader = new AssetLoader(engine, materials, EntityManager.get());
        asset = assetLoader.createAsset(direct(glb));
        if (asset == null) throw new IllegalStateException("not glTF");
        resourceLoader = new ResourceLoader(engine);
        resourceLoader.loadResources(asset);
        asset.releaseSourceData();
        RenderableManager rm = engine.getRenderableManager();
        for (int e : asset.getRenderableEntities()) {
            int i = rm.getInstance(e);
            rm.setCastShadows(i, true);
            rm.setReceiveShadows(i, true);
        }
        scene.addEntities(asset.getEntities());
        Box box = asset.getBoundingBox();
        float[] c = box.getCenter(), h = box.getHalfExtent();
        System.arraycopy(c, 0, center, 0, 3);
        System.arraycopy(h, 0, half, 0, 3);
        radius = Math.max(1e-9, Math.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2]));
        floor();
        loadedAt = SystemClock.elapsedRealtime();

        ui = new UiHelper(UiHelper.ContextErrorPolicy.DONT_CHECK);
        ui.setRenderCallback(this);
        ui.attachTo(surface);
        displayHelper = new DisplayHelper(this);
    }

    /** A floor under the model (at its lowest z) that shows only the shadows on it (app/filament/floor.mat). */
    private void floor() throws Exception {
        byte[] m;
        try (InputStream in = getAssets().open("filament/floor.filamat")) {
            m = read(in, 1 << 20);
        }
        floorMat = new Material.Builder().payload(direct(m), m.length).build(engine);
        floorMi = floorMat.createInstance();
        floorMi.setParameter("color", 0f, 0f, 0f, 0.42f);
        double s = radius * 4, z = center[2] - half[2] - radius * 1e-4;
        float x0 = (float) (center[0] - s), x1 = (float) (center[0] + s), y0 = (float) (center[1] - s), y1 = (float) (center[1] + s);
        float[] p = { x0, y0, (float) z, x1, y0, (float) z, x0, y1, (float) z, x1, y1, (float) z };
        floorVb = new VertexBuffer.Builder().vertexCount(4).bufferCount(1)
                .attribute(VertexBuffer.VertexAttribute.POSITION, 0, VertexBuffer.AttributeType.FLOAT3, 0, 12).build(engine);
        FloatBuffer fb = ByteBuffer.allocateDirect(p.length * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
        fb.put(p).flip();
        floorVb.setBufferAt(engine, 0, fb);
        floorIb = new IndexBuffer.Builder().indexCount(6).bufferType(IndexBuffer.Builder.IndexType.USHORT).build(engine);
        ShortBuffer ib = ByteBuffer.allocateDirect(12).order(ByteOrder.nativeOrder()).asShortBuffer();
        ib.put(new short[] { 0, 1, 2, 2, 1, 3 }).flip();
        floorIb.setBuffer(engine, ib);
        floor = EntityManager.get().create();
        new RenderableManager.Builder(1).boundingBox(new Box(center[0], center[1], (float) z, (float) s, (float) s, (float) (radius * 1e-3)))
                .geometry(0, RenderableManager.PrimitiveType.TRIANGLES, floorVb, floorIb).material(0, floorMi)
                .castShadows(false).receiveShadows(true).build(engine, floor);
        scene.addEntity(floor);
    }

    private void placeCamera(int w, int h) {
        double fov = 40, aspect = h > 0 ? (double) w / h : 1;
        // (the whole box in view at zoom 1, whichever side of the screen is shorter)
        double vfov = Math.toRadians(fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect), f = Math.min(vfov, hfov);
        dist = radius / Math.sin(f / 2) * 1.08 / zoom;
        camera.setProjection(fov, aspect, Math.max(dist * 1e-3, dist - radius * 3), dist + radius * 6, Camera.Fov.VERTICAL);
        double cp = Math.cos(pitch);
        double ex = center[0] + dist * cp * Math.cos(yaw), ey = center[1] + dist * cp * Math.sin(yaw), ez = center[2] + dist * Math.sin(pitch);
        camera.lookAt(ex, ey, ez, center[0], center[1], center[2], 0, 0, 1);
    }

    private int vw, vh;

    @SuppressWarnings("ClickableViewAccessibility")
    private void touch() {
        ScaleGestureDetector scale = new ScaleGestureDetector(this, new ScaleGestureDetector.SimpleOnScaleGestureListener() {
            @Override
            public boolean onScale(ScaleGestureDetector d) {
                zoom = Math.max(0.2, Math.min(20, zoom * d.getScaleFactor()));
                return true;
            }
        });
        GestureDetector gest = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            @Override
            public boolean onScroll(MotionEvent e1, MotionEvent e2, float dx, float dy) {
                if (e2.getPointerCount() > 1) return false;
                float k = (float) (Math.PI / Math.max(1, Math.min(vw, vh)));
                yaw += dx * k;
                pitch = Math.max(-1.5, Math.min(1.5, pitch - dy * k));
                return true;
            }

            @Override
            public boolean onDoubleTap(MotionEvent e) {
                zoom = 1;
                yaw = -0.6;
                pitch = 0.45;
                return true;
            }
        });
        surface.setOnTouchListener((v, e) -> {
            scale.onTouchEvent(e);
            gest.onTouchEvent(e);
            return true;
        });
    }

    // ---- the frames
    @Override
    public void doFrame(long frameTimeNanos) {
        if (!running) return;
        Choreographer.getInstance().postFrameCallback(this);
        if (swap == null || !ui.isReadyToRender()) return;
        placeCamera(vw, vh);
        if (!renderer.beginFrame(swap, frameTimeNanos)) return;
        renderer.render(view);
        renderer.endFrame();
        long now = SystemClock.elapsedRealtime();
        if (!shown) {
            shown = true;
            shownAt = now;
            fpsFrom = now;
        }
        fpsFrames++;
        if (now - fpsFrom >= 1000) {
            fps = fpsFrames * 1000.0 / (now - fpsFrom);
            fpsFrom = now;
            fpsFrames = 0;
            if (showFps) tech.setText(techText());
        }
    }

    /** The label at the bottom right: "Filament 1.82.0 · Vulkan", with " · 60 fps · 412 ms" (the time it took to open) when asked for. */
    private String techText() {
        String s = VERSION + " · " + backendName();
        if (showFps && fps >= 0) s += String.format(Locale.ROOT, " · %.0f fps · %d ms", fps, shownAt - t0);
        return s;
    }

    /** A size with 6 significant digits, no zeros at the end, the page's decimal sign. */
    private String num(double x) {
        if (!(Math.abs(x) < Double.MAX_VALUE)) return "?";
        BigDecimal b = new BigDecimal(x).round(new MathContext(6)).stripTrailingZeros();
        double a = Math.abs(x);
        String s = a == 0 || (a >= 1e-4 && a < 1e9) ? b.toPlainString() : b.toString();
        return dec == ',' ? s.replace('.', ',') : s;
    }

    private void showInfo() {
        String size = num(2.0 * half[0]) + " × " + num(2.0 * half[1]) + " × " + num(2.0 * half[2]) + (unit.isEmpty() ? "" : " " + unit);
        info.setText((title.isEmpty() ? "" : title + "\n") + size + "\n" + t("hint"));
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (engine == null || ended) return;
        running = true;
        displayHelper.attach(renderer, display());
        Choreographer.getInstance().postFrameCallback(this);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (running && displayHelper != null) displayHelper.detach();
        running = false;
        Choreographer.getInstance().removeFrameCallback(this);
    }

    @SuppressWarnings("deprecation") // (the display of Android 7 to 10)
    private Display display() {
        return Build.VERSION.SDK_INT >= 30 ? getDisplay() : getWindowManager().getDefaultDisplay();
    }

    @Override
    public void onNativeWindowChanged(Surface s) {
        if (swap != null) engine.destroySwapChain(swap);
        swap = engine.createSwapChain(s, ui.getSwapChainFlags());
    }

    @Override
    public void onDetachedFromSurface() {
        if (swap == null) return;
        engine.destroySwapChain(swap);
        engine.flushAndWait();
        swap = null;
    }

    @Override
    public void onResized(int w, int h) {
        vw = w;
        vh = h;
        view.setViewport(new Viewport(0, 0, w, h));
    }

    @Override
    @SuppressWarnings("deprecation") // (the back button of Android 12 and earlier)
    public void onBackPressed() {
        end(null);
    }

    /** Back to the page with what was drawn (or an error): the box, what drew it, the times, the frames per second. */
    private void end(String error) {
        if (ended) return;
        ended = true;
        JSONObject o = new JSONObject();
        try {
            if (error != null) {
                o.put("error", error);
                if ("failed".equals(error)) Toast.makeText(this, t("failed"), Toast.LENGTH_SHORT).show();
            } else {
                JSONArray b = new JSONArray();
                for (int k = 0; k < 3; k++) {
                    b.put((double) center[k] - half[k]);
                    b.put((double) center[k] + half[k]);
                }
                o.put("box", b);
                o.put("center", new JSONArray().put(center[0]).put(center[1]).put(center[2]));
                o.put("half", new JSONArray().put(half[0]).put(half[1]).put(half[2]));
                o.put("loadMs", loadedAt - t0);
                o.put("openMs", shown ? shownAt - t0 : -1);
                o.put("fps", fps >= 0 ? Math.round(fps) : -1);
            }
            // ((D-021, D-027) what drew it: "vulkan" or "opengl", and why not Vulkan when it was asked for
            if (engine != null) o.put("backend", vulkan() ? "vulkan" : "opengl");
            o.put("vulkan", wantVulkan);
            if (!vulkanWhy.isEmpty()) o.put("vulkanWhy", vulkanWhy);
        } catch (JSONException e) {
            // (cannot happen)
        }
        setResult(RESULT_OK, new Intent().putExtra(EXTRA_RESULT, o.toString()));
        finish();
    }

    @Override
    protected void onDestroy() {
        running = false;
        Choreographer.getInstance().removeFrameCallback(this);
        if (ui != null) ui.detach();
        if (engine != null) {
            if (asset != null) {
                if (scene != null) scene.removeEntities(asset.getEntities());
                assetLoader.destroyAsset(asset);
            }
            if (resourceLoader != null) resourceLoader.destroy();
            if (assetLoader != null) assetLoader.destroy();
            if (materials != null) {
                materials.destroyMaterials();
                materials.destroy();
            }
            if (floor != 0) {
                engine.getRenderableManager().destroy(floor);
                EntityManager.get().destroy(floor);
            }
            if (floorMi != null) engine.destroyMaterialInstance(floorMi);
            if (floorMat != null) engine.destroyMaterial(floorMat);
            if (floorVb != null) engine.destroyVertexBuffer(floorVb);
            if (floorIb != null) engine.destroyIndexBuffer(floorIb);
            if (sun != 0) {
                engine.getLightManager().destroy(sun);
                EntityManager.get().destroy(sun);
            }
            if (ibl != null) engine.destroyIndirectLight(ibl);
            if (skybox != null) engine.destroySkybox(skybox);
            // (some may be missing when the viewer could not start)
            if (renderer != null) engine.destroyRenderer(renderer);
            if (view != null) engine.destroyView(view);
            if (scene != null) engine.destroyScene(scene);
            if (cameraEntity != 0) {
                engine.destroyCameraComponent(cameraEntity);
                EntityManager.get().destroy(cameraEntity);
            }
            engine.destroy();
            engine = null;
        }
        super.onDestroy();
    }
}
