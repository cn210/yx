#!/usr/bin/env bash
# 在 Android 模拟器里真跑一遍 APK：装 → 启动 → 等 60 秒 → 抓 logcat + 截图。
#
# 由 .github/workflows/android-build.yml 的 emulator job 调用。
# 判定结果写到 .ci-logs/emulator-<api>/result.txt，随后推到 ci-logs 分支。
#
# 判定等级：
#   CRASHED            进程死了 + FATAL EXCEPTION   ← 最严重
#   DIED_NO_FATAL      进程死了但没有 Java 堆栈（native crash / 被杀）
#   KILLED_BY_SYSTEM   进程被系统连带杀掉：GMS 的字体 Provider 死了，WebView 绑定着它
#                      → 模拟器环境问题，不是 App 的 bug，重跑即可
#   READY_THEN_DIED    网页 ready 了但窗口随后消失（宿主层/系统回收，不是 JS 问题）
#   RUNNING_WEB_ERRORS 进程活着，但网页侧有报错（黑屏的典型形态）
#   BLACK_SCREEN       进程活着、没报错，但屏幕几乎是纯色（渲染没出来）
#   RUNNING            进程活着且画面有内容
set -uo pipefail

API="${API_LEVEL:-26}"
OUT=".ci-logs/emulator-${API}"
mkdir -p "$OUT"
APK=app/build/outputs/apk/debug/app-debug.apk
PKG=com.cn210.outpost07
WAIT_SECONDS="${WAIT_SECONDS:-300}"

log() { echo "$@" | tee -a "$OUT/run.log"; }

log "== 模拟器信息 =="
log "sdk=$(adb shell getprop ro.build.version.sdk | tr -d '\r')"
log "release=$(adb shell getprop ro.build.version.release | tr -d '\r')"
log "abi=$(adb shell getprop ro.product.cpu.abi | tr -d '\r')"
log "webview=$(adb shell dumpsys package com.google.android.webview 2>/dev/null | grep -m1 versionName | tr -d '\r')"

log ""
log "== 安装 APK =="
if ! adb install -r -t "$APK" 2>&1 | tee -a "$OUT/run.log"; then
  log "!! 安装失败"
  echo "INSTALL_FAILED" > "$OUT/result.txt"; exit 0
fi

log ""
log "== 启动 =="
adb logcat -c
adb shell settings put global window_animation_scale 0 2>/dev/null || true
# 关掉"Viewing full screen"确认浮层（否则每次截图都被它盖住一半）
adb shell settings put secure immersive_mode_confirmations confirmed 2>/dev/null || true
adb shell am start -W -n "$PKG/.MainActivity" 2>&1 | tee -a "$OUT/run.log"

ALIVE=0
READY=0
for i in $(seq 1 "$WAIT_SECONDS"); do
  sleep 1
  if adb shell pidof "$PKG" > /dev/null 2>&1; then
    ALIVE=$((ALIVE + 1))
  else
    log "!! 第 ${i} 秒时进程消失（闪退）"
    break
  fi
  # 每秒抓一次 logcat 里的心跳，看到 ready 就提前结束（模拟器慢，别死等）
  if adb logcat -d -s OUTPOST07 2>/dev/null | grep -q "heartbeat: ready"; then
    READY=1
    log "第 ${i} 秒检测到 heartbeat: ready"
    break
  fi
done
log "存活采样：${ALIVE}/${WAIT_SECONDS} 秒 · ready=${READY}"

# 看到 ready 之后再观察 3 秒：模拟器里出现过"ready 之后窗口被系统回收/进程被杀"，
# 只凭一次心跳就下结论会漏掉这类问题。
if [ "$READY" = "1" ]; then
  sleep 3
  if adb shell pidof "$PKG" > /dev/null 2>&1; then
    STABLE=1
    log "ready 后 3 秒进程仍存活 ✔"
  else
    STABLE=0
    log "!! ready 之后进程消失（窗口被回收/被杀）"
  fi
