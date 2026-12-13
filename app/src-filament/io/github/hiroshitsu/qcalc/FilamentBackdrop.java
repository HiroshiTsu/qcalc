package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.opengl.EGL14;
import android.opengl.EGLConfig;
import android.opengl.EGLContext;
import android.opengl.EGLDisplay;
import android.opengl.EGLSurface;
import android.opengl.GLES11Ext;
import android.opengl.GLES20;
import android.os.Build;
import android.view.Choreographer;
import android.view.Display;
import android.view.Surface;
import android.view.SurfaceView;
import android.view.View;

import com.google.android.filament.Box;
import com.google.android.filament.Camera;
import com.google.android.filament.Engine;
import com.google.android.filament.EntityManager;
import com.google.android.filament.Filament;
import com.google.android.filament.IndexBuffer;
import com.google.android.filament.Material;
import com.google.android.filament.MaterialInstance;
import com.google.android.filament.RenderableManager;
import com.google.android.filament.Renderer;
import com.google.android.filament.Scene;
import com.google.android.filament.SwapChain;
import com.google.android.filament.Texture;
import com.google.android.filament.TextureSampler;
import com.google.android.filament.VertexBuffer;
import com.google.android.filament.Viewport;
import com.google.android.filament.android.DisplayHelper;
import com.google.android.filament.android.UiHelper;
import com.google.ar.core.Coordinates2d;
import com.google.ar.core.Frame;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.nio.ShortBuffer;

/**
 * (spike/ar-filament, PoC-5) The camera's picture behind the AR screen, drawn by Filament 1.81.2 (OpenGL ES 3 backend) instead of
 * GLSurfaceView with OpenGL ES 2.0. As Sceneform did: an EGL context of this app made current on the main thread holds ARCore's
 * external texture (Session.setCameraTextureName, filled by Session.update on this thread); Filament's own context shares it
 * (Engine.Builder.sharedContext) and draws it with the material app/filament/camera.mat (assets/filament/camera.filamat) over
 * the whole screen, the corners from Frame.transformCoordinates2d as in the OpenGL ES 2.0 version. The frames are driven by
 * Choreographer. When any of this cannot start (no OpenGL ES 3, Filament's library or material missing) create() gives null and
 * the AR screen draws with OpenGL ES 2.0 as before, so no phone loses AR measuring.
 */
final class FilamentBackdrop implements Backdrop, UiHelper.RendererCallback, Choreographer.FrameCallback {
    private static final int EGL_OPENGL_ES3_BIT_KHR = 0x40;
    private static final float[] QUAD = { -1, -1, 1, -1, -1, 1, 1, 1 };

    private Host host;
    private Activity activity;
    private DisplayHelper displayHelper;
    private EGLDisplay dpy = EGL14.EGL_NO_DISPLAY;
    private EGLContext ctx = EGL14.EGL_NO_CONTEXT;
    private EGLSurface pbuf = EGL14.EGL_NO_SURFACE;
    private int tex;

    private Engine engine;
    private Renderer renderer;
    private Scene scene;
    private com.google.android.filament.View view;
    private Camera camera;
    private int cameraEntity, quadEntity;
    private Material material;
    private MaterialInstance mi;
    private Texture camTex;
    private VertexBuffer vb;
    private IndexBuffer ib;
    private SwapChain swap;
    private UiHelper ui;
    private boolean running;
    private final float[] quadTex = new float[8];

