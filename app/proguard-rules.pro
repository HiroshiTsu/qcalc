# R8 rules of QCalc's release build (1.18.3: R8 shrinks the release build, app/build.gradle).
# QCalc's own classes stay whole, with their names: the page calls the Java side by name (the methods of QalcNative, marked
# @JavascriptInterface), the purchase and the review sheet are made by name in the build with billing (Pro.java: PlayBilling,
# Review.java: PlayReview), the package check looks for some classes by name (Links, PlayBilling, PlayReview), and the crash
# reports of Google Play keep readable names. Only the libraries are shrunk (their own rules come with them).
-keep class io.github.hiroshitsu.qcalc.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-dontobfuscate
