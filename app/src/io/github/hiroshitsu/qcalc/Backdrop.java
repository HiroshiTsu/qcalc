package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.view.View;

/**
 * (2.1.0, feature/ar-filament, D-026) What draws the camera's picture behind the AR screen's marks, when it is not GLSurfaceView with
 * OpenGL ES 2.0: Filament (app/src-filament/…/FilamentBackdrop.java, in the builds that have Filament: Gradle always, build-apk.sh and
 * build-aab.sh with FILAMENT_AAR), reached by its name. Neither ARCore's nor Filament's types appear here, so that app/src builds
 * without them. Everything is called on the main thread, where ARCore's frames then run too (as Sceneform did). The points, the
 * values and the marks are the same either way (ArMeasureActivity.measure, ArGeom, the 2D overlay).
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

    /** The corners of the camera's picture on the screen (ARCore's texture coordinates of the 4 corners, as transformCoordinates2d gives). */
    void setCorners(float[] uv);

    /** The frame drawn (picture: the camera has given one); false when nothing was drawn (no surface yet, or the GPU still busy). */
    boolean draw(boolean picture, long frameTimeNanos);

    void resume();

    void pause();

    void destroy();

    /** What draws, for the corner of the screen and the list "Technologies in use": "Filament 1.82.0 · OpenGL ES". */
    String label();
}
