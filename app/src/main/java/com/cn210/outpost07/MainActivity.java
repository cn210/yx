package com.cn210.outpost07;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Log;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * OUTPOST 07 — 全屏 WebView 宿主 + 自诊断。
 *
 * <p>网页游戏（Three.js + cannon-es）打包在 {@code app/src/main/assets/www/} 内，
 * 通过 {@link WebViewClient#shouldInterceptRequest} 把
 * {@code https://appassets.androidplatform.net/assets/www/...} 映射到 AssetManager。
 *
 * <p><b>为什么必须有自诊断</b>：真机黑屏时用户手上没有任何信息，而 {@code adb logcat}
 * 不是人人都有。这里做了四层兜底，任何一层出问题都会在屏幕上直接把原因打出来：
 * <ol>
 *   <li>WebView 创建失败（系统 WebView 缺失/被禁用）→ 直接显示原因；</li>
 *   <li>网页 JS 抛错 / Promise 拒绝 / WebGL2 不可用 → 由 {@code main.js} 调
 *       {@link JsBridge#fatal} 报上来；</li>
 *   <li>网页 20 秒内没有心跳（解析失败、分包加载失败、卡死）→ 原生侧探测并报错；</li>
 *   <li>WebView 渲染进程被系统回收（显存不足）→ {@link #onRenderProcessGone} 报错。</li>
 * </ol>
 * 屏幕上会显示 UA、WebGL2 是否可用、最后几十行 console 输出，可以直接截图发出来。
 *
 * <p>零 androidx 依赖：只继承 {@link Activity}，全屏由 framework 的
 * {@link WindowInsetsController}（API 30+）或 {@code setSystemUiVisibility}（API 26–29）完成。
 * 原因见 docs/ANDROID.md §7。
 */
public class MainActivity extends androidx.fragment.app.FragmentActivity
        implements org.godotengine.godot.GodotHost {

    private org.godotengine.godot.GodotFragment godotFragment;

    // ------------------------------------------------ GodotHost（G0 探针回调）
    @Override public android.app.Activity getActivity() { return this; }
    @Override public org.godotengine.godot.Godot getGodot() {
        return godotFragment != null ? godotFragment.getGodot() : null;
    }
    @Override public void onGodotMainLoopStarted() {
        // Godot 引擎主循环已启动（探针主场景运行中）→ 转交 WebView
        addLog("godot", "GodotProbe: onGodotMainLoopStarted -> godot_ready");
        deliverGodotReady();
    }

    private static final String TAG = "OUTPOST07";
    private static final String HOST = "appassets.androidplatform.net";
    private static final String INDEX_URL = "https://" + HOST + "/assets/www/index.html";

    /**
     * 看门狗：只在「心跳内容长时间不变」时判定失败，而不是从启动开始死等固定秒数。
     *
     * <p>为什么不用固定超时：模拟器 / 低端机上首帧初始化实测要 30–60 秒（软件渲染、
     * 大 HDRI + 29 个 GLB），固定 20 秒会把「只是慢」误判成「挂了」，反过来
     * 掩盖真正的问题。现在网页每 2 秒上报一次「阶段 + 进度」，只要内容在变就继续等。
     */
    /**
     * 【实测调整】90 s → 240 s。
     * 模拟器（软件渲染）里从 "init 87%" 走到 "init 100%" 实测要 90~140 秒
     * （大 HDRI + 29 个 GLB + 全屏 AO/Bloom 在 SwiftShader 上跑），
     * 90 s 会在真正 ready 之前就把面板弹出来，把"慢"判成"挂"。
     * 真机上这段一般在 5~15 秒内；240 s 只是给最慢的环境留余量，
     * 而且一旦收到 ready，面板会自动收起（见 JsBridge.heartbeat）。
     */
    private static final long STALL_TIMEOUT_MS = 240_000L;

    private final Handler ui = new Handler(Looper.getMainLooper());
    private final ArrayDeque<String> logLines = new ArrayDeque<>();
    private static final int LOG_CAPACITY = 240;

    private AssetManager assets;
    private FrameLayout root;
    private WebView webView;
    /** 上次渲染进程被回收的时间（自动重建防循环用，见 onRenderProcessGone）。 */
    private long lastRenderProcessGoneAt = 0L;

    // G0 探针：宿主实例静态引用（供 GodotProbeBridge 转交信号）；无 main.pck 资产时探针完全不启动
    private static volatile MainActivity sInstance;

    /** Godot 探针就绪信号入口（由 GodotHost 回调触发，切回 UI 线程转交 WebView）。 */
    public static void onGodotProbeReady() {
        MainActivity a = sInstance;
        if (a != null) a.deliverGodotReady();
    }

    private void deliverGodotReady() {
        ui.post(() -> {
            addLog("godot", "GodotProbe: godot_ready -> WebView");
            if (webView != null) {
                webView.evaluateJavascript(
                    "window.__onGodotProbe&&window.__onGodotProbe('godot_ready')", null);
            }
        });
    }

    /** G0：仅当 APK 内含探针项目文件 project.binary 时才挂载 1x1 的 GodotFragment（置于 WebView 之下，不可见）。 */
    private void startGodotProbeIfPresent() {
        boolean hasPck;
        try (java.io.InputStream in = getAssets().open("project.binary")) {
            hasPck = true;
        } catch (Throwable t) {
            hasPck = false;
        }
        if (!hasPck) {
            addLog("godot", "GodotProbe: 无 project.binary，跳过（主线纯 Web 模式）");
            return;
        }
        try {
            FrameLayout holder = new FrameLayout(this);
            holder.setId(View.generateViewId());
            root.addView(holder, 0, new FrameLayout.LayoutParams(1, 1));
            godotFragment = new org.godotengine.godot.GodotFragment();
            getSupportFragmentManager().beginTransaction()
                .add(holder.getId(), godotFragment)
                .commitNow();
            addLog("godot", "GodotProbe: GodotFragment 已挂载 (1x1, WebView 之下)");
        } catch (Throwable t) {
            // 探针失败绝不连累主线：记录后继续纯 Web 运行
            addLog("godot", "GodotProbe: 挂载失败，继续纯 Web: " + t);
            Log.e(TAG, "GodotProbe mount failed", t);
        }
    }

    private LinearLayout errorPanel;
    private TextView errorText;

    private boolean pageLoaded = false;
    private boolean jsAlive = false;
    private boolean isReady = false;
    private boolean ciAutoStarted = false;
    private long createdInitedAt = 0L;
    private String lastFatalTitle = null;

    // ------------------------------------------------------------------ 生命周期

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // 先把上次崩溃的记录读出来：如果这个 App 之前闪退过，这次开机第一眼就把原因写出来。
        // （写在最前面：万一这次也在初始化里崩，至少这段已经显示过了）
        final String lastCrash = readLastCrash();
        try {
            assets = getAssets();
            initUi();
        } catch (Throwable t) {
            // 原生层初始化失败：不走 Activity 崩溃，直接把堆栈显示出来（用户能截图/复制）
            Log.e(TAG, "初始化失败", t);
            showFatalFallback(t);
            return;
        }

        if (lastCrash != null) {
            showError("上次运行时崩溃了", lastCrash);
        }
    }

    /** 原生初始化主体（原 onCreate 内容）。 */
    private void initUi() {
        createdInitedAt = System.currentTimeMillis();

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        // 刘海屏机型：允许画面延伸到挖孔区域（API 28+）。放在代码里而不是 themes.xml，
        // 这样 minSdk 26 的资源文件不需要额外建 values-v28 目录
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 7, 10));
        root.setOnClickListener(v -> onCheatTap());
        setContentView(root);

        // ⚠️ 关键：沉浸式必须在 setContentView 之后。
        // setContentView 之前 DecorView 还不存在，API 30+ 的
        // getWindow().getInsetsController() 会抛 NullPointerException
        // （PhoneWindow.getInsetsController → mDecor 为 null），
        // 而它在 onCreate 里 → 进程当场崩溃 → 真机表现就是"一打开就闪退"。
        enterImmersiveMode();

        sInstance = this;
        createWebView();
        buildErrorPanel();
        buildNativeEntryButton();
        if (webView == null) {
            // createWebView() 已经用 showError 说明了原因（WebView 缺失/被停用），
            // 这里不要再往下走，否则 loadUrl 会 NPE 把那条说明盖掉
            return;
        }
        webView.loadUrl(INDEX_URL);

        addLog("app", "启动 · Android " + Build.VERSION.RELEASE
                + " (API " + Build.VERSION.SDK_INT + ") · " + Build.MANUFACTURER + " " + Build.MODEL);
        addLog("app", "WebView 内核： " + webViewPackageInfo());

        // 网页没起来就别让用户对着黑屏：从首帧起持续监测，一旦"没有进展"就摊开原因
        ui.postDelayed(this::watchdog, 15_000L);
    }

    /** 读上次崩溃记录（有就返回，没有返回 null），读完立刻删除避免反复提示。 */
    private String readLastCrash() {
        try {
            java.io.File f = new java.io.File(getFilesDir(), OutpostApp.CRASH_FILE);
            if (!f.exists()) return null;
            byte[] buf = new byte[(int) f.length()];
            try (java.io.FileInputStream in = new java.io.FileInputStream(f)) {
                int off = 0;
                while (off < buf.length) {
                    int n = in.read(buf, off, buf.length - off);
                    if (n < 0) break;
                    off += n;
                }
            }
            f.delete();
            return new String(buf, "UTF-8");
        } catch (Throwable t) {
            return null;
        }
    }

    /**
     * 原生初始化就失败时的最后兜底：此时 root/errorPanel 可能都没建好，
     * 所以用一个全新的 View 直接 setContentView。
     */
    private void showFatalFallback(Throwable t) {
        try {
            LinearLayout box = new LinearLayout(this);
            box.setOrientation(LinearLayout.VERTICAL);
            box.setBackgroundColor(Color.rgb(8, 10, 14));
            box.setPadding(dp(16), dp(40), dp(16), dp(16));

            TextView title = new TextView(this);
            title.setText("OUTPOST 07 — 无法启动");
            title.setTextColor(Color.rgb(255, 138, 43));
            title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
            box.addView(title);

            TextView body = new TextView(this);
            body.setText("设备：" + Build.MANUFACTURER + " " + Build.MODEL
                    + "\nAndroid " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n\n"
                    + stackOf(t));
            body.setTextColor(Color.rgb(212, 222, 235));
            body.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
            body.setTypeface(android.graphics.Typeface.MONOSPACE);
            body.setTextIsSelectable(true);
            ScrollView scroll = new ScrollView(this);
            scroll.addView(body);
            box.addView(scroll, new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

            setContentView(box);
        } catch (Throwable ignored) {
            // 连兜底界面都建不出来，只能交给系统 CRASH 对话框
        }
    }

    /** 创建 WebView。系统 WebView 缺失/被停用时这里会抛异常，必须兜住。 */
    @SuppressLint("SetJavaScriptEnabled")
    private void createWebView() {
        try {
            webView = new WebView(this);
        } catch (Throwable t) {
            showError("无法创建 WebView", "这台设备的 System WebView 缺失、被停用或版本过旧。\n"
                    + "设置 → 应用 → Android System WebView → 启用/更新后重开 App。\n\n"
                    + "Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n\n"
                    + stackOf(t));
            return;
        }

        webView.setBackgroundColor(Color.rgb(5, 7, 10));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);
        webView.setHorizontalScrollBarEnabled(false);
        // 不要给 WebView 强制 LAYER_TYPE_HARDWARE：WebGL 画布本来就由 GPU 合成，
        // 再套一层硬件层反而会多一次离屏合成，并在部分机型上导致 canvas 尺寸错乱。

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        // 允许通过 chrome://inspect 远程调试（adb 转发），出问题时能直接看 console
        WebView.setWebContentsDebuggingEnabled(true);

        webView.addJavascriptInterface(new JsBridge(), "AndroidHost");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                WebResourceResponse res = serveFromAssets(request.getUrl());
                return res != null ? res : super.shouldInterceptRequest(view, request);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageLoaded = true;
                // G0 探针延后到网页首屏之后启动：不抢首屏资源（启动时序是 G0 要测的数据点之一）
                ui.postDelayed(MainActivity.this::startGodotProbeIfPresent, 3_000L);
                addLog("nav", "页面加载完成：" + url);
                // 页面刚加载完时立刻探测一次，把 UA / WebGL2 结果记下来
                ui.postDelayed(MainActivity.this::probe, 2_500L);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request,
                                        WebResourceError error) {
                if (!request.isForMainFrame()) return; // 子资源 404 不算致命
                showError("页面加载失败",
                        "GET " + request.getUrl() + "\n"
                                + error.getErrorCode() + " " + error.getDescription() + "\n\n"
                                + "通常意味着 assets/www/ 里的产物缺失（需要在电脑上跑 npm run android:web）。");
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // 渲染进程被系统杀掉（最常见的是显存不足 / 驱动崩溃）。
                // 60 秒内第一次：自动重建 WebView 继续游戏，不把用户直接卡在错误页；
                // 短时间内反复崩才停下报错，防无限重建循环。
                long now = SystemClock.uptimeMillis();
                destroyWebView();
                if (now - lastRenderProcessGoneAt < 60_000L) {
                    showError("WebView 渲染进程崩溃",
                            "detail.crashed=" + detail.didCrash()
                                    + "\n系统回收了 WebView 的渲染进程，通常是显存不足或显卡驱动崩溃。\n"
                                    + "已自动恢复过一次仍崩溃。可以点「重新加载」再试；如果反复出现，请把这段信息发出来。");
                } else {
                    lastRenderProcessGoneAt = now;
                    addLog("app", "渲染进程被回收 (crashed=" + detail.didCrash() + ")，自动重建 WebView");
                    createWebView();
                    if (webView != null) webView.loadUrl(INDEX_URL);
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage msg) {
                String line = "[" + msg.messageLevel() + "] " + msg.message()
                        + "  @" + shortSource(msg.sourceId()) + ":" + msg.lineNumber();
                Log.d(TAG, line);
                addLog("js", line);
                return true;
            }
        });

        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private void destroyWebView() {
        if (webView == null) return;
        root.removeView(webView);
        webView.destroy();
        webView = null;
    }

    private void reload() {
        hideError();
        jsAlive = false;
        pageLoaded = false;
        if (webView == null) {
            createWebView();
        } else {
            webView.reload();
        }
        webView.loadUrl(INDEX_URL);
    }

    // ------------------------------------------------------------------ 自诊断

    /** 最近一次心跳的内容与时间，用来判断是否"卡住"而不是"慢"。 */
    private volatile String lastBeat = "";
    private volatile long lastBeatAt = 0L;

    /** JS 侧通过 window.AndroidHost 调进来的接口。 */
    private class JsBridge {
        @JavascriptInterface
        public void heartbeat(String stage) {
            jsAlive = true;
            if (stage != null && stage.startsWith("ready")) {
                isReady = true;
                // CI 截图对比专用：adb 传 ci_autostart 时 ready 后自动点「点击进入」
                // （坐标点按在模拟器里不可靠，还可能误触画质按钮；普通用户无此参数不受影响）
                if (!ciAutoStarted && getIntent() != null
                        && getIntent().getBooleanExtra("ci_autostart", false)) {
                    ciAutoStarted = true;
                    ui.postDelayed(() -> {
                        if (webView != null) {
                            webView.evaluateJavascript(
                                "document.getElementById('btn-play')&&document.getElementById('btn-play').click()",
                                null);
                            Log.d(TAG, "CI autostart: btn-play clicked");
                        }
                    }, 1200L);
                }
                // 看门狗可能已经因为"长时间没进展"报过警，但网页其实只是慢。
                // 一旦真的 ready 就把那个面板收起来，否则会盖住游戏画面。
                if (lastFatalTitle != null && lastFatalTitle.startsWith("加载卡住")) {
                    hideError();
                }
                // ready 之后再量一次布局：加载过程中的 0 尺寸是正常的（菜单还隐藏着），
                // 真正要看的是"画面已经该显示出来之后"的尺寸。
                ui.postDelayed(MainActivity.this::probe, 800L);
            }
            if (stage != null && !stage.equals(lastBeat)) {
                lastBeat = stage;
                lastBeatAt = System.currentTimeMillis();
                Log.d(TAG, "heartbeat: " + stage);
            }
            // 读屏时不出错就行
            if (lastBeatAt == 0L) lastBeatAt = System.currentTimeMillis();
        }

        @JavascriptInterface
        public void log(String level, String message) {
            Log.d(TAG, "[" + level + "] " + message);
            ui.post(() -> addLog(level, message));
        }

        @JavascriptInterface
        public void fatal(String title, String detail) {
            ui.post(() -> showError(title, detail));
        }
    }

    /** 在页面里跑一段 JS，问它「你活着吗、WebGL2 能用吗」。 */
    private void probe() {
        if (webView == null) return;
        final String script =
                "(function(){try{"
                        + "var c=document.createElement('canvas');"
                        + "var g2=c.getContext('webgl2');"
                        + "var g1=g2?null:c.getContext('webgl');"
                        + "return JSON.stringify({hb:!!window.__hb,stage:window.__stage||null,"
                        + "webgl2:!!g2,webgl1:!!g1,ua:navigator.userAgent,"
                        // 【布局诊断】真机/模拟器上出现过"锁了横屏但网页按竖屏宽度排版"，
                        // 这几个值能一次性分清是 Activity 方向、WebView 尺寸、
                        // 还是 CSS 视口（visualViewport）三者中的哪一个没更新。
                        + "innerW:window.innerWidth,innerH:window.innerHeight,"
                        + "outerW:window.outerWidth,outerH:window.outerHeight,"
                        + "dpr:window.devicePixelRatio,"
                        + "visW:window.visualViewport?window.visualViewport.width:null,"
                        + "visH:window.visualViewport?window.visualViewport.height:null,"
                        + "docW:document.documentElement.clientWidth,"
                        + "docH:document.documentElement.clientHeight,"
                        + "screenW:screen.width,screenH:screen.height,"
                        + "orient:screen.orientation?screen.orientation.type:null,"
                        + "wvW:" + (webView == null ? -1 : webView.getWidth())
                        + ",wvH:" + (webView == null ? -1 : webView.getHeight())
                        + ",wvScreenW:" + screenWidthPx()
                        + ",wvScreenH:" + screenHeightPx()
                        // canvas 的实际像素尺寸与 CSS 尺寸：布局坏没坏一看就知道
                        + ",cvW:" + new String("(function(){var c=document.querySelector('canvas');return c?c.width:-1;}())").toString()
                        + ",cvH:" + new String("(function(){var c=document.querySelector('canvas');return c?c.height:-1;}())").toString()
                        // 逐层量一遍祖先链：谁先变成 0，问题就在谁身上
                        + ",chain:" + new String("(function(){"
                        + "var out=[],c=document.querySelector('canvas');"
                        + "while(c){var r=c.getBoundingClientRect();"
                        + "out.push((c.id||c.tagName)+':'+Math.round(r.width)+'x'+Math.round(r.height));"
                        + "c=c.parentElement;}"
                        + "return out.join(' < ');}())").toString()
                        + ",bodyClass:" + new String("document.body.className||'-'").toString()
                        + ",cvCssW:" + new String("(function(){var c=document.querySelector('canvas');return c?c.clientWidth:-1;}())").toString()
                        + ",cvCssH:" + new String("(function(){var c=document.querySelector('canvas');return c?c.clientHeight:-1;}())").toString()
                        + ",menuW:" + new String("(function(){var m=document.getElementById('menu');return m?Math.round(m.getBoundingClientRect().width):-1;}())").toString()
                        + ",menuH:" + new String("(function(){var m=document.getElementById('menu');return m?Math.round(m.getBoundingClientRect().height):-1;}())").toString()
                        + "});"
                        + "}catch(e){return JSON.stringify({probeError:String(e&&e.message||e)});}})()";
        webView.evaluateJavascript(script, value -> {
            addLog("probe", value == null ? "null" : value);
            if (value != null && value.contains("\"webgl2\":false") && value.contains("\"webgl1\":false")) {
                showError("设备不支持 WebGL",
                        "WebView 里既拿不到 WebGL2 也拿不到 WebGL。\n"
                                + "多半是 System WebView 版本太旧或被系统限制。\n\n探测结果：\n" + value);
            }
        });
    }

    /**
     * 看门狗：每 5 秒检查一次。
     * <ul>
     *   <li>已经 ready 或者已经报过错 → 什么都不做；</li>
     *   <li>心跳内容还在变（阶段/进度在推进）→ 继续等，慢不算失败；</li>
     *   <li>超过 {@link #STALL_TIMEOUT_MS} 没有任何进展 → 把原因摊开。</li>
     * </ul>
     */
    private void watchdog() {
        if (lastFatalTitle != null) return;
        if (isReady) return;

        long now = System.currentTimeMillis();
        long idle = lastBeatAt == 0L ? -1L : now - lastBeatAt;

        if (!jsAlive) {
            if (idle < 0 && now - createdInitedAt > 12_000L) {
                probe();  // 一直没心跳：先探一次再下结论
            }
        } else if (idle > STALL_TIMEOUT_MS) {
            probe();
            showError("加载卡住了（超过 " + (STALL_TIMEOUT_MS / 1000) + " 秒没有进展）",
                    "最后心跳：" + lastBeat + "\n"
                            + "页面" + (pageLoaded ? "已加载完成" : "尚未加载完成") + "。\n\n"
                            + "常见原因：\n"
                            + "· 显存不足，WebGL 创建纹理时卡死（低端机常见）\n"
                            + "· 资源读取失败（assets/www 不完整）\n"
                            + "· System WebView 版本过旧\n\n"
                            + "真机上可以试试点「重新加载」，或把日志发出来。");
            return;
        }
        ui.postDelayed(this::watchdog, 5_000L);
    }

    /**
     * 追加一行日志。
     *
     * 【真机/模拟器实测崩溃】原实现在这里直接调用 errorText.setText(renderLog())：
     *   java.lang.IllegalStateException: View with id 16908290: android.widget.FrameLayout
     *     #onMeasure() did not set the measured dimension by calling setMeasuredDimension()
     *   在 LinearLayout.measureVertical → FrameLayout.onMeasure 的布局过程里被调到了。
     * 触发条件不难凑齐：上一次运行崩溃过 → onCreate 里 showError("上次运行时崩溃了")
     * 让诊断面板一直是 VISIBLE → 网页每输出一条 console 就 setText 一次
     * （日志最多 240 行，等于把一大段多行文本反复塞进 TextView，每次都 requestLayout），
     * 一旦撞上遍历（traversal）就重入崩溃。
     *
     * 现在：① 只在面板可见时才更新；② 用 post 推到下一轮消息队列，绝不在遍历中执行；
     *      ③ 400 ms 节流，避免每条 console 都触发一次全量布局。
     */
    private void addLog(String tag, String message) {
        String line = "[" + tag + "] " + message;
        // 同时写 logcat：原来只进内存队列，于是 CI 里导出 logcat 看不到任何 console/probe 记录，
        // 排障时等于没有（实测踩到：probe 的视口尺寸就是这么丢的）。
        Log.d(TAG, line);
        synchronized (logLines) {
            logLines.addLast(line);
            while (logLines.size() > LOG_CAPACITY) logLines.removeFirst();
        }
        scheduleLogRefresh();
    }

    private volatile long lastLogRefreshAt = 0L;
    private boolean logRefreshPending = false;

    private void scheduleLogRefresh() {
        if (errorPanel == null || errorPanel.getVisibility() != View.VISIBLE) return;
        if (logRefreshPending) return;
        long now = System.currentTimeMillis();
        long wait = Math.max(0L, 400L - (now - lastLogRefreshAt));
        logRefreshPending = true;
        ui.postDelayed(() -> {
            logRefreshPending = false;
            lastLogRefreshAt = System.currentTimeMillis();
            if (errorPanel == null || errorPanel.getVisibility() != View.VISIBLE) return;
            if (isFinishing() || isDestroyed()) return;
            try {
                errorText.setText(renderLog());
            } catch (Throwable ignored) {
                // 诊断面板本身不应该把 App 弄崩
            }
        }, wait);
    }

    private String renderLog() {
        StringBuilder sb = new StringBuilder();
        synchronized (logLines) {
            for (String l : logLines) sb.append(l).append('\n');
        }
        return sb.toString();
    }

    // ------------------------------------------------------------------ 错误面板

    /** 原生 C++ 模式入口（N1a）：右上角小按钮，进入应用内原生渲染，不经 WebView 显示。 */
    private void buildNativeEntryButton() {
        Button b = new Button(this);
        b.setText("原生 NATIVE");
        b.setTextSize(11);
        b.setAlpha(0.75f);
        b.setOnClickListener(v -> {
            try {
                startActivity(new Intent(this, NativeGameActivity.class));
            } catch (Throwable t) {
                showError("原生模式启动失败", stackOf(t));
            }
        });
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        lp.gravity = Gravity.TOP | Gravity.RIGHT;
        lp.setMargins(0, 10, 12, 0);
        root.addView(b, lp);
    }

    private void buildErrorPanel() {
        errorPanel = new LinearLayout(this);
        errorPanel.setOrientation(LinearLayout.VERTICAL);
        errorPanel.setBackgroundColor(Color.rgb(8, 10, 14));
        errorPanel.setPadding(dp(16), dp(40), dp(16), dp(16));
        errorPanel.setVisibility(View.GONE);
        errorPanel.setClickable(true);

        TextView title = new TextView(this);
        title.setText("OUTPOST 07 — 启动诊断");
        title.setTextColor(Color.rgb(255, 138, 43));
        title.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        errorPanel.addView(title);

        ScrollView scroll = new ScrollView(this);
        LinearLayout.LayoutParams scrollLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
        scrollLp.topMargin = dp(12);
        scroll.setLayoutParams(scrollLp);

        errorText = new TextView(this);
        errorText.setTextColor(Color.rgb(212, 222, 235));
        errorText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
        errorText.setTypeface(android.graphics.Typeface.MONOSPACE);
        errorText.setTextIsSelectable(true);
        scroll.addView(errorText, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        errorPanel.addView(scroll);

        LinearLayout buttons = new LinearLayout(this);
        buttons.setOrientation(LinearLayout.HORIZONTAL);
        buttons.setPadding(0, dp(12), 0, 0);

        buttons.addView(makeButton("重新加载", this::reload));
        buttons.addView(makeButton("复制日志", this::copyLog));
        buttons.addView(makeButton("关闭", this::hideError));
        errorPanel.addView(buttons);

        root.addView(errorPanel, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }

    private Button makeButton(String label, Runnable action) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        b.setOnClickListener(v -> action.run());
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0,
                ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        lp.setMarginEnd(dp(8));
        b.setLayoutParams(lp);
        return b;
    }

    private void showError(String title, String detail) {
        lastFatalTitle = title;
        Log.e(TAG, title + "\n" + detail);
        addLog("fatal", title);
        if (errorPanel == null) return; // WebView 创建前就失败，交给 createWebView 里的日志
        errorText.setText(title + "\n" + repeat('=', title.length()) + "\n\n"
                + detail + "\n\n---- 运行日志 ----\n" + renderLog());
        errorPanel.setVisibility(View.VISIBLE);
    }

    private void hideError() {
        lastFatalTitle = null;
        if (errorPanel != null) errorPanel.setVisibility(View.GONE);
    }

    private void copyLog() {
        ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        if (cm == null) return;
        cm.setPrimaryClip(ClipData.newPlainText("OUTPOST07 log", renderLog()));
        addLog("ui", "日志已复制到剪贴板");
    }

    /** 左上角连点三次可以随时打开诊断面板（不依赖 adb）。 */
    private void onCheatTap() {
        long now = System.currentTimeMillis();
        if (now - lastTapAt > 900) tapsCount = 0;
        lastTapAt = now;
        if (++tapsCount >= 3) {
            tapsCount = 0;
            if (errorPanel != null) {
                String log = renderLog();
                errorText.setText("手动打开的诊断面板\n\n"
                        + "Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n"
                        + Build.MANUFACTURER + " " + Build.MODEL + "\n\n"
                        + "---- 运行日志 ----\n" + log);
                errorPanel.setVisibility(View.VISIBLE);
            }
        }
    }

    private int tapsCount = 0;
    private long lastTapAt = 0;

    // ------------------------------------------------------------------ 沉浸式全屏

    private void enterImmersiveMode() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController c;
            try {
                // DecorView 还没 attach 时这里会 NPE（见 initUi 里的注释），
                // 全屏只是"锦上添花"，绝不能因为它让进程挂掉
                c = getWindow().getInsetsController();
            } catch (Throwable t) {
                Log.w(TAG, "insetsController 不可用，稍后重试：" + t);
                return;
            }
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

    // ------------------------------------------------------------------ 资源拦截

    private WebResourceResponse serveFromAssets(Uri url) {
        if (url == null || !HOST.equals(url.getHost())) return null;

        String path = url.getPath();
        if (path == null) path = "/";
        if (path.endsWith("/")) path = path + "index.html";
        String assetPath = path.startsWith("/") ? path.substring(1) : path;
        // ⚠️ AssetManager.open() 的路径是相对 "assets/" 的，
        // 而 URL 是 /assets/www/index.html —— 必须去掉这个前缀，
        // 否则实际去读 assets/assets/www/index.html，永远 404（真机上表现为永久黑屏）。
        if (assetPath.startsWith("assets/")) {
            assetPath = assetPath.substring("assets/".length());
        }

        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "no-cache");
        String mime = mimeTypeOf(assetPath);
        String charset = isText(mime) ? "utf-8" : null;

        try {
            InputStream stream = assets.open(assetPath);
            return new WebResourceResponse(mime, charset, 200, "OK", headers, stream);
        } catch (IOException e) {
            Log.w(TAG, "asset not found: " + assetPath);
            addLog("404", assetPath);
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

    // ------------------------------------------------------------------ 工具

    private int screenWidthPx() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            android.graphics.Rect b = getWindowManager().getCurrentWindowMetrics().getBounds();
            return b.width();
        }
        android.util.DisplayMetrics m = new android.util.DisplayMetrics();
        getWindowManager().getDefaultDisplay().getMetrics(m);
        return m.widthPixels;
    }

    private int screenHeightPx() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            android.graphics.Rect b = getWindowManager().getCurrentWindowMetrics().getBounds();
            return b.height();
        }
        android.util.DisplayMetrics m = new android.util.DisplayMetrics();
        getWindowManager().getDefaultDisplay().getMetrics(m);
        return m.heightPixels;
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    /** System WebView 的包名+版本，黑屏排查第一现场（老内核不认新语法会整包不执行）。 */
    private String webViewPackageInfo() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                android.content.pm.PackageInfo pi = WebView.getCurrentWebViewPackage();
                if (pi != null) {
                    return pi.packageName + " " + pi.versionName
                            + " (Chromium " + WebView.getCurrentWebViewPackage().versionName + ")";
                }
                return "无法获取（System WebView 可能缺失/被停用）";
            } catch (Throwable t) {
                return "读取失败：" + t;
            }
        }
        return "API " + Build.VERSION.SDK_INT + "（无法查询版本）";
    }

    private static String shortSource(String src) {
        if (src == null) return "?";
        int i = src.lastIndexOf('/');
        return i >= 0 ? src.substring(i + 1) : src;
    }

    private static String stackOf(Throwable t) {
        StringWriter sw = new StringWriter();
        t.printStackTrace(new PrintWriter(sw));
        return sw.toString();
    }

    private static String repeat(char c, int n) {
        StringBuilder sb = new StringBuilder(n);
        for (int i = 0; i < n; i++) sb.append(c);
        return sb.toString();
    }

    // ------------------------------------------------------------------ 生命周期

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
        destroyWebView();
        super.onDestroy();
    }
}
