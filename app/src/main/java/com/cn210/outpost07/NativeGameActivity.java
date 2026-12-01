package com.cn210.outpost07;

import android.app.Activity;
import android.graphics.Color;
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

/**
 * 原生 C++ 游戏入口（N1a）：画面完全由应用进程内的原生引擎（EGL/OpenGL ES）渲染，
 * WebView 与 Godot 都不参与显示。执行环境在应用自身，不存在 WebView 那种
 * "GPU 进程被回收 → WebGL 上下文丢失 → 卡恢复页"的问题；Surface 重建时
 * 原生渲染线程会自己重建 EGL 上下文。
 *
 * Java 侧只做三件事：提供 Surface、转发触摸、显示 FPS/返回按钮。
 */
public class NativeGameActivity extends Activity implements SurfaceHolder.Callback {

    static {
        System.loadLibrary("outpost_native");
    }

    private native void nativeStart(Surface surface, android.content.res.AssetManager assetManager);
    private native void nativeSetSurface(Surface surface);
    private native void nativeStop();
    private native void nativeTouch(int action, int pointerId, float x, float y, int surfaceW);

    private SurfaceView surfaceView;
    private TextView fpsText;
    private boolean started = false;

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

        fpsText = new TextView(this);
        fpsText.setTextColor(Color.rgb(160, 230, 250));
        fpsText.setTextSize(13);
        fpsText.setText("NATIVE C++ · EGL 准备中…");
        FrameLayout.LayoutParams fp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        fp.gravity = Gravity.TOP | Gravity.LEFT;
        fp.setMargins(24, 18, 0, 0);
        root.addView(fpsText, fp);

        TextView hint = new TextView(this);
        hint.setTextColor(Color.argb(200, 220, 235, 245));
        hint.setTextSize(12);
        hint.setText("左半屏拖动 = 移动摇杆 · 右半屏拖动 = 视角");
        FrameLayout.LayoutParams hp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        hp.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL;
        hp.setMargins(0, 0, 0, 22);
        root.addView(hint, hp);

        Button back = new Button(this);
        back.setText("返回 Web 版");
        back.setOnClickListener(v -> finish());
        FrameLayout.LayoutParams bp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        bp.gravity = Gravity.TOP | Gravity.RIGHT;
        bp.setMargins(0, 12, 16, 0);
        root.addView(back, bp);

        setContentView(root);
        enterImmersive();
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
        // 尺寸变化由原生侧每帧 ANativeWindow_getWidth/Height 读取，无需额外通知
    }

    @Override
    public void surfaceDestroyed(SurfaceHolder holder) {
        // 交给原生侧：渲染线程发现 window 变化会自己 teardown EGL，切回来时重建
        nativeSetSurface(null);
    }

    @Override
    protected void onDestroy() {
        if (started) {
            nativeStop();
            started = false;
        }
        super.onDestroy();
    }

    // ------------------------------------------------------------ 触摸转发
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

    /** 原生渲染线程回调（非 UI 线程调用）。 */
    @SuppressWarnings("unused")
    public void onNativeFps(int fps) {
        runOnUiThread(() -> {
            if (fpsText != null) fpsText.setText("NATIVE C++ · OpenGL ES · " + fps + " FPS");
        });
    }
}
