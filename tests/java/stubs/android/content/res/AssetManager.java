package android.content.res;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
/** A stand-in: the files of the folder "assets" of the test. */
public class AssetManager {
    private final File dir;
    public AssetManager(File dir) { this.dir = dir; }
    public InputStream open(String name) throws IOException { return new FileInputStream(new File(dir, name)); }
}
