package com.cn210.outpost07;

import android.app.Application;
import android.os.Build;
import android.util.Log;

import java.io.File;
import java.io.FileOutputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * 全进程崩溃兜底。
 *
 * <p>问题背景：用户装好 APK 后「一打开就闪退」，进程在画出任何界面之前就死了 ——
 * 这种情况下 Activity 里的诊断面板根本没机会显示，用户手上没有任何信息。
 *
 * <p>解决：在这里挂一个 {@link Thread.UncaughtExceptionHandler}，任何未捕获异常
 * （包括 onCreate 里抛的）都会先把堆栈写进 {@code files/last-crash.txt}，再交给系统
 * 走正常的崩溃流程。下一次启动时 {@link MainActivity} 会把这份记录直接显示在屏幕上，
 * 用户可以「复制日志」发出来 —— 不需要 adb、不需要电脑、不需要看 logcat。
 */
public class OutpostApp extends Application {

    private static final String TAG = "OUTPOST07";
    public static final String CRASH_FILE = "last-crash.txt";

    @Override
    public void onCreate() {
        super.onCreate();

        final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((thread, error) -> {
            try {
                saveCrash(error);
                Log.e(TAG, "未捕获异常已写入 " + CRASH_FILE, error);
            } catch (Throwable ignored) {
                // 写文件失败也不能再抛异常，否则会顶掉系统原来的崩溃处理
            }
            if (previous != null) previous.uncaughtException(thread, error);
        });
    }

    /** 把堆栈和设备信息写到私有目录，供下次启动读取。 */
    private void saveCrash(Throwable error) throws Exception {
        StringWriter sw = new StringWriter();
        sw.write("time:   " + new SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.US).format(new Date()) + "\n");
        sw.write("device: " + Build.MANUFACTURER + " " + Build.MODEL + "\n");
        sw.write("system: Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")\n");
        try {
            android.content.pm.PackageInfo pi = android.webkit.WebView.getCurrentWebViewPackage();
            sw.write("webview: " + (pi == null ? "none" : pi.packageName + " " + pi.versionName) + "\n");
        } catch (Throwable t) {
            sw.write("webview: 读取失败 " + t + "\n");
        }
        sw.write("\n");
        error.printStackTrace(new PrintWriter(sw));

        File file = new File(getFilesDir(), CRASH_FILE);
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(sw.toString().getBytes("UTF-8"));
        }
    }
}
