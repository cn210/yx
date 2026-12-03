package com.cn210.outpost07;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.SoundPool;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.Surface;
import android.view.SurfaceHolder;
import android.view.SurfaceView;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.TextView;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * 原生 C++ 游戏（默认入口）：画面完全由应用进程内的原生引擎（EGL/OpenGL ES）渲染，
 * WebView 与 Godot 都不参与显示。执行环境在应用自身，不存在 WebView 那种
 * "GPU 进程被回收 → WebGL 上下文丢失 → 卡恢复页"的问题。
 *
 * Java 侧只做：提供 Surface、转发触摸/按钮、SoundPool 音效、HUD 文本。
 * 游戏规则、AI、物理、渲染全在 native_engine.cpp。
 */
public class NativeGameActivity extends Activity implements SurfaceHolder.Callback {

    static {
        System.loadLibrary("outpost_native");
    }

    private native void nativeStart(Surface surface, android.content.res.AssetManager assetManager);
    private native void nativeSetSurface(Surface surface);
    private native void nativeStop();
    private native void nativeTouch(int action, int pointerId, float x, float y, int surfaceW);
    private native void nativeButton(int id, boolean down);

    private SurfaceView surfaceView;
    private TextView fpsText;
    private TextView hudText;
    private View hurtOverlay;
    private boolean started = false;

