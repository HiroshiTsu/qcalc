package android.app;
public class Activity {
    public boolean isFinishing() { return false; }
    public void runOnUiThread(Runnable r) { r.run(); }
}
