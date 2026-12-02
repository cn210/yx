#!/usr/bin/env bash
# 原生 vs 网页版 同机位截图对比（用户要求：截图对比验证画质一致）。
#
# 在同一个模拟器里先后启动：
#   1) .NativeGameActivity（原生 C++ 默认入口）→ native.png
#   2) .MainActivity（网页版备用入口）→ 点开始 → web.png
# 两边同一出生点 (0,~,16)、同一朝向 (-Z)、同一分辨率，截图推 ci-logs 分支，
# 再由开发侧拉下来逐项比对（构图/亮度/色调/材质/阴影/雾/敌人与武器位置）。
set -uo pipefail

OUT=".ci-logs/native-compare"
mkdir -p "$OUT"
PKG=com.cn210.outpost07
APK="${APK_FILE:-app/build/outputs/apk/debug/app-debug.apk}"

log() { echo "$@" | tee -a "$OUT/run.log"; }

log "apk=$APK size=$(stat -c%s "$APK" 2>/dev/null || echo '?')"
adb install -r -t "$APK" 2>&1 | tee -a "$OUT/run.log" || { echo INSTALL_FAILED > "$OUT/result.txt"; exit 0; }
adb shell wm size 1560x720 2>/dev/null || true
adb shell settings put secure immersive_mode_confirmations confirmed 2>/dev/null || true

shot_after_wait() {
  # $1=activity $2=out png $3=ready logcat pattern $4=max wait s $5=start tap(0/1)
  adb shell am force-stop "$PKG" 2>/dev/null || true
  adb logcat -c
  adb shell am start -W -n "$PKG/$1" 2>&1 | tee -a "$OUT/run.log"
  local ready=0
  for i in $(seq 1 "$4"); do
    sleep 1
    if adb logcat -d 2>/dev/null | grep -q "$3"; then ready=1; log "$1 ready at ${i}s"; break; fi
    adb shell pidof "$PKG" > /dev/null 2>&1 || { log "$1 process died at ${i}s"; break; }
  done
  echo "$1 ready=$ready" >> "$OUT/result.txt"
  sleep 6
  if [ "$5" = "1" ]; then
    adb shell input tap 780 400 2>/dev/null || true   # 网页版「点击进入」
    sleep 5
  fi
  adb exec-out screencap -p > "$2" 2>/dev/null || true
  log "$2 bytes=$(stat -c%s "$2" 2>/dev/null || echo 0)"
}

: > "$OUT/result.txt"
shot_after_wait ".NativeGameActivity" "$OUT/native.png" "EGL + full game ready" 150 0
adb logcat -d -v brief > "$OUT/logcat-native.txt" 2>/dev/null || true
shot_after_wait ".MainActivity" "$OUT/web.png" "heartbeat: ready" 240 1
adb logcat -d -v brief > "$OUT/logcat-web.txt" 2>/dev/null || true

# 粗略图像统计（均值/方差在开发侧用 PIL 做，这里只记录尺寸）
ls -l "$OUT" | tee -a "$OUT/run.log"
cat "$OUT/result.txt"
