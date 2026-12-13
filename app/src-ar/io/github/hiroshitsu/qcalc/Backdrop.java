package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.view.View;

import com.google.ar.core.Frame;

/**
 * (spike/ar-filament, PoC-5) Another way of drawing the camera's picture behind the AR screen's marks: Filament
 * (app/src-filament/…/FilamentBackdrop.java, built in only with FILAMENT_DIR, so loaded by its name). Everything is called on the
 * main thread, where ARCore's frames then run too (as Sceneform did). Without it, or when it cannot start on the phone, the AR
 * screen draws with OpenGL ES 2.0 on GLSurfaceView's thread as before. The points, the values and the marks are the same either way
 * (ArMeasureActivity.measure, ArGeom, the 2D overlay).
 */
interface Backdrop {
    String CLASS = "io.github.hiroshitsu.qcalc.FilamentBackdrop";

    interface Host {
        /** A frame of the display (Choreographer): ARCore's next frame, its picture drawn with draw(), the points and the marks. */
        void onFrame(long frameTimeNanos);

        /** The size of the picture in pixels (at first, and when it changes). */
        void onSize(int w, int h);
    }

    /** The view to put behind the marks, or null when it cannot be used on this phone. */
    View create(Activity a, Host host);

    /** The GL name of the external texture that ARCore fills (Session.setCameraTextureName). */
    int cameraTexture();

    /** The EGL context of that texture current on this thread (ARCore's update fills the texture in it); false when it is gone. */
    boolean makeCurrent();

    /** The frame's picture drawn; false when nothing was drawn (no picture yet, no surface, or the GPU still busy). */
    boolean draw(Frame frame, long frameTimeNanos);

    void resume();

    void pause();

    void destroy();

    /** What draws, for the top of the screen (with the frames per second). */
    String label();
}
