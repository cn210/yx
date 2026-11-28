package com.example.myapplication;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * OUTPOST 07 — 全屏 WebView 宿主。
 *
 * <p>网页游戏（Three.js + cannon-es）打包在 {@code app/src/main/assets/www/} 内，
 * 通过 {@link WebViewClient#shouldInterceptRequest} 把
 * {@code https://appassets.androidplatform.net/assets/www/...} 映射到 AssetManager。
 *
 * <p>为什么用 https + 拦截，而不是 file://：
 * <ul>
 *   <li>https 是安全上下文，ES Module / fetch / WebGL 扩展都能正常工作</li>
 *   <li>不需要开启 {@code allowFileAccess}（更安全）</li>
 *   <li>资源和 index.html 同源，Vite 产物的相对路径 {@code ./assets/...} 直接可用</li>
 * </ul>
 *
 * <p><b>零 androidx 依赖</b>：本类只继承 {@link Activity}，全屏由 framework 的
 * {@link WindowInsetsController}（API 30+）或 {@code setSystemUiVisibility}（API 26–29）完成。
 * 原因见 docs/ANDROID.md「为什么不用 AppCompat」：Code on the Go 的本地 maven 仓库里
 * androidx 传递依赖（drawerlayout / customview 等）经常缺 AAR，会让
 * {@code :app:dataBindingMergeDependencyArtifactsDebug} 直接失败。
 *
 * <p>手机没有键盘，所以：沉浸式全屏、屏幕常亮、横竖屏自由旋转、禁用手势缩放。
 */
public class MainActivity extends Activity {

    private static final String TAG = "OUTPOST07";
    private static final String HOST = "appassets.androidplatform.net";
    private static final String INDEX_URL = "https://" + HOST + "/assets/www/index.html";

    private WebView webView;
    private AssetManager assets;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        assets = getAssets();

        // --- 沉浸式全屏：在 setContentView 之前设置更稳（避免首帧闪状态栏）---
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        // 刘海屏机型：允许画面延伸到挖孔区域（API 28+）。放在代码里而不是 themes.xml，
        // 这样 minSdk 26 的资源文件不需要额外建 values-v28 目录
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        enterImmersiveMode();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(5, 7, 10));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        // 不要给 WebView 强制 LAYER_TYPE_HARDWARE：WebGL 画布本来就由 GPU 合成，
        // 再套一层硬件层反而会多一次离屏合成，并在部分机型上导致 canvas 尺寸错乱。

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        // 触屏：禁用手势缩放 / 双击缩放 / 文本自动缩放（会影响指针坐标）
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        // 安全：所有资源走拦截器，关闭本地文件与内容提供器访问
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                WebResourceResponse res = serveFromAssets(request.getUrl());
                return res != null ? res : super.shouldInterceptRequest(view, request);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage msg) {
                Log.d(TAG, msg.message() + " @" + msg.sourceId() + ":" + msg.lineNumber());
                return true;
            }
        });

        FrameLayout container = new FrameLayout(this);
        container.addView(webView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(container);

        webView.loadUrl(INDEX_URL);
    }

    /**
     * 隐藏状态栏与导航栏。API 30+ 用 WindowInsetsController（可配置"上滑临时唤出"），
     * API 26–29 退回老的 setSystemUiVisibility（同样的效果，只是不可配置手势）。
     */
    private void enterImmersiveMode() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    /**
     * 把 https://appassets.androidplatform.net/&lt;path&gt; 映射到 assets/&lt;path&gt;。
     * 返回 null 表示不是本应用要处理的请求。
     */
    private WebResourceResponse serveFromAssets(Uri url) {
        if (url == null || !HOST.equals(url.getHost())) return null;

        String path = url.getPath();
        if (path == null) path = "/";
        if (path.endsWith("/")) path = path + "index.html";
        String assetPath = path.startsWith("/") ? path.substring(1) : path;

        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "no-cache");
        String mime = mimeTypeOf(assetPath);
        String charset = isText(mime) ? "utf-8" : null;

        try {
            InputStream stream = assets.open(assetPath);
            return new WebResourceResponse(mime, charset, 200, "OK", headers, stream);
        } catch (IOException e) {
            Log.w(TAG, "asset not found: " + assetPath);
            byte[] body = ("Not found: " + assetPath).getBytes();
            return new WebResourceResponse(
                    "text/plain", "utf-8", 404, "Not Found", headers,
                    new ByteArrayInputStream(body));
        }
    }

    private static String mimeTypeOf(String path) {
        String p = path.toLowerCase(Locale.US);
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js") || p.endsWith(".mjs")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".hdr")) return "application/octet-stream";
        if (p.endsWith(".glb")) return "model/gltf-binary";
        if (p.endsWith(".gltf")) return "model/gltf+json";
        if (p.endsWith(".ogg")) return "audio/ogg";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".wasm")) return "application/wasm";
        return "application/octet-stream";
    }

    private static boolean isText(String mime) {
        return mime.startsWith("text/")
                || mime.equals("application/json")
                || mime.equals("image/svg+xml")
                || mime.equals("model/gltf+json");
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        // 用户从通知栏/多任务切回来时，系统会把状态栏放回来，这里重新收起
        if (hasFocus) enterImmersiveMode();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
            webView.resumeTimers();
        }
        enterImmersiveMode();
    }

    @Override
    protected void onPause() {
        // 两个 onPause/onResume 是 WebView 自己的生命周期回调（不是 Activity 的），
        // 用来让网页在切后台时停下来，省电也避免后台继续跑 rAF
        if (webView != null) {
            webView.onPause();
            webView.pauseTimers();   // 静态方法的实例调用写法，等价于 WebView.pauseTimers()
        }
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
