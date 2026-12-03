#!/usr/bin/env bash
# 原生 vs 网页版 同机位截图对比（用户要求：截图对比验证画质一致）。
#
# 同一模拟器、同一出生点 (0,~,16)、同一朝向 (-Z)、同一分辨率：
#   1) 启动默认入口（原生 .NativeGameActivity）→ 点右上角「WEB 版」→ 网页版
#      等 heartbeat ready → 点「点击进入」→ web.png
#   2) 强停后直接启动 .NativeGameActivity（exported）→ 等渲染就绪 → native.png
# 截图推 ci-logs 分支，开发侧拉下来逐项比对（构图/亮度/色调/材质/阴影/雾/敌人与武器）。
set -uo pipefail

OUT=".ci-logs/native-compare"
mkdir -p "$OUT"
PKG=com.cn210.outpost07
APK="${APK_FILE:-app/build/outputs/apk/debug/app-debug.apk}"

log() { echo "$@" | tee -a "$OUT/run.log"; }
: > "$OUT/result.txt"

log "apk=$APK size=$(stat -c%s "$APK" 2>/dev/null || echo '?')"
adb install -r -t "$APK" 2>&1 | tee -a "$OUT/run.log" || { echo INSTALL_FAILED > "$OUT/result.txt"; exit 0; }
adb shell wm size 1560x720 2>/dev/null || true
adb shell settings put secure immersive_mode_confirmations confirmed 2>/dev/null || true

wait_log() {  # $1=pattern $2=max seconds $3=label
  local ready=0
  for i in $(seq 1 "$2"); do
    sleep 1
    if adb logcat -d 2>/dev/null | grep -q "$1"; then ready=1; log "$3 ready at ${i}s"; break; fi
    adb shell pidof "$PKG" > /dev/null 2>&1 || { log "$3 process died at ${i}s"; break; }
  done
  echo "$3 ready=$ready" >> "$OUT/result.txt"
}

dismiss_anr() {
  # 系统负载高时 Pixel Launcher 会弹 ANR 对话框盖住画面，点「Wait」
  adb shell input tap 620 500 2>/dev/null || true
  sleep 1
}

# ---------------- 1) 网页版（经原生界面的 WEB 版按钮进入） ----------------
# 模拟器的 GMS 进程偶尔死亡会连坐杀掉本应用（环境问题），网页加载被打断时自动重试一次
web_attempt() {
  adb shell am force-stop "$PKG" 2>/dev/null || true
  adb logcat -c
  adb shell am start -W -n "$PKG/.NativeGameActivity" --ez ci_open_web true 2>&1 | tee -a "$OUT/run.log"
  wait_log "heartbeat: ready" 1000 web
  grep -q "web ready=1" "$OUT/result.txt"
}
if ! web_attempt; then
  log "web 第一次未 ready（可能被系统连坐杀掉），重试一次"
  web_attempt || true
fi
sleep 5
# 进游戏由宿主 CI autostart 用 JS 点 btn-play（见 MainActivity.heartbeat）；坐标点按不可靠且会误触画质按钮，不再使用
grep -q "web ready=1" "$OUT/result.txt" && sleep 10 || sleep 2
# ANR 弹窗可能在点掉后又冒出来（软渲染负载高）：拍前连点两次，并连拍两张兜底
dismiss_anr
sleep 4
dismiss_anr
adb exec-out screencap -p > "$OUT/web.png" 2>/dev/null || true
dismiss_anr
sleep 2
adb exec-out screencap -p > "$OUT/web2.png" 2>/dev/null || true
log "web.png bytes=$(stat -c%s "$OUT/web.png" 2>/dev/null || echo 0)"
adb logcat -d -v brief > "$OUT/logcat-web.txt" 2>/dev/null || true

# ---------------- 2) 原生版 ----------------
adb shell am force-stop "$PKG" 2>/dev/null || true
sleep 2
adb logcat -c
adb shell am start -W -n "$PKG/.NativeGameActivity" 2>&1 | tee -a "$OUT/run.log"
wait_log "EGL + full game ready" 150 native
# 软渲染只有约 1 FPS：多等几帧确保首帧已经交换上屏，再点掉 ANR 弹窗
sleep 30
dismiss_anr
sleep 3
adb exec-out screencap -p > "$OUT/native.png" 2>/dev/null || true
# 等待士兵走入/敌人状态稳定后再补一张
sleep 10
dismiss_anr
adb exec-out screencap -p > "$OUT/native2.png" 2>/dev/null || true
# 转向最近的士兵出生点方向（0,16 → 6,12.5，偏航约 -60°）拍近景验骨骼姿态
adb shell input swipe 1000 360 1248 360 600 2>/dev/null || true
sleep 6
dismiss_anr
adb exec-out screencap -p > "$OUT/native3.png" 2>/dev/null || true
log "native.png bytes=$(stat -c%s "$OUT/native.png" 2>/dev/null || echo 0)"
adb logcat -d -s OutpostNative > "$OUT/native-tag.txt" 2>/dev/null || true
adb logcat -d -v brief > "$OUT/logcat-native.txt" 2>/dev/null || true

ls -l "$OUT" | tee -a "$OUT/run.log"
cat "$OUT/result.txt"
