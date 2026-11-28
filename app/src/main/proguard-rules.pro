# R8 / ProGuard 规则
#
# 本应用只是一个 WebView 宿主，Java 侧不涉及反射调用，
# 因此保留默认规则即可；这里额外确保 WebView 相关回调不被裁剪。

-keepclassmembers class * extends android.webkit.WebViewClient {
    public *;
}
-keepclassmembers class * extends android.webkit.WebChromeClient {
    public *;
}