    @Override
    public View create(Activity a, Host h) {
        host = h;
        activity = a;
        byte[] mat;
        try (InputStream in = a.getAssets().open("filament/camera.filamat")) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] b = new byte[16384];
            for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
            mat = out.toByteArray();
        } catch (Exception e) {
            return null;
        }
        try {
            Filament.init();
            if (!makeContext()) {
                destroy();
                return null;
            }
            int[] t = new int[1];
            GLES20.glGenTextures(1, t, 0);
            tex = t[0];
            GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, tex);
            GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
            GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
            GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
            GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
            if (tex == 0) {
                destroy();
                return null;
            }

            engine = new Engine.Builder().backend(Engine.Backend.OPENGL).sharedContext(ctx).build();
            ByteBuffer mb = ByteBuffer.allocateDirect(mat.length).order(ByteOrder.nativeOrder());
            mb.put(mat).flip();
            material = new Material.Builder().payload(mb, mb.remaining()).build(engine);
            mi = material.createInstance();
            camTex = new Texture.Builder().sampler(Texture.Sampler.SAMPLER_EXTERNAL).format(Texture.InternalFormat.RGB8)
                    .importTexture(tex).build(engine);
            mi.setParameter("cameraTexture", camTex, new TextureSampler(TextureSampler.MinFilter.LINEAR,
                    TextureSampler.MagFilter.LINEAR, TextureSampler.WrapMode.CLAMP_TO_EDGE));

            vb = new VertexBuffer.Builder().vertexCount(4).bufferCount(2)
                    .attribute(VertexBuffer.VertexAttribute.POSITION, 0, VertexBuffer.AttributeType.FLOAT2, 0, 8)
                    .attribute(VertexBuffer.VertexAttribute.UV0, 1, VertexBuffer.AttributeType.FLOAT2, 0, 8)
                    .build(engine);
            vb.setBufferAt(engine, 0, floats(QUAD));
            vb.setBufferAt(engine, 1, floats(new float[] { 0, 1, 1, 1, 0, 0, 1, 0 }));
            ib = new IndexBuffer.Builder().indexCount(6).bufferType(IndexBuffer.Builder.IndexType.USHORT).build(engine);
            ShortBuffer idx = ByteBuffer.allocateDirect(12).order(ByteOrder.nativeOrder()).asShortBuffer();
            idx.put(new short[] { 0, 1, 2, 2, 1, 3 }).flip();
            ib.setBuffer(engine, idx);

            EntityManager em = EntityManager.get();
            quadEntity = em.create();
            new RenderableManager.Builder(1).boundingBox(new Box(0, 0, 0, 1, 1, 1))
                    .geometry(0, RenderableManager.PrimitiveType.TRIANGLES, vb, ib).material(0, mi)
                    .culling(false).castShadows(false).receiveShadows(false).build(engine, quadEntity);
            scene = engine.createScene();
            scene.addEntity(quadEntity);
            cameraEntity = em.create();
            camera = engine.createCamera(cameraEntity);
            view = engine.createView();
            view.setScene(scene);
            view.setCamera(camera);
            view.setPostProcessingEnabled(false);
            view.setShadowingEnabled(false);
            renderer = engine.createRenderer();
            Renderer.ClearOptions co = new Renderer.ClearOptions();
            co.clear = true;
            co.setClearColor(0, 0, 0, 1);
            renderer.setClearOptions(co);
        } catch (Throwable e) {
            // (no OpenGL ES 3, a library or the material missing or of another version)
            destroy();
            return null;
        }
        SurfaceView sv = new SurfaceView(a);
        ui = new UiHelper(UiHelper.ContextErrorPolicy.DONT_CHECK);
        ui.setRenderCallback(this);
        ui.attachTo(sv);
        // (the display's refresh rate and timing given to Filament, which paces its frames with them)
        displayHelper = new DisplayHelper(a);
        return sv;
    }

    private boolean makeContext() {
        dpy = EGL14.eglGetDisplay(EGL14.EGL_DEFAULT_DISPLAY);
        int[] v = new int[2];
        if (dpy == EGL14.EGL_NO_DISPLAY || !EGL14.eglInitialize(dpy, v, 0, v, 1)) return false;
        int[] want = { EGL14.EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT_KHR, EGL14.EGL_SURFACE_TYPE, EGL14.EGL_PBUFFER_BIT, EGL14.EGL_NONE };
        EGLConfig[] cfg = new EGLConfig[1];
        int[] n = new int[1];
        if (!EGL14.eglChooseConfig(dpy, want, 0, cfg, 0, 1, n, 0) || n[0] < 1) return false;
        ctx = EGL14.eglCreateContext(dpy, cfg[0], EGL14.EGL_NO_CONTEXT, new int[] { EGL14.EGL_CONTEXT_CLIENT_VERSION, 3, EGL14.EGL_NONE }, 0);
        if (ctx == null || ctx == EGL14.EGL_NO_CONTEXT) return false;
        pbuf = EGL14.eglCreatePbufferSurface(dpy, cfg[0], new int[] { EGL14.EGL_WIDTH, 1, EGL14.EGL_HEIGHT, 1, EGL14.EGL_NONE }, 0);
        if (pbuf == null || pbuf == EGL14.EGL_NO_SURFACE) return false;
        return EGL14.eglMakeCurrent(dpy, pbuf, pbuf, ctx);
    }

    private static FloatBuffer floats(float[] f) {
        FloatBuffer b = ByteBuffer.allocateDirect(f.length * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
        b.put(f).flip();
        return b;
    }

    @Override
    public int cameraTexture() {
        return tex;
    }

    @Override
    public boolean makeCurrent() {
        if (ctx == EGL14.EGL_NO_CONTEXT) return false;
        return EGL14.eglGetCurrentContext().equals(ctx) || EGL14.eglMakeCurrent(dpy, pbuf, pbuf, ctx);
    }

    @Override
    public boolean draw(Frame frame, long frameTimeNanos) {
        if (frame.hasDisplayGeometryChanged()) {
            frame.transformCoordinates2d(Coordinates2d.OPENGL_NORMALIZED_DEVICE_COORDINATES, QUAD, Coordinates2d.TEXTURE_NORMALIZED, quadTex);
            // (a new buffer each time: Filament reads it later, on its own thread)
            vb.setBufferAt(engine, 1, floats(quadTex));
        }
        if (frame.getTimestamp() == 0 || swap == null || !ui.isReadyToRender()) return false; // (no picture from the camera yet)
        // (ARCore put the new picture into the texture in this context: sent on before Filament's context reads it)
        GLES20.glFlush();
        if (!renderer.beginFrame(swap, frameTimeNanos)) return false;
        renderer.render(view);
        renderer.endFrame();
        return true;
    }

    @Override
    public void doFrame(long frameTimeNanos) {
        if (!running) return;
        Choreographer.getInstance().postFrameCallback(this);
        host.onFrame(frameTimeNanos);
    }

    @Override
    public void resume() {
        if (running || engine == null) return;
        running = true;
        displayHelper.attach(renderer, display());
        Choreographer.getInstance().postFrameCallback(this);
    }

    @Override
    public void pause() {
        if (displayHelper != null && running) displayHelper.detach();
        running = false;
        Choreographer.getInstance().removeFrameCallback(this);
    }

    @SuppressWarnings("deprecation") // (the display of Android 7 to 10)
    private Display display() {
        return Build.VERSION.SDK_INT >= 30 ? activity.getDisplay() : activity.getWindowManager().getDefaultDisplay();
    }

    // ---- the surface (UiHelper, on the main thread)
    @Override
    public void onNativeWindowChanged(Surface surface) {
        if (engine == null) return;
        if (swap != null) engine.destroySwapChain(swap);
        swap = engine.createSwapChain(surface, ui.getSwapChainFlags());
    }

    @Override
    public void onDetachedFromSurface() {
        if (engine == null || swap == null) return;
        engine.destroySwapChain(swap);
        // (the surface goes away after this returns: Filament must be done with it)
        engine.flushAndWait();
        swap = null;
    }

    @Override
    public void onResized(int w, int h) {
        if (view != null) view.setViewport(new Viewport(0, 0, w, h));
        if (host != null) host.onSize(w, h);
    }

    @Override
    public void destroy() {
        pause();
        if (ui != null) {
            ui.detach();
            ui = null;
        }
        if (engine != null) {
            if (renderer != null) engine.destroyRenderer(renderer);
            if (view != null) engine.destroyView(view);
            if (scene != null) engine.destroyScene(scene);
            if (quadEntity != 0) {
                engine.getRenderableManager().destroy(quadEntity);
                EntityManager.get().destroy(quadEntity);
            }
            if (mi != null) engine.destroyMaterialInstance(mi);
            if (material != null) engine.destroyMaterial(material);
            if (camTex != null) engine.destroyTexture(camTex);
            if (vb != null) engine.destroyVertexBuffer(vb);
            if (ib != null) engine.destroyIndexBuffer(ib);
            if (cameraEntity != 0) {
                engine.destroyCameraComponent(cameraEntity);
                EntityManager.get().destroy(cameraEntity);
            }
            engine.destroy();
            engine = null;
        }
        if (ctx != EGL14.EGL_NO_CONTEXT) {
            if (makeCurrent() && tex != 0) GLES20.glDeleteTextures(1, new int[] { tex }, 0);
            EGL14.eglMakeCurrent(dpy, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_SURFACE, EGL14.EGL_NO_CONTEXT);
            if (pbuf != EGL14.EGL_NO_SURFACE) EGL14.eglDestroySurface(dpy, pbuf);
            EGL14.eglDestroyContext(dpy, ctx);
        } else if (pbuf != EGL14.EGL_NO_SURFACE) {
            EGL14.eglDestroySurface(dpy, pbuf);
        }
        ctx = EGL14.EGL_NO_CONTEXT;
        pbuf = EGL14.EGL_NO_SURFACE;
        tex = 0;
    }

    @Override
    public String label() {
        return "Filament 1.81.2 (OpenGL ES)";
    }
}
