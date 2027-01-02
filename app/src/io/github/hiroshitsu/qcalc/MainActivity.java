package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.app.LocaleManager;
import android.content.ClipData;
import android.content.ClipDescription;
import android.content.ClipboardManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.Manifest;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.content.res.Resources;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.Icon;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.LocaleList;
import android.os.Looper;
import android.os.StrictMode;
import android.os.SystemClock;
import android.provider.Settings;
import android.print.PrintManager;
import android.telephony.TelephonyManager;
import android.util.Base64;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

public class MainActivity extends Activity {

    private static final String TAG = "QCalc";
    private static final String START_PAGE = "file:///android_asset/index.html";
    private static final int REQUEST_SAVE = 1;
    /** Android's file picker for "Open a file" in the calculation notes (1.15.0, NotesImport). */
    private static final int REQUEST_OPEN = 2;
    /** (1.21.0) Android's file picker for "Read data…" in More settings: a data file of QCalc (NotesImport.readBackup). */
    private static final int REQUEST_OPEN_BACKUP = 3;
    /** (2.0.0, group 4) Android's file picker for "Open a file…" of the CAD tool: a drawing or a model (CadImport). */
    private static final int REQUEST_OPEN_CAD = 4;
    /** (2.0.0, item 33) The AR screen (ArMeasureActivity), and the camera permission asked for it first (only when measuring starts). */
    private static final int REQUEST_AR = 5;
    private static final int REQUEST_CAMERA = 6;
    /** ((2.1.0, feature/filament-viewer, D-027) the realistic view of a model of the 3D view (RealViewActivity, Filament and gltfio) */
    private static final int REQUEST_REAL = 7;
    /** File names the page may suggest for a saved file (QCalc-history-20261112.csv). */
    private static final Pattern FILE_NAME = Pattern.compile("[A-Za-z0-9][A-Za-z0-9._-]{0,99}");
    private static final int MAX_SAVE = 16 * 1024 * 1024;
    /**
     * (2.0.0, item 33) What the page asked the AR screen for, kept while the camera permission is asked ((the review of 12-07 14:38, 2)
     * also when the activity is made again meanwhile: onSaveInstanceState).
     */
    private String arSetup;
    /** (2.0.0, the review of 12-07 14:38, 2) Whether the phone's dark theme was on when it was last looked at (onConfigurationChanged). */
    private boolean configNight;
    /** The largest page the page may give to be printed (1.18.0, ⑤: 10 practice problems and their answers are about 5 KB). */
    private static final int MAX_PRINT = 512 * 1024;

    /** When the page's renderer last went away (to stop a crash loop). */
    private static long lastRendererGone;
    /** (2.3.2) How many times the renderer was gone, each within 15 s of the one before; and whether the page has still to be told of the last (rendererGone). */
    private static int timesGone;
    private static volatile boolean tellGone;

    private WebView web;
    /** Holds the page (or a message). On Android 15 and later it is kept clear of the system bars. */
    private FrameLayout content;
    /** Colours the status bar area on Android 15 and later, where the bars are see-through. */
    private View statusScrim;
    private volatile boolean destroyed;
    private boolean backPending;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Engine.EventListener events = new Engine.EventListener() {
        @Override
        public void onEvent(String json) {
            sendEvent(json);
        }
    };
    /** QCalc Pro (the purchase in Google Play, see Pro.java). */
    private Pro pro;
    /** Google Play's in-app review sheet (only in the build for Google Play, see Review.java). */
    private final Review review = new Review();
    /** The text of a file being saved, while the system's file picker is open. */
    private String pendingSave;
    /** (1.18.0, ⑤) The page being printed: kept until the next printing, as the PrintManager reads it while its dialog is open. */
    private WebView printView;
    /**
     * (1.17.1, the review of 11-29, L1, there since 1.12.0) The same text kept in the cache: when the system made the activity again while
     * the picker was open (little memory, "Don't keep activities"), pendingSave was gone, the picker had made an empty file, and "Could
     * not save the file" was shown. The text is read back from there, and the file is written. (2.3.1, WA-5) Each save by a number of its
     * own (KeptSaves), which goes with the activity (onSaveInstanceState): the text of another save is never taken for it.
     */
    private String saveId;
    private static KeptSaves saves;
    private static final String NOT_SAVED = "{\"event\":\"saved\",\"ok\":false,\"error\":\"Could not save the file\"}";
    private static final String NOT_SHARED = "{\"event\":\"shared\",\"ok\":false,\"error\":\"Could not share the image\"}";
    /** The page's setting "Light or dark": "system" (the phone's setting), "light" or "dark". */
    private volatile String appearance = "system";
    /**
     * (1.19.0) The colours of the system bars of a theme of the page (the top and the bottom of its background), or 0 for the
     * standard look (then the colours of "Light or dark" below). The page tells them (setBarColors); they are kept for the next
     * start (StateStore "qalc.barcolors"), so that the window has them from its first frame.
     */
    private volatile int skinStatus = 0, skinNav = 0;
    /** The view behind the page; its colour shows behind the navigation bar. */
    private FrameLayout root;
    /** The language of the app (see Lang), once the page has asked for it (QalcNative.startLang). */
    private volatile String appLang;
    /** The languages of the app's configuration when they were last looked at (onConfigurationChanged). */
    private String configLocales;
    /** When onCreate began (SystemClock.elapsedRealtime), for the times of the start in the log. */
    private long createdAt;
    /** (2.3.2, item 46) The steps of the start, in ms after onCreate: the WebView made, the page asked for, the page begun (startTimes). */
    private volatile long webAt, loadAt, pageAt;
    /**
     * What waits until the page is ready to be told (pageReady): the place the widget, a shortcut or the tile asked for (QuickText; 1.12.0),
     * and text or a file shared to QCalc (the "import" event of NotesImport, 1.15.0) or (1.17.0, the ECC review of 1.16.5) sent back by the
     * file pickers: when the system made the activity again while the picker was open (little memory, "Don't keep activities"), the result
     * came right after onCreate, before the page was loaded, and was lost. (2.2.1, JV-4) Also while the page is loaded again.
     */
    private PageQueue waiting = new PageQueue();
    /** That of the activity before this one while it is made again (NG-8). */
    private static PageQueue left;
    /** How long a page loaded again is waited for (PageQueue.waited), in ms. */
    private static final long PAGE_WAIT_MS = 15000;
    private final Runnable pageWaited = new Runnable() {
        @Override
        public void run() {
            waiting.waited(page());
        }
    };

    /** The page as PageQueue tells it, null when there is none (UI thread). */
    private PageQueue.Page page() {
        return web == null ? null : new PageQueue.Page() {
            @Override
            public void open(String target) {
                openPlace(target);
            }

            @Override
            public void event(String json) {
                sendEvent(json);
            }
        };
    }

