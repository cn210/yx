package com.example.myapplication;

import android.annotation.SuppressLint;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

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
 * <p>手机没有键盘，所以：沉浸式全屏、屏幕常亮、横竖屏自由旋转、禁用手势缩放。
 */
public class MainActivity extends AppCompatActivity {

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

        // --- 沉浸式全屏（隐藏状态栏 / 导航栏，向上滑动可临时唤出）---
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        controller.hide(WindowInsetsCompat.Type.systemBars());
        controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(5, 7, 10));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
        webView.getSettings().setLoadWithOverviewMode(true);
        webView.getSettings().setUseWideViewPort(true);
        webView.getSettings().setSupportZoom(false);
        webView.getSettings().setBuiltInZoomControls(false);
        webView.getSettings().setDisplayZoomControls(false);
        // 安全：所有资源走拦截器，关闭本地文件与内容提供器访问
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    @NonNull WebView view, @NonNull WebResourceRequest request) {
                WebResourceResponse res = serveFromAssets(request.getUrl());
                return res != null ? res : super.shouldInterceptRequest(view, request);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(@NonNull ConsoleMessage msg) {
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
        // WASM / SharedArrayBuffer 之类的优化在 WebView 中可能用到，这里保持最小头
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
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
            webView.resumeTimers();
        }
        WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView())
                .hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            webView.onPause();
            webView.pauseTimers();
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