else
  STABLE=0
fi

# 关掉系统的"全屏提示"浮层，否则截图永远是那句 "Viewing full screen"
# 【踩过的坑】这里原来发了 KEYCODE_BACK —— 在 API 26 上 BACK 会直接把 Activity 退掉，
# 于是截图拍到的是桌面（看起来像"App 退出了"，其实是脚本自己按了返回键）。
# 现在改成：只点 "Got it" 按钮，并在截图前断言 App 仍在前台。
adb shell input tap 861 675 2>/dev/null || true   # "Got it" / "Got It"
sleep 1

# 【布局诊断】锁横屏后网页仍按竖屏宽度排版，先把设备方向/显示尺寸打出来，
# 并且强制 Activity 重新布局一次（旋转事件会让 WebView 重新算 CSS 视口）。
log "display: $(adb shell dumpsys display 2>/dev/null | grep -m2 -E 'mDisplayInfo|smallest' | tr -d '\r')"
# 注意：不要在这里用 `settings put system user_rotation` 强制旋转。
# API 26 模拟器实测：改了之后系统会自己再转一次，Activity 被重建，
# 但 WebView 里 CSS 视口的重算与 Activity 的方向事件对不上，
# 结果就是"锁了横屏、innerWidth 也是横的，但画面按竖屏排版 + 背景纯黑"。
# 交给 Manifest 的 sensorLandscape 自己处理即可。
FOCUS=$(adb shell dumpsys window 2>/dev/null | grep -m1 -E "mCurrentFocus|mFocusedApp" || true)
log "当前焦点窗口：${FOCUS:-unknown}"
if ! echo "$FOCUS" | grep -q "$PKG"; then
  log "!! App 不在前台，先重新拉起一次再截图"
  adb shell am start -n "$PKG/.MainActivity" > /dev/null 2>&1 || true
  sleep 5
fi
adb exec-out screencap -p > "$OUT/screen.png" 2>/dev/null || true
adb logcat -d -v threadtime > "$OUT/logcat.txt" 2>/dev/null || true
adb shell dumpsys activity activities 2>/dev/null | grep -m5 "$PKG" >> "$OUT/run.log" || true

grep -E "OUTPOST07|chromium|SyntaxError|Uncaught" "$OUT/logcat.txt" | tail -80 > "$OUT/host.txt" || true

# ---------- 截图内容判定：屏幕是不是"几乎纯色"（黑屏） ----------
BLACK="unknown"
if [ -f "$OUT/screen.png" ]; then
  BLACK=$(python3 - "$OUT/screen.png" <<'PY'
import sys, zlib, struct
# 不依赖 PIL：直接读 PNG 的 IDAT，统计颜色种类（只需粗略判断"是不是一张纯色图"）
try:
    from PIL import Image
    im = Image.open(sys.argv[1]).convert('RGB').resize((64, 64))
    colors = im.getcolors(64 * 64) or []
    # 取占比最高的若干颜色，看能不能覆盖 90% 面积
    colors.sort(reverse=True)
    total = 64 * 64
    acc = 0
    for cnt, _ in colors:
        acc += cnt
        if acc >= total * 0.92:
            break
    dominant = acc / total
    print('BLACK' if dominant >= 0.9 else 'CONTENT')
except Exception as e:
    print('unknown')
PY
)
fi
log "截图判定：$BLACK"

# ---------- 最终判定 ----------
# 只认我们自己的进程：模拟器镜像里 Gmail / GMS 自己也会崩，别误判
OUR_CRASH=$(awk '/FATAL EXCEPTION/{buf=$0; keep=0; next} keep{print} /^$/{if(keep) exit}' "$OUT/logcat.txt" 2>/dev/null | head -5)
if grep -q "FATAL EXCEPTION" "$OUT/logcat.txt" && \
   grep -A 12 "FATAL EXCEPTION" "$OUT/logcat.txt" | grep -q "$PKG"; then
  log ""
  log "== 崩溃堆栈（本 App） =="
  grep -A 60 "FATAL EXCEPTION" "$OUT/logcat.txt" | grep -A 40 "$PKG" | head -60 | tee -a "$OUT/run.log"
  echo "CRASHED" > "$OUT/result.txt"
