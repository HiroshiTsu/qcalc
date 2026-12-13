# R8 rules of QCalc's release build (1.18.3: R8 shrinks the release build, app/build.gradle). (1.20.0, the review of 12-03 11:10, 4:
# QCalc's own classes are optimized too, as Play Console recommends: only what is reached by name is kept, with its name.)
# - The page calls the Java side by name: the methods of MainActivity.JsApi marked @JavascriptInterface (the default rules of AGP,
#   proguard-android-optimize.txt, have this rule too, and keep RuntimeVisibleAnnotations, which WebView reads).
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
# - The purchase and the review sheet are made by name in the build with billing: Pro.java, Class.forName of PlayBilling with the
#   constructor (Context, Pro.Owner); Review.java, PlayReview with none. Kept whole: they are seen only through Pro.Store and
#   Review.Asker, and only these objects implement them.
-keep class io.github.hiroshitsu.qcalc.PlayBilling { *; }
-keep class io.github.hiroshitsu.qcalc.PlayReview { *; }
# - (2.0.0, item 33) AR measuring is reached by name (Ar.java: Class.forName and the method state), so that app/src builds without
#   ARCore; the AR screen is kept by the manifest. ARCore keeps what it needs with its own rules (proguard.txt in its AAR).
-keep class io.github.hiroshitsu.qcalc.ArSupport { public static java.lang.String state(android.content.Context); }
# - ((2.1.0, feature/ar-filament) what draws with Filament is made by name too (ArMeasureActivity, Backdrop.CLASS), so that app/src and
#   app/src-ar build without Filament. Filament keeps what its native code reaches with its own rules (proguard.txt in its AAR).
-keep class io.github.hiroshitsu.qcalc.FilamentBackdrop { <init>(); }
# - The package check of each version looks for the class Links (the links of "Send feedback") in the dex.
-keep class io.github.hiroshitsu.qcalc.Links
# The activity, the widget, the share provider and the tile are kept by the rules that AAPT writes from the manifest. All the rest of
# QCalc may be optimized (inlined, merged, removed when unused). Names are not changed: crash reports stay readable (mapping.txt, sent
# with the bundle, gives the lines of inlined code).
-dontobfuscate
