#!/usr/bin/env bash
# 在 Android 模拟器里真跑一遍 APK：装 → 启动 → 等 25 秒 → 抓 logcat + 截图。
#
# 这个脚本由 .github/workflows/android-build.yml 的 emulator job 调用
# （reactivecircus/android-emulator-runner 已经确保设备在线并解锁）。
# 产物写到 .ci-logs/emulator-<api>/ 下，随后被 ci-publish-logs.sh 推到 ci-logs 分支，
# 这样 agent 侧可以直接 git fetch 读到 logcat 和截图 —— 用户不需要提供任何日志。
#
# 用法：API_LEVEL=26 ./scripts/ci-emulator-smoke.sh
set -uo pipefail

API="${API_LEVEL:-26}"
OUT=".ci-logs/emulator-${API}"
mkdir -p "$OUT"
APK=app/build/outputs/apk/debug/app-debug.apk
PKG=com.cn210.outpost07

log() { echo "$@" | tee -a "$OUT/run.log"; }

log "== 模拟器信息 =="
adb shell getprop ro.build.version.sdk | tee -a "$OUT/run.log"
adb shell getprop ro.build.version.release | tee -a "$OUT/run.log"
adb shell getprop ro.product.cpu.abi | tee -a "$OUT/run.log"
adb shell pm list packages 2>/dev/null | grep -i webview | tee -a "$OUT/run.log" || log "(没有 webview 包)"
adb shell dumpsys package com.android.webview 2>/dev/null | grep -m1 versionName | tee -a "$OUT/run.log" || true

log ""
log "== 安装 APK =="
if ! adb install -r -t "$APK" 2>&1 | tee -a "$OUT/run.log"; then
  log "!! 安装失败"
  echo "INSTALL_FAILED" > "$OUT/result.txt"
  exit 0
fi

log ""
log "== 启动 =="
adb logcat -c
adb shell am start -W -n "$PKG/.MainActivity" 2>&1 | tee -a "$OUT/run.log"

# 等它跑起来（首帧 + 资源加载），期间不断采样进程是否还活着
ALIVE=0
for i in $(seq 1 25); do
  sleep 1
  if adb shell pidof "$PKG" > /dev/null 2>&1; then
    ALIVE=$((ALIVE + 1))
  else
    log "!! 第 ${i} 秒时进程消失（闪退）"
    break
  fi
done
log "存活采样：${ALIVE}/25 秒"

sleep 2
adb exec-out screencap -p > "$OUT/screen.png" 2>/dev/null || true
adb logcat -d -v threadtime > "$OUT/logcat.txt" 2>/dev/null || true
adb shell dumpsys activity activities 2>/dev/null | grep -m5 "$PKG" >> "$OUT/run.log" || true

# 关键判定
if grep -q "FATAL EXCEPTION" "$OUT/logcat.txt"; then
  log ""
  log "== 崩溃堆栈（FATAL EXCEPTION） =="
  grep -A 60 "FATAL EXCEPTION" "$OUT/logcat.txt" | head -80 | tee -a "$OUT/run.log"
  echo "CRASHED" > "$OUT/result.txt"
elif [ "$ALIVE" -lt 10 ]; then
  log "!! 进程提前退出但没有 FATAL（可能是 native crash / 被系统杀死）"
  grep -E "DEBUG|Fatal signal|lowmemorykiller|ANR" "$OUT/logcat.txt" | tail -30 | tee -a "$OUT/run.log"
  echo "DIED_NO_FATAL" > "$OUT/result.txt"
else
  log "App 仍在运行 ✔"
  # 把宿主的诊断日志挑出来：这是判断"黑屏但没崩"的唯一依据
  grep -E "OUTPOST07|chromium|WebGL|SyntaxError" "$OUT/logcat.txt" | tail -60 > "$OUT/host.txt"
  cat "$OUT/host.txt" | tee -a "$OUT/run.log"
  if grep -qE "OUTPOST07.*(初始化失败|崩溃|E OUTPOST07|WebView 渲染)" "$OUT/logcat.txt"; then
    log "!! 进程活着，但原生层报错了（见 host.txt）"
    echo "RUNNING_WITH_ERRORS" > "$OUT/result.txt"
  elif grep -qE "(SyntaxError|Uncaught|ERR_|net::)" "$OUT/logcat.txt"; then
    log "!! 进程活着，但网页侧有报错（见 host.txt）"
    echo "RUNNING_WEB_ERRORS" > "$OUT/result.txt"
  else
    echo "RUNNING" > "$OUT/result.txt"
  fi
fi

log ""
log "== 结果 =="
cat "$OUT/result.txt"
ls -l "$OUT"
