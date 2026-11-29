package com.cn210.outpost07;

import android.util.Log;

/**
 * G0 探针的 Java 静态桥（GDScript 经 JavaClassWrapper 调用）。
 * 唯一职责：把 "Godot 已就绪" 这一个信号转交 MainActivity，由宿主调用 WebView 的 JS。
 * 不得在此扩展任何游戏逻辑/状态。
 */
public final class GodotProbeBridge {
    private GodotProbeBridge() {}

    /** GDScript: JavaClassWrapper.wrap("com.cn210.outpost07.GodotProbeBridge").notifyGodotReady() */
    public static void notifyGodotReady() {
        Log.i("OUTPOST07", "GodotProbe: notifyGodotReady() from GDScript");
        MainActivity.onGodotProbeReady();
    }
}