elif grep -qE "Killing [0-9]+:${PKG}/.*depends on provider.*(gms|google)" "$OUT/logcat.txt" 2>/dev/null; then
  # 【环境问题，不是 App 的 bug】模拟器里的 GMS 自己 ANR 被杀，而 WebView 绑定了
  # com.google.android.gms/.fonts.provider.FontsProvider，于是我们的进程被"连坐"。
  # 日志原文示例：
  #   Killing 3235:com.cn210.outpost07/u0a192 (adj 0): depends on provider
  #   com.google.android.gms/.fonts.provider.FontsProvider in dying proc
  #   com.google.android.gms.persistent (adj -10000)
  # 这不代表我们的代码有错，重跑一次通常就过。单独分类，避免污染"App 有 bug"的判断。
  log "!! 进程被系统连带杀掉（GMS FontsProvider 所在的进程死亡），属于模拟器环境问题"
  grep -E "Killing [0-9]+:${PKG}|ANR in com.google" "$OUT/logcat.txt" | tail -5 | tee -a "$OUT/run.log"
  echo "KILLED_BY_SYSTEM" > "$OUT/result.txt"
elif [ "$READY" = "1" ] && [ "$STABLE" = "0" ]; then
  log "!! 网页已经 ready，但窗口/进程随后消失（不是 JS 问题，是宿主层）"
  grep -E "WIN DEATH|Killing .*${PKG}|onRenderProcessGone|lowmemorykiller" "$OUT/logcat.txt" | tail -8 | tee -a "$OUT/run.log"
  echo "READY_THEN_DIED" > "$OUT/result.txt"
elif [ "$ALIVE" -lt 10 ]; then
  log "!! 进程提前退出但没有 FATAL"
  grep -E "DEBUG|Fatal signal|lowmemorykiller|ANR" "$OUT/logcat.txt" | tail -30 | tee -a "$OUT/run.log"
  echo "DIED_NO_FATAL" > "$OUT/result.txt"
elif grep -q "FATAL EXCEPTION" "$OUT/logcat.txt"; then
  log "!! 有 FATAL EXCEPTION，但不是本 App 的（模拟器里的 Gmail/GMS 自己崩），忽略"
  tail -30 "$OUT/host.txt" | tee -a "$OUT/run.log"
  echo "RUNNING_WEB_ERRORS" > "$OUT/result.txt"
elif grep -qE "OUTPOST07.*(初始化失败|崩溃|渲染进程)" "$OUT/logcat.txt"; then
  log "!! 进程活着，但原生层报错"
  tail -40 "$OUT/host.txt" | tee -a "$OUT/run.log"
  echo "RUNNING_WITH_ERRORS" > "$OUT/result.txt"
elif grep -E "OUTPOST07" "$OUT/logcat.txt" | grep -qE "(SyntaxError|Uncaught|ERR_FILE_NOT_FOUND|net::ERR|启动失败|参考)"; then
  log "!! 进程活着，但网页侧报错"
  tail -40 "$OUT/host.txt" | tee -a "$OUT/run.log"
  echo "RUNNING_WEB_ERRORS" > "$OUT/result.txt"
elif [ "$BLACK" = "BLACK" ]; then
  log "!! 进程活着、无报错，但屏幕基本是纯色（黑屏）"
  tail -40 "$OUT/host.txt" | tee -a "$OUT/run.log"
  echo "BLACK_SCREEN" > "$OUT/result.txt"
else
  log "App 正常运行 ✔"
  tail -30 "$OUT/host.txt" | tee -a "$OUT/run.log"
  echo "RUNNING" > "$OUT/result.txt"
fi

log ""
log "== 结果 =="
cat "$OUT/result.txt"
ls -l "$OUT"