    private SoundPool soundPool;
    private final Map<String, Integer> soundIds = new HashMap<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 7, 10));

        surfaceView = new SurfaceView(this);
        surfaceView.getHolder().addCallback(this);
        root.addView(surfaceView, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        hurtOverlay = new View(this);
        hurtOverlay.setBackgroundColor(Color.rgb(200, 30, 20));
        hurtOverlay.setAlpha(0f);
        root.addView(hurtOverlay, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        fpsText = new TextView(this);
        fpsText.setTextColor(Color.rgb(160, 230, 250));
        fpsText.setTextSize(12);
        fpsText.setText("NATIVE C++ · 加载中…");
        FrameLayout.LayoutParams fp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        fp.gravity = Gravity.TOP | Gravity.LEFT;
        fp.setMargins(24, 16, 0, 0);
        root.addView(fpsText, fp);

        hudText = new TextView(this);
        hudText.setTextColor(Color.rgb(235, 245, 250));
        hudText.setTextSize(15);
        hudText.setText("HP 100 · 弹药 30/120");
        FrameLayout.LayoutParams hp2 = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        hp2.gravity = Gravity.BOTTOM | Gravity.LEFT;
        hp2.setMargins(24, 0, 0, 24);
        root.addView(hudText, hp2);

        // 准星对齐网页版：圆环 + 中心点（原来是「+」字，与网页版不一致）
        android.view.View cross = new android.view.View(this) {
            private final android.graphics.Paint paint = new android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG);
            @Override protected void onDraw(android.graphics.Canvas canvas) {
                float cx = getWidth() / 2f, cy = getHeight() / 2f;
                float density = getResources().getDisplayMetrics().density;
                paint.setStyle(android.graphics.Paint.Style.STROKE);
                paint.setStrokeWidth(1.6f * density);
                paint.setColor(Color.argb(200, 235, 248, 255));
                canvas.drawCircle(cx, cy, 24 * density, paint);
                paint.setStyle(android.graphics.Paint.Style.FILL);
                canvas.drawCircle(cx, cy, 2.6f * density, paint);
            }
        };
        int crossSize = (int) (56 * getResources().getDisplayMetrics().density);
        FrameLayout.LayoutParams cp = new FrameLayout.LayoutParams(crossSize, crossSize);
        cp.gravity = Gravity.CENTER;
        root.addView(cross, cp);

        Button webBtn = new Button(this);
        webBtn.setText("Web 版");
        webBtn.setTextSize(11);
        webBtn.setAlpha(0.7f);
        webBtn.setOnClickListener(v -> {
            try { startActivity(new Intent(this, MainActivity.class)); } catch (Throwable ignored) { }
        });
        FrameLayout.LayoutParams wp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        wp.gravity = Gravity.TOP | Gravity.RIGHT;
        wp.setMargins(0, 10, 12, 0);
        root.addView(webBtn, wp);

        // 开火按钮（右下大圆按钮，按住连发）
        Button fire = new Button(this);
        fire.setText("开火");
        fire.setTextSize(16);
        fire.setAlpha(0.75f);
        fire.setOnTouchListener((v, e) -> {
            if (e.getActionMasked() == MotionEvent.ACTION_DOWN) nativeButton(0, true);
            else if (e.getActionMasked() == MotionEvent.ACTION_UP
                    || e.getActionMasked() == MotionEvent.ACTION_CANCEL) nativeButton(0, false);
            return true;
        });
        FrameLayout.LayoutParams fireP = new FrameLayout.LayoutParams(300, 300);
        fireP.gravity = Gravity.BOTTOM | Gravity.RIGHT;
        fireP.setMargins(0, 0, 36, 90);
        root.addView(fire, fireP);

        Button reload = new Button(this);
        reload.setText("换弹");
        reload.setAlpha(0.75f);
        reload.setOnClickListener(v -> nativeButton(1, true));
        FrameLayout.LayoutParams rp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        rp.gravity = Gravity.BOTTOM | Gravity.RIGHT;
        rp.setMargins(0, 0, 360, 110);
        root.addView(reload, rp);

        Button jump = new Button(this);
        jump.setText("跳跃");
        jump.setAlpha(0.75f);
        jump.setOnClickListener(v -> nativeButton(2, true));
        FrameLayout.LayoutParams jp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        jp.gravity = Gravity.BOTTOM | Gravity.LEFT;
        jp.setMargins(36, 0, 0, 110);
        root.addView(jump, jp);

        setContentView(root);
        enterImmersive();
        initAudio();

        // CI 截图对比专用：adb 传 --ez ci_open_web true 时自动进网页版（普通用户无此参数，不受影响）
        if (getIntent() != null && getIntent().getBooleanExtra("ci_open_web", false)) {
            root.postDelayed(() -> {
                try {
                    Intent it = new Intent(this, MainActivity.class);
                    it.putExtra("ci_autostart", true);
                    startActivity(it);
                } catch (Throwable ignored) { }
            }, 1500);
        }
    }

    private void enterImmersive() {
        View d = getWindow().getDecorView();
        d.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersive();
    }

    // ------------------------------------------------------------ 音效（SoundPool）
    private void initAudio() {
        soundPool = new SoundPool.Builder()
                .setMaxStreams(12)
                .setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_GAME)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build())
                .build();
        // assets 可能被压缩、openFd 不可用，先拷到缓存再 load（后台线程，不挡首帧）
        new Thread(() -> {
            String[][] map = {
                {"shot", "www/assets/audio/blaster.ogg"},
                {"enemy_attack", "www/assets/audio/enemy_attack.ogg"},
                {"enemy_hurt", "www/assets/audio/enemy_hurt.ogg"},
                {"enemy_destroy", "www/assets/audio/enemy_destroy.ogg"},
                {"weapon_change", "www/assets/audio/weapon_change.ogg"},
                {"land", "www/assets/audio/land.ogg"},
                {"monster_growl", "www/assets/audio/monster_growl.wav"},
                {"wood_break", "www/assets/audio/wood_break.wav"},
                {"impact_wood", "www/assets/audio/impact_wood.wav"},
                {"impact_concrete", "www/assets/audio/impact_concrete.wav"},
                {"hurt", "www/assets/audio/enemy_hurt.ogg"},
                {"pickup", "www/assets/audio/weapon_change.ogg"},
            };
            for (String[] m : map) {
                try {
                    File f = new File(getCacheDir(), m[0] + (m[1].endsWith(".wav") ? ".wav" : ".ogg"));
                    if (!f.exists()) {
                        try (InputStream in = getAssets().open(m[1]);
                             FileOutputStream out = new FileOutputStream(f)) {
                            byte[] buf = new byte[8192];
                            int n;
                            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                        }
                    }
                    int id = soundPool.load(f.getAbsolutePath(), 1);
                    soundIds.put(m[0], id);
                } catch (Throwable ignored) {
                    // 某个音效缺失不影响游戏
                }
            }
        }).start();
    }

    /** 原生回调（渲染线程）：按名播音效。 */
    @SuppressWarnings("unused")
    public void onNativeSound(String name, float volume) {
        if (soundPool == null || volume <= 0.01f) return;
        Integer id = soundIds.get(name);
        if (id == null) return;
        float v = Math.max(0f, Math.min(1f, volume));
        soundPool.play(id, v, v, 1, 0, 0.96f + (float) Math.random() * 0.08f);
    }

    /** 原生回调：HUD 数值（hp, ammo, reserve, enemiesAlive, kills, enemiesTotal）。 */
    @SuppressWarnings("unused")
    public void onNativeHud(int hp, int ammo, int reserve, int alive, int kills, int total) {
        runOnUiThread(() -> {
            if (hudText != null) {
                hudText.setText("HP " + Math.max(hp, 0)
                        + " · 弹药 " + ammo + "/" + reserve
                        + " · 敌人 " + alive + " · 击杀 " + kills + "/" + total
                        + (alive == 0 ? " · 区域清除！" : ""));
            }
        });
    }

    /** 原生回调：受击红闪。 */
    @SuppressWarnings("unused")
    public void onNativeHurt() {
        runOnUiThread(() -> {
            if (hurtOverlay != null) {
                hurtOverlay.animate().cancel();
                hurtOverlay.setAlpha(0.32f);
                hurtOverlay.animate().alpha(0f).setDuration(280).start();
            }
        });
    }

    /** 原生回调（渲染线程）：FPS。 */
    @SuppressWarnings("unused")
    public void onNativeFps(int fps) {
        runOnUiThread(() -> {
            if (fpsText != null) fpsText.setText("NATIVE C++ · OpenGL ES · " + fps + " FPS");
        });
    }

    // ------------------------------------------------------------ Surface 生命周期
    @Override
    public void surfaceCreated(SurfaceHolder holder) {
        if (!started) {
            started = true;
            nativeStart(holder.getSurface(), getAssets());
        } else {
            nativeSetSurface(holder.getSurface());
        }
    }

    @Override
    public void surfaceChanged(SurfaceHolder holder, int format, int width, int height) {
    }

    @Override
    public void surfaceDestroyed(SurfaceHolder holder) {
        nativeSetSurface(null);
    }

    @Override
    protected void onDestroy() {
        if (started) {
            nativeStop();
            started = false;
        }
        if (soundPool != null) soundPool.release();
        super.onDestroy();
    }

    // ------------------------------------------------------------ 触摸转发（摇杆/视角）
    @Override
    public boolean onTouchEvent(MotionEvent e) {
        int masked = e.getActionMasked();
        int idx = e.getActionIndex();
        int w = surfaceView != null ? surfaceView.getWidth() : getWindow().getDecorView().getWidth();
        switch (masked) {
            case MotionEvent.ACTION_DOWN:
            case MotionEvent.ACTION_POINTER_DOWN:
                nativeTouch(0, e.getPointerId(idx), e.getX(idx), e.getY(idx), w);
                break;
            case MotionEvent.ACTION_UP:
            case MotionEvent.ACTION_POINTER_UP:
            case MotionEvent.ACTION_CANCEL:
                nativeTouch(1, e.getPointerId(idx), e.getX(idx), e.getY(idx), w);
                break;
            case MotionEvent.ACTION_MOVE:
                for (int i = 0; i < e.getPointerCount(); i++) {
                    nativeTouch(2, e.getPointerId(i), e.getX(i), e.getY(i), w);
                }
                break;
            default:
                break;
        }
        return true;
    }
}