    // ((2.0.1, fix/state-generation) the file of a saved value could not be written (StateStore, on its thread): the page is told, and
    // says that it was not saved when its copy in localStorage failed too)
    private final StateStore.FailureListener stateFailures = new StateStore.FailureListener() {
        @Override
        public void failed(String name, long generation) {
            sendEvent("{\"event\":\"statefail\",\"name\":" + JSONObject.quote(name) + ",\"gen\":" + generation + "}");
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        createdAt = SystemClock.elapsedRealtime();
        if (getPackageName().endsWith(".debug")) strictMode();
        super.onCreate(savedInstanceState);
        StateStore.setFailureListener(stateFailures);
        if (Build.VERSION.SDK_INT >= 24) {
            Log.i(TAG, "startup: onCreate " + (createdAt - android.os.Process.getStartElapsedRealtime()) + " ms after the process started");
        }
        appearance = savedAppearance();
        loadBarColors(StateStore.value(this, "qalc.barcolors"));
        // (NG-8: what waited for the page of the activity before this one, made again)
        if (left != null) {
            waiting = left;
            left = null;
            waiting.next();
        }
        // opened from the widget, a shortcut of the icon or the tile; not when the system makes the
        // activity again or it is opened from the list of recent apps (the same intent once more)
        if (savedInstanceState == null && (getIntent().getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) {
            waiting.place(Quick.targetOf(getIntent()), null);
            if (NotesImport.isShare(getIntent())) takeShare(getIntent());
        }
        configLocales = getResources().getConfiguration().getLocales().toLanguageTags();
        configNight = isSystemDark();
        if (savedInstanceState != null) arSetup = savedInstanceState.getString("arSetup");
        if (savedInstanceState != null) saveId = savedInstanceState.getString("saveId");
        sweepSaves();
        // first: on its first start a build with billing looks for the data of older versions
        pro = new Pro(this, new Pro.Listener() {
            @Override
            public void changed(String eventJson) {
                sendEvent(eventJson);
            }
        });
        pro.start();
        Engine.get(this).warmUp();
        setUpWindow();
        try {
            web = new WebView(this);
        } catch (RuntimeException e) {
            // the system WebView is missing, disabled or being updated
            Log.e(TAG, "WebView", e);
            showMessage(tr("QCalc needs Android System WebView, which is not available. "
                    + "Update it in the Play Store or turn it on in the Settings app, then open QCalc again.",
                    "画面の表示に必要な「Android System WebView」を利用できません。"
                    + "Play ストアで更新するか、設定アプリで有効にしてから、もう一度開いてください。",
                    "QCalc necesita Android System WebView, que no está disponible. "
                    + "Actualízalo en Play Store o actívalo en la app Ajustes, y vuelve a abrir QCalc.",
                    "QCalc braucht Android System WebView, das nicht verfügbar ist. "
                    + "Aktualisiere es im Play Store oder aktiviere es in der App Einstellungen und öffne QCalc dann erneut.",
                    "QCalc a besoin d’Android System WebView, qui n’est pas disponible. "
                    + "Mettez-le à jour dans le Play Store ou activez-le dans l’app Paramètres, puis rouvrez QCalc.",
                    "화면 표시에 필요한 ‘Android System WebView’를 쓸 수 없습니다. "
                    + "Play 스토어에서 업데이트하거나 설정 앱에서 사용 설정한 뒤 QCalc를 다시 여세요.",
                    "QCalc 需要 Android System WebView，但目前無法使用。"
                    + "請在 Play 商店更新它，或在「設定」App 中啟用，然後再次開啟 QCalc。",
                    "O QCalc precisa do Android System WebView, que não está disponível. "
                    + "Atualize-o na Play Store ou ative-o no app Configurações e abra o QCalc de novo.",
                    "QCalc memerlukan Android System WebView, yang tidak tersedia. "
                    + "Perbarui di Play Store atau aktifkan di aplikasi Setelan, lalu buka QCalc lagi.",
                    "QCalc ha bisogno di Android System WebView, che non è disponibile. "
                    + "Aggiornalo dal Play Store o attivalo nell’app Impostazioni, poi riapri QCalc."));
            return;
        }
        webAt = SystemClock.elapsedRealtime() - createdAt;
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setBackgroundColor(backgroundColor());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                if (view == web && pageAt == 0) pageAt = SystemClock.elapsedRealtime() - createdAt;
                if (view != web || !waiting.started()) return;
                ui.removeCallbacks(pageWaited);
                ui.postDelayed(pageWaited, PAGE_WAIT_MS);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url.startsWith("file:///android_asset/")) return false;
                openExternal(url);
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                // The page's renderer crashed or was stopped to free memory. Without this the
                // whole app would be closed. History and the current input are saved, so start again.
                if (view != web) return true;
                web = null;
                waiting.next(); // (what comes until the next page is ready waits for it)
                ViewGroup parent = (ViewGroup) view.getParent();
                if (parent != null) parent.removeView(view);
                view.destroy();
                long now = SystemClock.elapsedRealtime();
                boolean again = lastRendererGone != 0 && now - lastRendererGone < 15000;
                lastRendererGone = now;
                timesGone = again ? timesGone + 1 : 1;
                tellGone = true;
                if (timesGone > 2) showMessage( // (the second start shows formulas as text and opens no panel: qc-gone.js)
                        tr("The screen stopped again and again. Close the app and open it again.",
                        "画面の表示が繰り返し停止しました。アプリを閉じて、もう一度開いてください。",
                        "La pantalla se detuvo una y otra vez. Cierra la app y vuelve a abrirla.",
                        "Die Anzeige ist immer wieder abgestürzt. Schließe die App und öffne sie erneut.",
                        "L’écran s’est arrêté à plusieurs reprises. Fermez l’app et rouvrez-la.",
                        "화면 표시가 계속 멈췄습니다. 앱을 닫고 다시 여세요.",
                        "畫面一再停止。請關閉 App 後再重新開啟。",
                        "A tela parou várias vezes. Feche o app e abra de novo.",
                        "Layar berhenti berulang kali. Tutup aplikasi lalu buka lagi.",
                        "La schermata si è fermata più volte. Chiudi l’app e riaprila."));
                else recreate();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                int level = m.messageLevel() == ConsoleMessage.MessageLevel.ERROR ? Log.ERROR
                        : m.messageLevel() == ConsoleMessage.MessageLevel.WARNING ? Log.WARN : Log.DEBUG;
                Log.println(level, TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
                return true;
            }
        });
        web.addJavascriptInterface(new JsApi(), "QalcNative");
        loadAt = SystemClock.elapsedRealtime() - createdAt;
        web.loadUrl(START_PAGE);
        content.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        Engine.get(this).setEventListener(events);
    }

    /**
     * Test builds only (the package name ends in .debug, as with build-apk.sh and Gradle's debug
     * build; 1.12.0): StrictMode writes to the log what the main thread reads from or writes to the
     * disk or the network, and leaked objects, without stopping anything (adb logcat -s StrictMode).
     */
    private static void strictMode() {
        StrictMode.setThreadPolicy(new StrictMode.ThreadPolicy.Builder().detectAll().penaltyLog().build());
        StrictMode.setVmPolicy(new StrictMode.VmPolicy.Builder().detectLeakedSqlLiteObjects()
                .detectLeakedClosableObjects().detectActivityLeaks().penaltyLog().build());
    }

    /**
     * The window: a root view, an area for the page, the system bar colours and the back key.
     * Apps targeting Android 15 or later are always drawn edge to edge on Android 15 and later.
     * (1.18.3, the owner's request of 2026-12-01 12:12: edge to edge on every version) The window
     * is drawn behind the system bars on older versions too (Android 7 to 14: the layout flags of the
     * system UI; edgeToEdge), with see-through bars (the theme), and the page is moved clear of the
     * status bar, the navigation bar, display cutouts and
     * the keyboard in the same way: the scrim behind the status bar and the root behind the
     * navigation bar give the bars the colours they had.
     */
    private void setUpWindow() {
        root = new FrameLayout(this);
        root.setBackgroundColor(navigationBarColor());
        statusScrim = new View(this);
        statusScrim.setBackgroundColor(statusBarColor());
        root.addView(statusScrim, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.TOP));
        content = new FrameLayout(this);
        content.setBackgroundColor(backgroundColor());
        root.addView(content, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        edgeToEdge();
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            @SuppressWarnings("deprecation")
            public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                int left, top, right, bottom;
                if (Build.VERSION.SDK_INT >= 30) {
                    Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                    Insets ime = insets.getInsets(WindowInsets.Type.ime());
                    left = bars.left; top = bars.top; right = bars.right; bottom = Math.max(bars.bottom, ime.bottom);
                } else {
                    // (Android 7 to 10: the system window insets, the keyboard in the bottom one with adjustResize;
                    // a display cutout, Android 9 and 10, lies inside the status bar in portrait)
                    left = insets.getSystemWindowInsetLeft(); top = insets.getSystemWindowInsetTop();
                    right = insets.getSystemWindowInsetRight(); bottom = insets.getSystemWindowInsetBottom();
                    if (Build.VERSION.SDK_INT >= 28 && insets.getDisplayCutout() != null) {
                        android.view.DisplayCutout cut = insets.getDisplayCutout();
                        left = Math.max(left, cut.getSafeInsetLeft()); top = Math.max(top, cut.getSafeInsetTop());
                        right = Math.max(right, cut.getSafeInsetRight()); bottom = Math.max(bottom, cut.getSafeInsetBottom());
                    }
                }
                FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) content.getLayoutParams();
                lp.setMargins(left, top, right, bottom);
                content.setLayoutParams(lp);
                FrameLayout.LayoutParams sp = (FrameLayout.LayoutParams) statusScrim.getLayoutParams();
                sp.height = top;
                statusScrim.setLayoutParams(sp);
                return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : insets.consumeSystemWindowInsets();
            }
        });
        setContentView(root);
        applySystemBarColors();
        if (Build.VERSION.SDK_INT >= 33) {
            // Android 13 and later (android:enableOnBackInvokedCallback="true" in the manifest).
            // Apps targeting Android 16 no longer get onBackPressed() there.
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, new OnBackInvokedCallback() {
                        @Override
                        public void onBackInvoked() {
                            handleBack();
                        }
                    });
        }
    }

    /**
     * The text in the language of the app (1.11.0: the language that Lang chooses, as the page has
     * it; before the page has asked, the same choice is made without keeping anything). The texts
     * are given in the order of Lang.CODES.
     */
    private String tr(String... texts) {
        String lang = appLang;
        if (lang == null) lang = chooseLang(false, false).lang;
        for (int i = 0; i < Lang.CODES.length && i < texts.length; i++) {
            if (Lang.CODES[i].equals(lang)) return texts[i];
        }
        return texts[0];
    }

    /**
     * Chooses the language of the app (see Lang) from what is saved, the language set for QCalc in
     * the system settings and the device's languages. With keep, what the choice changed is saved
     * (qalc.lang, qalc.langsys, qalc.langinit), the system setting is made to agree, and the
     * language becomes the app's (appLang).
     *
     * @param pageHad the page has history or settings of its own (in localStorage)
     */
    private synchronized Lang.Choice chooseLang(boolean pageHad, boolean keep) {
        boolean perAppSupported = Build.VERSION.SDK_INT >= 33;
        String saved = Lang.saved(StateStore.value(this, "qalc.lang"));
        String sys = Lang.saved(StateStore.value(this, "qalc.langsys"));
        boolean init = StateStore.has(this, "qalc.langinit");
        boolean had = pageHad || StateStore.has(this, "qalc.history") || StateStore.has(this, "qalc.settings");
        Lang.Choice c = Lang.choose(perAppSupported, perAppSupported ? appLocale() : null, saved, sys, init, had,
                deviceLocales());
        if (!keep) return c;
        // the record of the system setting is changed only when the system took the language
        if (c.system != null && !setAppLocale(c.system)) c.sys = sys;
        // ((2.0.1) with the next generation of each name: see StateStore.saveValue)
        if (!same(c.saved, saved)) StateStore.saveValue(this, "qalc.lang", c.saved != null ? Lang.json(c.saved) : null);
        if (!same(c.sys, sys)) StateStore.saveValue(this, "qalc.langsys", c.sys != null ? Lang.json(c.sys) : null);
        if (!init) StateStore.saveValue(this, "qalc.langinit", "1");
        appLang = c.lang;
        return c;
    }

    private static boolean same(String a, String b) {
        return a == null ? b == null : a.equals(b);
    }

    private static List<Locale> list(LocaleList l) {
        List<Locale> out = new ArrayList<Locale>();
        if (l != null) {
            for (int i = 0; i < l.size(); i++) out.add(l.get(i));
        }
        return out;
    }

    /**
     * The device's languages, the first first. On Android 13 and later they come from LocaleManager,
     * because the app's own configuration then has the language set for QCalc instead.
     */
    private List<Locale> deviceLocales() {
        if (Build.VERSION.SDK_INT >= 33) {
            try {
                LocaleManager m = getSystemService(LocaleManager.class);
                if (m != null) return list(m.getSystemLocales());
            } catch (RuntimeException e) {
                Log.w(TAG, "system locales", e);
            }
        }
        return list(Resources.getSystem().getConfiguration().getLocales());
    }

    /** The language set for QCalc in the system settings (Android 13 and later), or null for none. */
    private String appLocale() {
        if (Build.VERSION.SDK_INT < 33) return null;
        try {
            LocaleManager m = getSystemService(LocaleManager.class);
            return m != null ? Lang.first(list(m.getApplicationLocales())) : null;
        } catch (RuntimeException e) {
            Log.w(TAG, "app locales", e);
            return null;
        }
    }

    /** Sets the language for QCalc in the system settings (Android 13 and later); false if it could not be set. */
    private boolean setAppLocale(String code) {
        if (Build.VERSION.SDK_INT < 33) return false;
        try {
            LocaleManager m = getSystemService(LocaleManager.class);
            if (m == null) return false;
            if (!code.equals(Lang.first(list(m.getApplicationLocales())))) {
                m.setApplicationLocales(LocaleList.forLanguageTags(code));
            }
            return true;
        } catch (RuntimeException e) {
            Log.w(TAG, "set app locales", e);
            return false;
        }
    }

    /** Puts the language set for QCalc in the system settings back to the system default (Android 13 and later). */
    private void clearAppLocale() {
        if (Build.VERSION.SDK_INT < 33) return;
        try {
            LocaleManager m = getSystemService(LocaleManager.class);
            if (m != null && !m.getApplicationLocales().isEmpty()) m.setApplicationLocales(LocaleList.getEmptyLocaleList());
        } catch (RuntimeException e) {
            Log.w(TAG, "clear app locales", e);
        }
    }

    /**
     * The configuration changed without the activity being made again (configChanges in the
     * manifest; 1.11.0 adds locale and layoutDirection). When the languages changed (in the system
     * settings, for the device or for QCalc) and the app's language with them, the page is told,
     * and loads itself again in the new language, keeping the history and what is being typed.
     */
    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        // ((2.0.0, the review of 12-07 14:38, 2) the dark theme of the phone and the size of the screen (density) change without the activity
        // being made again, which would load the page again and lose what a tool was waiting for (a file being read, the AR screen): the
        // colours outside the page are set again and the page is told; the WebView itself follows a new density)
        boolean night = (newConfig.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        if (night != configNight) {
            configNight = night;
            applyColors();
            if (web != null) runScript("window.qalcTheme && window.qalcTheme()");
        }
        String tags = newConfig.getLocales().toLanguageTags();
        if (tags.equals(configLocales)) return;
        configLocales = tags;
        String before, now;
        synchronized (this) {
            before = appLang;
            if (before == null || web == null) return;
            now = chooseLang(false, true).lang;
        }
        if (!now.equals(before)) {
            runScript("window.qalcLanguage && window.qalcLanguage(" + JSONObject.quote(now) + ")");
        }
    }

    private void showMessage(String text) {
        TextView t = new TextView(this);
        t.setText(text);
        t.setTextSize(17);
        int pad = (int) (24 * getResources().getDisplayMetrics().density);
        t.setPadding(pad, pad, pad, pad);
        t.setTextColor(isDark() ? Color.WHITE : Color.BLACK);
        t.setBackgroundColor(backgroundColor());
        content.removeAllViews();
        content.addView(t, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    /** The back key on Android 12 and earlier (later versions use the callback in setUpWindow). */
    @Override
    public void onBackPressed() {
        handleBack();
    }

    /** Closes what is open on the page (sheet, menu, panel, keyboard mode); otherwise leaves the app. */
    private void handleBack() {
        if (web == null) {
            moveTaskToBack(true);
            return;
        }
        if (backPending) return;
        backPending = true;
        // If the page does not answer (busy), behave like the system default.
        final Runnable fallback = new Runnable() {
            @Override
            public void run() {
                if (!backPending) return;
                backPending = false;
                moveTaskToBack(true);
            }
        };
        ui.postDelayed(fallback, 800);
        web.evaluateJavascript("(window.qalcBack && window.qalcBack()) ? 1 : 0", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String handled) {
                if (!backPending) return;
                backPending = false;
                ui.removeCallbacks(fallback);
                // Like the system's default for the main screen: keep the app in memory, so the
                // current input is still there when it is opened again.
                if (!"1".equals(handled)) moveTaskToBack(true);
            }
        });
    }

    /** The app was running and is opened again (launchMode singleTask): from the widget, a shortcut or the tile. */
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (NotesImport.isShare(intent)) {
            takeShare(intent);
            return;
        }
        String target = Quick.targetOf(intent);
        if (target == null) return;
        waiting.place(target, page());
    }

    /** Text or a .txt or .csv file shared to QCalc (1.15.0): read on a background thread, then given to the page. */
    private void takeShare(final Intent intent) {
        inBackground("qalc-import", new Runnable() {
            @Override
            public void run() {
                givePageEvent(NotesImport.fromShare(MainActivity.this, intent));
            }
        }, NotesImport.error("share", "read"));
    }

    /** An event to the page now, or when it is ready (any thread). */
    private void givePageEvent(final String json) {
        ui.post(new Runnable() {
            @Override
            public void run() {
                waiting.event(json, page());
            }
        });
    }

    /** Tells the page to show a new calculation, Tools or Convert (window.qalcOpen in app.js). */
    private void openPlace(String target) {
        String t = QuickText.target(target);
        if (t != null) runScript("window.qalcOpen && window.qalcOpen('" + t + "')");
    }

    @Override
    protected void onResume() {
        super.onResume();
        opened = false; // (this screen is in front: a result comes before this)
        if (web != null) web.onResume();
        // a purchase may have been made or completed outside the app (a pending payment, a promo code)
        if (pro != null) pro.refresh();
    }

    /** (2.3.0) What another app copied can be asked about only while this window has the focus (Android 10 and later). */
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) runScript("window.qalcClip && window.qalcClip()");
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) {
            web.evaluateJavascript("window.qalcPause && window.qalcPause()", null);
            web.onPause();
        }
    }

    @Override
    protected void onDestroy() {
        destroyed = true;
        waiting.next();
        if (isChangingConfigurations()) left = waiting; // (recreate(): the next one is made right after this)
        StateStore.clearFailureListener(stateFailures);
        Engine.get(this).clearEventListener(events);
        if (pro != null) pro.end();
        if (printView != null) {
            printView.destroy();
            printView = null;
        }
        WebView w = web;
        web = null;
        if (w != null) {
            ViewGroup parent = (ViewGroup) w.getParent();
            if (parent != null) parent.removeView(w);
            w.removeJavascriptInterface("QalcNative");
            w.stopLoading();
            w.destroy();
        }
        super.onDestroy();
    }

    /** The tones of the color that Android 12 and later take from the wallpaper, light to dark, as #rrggbb (2.6.0; core/src/wall.ts, WALL_TONES); null before Android 12. */
    private JSONArray wallColors() {
        if (Build.VERSION.SDK_INT < 31) return null;
        int[] ids = {android.R.color.system_accent1_50, android.R.color.system_accent1_100, android.R.color.system_accent1_200, android.R.color.system_accent1_300, android.R.color.system_accent1_400,
                android.R.color.system_accent1_500, android.R.color.system_accent1_600, android.R.color.system_accent1_700, android.R.color.system_accent1_800, android.R.color.system_accent1_900};
        JSONArray a = new JSONArray();
        for (int id : ids) a.put(String.format(java.util.Locale.ROOT, "#%06x", getColor(id) & 0xFFFFFF));
        return a;
    }

    /** Whether the app is shown dark: the page's setting "Light or dark", or else the phone's setting. */
    private boolean isDark() {
        String a = appearance;
        if ("dark".equals(a)) return true;
        if ("light".equals(a)) return false;
        return isSystemDark();
    }

    /** The phone's own setting (dark theme). */
    private boolean isSystemDark() {
        int mode = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        return mode == Configuration.UI_MODE_NIGHT_YES;
    }

    /** The setting "Light or dark" as the page saved it with its other settings (qalc.settings). */
    private String savedAppearance() {
        // a small file read on the main thread on purpose: the colours of the window must be right
        // before its first frame (StrictMode of the test builds is told so)
        StrictMode.ThreadPolicy policy = StrictMode.allowThreadDiskReads();
        try {
            String s = StateStore.value(this, "qalc.settings"); // ((2.0.1) without the mark of its generation)
            if (s != null) {
                String a = new JSONObject(s).optString("appearance", "system");
                if ("dark".equals(a) || "light".equals(a)) return a;
            }
        } catch (Exception ignored) {
            // (settings that cannot be read: the phone's own setting)
        } finally {
            StrictMode.setThreadPolicy(policy);
        }
        return "system";
    }

    /** Colours everything outside the page again (after the setting "Light or dark" changed). */
    private void applyColors() {
        if (root != null) root.setBackgroundColor(navigationBarColor());
        if (statusScrim != null) statusScrim.setBackgroundColor(statusBarColor());
        if (content != null) content.setBackgroundColor(backgroundColor());
        if (web != null) web.setBackgroundColor(backgroundColor());
        applySystemBarColors();
    }

    private int backgroundColor() {
        if (skinNav != 0) return skinNav;
        return isDark() ? Color.rgb(18, 20, 24) : Color.rgb(246, 247, 249);
    }

    /** Same colour as the top bar of the page (with a theme: the top of its background). */
    private int statusBarColor() {
        if (skinStatus != 0) return skinStatus;
        return isDark() ? Color.rgb(28, 31, 38) : Color.rgb(255, 255, 255);
    }

    /**
     * Same colour as the keypad area (with a theme: the bottom of its background); dark icons on a light bar exist from
     * Android 8.0, so before it a light colour of a theme is made darker, for the white icons.
     */
    private int navigationBarColor() {
        if (skinNav != 0) return isLight(skinNav) && Build.VERSION.SDK_INT < 26 ? darker(skinNav) : skinNav;
        boolean lightNav = !isDark() && Build.VERSION.SDK_INT >= 26;
        return lightNav ? Color.rgb(246, 247, 249) : Color.rgb(18, 20, 24);
    }

    /** Whether a colour is light (dark icons on it): its relative luminance above 0.4. */
    static boolean isLight(int c) {
        double r = lin(Color.red(c)), g = lin(Color.green(c)), b = lin(Color.blue(c));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4;
    }

    private static double lin(int v) {
        double c = v / 255.0;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }

    /** A colour at 45 % of its brightness (a light bar of a theme before Android 8.0). */
    static int darker(int c) {
        return Color.rgb(Color.red(c) * 45 / 100, Color.green(c) * 45 / 100, Color.blue(c) * 45 / 100);
    }

    /** "#rrggbb,#rrggbb" (the top, the bottom) as kept, or null or anything else for the standard look. */
    private void loadBarColors(String kept) {
        skinStatus = 0;
        skinNav = 0;
        if (kept == null) return;
        String[] p = kept.split(",", -1);
        if (p.length != 2) return;
        int top = parseColor(p[0]), bottom = parseColor(p[1]);
        if (top == 0 || bottom == 0) return;
        skinStatus = top;
        skinNav = bottom;
    }

    /** "#rrggbb" → an opaque colour, or 0 when it is not one. */
    static int parseColor(String s) {
        if (s == null) return 0;
        s = s.trim();
        if (!s.matches("#[0-9a-fA-F]{6}")) return 0;
        return 0xFF000000 | Integer.parseInt(s.substring(1), 16);
    }

    /**
     * (1.18.3) The window drawn behind the system bars on every version, with none of the APIs that Android 15 deprecated for edge
     * to edge (Window.setDecorFitsSystemWindows, setStatusBarColor, setNavigationBarColor, the display cutout modes SHORT_EDGES and
     * DEFAULT): Play Console warns about them wherever they are in the app (the owner's request of 2026-12-01 18:32). Android 15
     * and later draw an app that targets them edge to edge by themselves. Before that, the layout flags of the system UI put the
     * window behind the bars; the bars are see-through by the theme (res/values/styles.xml and res/values-night/styles.xml:
     * statusBarColor and navigationBarColor transparent), and the views behind them give the colours (setUpWindow). From
     * Android 11 the window goes into a display cutout on every side (ALWAYS, not deprecated); Android 9 and 10 keep the default
     * (the cutout inside the status bar in portrait, as before 1.18.3).
     */
    @SuppressWarnings("deprecation")
    private void edgeToEdge() {
        if (Build.VERSION.SDK_INT >= 35) return;
        Window w = getWindow();
        View decor = w.getDecorView();
        decor.setSystemUiVisibility(decor.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowManager.LayoutParams a = w.getAttributes();
            a.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
            w.setAttributes(a);
        }
    }

    @SuppressWarnings("deprecation")
    private void applySystemBarColors() {
        Window w = getWindow();
        // (1.19.0) the icons dark on a light bar, light on a dark one: from the colours of the bars (those of a theme, or of
        // "Light or dark", which give the same as before)
        boolean dark = !isLight(statusBarColor());
        boolean lightNav = isLight(navigationBarColor()) && Build.VERSION.SDK_INT >= 26;
        // ((1.18.3) edge to edge on every version: the bars are see-through, the views behind them give the colour)
        if (Build.VERSION.SDK_INT >= 29) w.setNavigationBarContrastEnforced(false);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                int light = (dark ? 0 : WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS)
                        | (lightNav ? WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS : 0);
                c.setSystemBarsAppearance(light, mask);
            }
        } else {
            View decor = w.getDecorView();
            int flags = decor.getSystemUiVisibility();
            if (dark) flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            else flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (lightNav) flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            else flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            decor.setSystemUiVisibility(flags);
        }
    }

    /** Opens web links in the browser, mailto: links in the mail app and the page of QCalc in the Play Store app; other kinds of links are ignored. */
    private void openExternal(String url) {
        // a web page in the browser, (1.12.0, "Send a bug report or an idea") a mail draft in the mail
        // app, or (feature/ratings, "Rate on Google Play") the page of QCalc in the Play Store app, and
        // the same page in the browser when no app opens it (a phone without the Play Store); nothing
        // else (Links)
        String kind = Links.kind(url);
        if (kind == null) return; // quiet-ok: not a link QCalc has
        Uri u = Uri.parse(url);
        try {
            Intent i = new Intent(Links.MAIL.equals(kind) ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, u);
            // the Play Store in a task of its own, so that Back comes back to QCalc
            if (Links.STORE.equals(kind)) i.addFlags(Intent.FLAG_ACTIVITY_NO_HISTORY | Intent.FLAG_ACTIVITY_NEW_DOCUMENT | Intent.FLAG_ACTIVITY_MULTIPLE_TASK);
            startActivity(i);
        } catch (Exception e) {
            String other = Links.fallback(url);
            if (other == null) {
                cannotOpen(e);
                return;
            }
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(other)));
            } catch (Exception noBrowser) {
                cannotOpen(noBrowser);
            }
        }
    }

    /** (2.2.1, JV-6) No app on the phone opens the link (no browser, no mail app): the page says so ("nativefail"); until then nothing happened. */
    private void cannotOpen(Exception e) {
        Log.w(TAG, "openExternal", e);
        nativeFailed("openUrl", "");
    }

    /**
     * (2.2.1, refactor/native-calls-221) What the page asked for (a method of JsApi, by its name) could not be done: the page is told, and says
     * it unless core/src/native.ts has it as quiet. why: "" or "long" (too long).
     */
    private void nativeFailed(String name, String why) {
        sendEvent("{\"event\":\"nativefail\",\"name\":" + JSONObject.quote(name) + ",\"why\":" + JSONObject.quote(why) + "}");
    }

    /** The app's version name (for example "1.1.0"), or "" if it cannot be read. */
    private String versionName() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pi.versionName != null ? pi.versionName : "";
        } catch (Exception e) {
            return "";
        }
    }

    /** (2.0.0, the review of 12-07 14:38, 2) What AR measuring waits for, kept if the system makes the activity again meanwhile. */
    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (arSetup != null) outState.putString("arSetup", arSetup);
        if (saveId != null) outState.putString("saveId", saveId);
    }

    /** Another screen (a file picker, the AR screen, the realistic view) is open or about to be, and has not given its result yet. */
    private boolean opened;
    /** The question for the camera is on the screen. */
    private boolean asking;

    /**
     * (2.2.1, NG-231) The one place that opens another screen for its result, one at a time: a button tapped twice before the screen came
     * opened two of them, one over the other (the second AR screen found the camera taken by the first).
     */
    private void openForResult(Intent i, int request) {
        if (opened) return; // quiet-ok: the first one is open, and its result is told
        startActivityForResult(i, request);
        opened = true;
    }

    /** (2.0.0, item 33) The AR screen opened, with the camera permission given. */
    private void startAr() {
        String setup = arSetup;
        arSetup = null;
        if (setup == null) return;
        try {
            openForResult(Ar.measure(this, setup), REQUEST_AR);
        } catch (RuntimeException e) {
            givePageEvent(Ar.error("absent"));
        }
    }

    /** (2.0.0, item 33) The answer to the camera permission, asked when AR measuring starts: then the AR screen, or the page is told. */
    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != REQUEST_CAMERA) return;
        asking = false;
        if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            startAr();
            return;
        }
        boolean asked = grantResults.length > 0; // (none: the question was closed without an answer)
        arSetup = null;
        // ("Don't ask again", or refused twice: Android no longer asks, and only the app's settings can give it)
        givePageEvent(Ar.error(asked && !shouldShowRequestPermissionRationale(Manifest.permission.CAMERA) ? "camera-never" : "camera"));
    }

    /** The system's file picker for saving a file has closed: write the file (on a background thread). */
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        opened = false;
        if (requestCode == REQUEST_OPEN) {
            // "Open a file" in the calculation notes (1.15.0): the file read on a background thread
            final Uri picked = resultCode == RESULT_OK && data != null ? data.getData() : null;
            if (picked == null) {
                givePageEvent("{\"event\":\"import\",\"from\":\"file\",\"cancelled\":true}");
                return;
            }
            inBackground("qalc-import", new Runnable() {
                @Override
                public void run() {
                    givePageEvent(NotesImport.read(MainActivity.this, picked, "file", null));
                }
            }, NotesImport.error("file", "read"));
            return;
        }
        if (requestCode == REQUEST_OPEN_BACKUP) {
            // (1.21.0) "Read data…": the data file read on a background thread (16 MB at most); the page checks what is in it
            final Uri picked = resultCode == RESULT_OK && data != null ? data.getData() : null;
            if (picked == null) {
                givePageEvent("{\"event\":\"backupfile\",\"cancelled\":true}");
                return;
            }
            inBackground("qalc-backup", new Runnable() {
                @Override
                public void run() {
                    givePageEvent(NotesImport.readBackup(MainActivity.this, picked));
                }
            }, NotesImport.backupError("read"));
            return;
        }
        if (requestCode == REQUEST_OPEN_CAD) {
            // (2.0.0) "Open a file…" of the CAD tool: the file read on a background thread (64 MB at most) and kept for the page,
            // which takes it in parts (CadImport)
            final Uri picked = resultCode == RESULT_OK && data != null ? data.getData() : null;
            if (picked == null) {
                givePageEvent("{\"event\":\"cadfile\",\"cancelled\":true}");
                return;
            }
            inBackground("qalc-cad", new Runnable() {
                @Override
                public void run() {
                    givePageEvent(CadImport.read(MainActivity.this, picked));
                }
            }, CadImport.error("read", null));
            return;
        }
        if (requestCode == REQUEST_REAL) {
            // ((2.1.0, feature/filament-viewer) the box Filament drew, what drew it and the times, an error, or Close / Back (or the
            // viewer's process stopped: a cancel too)
            String r = resultCode == RESULT_OK && data != null ? data.getStringExtra("result") : null;
            givePageEvent(Real.event(r));
            return;
        }
        if (requestCode == REQUEST_AR) {
            // (2.0.0, item 33) the values measured (metres), an error, or Close / Back
            String r = resultCode == RESULT_OK && data != null ? data.getStringExtra("result") : null;
            givePageEvent(r == null ? Ar.cancelled() : Ar.event(r));
            return;
        }
        if (requestCode != REQUEST_SAVE) return;
        final String kept = pendingSave, id = saveId;
        pendingSave = null;
        saveId = null;
        final Uri uri = data != null ? data.getData() : null;
        if (resultCode != RESULT_OK || uri == null) {
            closeSaveLater(id);
            givePageEvent("{\"event\":\"saved\",\"ok\":false,\"cancelled\":true}");
            return;
        }
        inBackground("qalc-save", new Runnable() {
            @Override
            public void run() {
                // (L1) the activity made again while the picker was open: the text from the cache
                final String text = kept != null ? kept : keptSaves().read(id);
                keptSaves().close(id);
                if (text == null) {
                    // the app was closed while the file picker was open, and nothing was kept
                    givePageEvent(NOT_SAVED);
                    return;
                }
                boolean ok = false;
                try {
                    OutputStream out = getContentResolver().openOutputStream(uri, "wt");
                    if (out != null) {
                        try {
                            SafeFile.write(out, text);
                            ok = true;
                        } finally {
                            out.close();
                        }
                    }
                } catch (Exception e) {
                    Log.w(TAG, "save", e);
                    ok = false;
                }
                givePageEvent(ok ? "{\"event\":\"saved\",\"ok\":true}" : NOT_SAVED);
            }
        }, NOT_SAVED);
    }

    /** (L1) The texts being saved, one KeptSaves for the app. */
    private KeptSaves keptSaves() {
        synchronized (KeptSaves.class) {
            if (saves == null) saves = new KeptSaves(getApplicationContext().getCacheDir(), 4L * MAX_SAVE);
            return saves;
        }
    }

    /** (L1) The text being saved, kept by a new number; its copy is written to the cache on a background thread. */
    private void keepPendingSave(String text) {
        pendingSave = text;
        final String id = keptSaves().open(text);
        saveId = id;
        Background.start("qalc-save", new Runnable() {
            @Override
            public void run() {
                try {
                    keptSaves().write(id);
                } catch (IOException e) {
                    Log.w(TAG, "keep the text being saved", e); // (it is kept in memory as long as the app runs)
                }
            }
        }, NOTHING);
    }

    /** When only the copy in the cache could not be kept or removed: the file itself is saved all the same. */
    private static final Runnable NOTHING = new Runnable() {
        @Override
        public void run() {
        }
    };

    /** The copy of that save is no longer needed. */
    private void closeSaveLater(final String id) {
        Background.start("qalc-save", new Runnable() {
            @Override
            public void run() {
                keptSaves().close(id);
            }
        }, NOTHING);
    }

    /** What saves of an app that was swept away left behind (KeptSaves.sweep). */
    private void sweepSaves() {
        final String open = saveId;
        Background.start("qalc-save", new Runnable() {
            @Override
            public void run() {
                keptSaves().sweep(open);
            }
        }, NOTHING);
    }

    /** Work on a thread of its own, which tells the page how it ended; failed: the event told when it could not even be done (Background). */
    private void inBackground(String name, Runnable work, final String failed) {
        Background.start(name, work, new Runnable() {
            @Override
            public void run() {
                givePageEvent(failed);
            }
        });
    }

    /** Android 13 and later: the system asks the user whether to add QCalc's tile to the quick settings. */
    private void requestTile() {
        android.app.StatusBarManager sb = getSystemService(android.app.StatusBarManager.class);
        if (sb == null) {
            sendEvent("{\"event\":\"quick\",\"what\":\"tile\",\"result\":1006}");
            return;
        }
        try {
            sb.requestAddTileService(new ComponentName(this, QuickTile.class), getString(R.string.tile_label),
                    Icon.createWithResource(this, R.drawable.ic_tile), getMainExecutor(),
                    new java.util.function.Consumer<Integer>() {
                        @Override
                        public void accept(Integer result) {
                            sendEvent("{\"event\":\"quick\",\"what\":\"tile\",\"result\":" + result + "}");
                        }
                    });
        } catch (RuntimeException e) {
            Log.w(TAG, "addTile", e);
            sendEvent("{\"event\":\"quick\",\"what\":\"tile\",\"result\":1000}");
        }
    }

    /** Hands an event (one JSON object) to the page: engine events, QCalc Pro, saved files. */
    private void sendEvent(String json) {
        String script;
        try {
            script = eventScript(json);
        } catch (OutOfMemoryError e) { // (NG-228: a data file of up to 16 MB, on the main thread: the app was closed)
            Log.e(TAG, "sendEvent", e);
            String less = PageQueue.tooLarge(json);
            if (less == null) return;
            script = eventScript(less);
        }
        runScript(script);
    }

    private static String eventScript(String json) {
        return "window.QalcBridge && QalcBridge.receiveEvent && QalcBridge.receiveEvent(" + JSONObject.quote(json) + ")";
    }

    /** Hands an engine response (one JSON line) to the page; the page parses it. */
    private void deliver(String json) {
        runScript("window.QalcBridge && QalcBridge.receiveText(" + JSONObject.quote(json) + ")");
    }

    private void runScript(final String script) {
        ui.post(new Runnable() {
            @Override
            public void run() {
                if (!destroyed && web != null) web.evaluateJavascript(script, null);
            }
        });
    }

    /**
     * Runs r on the UI thread. An exception there is written to the log instead of closing the app
     * (1.12.0: everything the page asks for goes through here or is caught in JsApi), and (2.2.1) told to the page.
     * what: the name of the method of JsApi.
     */
    private void onUi(final String what, final Runnable r) {
        ui.post(new Runnable() {
            @Override
            public void run() {
                try {
                    if (!destroyed) r.run();
                } catch (RuntimeException e) {
                    Log.e(TAG, what, e);
                    nativeFailed(what, "");
                }
            }
        });
    }

    /**
     * 1.12.1: the state of the network for AutoRates, read with the permission ACCESS_NETWORK_STATE. Each
     * method may throw; AutoRates takes that part as unknown.
     */
    static final class DeviceNet implements AutoRates.Net {
        private final Context context;

        DeviceNet(Context context) {
            this.context = context;
        }

        private ConnectivityManager cm() {
            return (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
        }

        @Override
        public int sdk() {
            return Build.VERSION.SDK_INT;
        }

        /** The capabilities of the active network; null when there is none or they cannot be read. */
        private NetworkCapabilities caps() {
            ConnectivityManager cm = cm();
            Network net = cm == null ? null : cm.getActiveNetwork();
            return net == null ? null : cm.getNetworkCapabilities(net);
        }

        @Override
        public Boolean notRoaming() {
            if (Build.VERSION.SDK_INT < 28) return null;
            NetworkCapabilities caps = caps();
            return caps == null ? null : caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_ROAMING);
        }

        @Override
        public Boolean wifiOrEthernet() {
            NetworkCapabilities caps = caps();
            if (caps == null) return null;
            return caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) || caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET);
        }

        @Override
        public boolean telephonyRoaming() {
            TelephonyManager tm = (TelephonyManager) context.getSystemService(Context.TELEPHONY_SERVICE);
            return tm != null && tm.isNetworkRoaming();
        }

        @Override
        public boolean metered() {
            ConnectivityManager cm = cm();
            return cm != null && cm.isActiveNetworkMetered();
        }

        @Override
        public int restrictBackground() {
            ConnectivityManager cm = cm();
            return cm == null ? ConnectivityManager.RESTRICT_BACKGROUND_STATUS_DISABLED : cm.getRestrictBackgroundStatus();
        }
    }

    /**
     * Methods callable from the page as window.QalcNative.* (run on a background thread of the
     * WebView). 1.12.0: each one catches what it throws, so that a wrong value from the page or a
     * failure of the system never closes the app; the page gets an empty or "failed" answer.
     */
    final class JsApi {

        @JavascriptInterface
        public void send(String request) {
            try {
                Engine.get(MainActivity.this).submit(request, new Engine.Callback() {
                    @Override
                    public void done(String response) {
                        deliver(response);
                    }
                });
            } catch (RuntimeException e) {
                Log.e(TAG, "send", e);
                deliver(PageQueue.refused(request)); // (NG-6: this request fails, not the oldest one)
            }
        }

        /**
         * (2.1.0, feature/cas-giac) A request to Giac (GiacEngine: one JSON line); its reply goes to QalcBridge.receiveGiac. Giac runs
         * as a process of its own, started when it is first asked.
         */
        @JavascriptInterface
        public void giacSend(String request) {
            try {
                GiacEngine.get(MainActivity.this).submit(request, new GiacEngine.Callback() {
                    @Override
                    public void done(String response) {
                        runScript("window.QalcBridge && QalcBridge.receiveGiac && QalcBridge.receiveGiac(" + JSONObject.quote(response) + ")");
                    }
                });
            } catch (RuntimeException e) {
                Log.e(TAG, "giacSend", e);
                runScript("window.QalcBridge && QalcBridge.receiveGiac && QalcBridge.receiveGiac(" + JSONObject.quote(PageQueue.refused(request)) + ")");
            }
        }

        @JavascriptInterface
        public void giacCancel() {
            try {
                GiacEngine.get(MainActivity.this).cancel();
            } catch (RuntimeException e) {
                Log.e(TAG, "giacCancel", e); // quiet-ok: core/src/native.ts
            }
        }

        /** (2.1.0) Whether Giac is in this build (the list "Technologies in use"). */
        @JavascriptInterface
        public boolean giacPresent() {
            try {
                return GiacEngine.get(MainActivity.this).present();
            } catch (RuntimeException e) {
                return false;
            }
        }

        @JavascriptInterface
        public void updateRates(final int id) {
            final String failed = "{\"id\":" + id + ",\"ok\":false,\"error\":\"Could not update the exchange rates\"}";
            try {
                Background.start("qalc-rates", new Runnable() {
                    @Override
                    public void run() {
                        deliver(RatesUpdater.update(Engine.get(MainActivity.this), id, versionName()));
                    }
                }, new Runnable() {
                    @Override
                    public void run() {
                        deliver(failed);
                    }
                });
            } catch (RuntimeException e) {
                Log.e(TAG, "updateRates", e);
                deliver(failed);
            }
        }

        /**
         * 1.12.1: whether the exchange rates may be updated by themselves now (at start): false while roaming
         * abroad or in Data Saver, true otherwise and whenever that cannot be known (AutoRates).
         */
        @JavascriptInterface
        public boolean autoRatesAllowed() {
            try {
                return AutoRates.allowed(new DeviceNet(MainActivity.this));
            } catch (RuntimeException e) {
                Log.e(TAG, "autoRatesAllowed", e);
                return true;
            }
        }

        @JavascriptInterface
        public void cancel() {
            try {
                Engine.get(MainActivity.this).cancel();
            } catch (RuntimeException e) {
                Log.e(TAG, "cancel", e); // quiet-ok: core/src/native.ts
            }
        }

        /**
         * The language of the app (see Lang), asked once by the page when it starts (1.11.0).
         *
         * @param had the page has history or settings in its localStorage
         */
        @JavascriptInterface
        public String startLang(boolean had) {
            try {
                return chooseLang(had, true).lang;
            } catch (RuntimeException e) {
                Log.e(TAG, "startLang", e);
                return "en";
            }
        }

        /**
         * The device's first language with its region ("de-DE", "es-MX"), for the number format of
         * the page (setting "Number format": automatic, 1.12.0). It is the region of the device, not
         * the language chosen for QCalc.
         */
        @JavascriptInterface
        public String deviceLocale() {
            try {
                List<Locale> l = deviceLocales();
                return l.isEmpty() ? "" : l.get(0).toLanguageTag();
            } catch (RuntimeException e) {
                Log.e(TAG, "deviceLocale", e);
                return "";
            }
        }

        /**
         * The user chose a language in the app ("Language", 1.11.0). It is kept as qalc.lang (the
         * page saves it too) and, on Android 13 and later, set for QCalc in the system settings.
         */
        /**
         * "Same as device" chosen in the app (1.12.0; see Lang.automatic): qalc.lang and qalc.langsys
         * are removed and, on Android 13 and later, the language set for QCalc in the system settings
         * goes back to the system default. Returns the language the app then has (the page loads
         * itself again in it).
         */
        @JavascriptInterface
        public String setLangAuto() {
            try {
                synchronized (MainActivity.this) {
                    Lang.Choice c = Lang.automatic(Build.VERSION.SDK_INT >= 33, deviceLocales());
                    // first, so that the change of the configuration that follows finds nothing new
                    appLang = c.lang;
                    StateStore.saveValue(MainActivity.this, "qalc.lang", null);
                    StateStore.saveValue(MainActivity.this, "qalc.langsys", null);
                    if (c.clearSystem) clearAppLocale();
                    return c.lang;
                }
            } catch (RuntimeException e) {
                Log.e(TAG, "setLangAuto", e);
                return "en";
            }
        }

        /** The language "Same as device" gives now: the first of the device's languages that the app has, else English (1.12.0). */
        @JavascriptInterface
        public String deviceLang() {
            try {
                String f = Lang.first(deviceLocales());
                return f != null ? f : "en";
            } catch (RuntimeException e) {
                Log.e(TAG, "deviceLang", e);
                return "en";
            }
        }

        @JavascriptInterface
        public void setLang(String code) {
            if (!Lang.valid(code)) return; // quiet-ok: not a language of the page
            try {
                synchronized (MainActivity.this) {
                    // first, so that the change of the configuration that follows finds nothing new
                    appLang = code;
                    StateStore.saveValue(MainActivity.this, "qalc.lang", Lang.json(code));
                    if (setAppLocale(code)) StateStore.saveValue(MainActivity.this, "qalc.langsys", Lang.json(code));
                }
            } catch (RuntimeException e) {
                Log.e(TAG, "setLang", e); // quiet-ok: core/src/native.ts
            }
        }

        @JavascriptInterface
        public String loadState(String name) {
            try {
                return StateStore.load(MainActivity.this, name);
            } catch (RuntimeException e) {
                Log.e(TAG, "loadState", e);
                return null;
            }
        }

        @JavascriptInterface
        public void saveState(String name, String data) {
            try {
                StateStore.save(MainActivity.this, name, data);
            } catch (RuntimeException e) {
                Log.e(TAG, "saveState", e);
                nativeFailed("saveState", "");
            }
        }

        @JavascriptInterface
        public void copy(final String text) {
            if (text == null) return; // quiet-ok: the page gives a text
            onUi("copy", new Runnable() {
                @Override
                public void run() {
                    ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                    try {
                        if (cm == null) {
                            nativeFailed("copy", "");
                            return;
                        }
                        cm.setPrimaryClip(ClipData.newPlainText("QCalc", text));
                    } catch (RuntimeException e) {
                        // the system passes the text in one transaction of at most about 1 MB
                        Toast.makeText(MainActivity.this, tr("Too long to copy", "長すぎてコピーできませんでした", "Es demasiado largo para copiarlo",
                                "Zu lang zum Kopieren", "Trop long pour être copié", "너무 길어서 복사하지 못했습니다", "太長了，無法複製",
                                "Longo demais para copiar", "Terlalu panjang untuk disalin", "Troppo lungo da copiare"), Toast.LENGTH_LONG).show();
                        return;
                    }
                    // Android 13 and later show their own confirmation
                    if (Build.VERSION.SDK_INT < 33) Toast.makeText(MainActivity.this, tr("Copied", "コピーしました", "Copiado", "Kopiert", "Copié", "복사했습니다", "已複製", "Copiado", "Disalin", "Copiato"), Toast.LENGTH_SHORT).show();
                }
            });
        }

        /**
         * When a text was last copied in another app (milliseconds), or "" (2.3.0, D-122): only the description is asked for,
         * not what was copied, so that Android 12 and later tell the user nothing. What QCalc copied itself is left out.
         */
        @JavascriptInterface
        public String clipState() {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                ClipDescription d = cm == null ? null : cm.getPrimaryClipDescription();
                if (d == null || !d.hasMimeType("text/*") || "QCalc".contentEquals(d.getLabel() == null ? "" : d.getLabel())) return "";
                return Build.VERSION.SDK_INT >= 26 ? String.valueOf(d.getTimestamp()) : "";
            } catch (RuntimeException e) {
                Log.e(TAG, "clipState", e);
                return "";
            }
        }

        /** The text that was copied (2.3.0): read only when the user taps "Paste". */
        @JavascriptInterface
        public String clipText() {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                ClipData c = cm == null ? null : cm.getPrimaryClip();
                CharSequence t = c == null || c.getItemCount() == 0 ? null : c.getItemAt(0).getText();
                return t == null ? "" : t.toString();
            } catch (RuntimeException e) {
                Log.e(TAG, "clipText", e);
                return "";
            }
        }

        @JavascriptInterface
        public String appInfo() {
            JSONObject o = new JSONObject();
            try {
                o.put("version", versionName());
                o.put("android", Build.VERSION.RELEASE);
                o.put("device", Build.MANUFACTURER + " " + Build.MODEL);
                o.put("dark", isSystemDark()); // the phone's setting; the page applies its own setting
                o.put("fontScale", (double) getResources().getConfiguration().fontScale); // the phone's font size (1.12.0)
                JSONArray wall = wallColors();
                if (wall != null) o.put("wall", wall);
            } catch (Exception ignored) {
                // quiet-ok: what could be read is given
            }
            return o.toString();
        }

        /**
         * (2.1.0, feature/tech-status) What the phone has for the list "Technologies in use" (Settings): the OpenGL ES version, the Vulkan
         * version the hardware supports, the WebView that draws the page, Google Play Services for AR, the processor's instruction set.
         * Only what any app can read: no permission is asked for (the state of Android's Advanced Protection needs one, so it is not read).
         */
        @JavascriptInterface
        public String techInfo() {
            JSONObject o = new JSONObject();
            try {
                o.put("android", Build.VERSION.RELEASE);
                o.put("sdk", Build.VERSION.SDK_INT);
                o.put("device", Build.MANUFACTURER + " " + Build.MODEL);
                o.put("abi", Build.SUPPORTED_ABIS.length > 0 ? Build.SUPPORTED_ABIS[0] : "");
                try {
                    android.app.ActivityManager am = (android.app.ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
                    android.content.pm.ConfigurationInfo ci = am != null ? am.getDeviceConfigurationInfo() : null;
                    if (ci != null) o.put("gles", ci.getGlEsVersion());
                } catch (Exception ignored) {
                    // quiet-ok: not known: the page leaves it out
                }
                // the Vulkan version of the hardware (android.hardware.vulkan.version: major << 22 | minor << 12 | patch), and its level
                int vk = 0, vkLevel = -1;
                android.content.pm.FeatureInfo[] fs = getPackageManager().getSystemAvailableFeatures();
                if (fs != null) {
                    for (android.content.pm.FeatureInfo f : fs) {
                        if (f == null || f.name == null) continue;
                        if (PackageManager.FEATURE_VULKAN_HARDWARE_VERSION.equals(f.name)) vk = f.version;
                        else if (PackageManager.FEATURE_VULKAN_HARDWARE_LEVEL.equals(f.name)) vkLevel = f.version;
                    }
                }
                if (vk != 0) o.put("vulkan", (vk >> 22) + "." + ((vk >> 12) & 0x3ff) + "." + (vk & 0xfff));
                if (vkLevel >= 0) o.put("vulkanLevel", vkLevel);
                if (Build.VERSION.SDK_INT >= 26) {
                    PackageInfo wv = WebView.getCurrentWebViewPackage();
                    if (wv != null) {
                        o.put("webview", wv.versionName);
                        o.put("webviewPackage", wv.packageName);
                    }
                }
                // Google Play Services for AR (its package is visible to the app through the <queries> of the ARCore library)
                try {
                    PackageInfo ar = getPackageManager().getPackageInfo("com.google.ar.core", 0);
                    o.put("arcore", ar.versionName);
                } catch (Exception ignored) {
                    // quiet-ok: not installed
                }
                // ((2.1.0, feature/ar-filament, D-026) whether this build has Filament for the AR screen (its classes and libfilament-jni.so)
                try {
                    Class.forName(Backdrop.CLASS, false, getClassLoader());
                    o.put("filament", true);
                } catch (Throwable ignored) {
                    o.put("filament", false);
                }
                // ((2.1.0, feature/filament-viewer, D-027) whether this build has the realistic view (Filament and gltfio)
                o.put("realview", Real.built());
            } catch (Exception ignored) {
                // quiet-ok: what could be read is given
            }
            return o.toString();
        }

        @JavascriptInterface
        public void openUrl(final String url) {
            onUi("openUrl", new Runnable() {
                @Override
                public void run() {
                    openExternal(url);
                }
            });
        }

        /**
         * (1.19.0) The page's theme: the colours of the system bars ("#rrggbb" each: the top and the bottom of the theme's
         * background), or two empty strings for the standard look. Kept for the next start.
         */
        @JavascriptInterface
        public void setBarColors(final String top, final String bottom) {
            onUi("setBarColors", new Runnable() { // (all of it in onUi, which catches what it throws, as the other methods)
                @Override
                public void run() {
                    int t = parseColor(top), b = parseColor(bottom);
                    String kept = t != 0 && b != 0 ? String.format(java.util.Locale.ROOT, "#%06x,#%06x", t & 0xFFFFFF, b & 0xFFFFFF) : null;
                    loadBarColors(kept);
                    StateStore.saveValue(MainActivity.this, "qalc.barcolors", kept);
                    applyColors();
                }
            });
        }

        /** The page's setting "Light or dark" changed: the system bars follow it. */
        @JavascriptInterface
        public void setAppearance(String mode) {
            appearance = "dark".equals(mode) || "light".equals(mode) ? mode : "system";
            onUi("setAppearance", new Runnable() {
                @Override
                public void run() {
                    applyColors();
                }
            });
        }

        /**
         * The page shows its keypad and the newest history (1.12.0): reported to the system as the
         * end of the start ("Fully drawn" in `adb logcat`, and in `am start -W` from Android 10).
         */
        @JavascriptInterface
        public void pageReady() {
            onUi("pageReady", new Runnable() {
                @Override
                public void run() {
                    ui.removeCallbacks(pageWaited);
                    if (!waiting.seen()) {
                        Log.i(TAG, "startup: page ready " + (SystemClock.elapsedRealtime() - createdAt) + " ms after onCreate");
                        reportFullyDrawn();
                    }
                    waiting.ready(page());
                }
            });
        }

        /** (2.3.2) Whether this page is there because the renderer of the one before it was gone; said once (qc-gone.js brings back what was typed). */
        @JavascriptInterface
        public boolean rendererGone() {
            boolean b = tellGone;
            tellGone = false;
            return b;
        }

        /**
         * (2.3.2, item 46) The steps of this start in ms after onCreate (About shows them, so that the start can be measured on a phone without a
         * computer): process (how long before onCreate the process was started; -1 when it was there already), web, load, page, and now (the time of
         * this call, from which the page places its own).
         */
        @JavascriptInterface
        public String startTimes() {
            JSONObject o = new JSONObject();
            try {
                long process = Build.VERSION.SDK_INT >= 24 ? createdAt - android.os.Process.getStartElapsedRealtime() : -1;
                o.put("process", process > 10000 ? -1 : process);
                o.put("web", webAt);
                o.put("load", loadAt);
                o.put("page", pageAt);
                o.put("now", SystemClock.elapsedRealtime() - createdAt);
            } catch (Exception ignored) {
                // quiet-ok: what could be read is given
            }
            return o.toString();
        }

        /** QCalc Pro: {billing, pro, legacy, price, state} (see Pro.info()). */
        @JavascriptInterface
        public String proInfo() {
            try {
                return pro != null ? pro.info() : "{\"billing\":\"none\"}";
            } catch (RuntimeException e) {
                Log.e(TAG, "proInfo", e);
                return "{\"billing\":\"none\"}";
            }
        }

        @JavascriptInterface
        public void buyPro() {
            onUi("buyPro", new Runnable() {
                @Override
                public void run() {
                    if (pro != null) pro.buy(MainActivity.this);
                    else nativeFailed("buyPro", "");
                }
            });
        }

        @JavascriptInterface
        public void restorePro() {
            try {
                if (pro != null) pro.restore();
                else nativeFailed("restorePro", "");
            } catch (RuntimeException e) {
                Log.e(TAG, "restorePro", e);
                nativeFailed("restorePro", "");
            }
        }

        @JavascriptInterface
        public void refreshPro() {
            try {
                if (pro != null) pro.refresh();
            } catch (RuntimeException e) {
                Log.e(TAG, "refreshPro", e); // quiet-ok: core/src/native.ts
            }
        }

        /** Test builds only: see the app with or without Pro. */
        @JavascriptInterface
        public void setTestPro(boolean unlocked) {
            try {
                if (pro != null) pro.setTestUnlocked(unlocked);
            } catch (RuntimeException e) {
                Log.e(TAG, "setTestPro", e); // quiet-ok: core/src/native.ts
            }
        }

        /**
         * Google Play's in-app review sheet (feature/ratings): whether this build can ask for it (the build for
         * Google Play has the Play In-App Review Library; see Review.java).
         */
        @JavascriptInterface
        public boolean reviewAvailable() {
            try {
                return review.available();
            } catch (RuntimeException e) {
                Log.e(TAG, "reviewAvailable", e);
                return false;
            }
        }

        /**
         * Asks Google Play for the review sheet; the page has decided that the time is right (app.js). The end is
         * reported as {"event":"review","state":"done"|"unavailable"|"none"}: "done" says only that Google Play
         * went through the request, not that the sheet was shown. kind is what has just worked ("3d", a tool's
         * result, "test" for the button of the test builds); it is not used here. (The page passes it, and WebView
         * finds a method of this class by its name and its number of arguments: a call with one argument does not
         * reach a method without one, and fails with "Method not found".)
         */
        @JavascriptInterface
        public void requestReview(String kind) {
            onUi("requestReview", new Runnable() {
                @Override
                public void run() {
                    review.ask(MainActivity.this, new Review.Done() {
                        @Override
                        public void done(String state) {
                            sendEvent("{\"event\":\"review\",\"state\":" + JSONObject.quote(state) + "}");
                        }
                    });
                }
            });
        }

        /** When the app was first installed on this phone (ms since 1970; an update keeps it), or 0. */
        @JavascriptInterface
        public double installTime() {
            try {
                return getPackageManager().getPackageInfo(getPackageName(), 0).firstInstallTime;
            } catch (Exception e) {
                return 0;
            }
        }

        /** The last line of the history as shown, for the widget (1.12.0); both "" when the history is empty. */
        @JavascriptInterface
        public void setWidget(String expr, String result) {
            try {
                Quick.setLast(MainActivity.this, expr, result);
            } catch (RuntimeException e) {
                Log.e(TAG, "setWidget", e); // quiet-ok: core/src/native.ts
            }
        }

        /** The texts of the widget and of the icon's shortcuts in the app's language (JSON, see Quick.setLabels). */
        @JavascriptInterface
        public void setQuickLabels(String json) {
            try {
                Quick.setLabels(MainActivity.this, json);
            } catch (RuntimeException e) {
                Log.e(TAG, "setQuickLabels", e); // quiet-ok: core/src/native.ts
            }
        }

        /** "Put the widget on the home screen": "asked", "unsupported" or "failed" (Quick.pinWidget). */
        @JavascriptInterface
        public String pinWidget() {
            try {
                return Quick.pinWidget(MainActivity.this);
            } catch (RuntimeException e) {
                Log.e(TAG, "pinWidget", e);
                return "failed";
            }
        }

        /** How many QCalc widgets are on the home screen. */
        @JavascriptInterface
        public int widgetCount() {
            try {
                return Widget.count(MainActivity.this);
            } catch (RuntimeException e) {
                Log.e(TAG, "widgetCount", e);
                return 0;
            }
        }

        /**
         * "Add the tile to the quick settings" (Android 13 and later): "asked", and the answer comes as
         * the event {"event":"quick","what":"tile","result":n} (StatusBarManager's codes: 2 added,
         * 1 already there, 0 not added, 1000 and more a failure); "unsupported" before Android 13.
         */
        @JavascriptInterface
        public String addTile() {
            try {
                if (Build.VERSION.SDK_INT < 33) return "unsupported";
                onUi("addTile", new Runnable() {
                    @Override
                    public void run() {
                        requestTile();
                    }
                });
                return "asked";
            } catch (RuntimeException e) {
                Log.e(TAG, "addTile", e);
                return "failed";
            }
        }

        /** Shares a text (a calculation memo, 1.12.0 D5) through the system's share sheet. */
        @JavascriptInterface
        public void shareText(final String text) {
            if (text == null || text.isEmpty()) return; // quiet-ok: nothing to share
            if (text.length() > 100000) {
                nativeFailed("shareText", "long");
                return;
            }
            onUi("shareText", new Runnable() {
                @Override
                public void run() {
                    Intent send = new Intent(Intent.ACTION_SEND);
                    send.setType("text/plain");
                    send.putExtra(Intent.EXTRA_TEXT, text);
                    try {
                        startActivity(Intent.createChooser(send, null));
                    } catch (RuntimeException e) {
                        Log.w(TAG, "shareText", e);
                        nativeFailed("shareText", "");
                    }
                }
            });
        }

        /**
         * Shares an image of a graph (1.12.0, D4): data is the PNG or GIF in base64, mime its type, text
         * the words that go with it. The image is written to cache/shared/ on a thread (the images shared
         * before are removed), and the system's share sheet opens with it: the receiving app may read that
         * one image (ShareProvider, FLAG_GRANT_READ_URI_PERMISSION; no permission is added). The answer
         * comes as the event {"event":"shared","ok":…}.
         */
        @JavascriptInterface
        public void shareImage(final String data, final String mime, final String text) {
            if (data == null || ShareFiles.typeOf(mime) == null || data.length() > ShareFiles.MAX_BYTES / 3 * 4 + 8) {
                sendEvent(NOT_SHARED);
                return;
            }
            try {
                Background.start("qalc-share", new Runnable() {
                    @Override
                    public void run() {
                        try {
                            byte[] bytes = Base64.decode(data, Base64.DEFAULT);
                            if (bytes.length == 0 || bytes.length > ShareFiles.MAX_BYTES) throw new IllegalArgumentException("size");
                            File image = ShareFiles.newFile(getCacheDir(), mime, System.currentTimeMillis()); // clock-ok: a name
                            final String name = image.getName();
                            FileOutputStream out = new FileOutputStream(image);
                            try {
                                out.write(bytes);
                            } finally {
                                out.close();
                            }
                            onUi("shareImage", new Runnable() {
                                @Override
                                public void run() {
                                    Uri uri = ShareProvider.uriFor(getPackageName(), name);
                                    Intent send = new Intent(Intent.ACTION_SEND);
                                    send.setType(mime);
                                    send.putExtra(Intent.EXTRA_STREAM, uri);
                                    if (text != null && !text.isEmpty()) send.putExtra(Intent.EXTRA_TEXT, text);
                                    send.setClipData(ClipData.newRawUri("", uri));
                                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                                    try {
                                        startActivity(Intent.createChooser(send, null));
                                        sendEvent("{\"event\":\"shared\",\"ok\":true}");
                                    } catch (RuntimeException e) {
                                        // no app to share with (ActivityNotFoundException)
                                        sendEvent(NOT_SHARED);
                                    }
                                }
                            });
                        } catch (Exception e) {
                            Log.w(TAG, "shareImage", e);
                            sendEvent(NOT_SHARED);
                        }
                    }
                }, new Runnable() {
                    @Override
                    public void run() {
                        sendEvent(NOT_SHARED);
                    }
                });
            } catch (RuntimeException e) {
                Log.e(TAG, "shareImage", e);
                sendEvent(NOT_SHARED);
            }
        }

        /**
         * Saves a text file where the user chooses (the system's file picker); the result comes
         * as a "saved" event. Only CSV files (text/csv, .csv) and, from 1.12.0, ASCII STL files for 3D
         * printers (model/stl, .stl) and the text of a calculation memo (text/plain, .txt), with a plain
         * name, as the page makes them.
         */
        /**
         * "Open a file" in the calculation notes (1.15.0): Android's file picker for one text or CSV file; what is read
         * comes as an "import" event (NotesImport).
         */
        @JavascriptInterface
        public void openTextFile() {
            onUi("openTextFile", new Runnable() {
                @Override
                public void run() {
                    try {
                        openForResult(NotesImport.pickerIntent(), REQUEST_OPEN);
                    } catch (RuntimeException e) {
                        // no file picker (ActivityNotFoundException), or the system refused
                        sendEvent(NotesImport.error("file", "read"));
                    }
                }
            });
        }

        /**
         * (1.21.0) "Read data…" in More settings: Android's file picker for one data file of QCalc (made with "Export data…");
         * what is read comes as a "backupfile" event (NotesImport.readBackup).
         */
        @JavascriptInterface
        public void openBackupFile() {
            onUi("openBackupFile", new Runnable() {
                @Override
                public void run() {
                    try {
                        openForResult(NotesImport.backupPickerIntent(), REQUEST_OPEN_BACKUP);
                    } catch (RuntimeException e) {
                        // no file picker (ActivityNotFoundException), or the system refused
                        sendEvent(NotesImport.backupError("read"));
                    }
                }
            });
        }

        /**
         * (2.0.0, group 4) "Open a file…" of the CAD tool: Android's file picker for one file (no permission); what is read is
         * announced by a "cadfile" event and taken by the page with {@link #cadPart} (CadImport).
         */
        @JavascriptInterface
        public void openCadFile() {
            onUi("openCadFile", new Runnable() {
                @Override
                public void run() {
                    try {
                        openForResult(CadImport.pickerIntent(), REQUEST_OPEN_CAD);
                    } catch (RuntimeException e) {
                        // no file picker (ActivityNotFoundException), or the system refused
                        sendEvent(CadImport.error("read", null));
                    }
                }
            });
        }

        /** (2.0.0) Part k of the CAD file read last, in Base64 ("" when there is none). */
        @JavascriptInterface
        public String cadPart(int k) {
            try {
                // ((2.0.0, the full suite f200d, QS10) every method of the page catches what it throws, as the others)
                return CadImport.part(k);
            } catch (Throwable e) {
                return "";
            }
        }

        /** (2.0.0) The CAD file read last is let go. */
        @JavascriptInterface
        public void cadDone() {
            try {
                CadImport.done();
            } catch (Throwable e) {
                Log.w(TAG, "cadDone", e); // quiet-ok: core/src/native.ts
            }
        }

        /**
         * (2.0.0, item 32) The reader of STEP and IGES (occt-import-js, GNU LGPL 2.1) is loaded by the page only when such a file is opened:
         * its two files in the app ("js" or "wasm", no other), whose size is asked first and whose parts are then taken in Base64.
         */
        @JavascriptInterface
        public long occtSize(String which) {
            try {
                return CadImport.occtSize(MainActivity.this, which);
            } catch (Throwable e) {
                return -1;
            }
        }

        @JavascriptInterface
        public String occtPart(String which, int k) {
            try {
                return CadImport.occtPart(which, k);
            } catch (Throwable e) {
                return "";
            }
        }

        /**
         * ((2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) The realistic view: the page gives a model of its 3D view as glTF (GLB),
         * its size first, then its parts in Base64, then opens the viewer (setup: the title, the unit, the box it sent, Vulkan or not,
         * the frames per second or not, its texts; JSON). Its answer comes back as a "realview" event. false: this build has no viewer,
         * or the model does not fit (64 MB at most).
         */
        @JavascriptInterface
        public boolean realBegin(double bytes) {
            try {
                return Real.begin(MainActivity.this, (long) bytes);
            } catch (Throwable e) { // (2.2.1, JV-5: little memory too; the page then draws it itself)
                Log.e(TAG, "realBegin", e);
                return false;
            }
        }

        @JavascriptInterface
        public boolean realPart(String b64) {
            try {
                return Real.part(b64);
            } catch (Throwable e) {
                Log.e(TAG, "realPart", e);
                return false;
            }
        }

        @JavascriptInterface
        public void realOpen(final String setup) {
            final Intent in = Real.open(MainActivity.this, setup);
            onUi("realOpen", new Runnable() {
                @Override
                public void run() {
                    if (in == null) {
                        sendEvent(Real.error("nofile"));
                        return;
                    }
                    try {
                        openForResult(in, REQUEST_REAL);
                    } catch (RuntimeException e) {
                        sendEvent(Real.error("absent"));
                    }
                }
            });
        }

        @JavascriptInterface
        public void occtDone() {
            try {
                CadImport.occtDone();
            } catch (Throwable e) {
                Log.w(TAG, "occtDone", e); // quiet-ok: core/src/native.ts
            }
        }

        /**
         * (2.0.0, item 33) Whether AR measuring can be used on this phone (asked when the AR tool opens, not before): "ready",
         * "notinstalled", "old", "unsupported", "checking" (ask again soon), "absent" (a build without ARCore) or "error".
         */
        @JavascriptInterface
        public String arState() {
            try {
                // (asked of ARCore on the main thread, as its own samples do; this thread of the page waits for it at most 2 s: then
                // "checking", and the page asks again)
                final String[] out = { "checking" };
                final java.util.concurrent.CountDownLatch done = new java.util.concurrent.CountDownLatch(1);
                ui.post(new Runnable() {
                    @Override
                    public void run() {
                        try {
                            out[0] = Ar.state(getApplicationContext());
                        } catch (Throwable e) {
                            out[0] = "error";
                        } finally {
                            done.countDown();
                        }
                    }
                });
                try {
                    if (!done.await(2, java.util.concurrent.TimeUnit.SECONDS)) return "checking";
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return "error";
                }
                return out[0];
            } catch (Throwable e) {
                return "error";
            }
        }

        /**
         * (2.0.0, item 33) AR measuring started by the person (setup: what to measure, the units, the texts; JSON): the camera permission
         * is asked first if it was not given (only here), then the AR screen opens; what it measured comes back as an "armeasure" event.
         */
        @JavascriptInterface
        public void arStart(final String setup) {
            if (setup == null || setup.length() > 20000) {
                sendEvent(Ar.error("failed"));
                return;
            }
            onUi("arStart", new Runnable() {
                @Override
                public void run() {
                    if (!Ar.built()) {
                        sendEvent(Ar.error("absent"));
                        return;
                    }
                    arSetup = setup;
                    if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) startAr();
                    else if (!asking) { // (NG-231: asked twice, Android refuses the second at once: "not allowed", with the question still open)
                        asking = true;
                        requestPermissions(new String[] { Manifest.permission.CAMERA }, REQUEST_CAMERA);
                    }
                }
            });
        }

        /** (2.0.0, item 33) The app's page in Android's settings, where the camera permission can be given after "Don't ask again". */
        @JavascriptInterface
        public void arSettings() {
            onUi("arSettings", new Runnable() {
                @Override
                public void run() {
                    try {
                        startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null)));
                    } catch (RuntimeException e) {
                        nativeFailed("arSettings", ""); // (no settings app)
                    }
                }
            });
        }

        /**
         * (1.18.0, ⑤) The practice problems and their answers printed for a class (QCalc Pro, asked for by the page): Android's
         * printing, which can also save a PDF ("Save as PDF"). The page made by the app is laid out in a WebView of its own,
         * without JavaScript, files, content or the network, and given to the PrintManager when it has loaded.
         */
        @JavascriptInterface
        public void printHtml(final String title, final String html) {
            if (title == null || html == null || title.length() > 120 || html.length() > MAX_PRINT) {
                nativeFailed("printHtml", html != null && html.length() > MAX_PRINT ? "long" : "");
                return;
            }
            onUi("printHtml", new Runnable() {
                @Override
                public void run() {
                    if (printView != null) printView.destroy();
                    final WebView w = new WebView(MainActivity.this);
                    WebSettings s = w.getSettings();
                    s.setJavaScriptEnabled(false);
                    s.setAllowFileAccess(false);
                    s.setAllowContentAccess(false);
                    s.setBlockNetworkLoads(true);
                    w.setWebViewClient(new WebViewClient() {
                        private boolean started;

                        /**
                         * (2.2.1, NG-227) All the pages of the app are drawn by one renderer, and Android closes the app when it goes away
                         * unless each WebView has this: this one, kept after a printing, had none, and the app was closed where it
                         * starts the page again (above) without it.
                         */
                        @Override
                        public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
                            if (view == printView) {
                                printView = null;
                                if (!started) nativeFailed("printHtml", "");
                            }
                            view.destroy();
                            return true;
                        }

                        @Override
                        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                            return true;
                        }

                        @Override
                        public void onPageFinished(WebView view, String url) {
                            if (started || view != printView || destroyed) return; // quiet-ok: another print has begun
                            started = true;
                            try {
                                String job = title.replaceAll("[^\\p{L}\\p{N} ()（）：:・.-]", "").trim();
                                if (job.isEmpty()) job = "QCalc";
                                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                                if (pm != null) pm.print(job, view.createPrintDocumentAdapter(job), null);
                                else nativeFailed("printHtml", "");
                            } catch (RuntimeException e) {
                                Log.e(TAG, "printHtml", e);
                                nativeFailed("printHtml", "");
                            }
                        }
                    });
                    printView = w;
                    w.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
                }
            });
        }

        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String text) {
            if (name == null || text == null || !FILE_NAME.matcher(name).matches()
                    || !(("text/csv".equals(mime) && name.endsWith(".csv")) || ("model/stl".equals(mime) && name.endsWith(".stl"))
                        || ("text/plain".equals(mime) && name.endsWith(".txt")) || ("application/json".equals(mime) && name.endsWith(".json")))
                    || text.length() > MAX_SAVE) {
                sendEvent(NOT_SAVED);
                return;
            }
            onUi("saveFile", new Runnable() {
                @Override
                public void run() {
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType(mime);
                    i.putExtra(Intent.EXTRA_TITLE, name);
                    if (opened) return; // quiet-ok: the picker of the first tap is open, and its end is told
                    keepPendingSave(text);
                    try {
                        openForResult(i, REQUEST_SAVE);
                    } catch (RuntimeException e) {
                        // no file picker (ActivityNotFoundException), or the system refused
                        closeSaveLater(saveId);
                        pendingSave = null;
                        saveId = null;
                        sendEvent(NOT_SAVED);
                    }
                }
            });
        }
    }
}
