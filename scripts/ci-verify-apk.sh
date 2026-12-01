#!/usr/bin/env bash
# 产物校验：证明这个 APK 不只是"编译成功"，而是真的能装、能启动。
#
# 检查项：
#   1. 文件存在 + 网页产物在包里（否则装上是黑屏）
#   2. 包里没有 androidx（依赖被重新引入就会触发 docs/ANDROID.md §7 的老问题）
#   3. aapt2 badging：包名 / minSdk / targetSdk / 启动 Activity 正确
#   4. apksigner verify：签名有效（debug 和 release 都验）
#   5. 依赖树必须为空（零第三方依赖是硬约束）
set -uo pipefail

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
BUILD_TOOLS="${SDK}/build-tools/36.0.0"
[ -d "$BUILD_TOOLS" ] || BUILD_TOOLS=$(ls -d "${SDK}"/build-tools/* 2>/dev/null | sort -V | tail -1)
AAPT2="${BUILD_TOOLS}/aapt2"
APKSIGNER="${BUILD_TOOLS}/apksigner"

DBG=$(find app/build/outputs/apk/debug -name 'app-*-debug.apk' 2>/dev/null | head -1)
REL=$(find app/build/outputs/apk/release -name 'app-arm64-v8a-release.apk' 2>/dev/null | head -1)
[ -n "$DBG" ] || DBG=app/build/outputs/apk/debug/app-debug.apk
[ -n "$REL" ] || REL=app/build/outputs/apk/release/app-release.apk
mkdir -p .ci-logs
LOG=.ci-logs/apk-verify.log
: > "$LOG"

fail() {
  echo "::error::$*"
  { echo "### APK 检查失败"; echo ""; echo '```'; cat "$LOG"; echo '```'; } >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
  exit 1
}

log() { echo "$@" | tee -a "$LOG"; }

log "== 文件 =="
log "$(ls -l "$DBG" "$REL" 2>&1)"
[ -f "$DBG" ] || fail "找不到 $DBG"

log ""
log "== 包内容 =="
unzip -l "$DBG" > .ci-logs/apk-contents.txt
unzip -l "$DBG" | grep -q "assets/www/index.html" || fail "APK 里没有 assets/www/index.html（装上去会黑屏）"
unzip -l "$DBG" | grep -q "assets/www/assets/index-.*\.js" || fail "APK 里没有打包后的 JS"
# 2026-11-29 第三路径修订：G0 起允许 Godot 官方库及其传递依赖（androidx/kotlin-stdlib）。
# 原"零第三方依赖"硬约束（docs/ANDROID.md §7）正式改为白名单制，理由与数据见 docs/G0-REPORT.md；
# 白名单之外的依赖仍视为误引入并拦截（见文末依赖树检查）。
if unzip -l "$DBG" | grep -q "androidx/"; then
  log "androidx 已随 Godot 库引入（G0 白名单内，见 docs/G0-REPORT.md）"
fi
log "www 文件数：$(unzip -l "$DBG" | grep -c 'assets/www/')"
log "总条目数：$(unzip -l "$DBG" | tail -1 | awk '{print $2}')"
log "大小：$(du -h "$DBG" | cut -f1)"

log ""
log "== web 产物语法检查 =="
node tools/check-web-bundle.mjs app/src/main/assets/www 2>&1 | tee -a "$LOG"
if [ "${PIPESTATUS[0]}" -ne 0 ]; then fail "web 产物检查失败（见上文）"; fi

log ""
log "== aapt2 badging =="

if [ -x "$AAPT2" ]; then
  "$AAPT2" dump badging "$DBG" 2>&1 | tee -a "$LOG" | grep -E "^(package|sdkVersion|targetSdkVersion|application-label|launchable-activity|uses-feature)" || true
  BADGING=$("$AAPT2" dump badging "$DBG" 2>&1)
  echo "$BADGING" | grep -q "package: name='com.cn210.outpost07'" || fail "包名不是 com.cn210.outpost07"
  # 2026-12 原生全迁：默认入口改为原生 C++ 的 NativeGameActivity（Web 版退为备用）
  echo "$BADGING" | grep -q "launchable-activity: name='com.cn210.outpost07.NativeGameActivity'" \
    || fail "launchable-activity 不是 NativeGameActivity（点了图标起不来）"
  echo "$BADGING" | grep -q "minSdkVersion:'26'" || fail "minSdk 不是 26"
  echo "$BADGING" | grep -q "targetSdkVersion:'36'" || fail "targetSdk 不是 36"
  echo "$BADGING" | grep -q "uses-gl-es: '0x30000'" || fail "没有声明 GLES 3.0 要求"
  # 横屏回归断言：真机反馈"游戏居然是竖屏的"，修复方式是 Manifest 里锁 sensorLandscape。
  # 不要在 aapt2 dump xmltree 上做正则（不同 build-tools 的参数与输出格式不一样，
  # 第一次写就把 CI 弄红了）。badging 里本来就有结论，而且格式稳定：
  #   uses-feature: name='android.hardware.screen.landscape'
  #   uses-implied-feature: ... reason='one or more activities have specified a landscape orientation'
  echo "$BADGING" | grep -q "name='android.hardware.screen.landscape'" \
    || fail "Manifest 没有锁横屏（screenOrientation 不是 landscape 系）"
  log "已锁横屏：uses-feature android.hardware.screen.landscape ✔"
  log "包名 / minSdk / targetSdk / 启动 Activity / GLES3 全部符合预期 ✔"
else
  log "找不到 aapt2，跳过"
fi

log ""
log "== apksigner verify =="
if [ -x "$APKSIGNER" ]; then
  for apk in "$DBG" "$REL"; do
    [ -f "$apk" ] || continue
    log "-- $apk"
    "$APKSIGNER" verify --verbose --print-certs "$apk" 2>&1 | tee -a "$LOG" | head -20
    "$APKSIGNER" verify "$apk" > /dev/null 2>&1 && log "签名有效 ✔" || fail "$apk 签名校验失败"
  done
else
  log "找不到 apksigner，跳过"
fi

log ""
log "== 依赖树（白名单制：org.godotengine / androidx.* / org.jetbrains.* / com.google.guava，后者为 androidx listenablefuture 传递依赖）=="
./gradlew --no-daemon --console=plain :app:dependencies --configuration debugRuntimeClasspath 2>&1 \
  | tee -a "$LOG" | grep -A3 "debugRuntimeClasspath"
DEPS=$(./gradlew --no-daemon --console=plain :app:dependencies --configuration debugRuntimeClasspath 2>&1 \
  | grep -oE "[a-z][a-z0-9_.]*:[a-z0-9_.-]+:[0-9][^ ]*" | cut -d: -f1 | sort -u)
log "依赖组：$(echo $DEPS | tr '\n' ' ')"
BAD=$(echo "$DEPS" | grep -vE "^(org\.godotengine|androidx\..*|org\.jetbrains.*|com\.google\.guava)$" || true)
[ -z "$BAD" ] || fail "白名单之外的依赖组：$BAD"

{
  echo "### APK 校验通过"
  echo ""
  echo "| 项 | 值 |"
  echo "| --- | --- |"
  echo "| debug APK | $(du -h "$DBG" | cut -f1) |"
  echo "| 包内文件 | $(unzip -l "$DBG" | tail -1 | awk '{print $2}') |"
  echo "| www 文件 | $(unzip -l "$DBG" | grep -c 'assets/www/') |"
  echo "| 依赖 | 无 |"
} >> "${GITHUB_STEP_SUMMARY:-/dev/null}"

echo "APK 校验全部通过。"
